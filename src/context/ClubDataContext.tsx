import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  getDocs,
} from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { db, auth, googleProvider } from '../lib/firebase';
import {
  NewsArticle,
  Player,
  Match,
  Product,
  HeroConfig,
  GalleryItem,
  TimelineEvent,
  Trophy,
  AthleteApplication,
  Championship,
} from '../types';
import { CLUB_IMAGES } from '../data/mockData';

const DEFAULT_HERO_CONFIG: HeroConfig = {
  badgeText: 'O Maior Clube de Futebol Veterano do Estado',
  titleLine1: 'OLDBOYS FC:',
  titleLine2: 'A PAIXÃO NÃO ENVELHECE!',
  description: 'A tradição, o respeito e a pura raça do futebol de veteranos. Desde 17/12/2017 unindo amizade, conquistas inesquecíveis e futebol de altíssimo nível.',
  heroImageUrl: CLUB_IMAGES.hero,
  crestUrl: CLUB_IMAGES.crest,
  foundedText: 'Fundado em 2005',
  featuredMatchLabel: 'ÚLTIMO RESULTADO',
  featuredMatchScore: 'Oldboys FC 3 x 2 Fanaticos',
  featuredMatchHighlight: 'Com duas grandes defesas de Viana e 3 cobranças seguras de Seedorf, Daniclei e Deoclecio. sagramos Bicampeões da copa barro preto.',
};

interface ClubDataContextType {
  newsArticles: NewsArticle[];
  squadPlayers: Player[];
  matchHistory: Match[];
  storeProducts: Product[];
  galleryItems: GalleryItem[];
  timelineEvents: TimelineEvent[];
  trophies: Trophy[];
  athleteApplications: AthleteApplication[];
  championships: Championship[];
  heroConfig: HeroConfig;
  updateHeroConfig: (updated: Partial<HeroConfig>) => void;
  // News Actions
  addNews: (article: Omit<NewsArticle, 'id'>) => void;
  updateNews: (id: string, updated: Partial<NewsArticle>) => void;
  deleteNews: (id: string) => void;
  // Player Actions
  addPlayer: (player: Omit<Player, 'id'>) => void;
  updatePlayer: (id: string, updated: Partial<Player>) => void;
  deletePlayer: (id: string) => void;
  // Match Actions
  addMatch: (match: Omit<Match, 'id'>) => void;
  updateMatch: (id: string, updated: Partial<Match>) => void;
  deleteMatch: (id: string) => void;
  // Product Actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  // Gallery Actions
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (id: string, updated: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;
  // Timeline Actions
  addTimelineEvent: (event: Omit<TimelineEvent, 'id'>) => void;
  updateTimelineEvent: (id: string, updated: Partial<TimelineEvent>) => void;
  deleteTimelineEvent: (id: string) => void;
  // Trophy Actions
  addTrophy: (trophy: Omit<Trophy, 'id'>) => void;
  updateTrophy: (id: string, updated: Partial<Trophy>) => void;
  deleteTrophy: (id: string) => void;
  // Championship Actions
  addChampionship: (champ: Omit<Championship, 'id'>) => void;
  updateChampionship: (id: string, updated: Partial<Championship>) => void;
  deleteChampionship: (id: string) => void;
  // Athlete Applications / Registration Actions
  submitAthleteApplication: (data: Omit<AthleteApplication, 'id' | 'status' | 'submittedAt'>) => Promise<string>;
  updateAthleteApplication: (id: string, updated: Partial<AthleteApplication>) => Promise<void>;
  approveAthleteApplication: (id: string, playerOverrides?: Partial<Player>) => Promise<void>;
  rejectAthleteApplication: (id: string, adminNotes?: string) => Promise<void>;
  deleteAthleteApplication: (id: string) => Promise<void>;
  // Backup / Reset
  resetToDefaults: () => void;
  exportDataJSON: () => string;
  importDataJSON: (jsonString: string) => boolean;
  // Admin Auth
  isAdminAuthenticated: boolean;
  adminUsername: string;
  loginAdmin: (user: string, pass: string) => boolean;
  loginWithFirebase: (email: string, pass: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  logoutAdmin: () => void;
  updateAdminCredentials: (newUsername: string, newPassword: string) => void;
}

const STORAGE_KEY = 'oldboys_custom_site_data_v1';
const AUTH_STORAGE_KEY = 'oldboys_admin_auth_v1';
const CREDS_STORAGE_KEY = 'oldboys_admin_creds_v1';

const ClubDataContext = createContext<ClubDataContextType | undefined>(undefined);

interface StoredData {
  newsArticles: NewsArticle[];
  squadPlayers: Player[];
  matchHistory: Match[];
  storeProducts: Product[];
  galleryItems?: GalleryItem[];
  timelineEvents?: TimelineEvent[];
  trophies?: Trophy[];
  athleteApplications?: AthleteApplication[];
  championships?: Championship[];
  heroConfig?: HeroConfig;
}

export const ClubDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true';
    } catch (e) {
      return false;
    }
  });

  const [creds, setCreds] = useState<{ user: string; pass: string }>(() => {
    try {
      const saved = localStorage.getItem(CREDS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    return { user: 'admin', pass: 'oldboys2017' };
  });

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        setIsAdminAuthenticated(true);
        try {
          sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
        } catch (e) {}
      }
    });
    return () => unsubscribe();
  }, []);

  const loginAdmin = (user: string, pass: string): boolean => {
    if (user.trim().toLowerCase() === creds.user.toLowerCase() && pass === creds.pass) {
      setIsAdminAuthenticated(true);
      try {
        sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
      } catch (e) {}
      return true;
    }
    return false;
  };

  const loginWithFirebase = async (email: string, pass: string): Promise<boolean> => {
    try {
      const result = await signInWithEmailAndPassword(auth, email.trim(), pass);
      if (result.user) {
        setIsAdminAuthenticated(true);
        try {
          sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
        } catch (e) {}
        return true;
      }
    } catch (e) {
      console.error('Firebase email login error:', e);
    }
    return false;
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        setIsAdminAuthenticated(true);
        try {
          sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
        } catch (e) {}
        return true;
      }
    } catch (e) {
      console.error('Firebase Google login error:', e);
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      signOut(auth);
    } catch (e) {}
  };

  const updateAdminCredentials = (newUsername: string, newPassword: string) => {
    const updated = { user: newUsername.trim(), pass: newPassword };
    setCreds(updated);
    try {
      localStorage.setItem(CREDS_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {}
  };

  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.newsArticles && Array.isArray(parsed.newsArticles)) {
          return parsed.newsArticles;
        }
      }
    } catch (e) {}
    return [];
  });

  const [squadPlayers, setSquadPlayers] = useState<Player[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.squadPlayers && Array.isArray(parsed.squadPlayers)) {
          return parsed.squadPlayers;
        }
      }
    } catch (e) {}
    return [];
  });

  const [matchHistory, setMatchHistory] = useState<Match[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.matchHistory && Array.isArray(parsed.matchHistory)) {
          return parsed.matchHistory;
        }
      }
    } catch (e) {}
    return [];
  });

  const [storeProducts, setStoreProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.storeProducts && Array.isArray(parsed.storeProducts)) {
          return parsed.storeProducts;
        }
      }
    } catch (e) {}
    return [];
  });

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.galleryItems && Array.isArray(parsed.galleryItems)) {
          return parsed.galleryItems;
        }
      }
    } catch (e) {}
    return [];
  });

  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.timelineEvents && Array.isArray(parsed.timelineEvents)) {
          return parsed.timelineEvents;
        }
      }
    } catch (e) {}
    return [];
  });

  const [trophies, setTrophies] = useState<Trophy[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.trophies && Array.isArray(parsed.trophies)) {
          return parsed.trophies;
        }
      }
    } catch (e) {}
    return [];
  });

  const [athleteApplications, setAthleteApplications] = useState<AthleteApplication[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.athleteApplications && Array.isArray(parsed.athleteApplications)) {
          return parsed.athleteApplications;
        }
      }
    } catch (e) {}
    return [];
  });

  const [championships, setChampionships] = useState<Championship[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.championships && Array.isArray(parsed.championships)) {
          return parsed.championships;
        }
      }
    } catch (e) {}
    return [];
  });

  const [heroConfig, setHeroConfig] = useState<HeroConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: StoredData = JSON.parse(saved);
        if (parsed.heroConfig) {
          return { ...DEFAULT_HERO_CONFIG, ...parsed.heroConfig };
        }
      }
    } catch (e) {}
    return DEFAULT_HERO_CONFIG;
  });

  // Listen to Firestore Hero Config
  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'settings', 'hero'),
      (docSnap) => {
        if (docSnap.exists()) {
          setHeroConfig({ ...DEFAULT_HERO_CONFIG, ...(docSnap.data() as HeroConfig) });
        }
      },
      (error) => {
        console.error('Firestore hero config snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  const updateHeroConfig = (updated: Partial<HeroConfig>) => {
    setHeroConfig((prev) => {
      const next = { ...prev, ...updated };
      setDoc(doc(db, 'settings', 'hero'), next).catch((e) => console.error(e));
      return next;
    });
  };

  // Listen to Firestore News
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'news'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: NewsArticle[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as NewsArticle));
          setNewsArticles(items);
        }
      },
      (error) => {
        console.error('Firestore news snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Listen to Firestore Players
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'players'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: Player[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as Player));
          setSquadPlayers(items);
        }
      },
      (error) => {
        console.error('Firestore players snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Listen to Firestore Matches
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'matches'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: Match[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as Match));
          setMatchHistory(items);
        }
      },
      (error) => {
        console.error('Firestore matches snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Listen to Firestore Products
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'products'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: Product[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as Product));
          setStoreProducts(items);
        }
      },
      (error) => {
        console.error('Firestore products snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Listen to Firestore Gallery (Mural de Memórias)
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'gallery'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: GalleryItem[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as GalleryItem));
          setGalleryItems(items);
        }
      },
      (error) => {
        console.error('Firestore gallery snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Listen to Firestore Timeline
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'timeline'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: TimelineEvent[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as TimelineEvent));
          setTimelineEvents(items);
        }
      },
      (error) => {
        console.error('Firestore timeline snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Listen to Firestore Trophies
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'trophies'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: Trophy[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as Trophy));
          setTrophies(items);
        }
      },
      (error) => {
        console.error('Firestore trophies snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Listen to Firestore Athlete Applications
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'athlete_applications'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: AthleteApplication[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as AthleteApplication));
          // Newest first
          items.sort((a, b) => b.id.localeCompare(a.id));
          setAthleteApplications(items);
        }
      },
      (error) => {
        console.error('Firestore athlete_applications snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Listen to Firestore Championships
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'championships'),
      async (snapshot) => {
        if (!snapshot.empty) {
          const items: Championship[] = [];
          snapshot.forEach((docSnap) => items.push(docSnap.data() as Championship));
          setChampionships(items);
        }
      },
      (error) => {
        console.error('Firestore championships snapshot error:', error);
      }
    );
    return () => unsub();
  }, []);

  // Automatically save to localStorage whenever any state changes
  useEffect(() => {
    try {
      const payload: StoredData = {
        newsArticles,
        squadPlayers,
        matchHistory,
        storeProducts,
        galleryItems,
        timelineEvents,
        trophies,
        athleteApplications,
        championships,
        heroConfig,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }, [newsArticles, squadPlayers, matchHistory, storeProducts, galleryItems, timelineEvents, trophies, athleteApplications, championships, heroConfig]);

  // News Handlers
  const addNews = (article: Omit<NewsArticle, 'id'>) => {
    const newId = `news-${Date.now()}`;
    const newItem = { ...article, id: newId };
    setNewsArticles((prev) => [newItem, ...prev]);
    setDoc(doc(db, 'news', newId), newItem).catch((e) => console.error(e));
  };

  const updateNews = (id: string, updated: Partial<NewsArticle>) => {
    setNewsArticles((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    updateDoc(doc(db, 'news', id), updated).catch((e) => console.error(e));
  };

  const deleteNews = (id: string) => {
    setNewsArticles((prev) => prev.filter((item) => item.id !== id));
    deleteDoc(doc(db, 'news', id)).catch((e) => console.error(e));
  };

  // Player Handlers
  const addPlayer = (player: Omit<Player, 'id'>) => {
    const newId = `player-${Date.now()}`;
    const newItem = { ...player, id: newId };
    setSquadPlayers((prev) => [...prev, newItem]);
    setDoc(doc(db, 'players', newId), newItem).catch((e) => console.error(e));
  };

  const updatePlayer = (id: string, updated: Partial<Player>) => {
    setSquadPlayers((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    updateDoc(doc(db, 'players', id), updated).catch((e) => console.error(e));
  };

  const deletePlayer = (id: string) => {
    setSquadPlayers((prev) => prev.filter((item) => item.id !== id));
    deleteDoc(doc(db, 'players', id)).catch((e) => console.error(e));
  };

  // Match Handlers
  const addMatch = (match: Omit<Match, 'id'>) => {
    const newId = `match-${Date.now()}`;
    const newItem = { ...match, id: newId };
    setMatchHistory((prev) => [newItem, ...prev]);
    setDoc(doc(db, 'matches', newId), newItem).catch((e) => console.error(e));
  };

  const updateMatch = (id: string, updated: Partial<Match>) => {
    setMatchHistory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    updateDoc(doc(db, 'matches', id), updated).catch((e) => console.error(e));
  };

  const deleteMatch = (id: string) => {
    setMatchHistory((prev) => prev.filter((item) => item.id !== id));
    deleteDoc(doc(db, 'matches', id)).catch((e) => console.error(e));
  };

  // Product Handlers
  const addProduct = (product: Omit<Product, 'id'>) => {
    const newId = `product-${Date.now()}`;
    const newItem = { ...product, id: newId };
    setStoreProducts((prev) => [...prev, newItem]);
    setDoc(doc(db, 'products', newId), newItem).catch((e) => console.error(e));
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setStoreProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    updateDoc(doc(db, 'products', id), updated).catch((e) => console.error(e));
  };

  const deleteProduct = (id: string) => {
    setStoreProducts((prev) => prev.filter((item) => item.id !== id));
    deleteDoc(doc(db, 'products', id)).catch((e) => console.error(e));
  };

  // Gallery Handlers (Mural de Memórias & Fotos)
  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newId = `gal-${Date.now()}`;
    const newItem = { ...item, id: newId };
    setGalleryItems((prev) => [newItem, ...prev]);
    setDoc(doc(db, 'gallery', newId), newItem).catch((e) => console.error(e));
  };

  const updateGalleryItem = (id: string, updated: Partial<GalleryItem>) => {
    setGalleryItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    updateDoc(doc(db, 'gallery', id), updated).catch((e) => console.error(e));
  };

  const deleteGalleryItem = (id: string) => {
    setGalleryItems((prev) => prev.filter((item) => item.id !== id));
    deleteDoc(doc(db, 'gallery', id)).catch((e) => console.error(e));
  };

  // Timeline Handlers
  const addTimelineEvent = (event: Omit<TimelineEvent, 'id'>) => {
    const newId = `time-${Date.now()}`;
    const newItem = { ...event, id: newId };
    setTimelineEvents((prev) => [...prev, newItem]);
    setDoc(doc(db, 'timeline', newId), newItem).catch((e) => console.error(e));
  };

  const updateTimelineEvent = (id: string, updated: Partial<TimelineEvent>) => {
    setTimelineEvents((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    updateDoc(doc(db, 'timeline', id), updated).catch((e) => console.error(e));
  };

  const deleteTimelineEvent = (id: string) => {
    setTimelineEvents((prev) => prev.filter((item) => item.id !== id));
    deleteDoc(doc(db, 'timeline', id)).catch((e) => console.error(e));
  };

  // Trophy Handlers
  const addTrophy = (trophy: Omit<Trophy, 'id'>) => {
    const newId = `tr-${Date.now()}`;
    const newItem = { ...trophy, id: newId };
    setTrophies((prev) => [...prev, newItem]);
    setDoc(doc(db, 'trophies', newId), newItem).catch((e) => console.error(e));
  };

  const updateTrophy = (id: string, updated: Partial<Trophy>) => {
    setTrophies((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    updateDoc(doc(db, 'trophies', id), updated).catch((e) => console.error(e));
  };

  const deleteTrophy = (id: string) => {
    setTrophies((prev) => prev.filter((item) => item.id !== id));
    deleteDoc(doc(db, 'trophies', id)).catch((e) => console.error(e));
  };

  // Championship Handlers
  const addChampionship = (champ: Omit<Championship, 'id'>) => {
    const newId = `champ-${Date.now()}`;
    const newItem = { ...champ, id: newId };
    setChampionships((prev) => [...prev, newItem]);
    setDoc(doc(db, 'championships', newId), newItem).catch((e) => console.error(e));
  };

  const updateChampionship = (id: string, updated: Partial<Championship>) => {
    setChampionships((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    updateDoc(doc(db, 'championships', id), updated).catch((e) => console.error(e));
  };

  const deleteChampionship = (id: string) => {
    setChampionships((prev) => prev.filter((item) => item.id !== id));
    deleteDoc(doc(db, 'championships', id)).catch((e) => console.error(e));
  };

  // Athlete Application Handlers
  const submitAthleteApplication = async (
    data: Omit<AthleteApplication, 'id' | 'status' | 'submittedAt'>
  ): Promise<string> => {
    const newId = `app-${Date.now()}`;
    const now = new Date();
    const formattedDate = `${now.toLocaleDateString('pt-BR')} às ${now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    })}`;

    const newApp: AthleteApplication = {
      ...data,
      id: newId,
      status: 'PENDING',
      submittedAt: formattedDate,
    };

    setAthleteApplications((prev) => [newApp, ...prev]);
    try {
      await setDoc(doc(db, 'athlete_applications', newId), newApp);
    } catch (e) {
      console.error('Error saving athlete application to Firestore:', e);
    }
    return newId;
  };

  const updateAthleteApplication = async (
    id: string,
    updated: Partial<AthleteApplication>
  ): Promise<void> => {
    setAthleteApplications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    try {
      await updateDoc(doc(db, 'athlete_applications', id), updated);
    } catch (e) {
      console.error('Error updating athlete application in Firestore:', e);
    }
  };

  const approveAthleteApplication = async (
    id: string,
    playerOverrides?: Partial<Player>
  ): Promise<void> => {
    const targetApp = athleteApplications.find((a) => a.id === id);
    if (!targetApp) return;

    // 1. Update application status
    const updatedStatus: Partial<AthleteApplication> = {
      status: 'APPROVED',
      adminNotes: targetApp.adminNotes
        ? `${targetApp.adminNotes} (Aprovado em ${new Date().toLocaleDateString('pt-BR')})`
        : `Aprovado pela diretoria em ${new Date().toLocaleDateString('pt-BR')}`,
    };
    await updateAthleteApplication(id, updatedStatus);

    // 2. Automatically create player in Squad
    const newPlayerId = `player-${Date.now()}`;
    const positionMap: Record<string, Player['position']> = {
      Goleiro: 'Goleiro',
      Defensor: 'Defensor',
      'Meio-Campo': 'Meio-Campo',
      Atacante: 'Atacante',
    };

    const newPlayer: Player = {
      id: newPlayerId,
      name: targetApp.fullName,
      nickname: targetApp.nickname || targetApp.fullName.split(' ')[0],
      number: playerOverrides?.number ?? (targetApp.preferredNumber || 99),
      position: playerOverrides?.position ?? (positionMap[targetApp.position] || 'Meio-Campo'),
      age: Number(targetApp.age) || 38,
      joinedYear: new Date().getFullYear(),
      matches: playerOverrides?.matches ?? 0,
      goals: playerOverrides?.goals ?? 0,
      assists: playerOverrides?.assists ?? 0,
      photoUrl:
        playerOverrides?.photoUrl ||
        targetApp.photoUrl ||
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
      bio:
        playerOverrides?.bio ||
        targetApp.experience ||
        `Novo atleta integrado ao Old Boys FC em ${new Date().toLocaleDateString('pt-BR')}.`,
      favoriteLeg: (targetApp.preferredFoot as Player['favoriteLeg']) || 'Destro',
      radarStats: playerOverrides?.radarStats || {
        speed: 80,
        passing: 82,
        shooting: 78,
        defense: 75,
        dribbling: 80,
        stamina: 80,
      },
    };

    setSquadPlayers((prev) => [...prev, newPlayer]);
    try {
      await setDoc(doc(db, 'players', newPlayerId), newPlayer);
    } catch (e) {
      console.error('Error adding approved player to Firestore:', e);
    }
  };

  const rejectAthleteApplication = async (
    id: string,
    adminNotes?: string
  ): Promise<void> => {
    await updateAthleteApplication(id, {
      status: 'REJECTED',
      adminNotes: adminNotes || `Inscrição não aprovada no momento (${new Date().toLocaleDateString('pt-BR')}).`,
    });
  };

  const deleteAthleteApplication = async (id: string): Promise<void> => {
    setAthleteApplications((prev) => prev.filter((item) => item.id !== id));
    try {
      await deleteDoc(doc(db, 'athlete_applications', id));
    } catch (e) {
      console.error('Error deleting athlete application from Firestore:', e);
    }
  };

  // Reset to original data
  const resetToDefaults = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    } catch (e) {}
  };

  const exportDataJSON = () => {
    const data: StoredData = {
      newsArticles,
      squadPlayers,
      matchHistory,
      storeProducts,
      galleryItems,
      timelineEvents,
      trophies,
      athleteApplications,
      championships,
      heroConfig,
    };
    return JSON.stringify(data, null, 2);
  };

  const importDataJSON = (jsonString: string): boolean => {
    try {
      const parsed: StoredData = JSON.parse(jsonString);
      if (
        Array.isArray(parsed.newsArticles) &&
        Array.isArray(parsed.squadPlayers) &&
        Array.isArray(parsed.matchHistory) &&
        Array.isArray(parsed.storeProducts)
      ) {
        setNewsArticles(parsed.newsArticles);
        setSquadPlayers(parsed.squadPlayers);
        setMatchHistory(parsed.matchHistory);
        setStoreProducts(parsed.storeProducts);
        if (Array.isArray(parsed.galleryItems)) {
          setGalleryItems(parsed.galleryItems);
          parsed.galleryItems.forEach((item) => setDoc(doc(db, 'gallery', item.id), item).catch(() => {}));
        }
        if (Array.isArray(parsed.timelineEvents)) {
          setTimelineEvents(parsed.timelineEvents);
          parsed.timelineEvents.forEach((item) => setDoc(doc(db, 'timeline', item.id), item).catch(() => {}));
        }
        if (Array.isArray(parsed.trophies)) {
          setTrophies(parsed.trophies);
          parsed.trophies.forEach((item) => setDoc(doc(db, 'trophies', item.id), item).catch(() => {}));
        }
        if (Array.isArray(parsed.athleteApplications)) {
          setAthleteApplications(parsed.athleteApplications);
          parsed.athleteApplications.forEach((item) => setDoc(doc(db, 'athlete_applications', item.id), item).catch(() => {}));
        }
        if (Array.isArray(parsed.championships)) {
          setChampionships(parsed.championships);
          parsed.championships.forEach((item) => setDoc(doc(db, 'championships', item.id), item).catch(() => {}));
        }
        if (parsed.heroConfig) {
          setHeroConfig(parsed.heroConfig);
          setDoc(doc(db, 'settings', 'hero'), parsed.heroConfig).catch(() => {});
        }
        parsed.newsArticles.forEach((item) => setDoc(doc(db, 'news', item.id), item).catch(() => {}));
        parsed.squadPlayers.forEach((item) => setDoc(doc(db, 'players', item.id), item).catch(() => {}));
        parsed.matchHistory.forEach((item) => setDoc(doc(db, 'matches', item.id), item).catch(() => {}));
        parsed.storeProducts.forEach((item) => setDoc(doc(db, 'products', item.id), item).catch(() => {}));
        return true;
      }
      return false;
    } catch (e) {
      console.error('Failed to parse imported JSON:', e);
      return false;
    }
  };

  return (
    <ClubDataContext.Provider
      value={{
        newsArticles,
        squadPlayers,
        matchHistory,
        storeProducts,
        galleryItems,
        timelineEvents,
        trophies,
        athleteApplications,
        championships,
        heroConfig,
        updateHeroConfig,
        addNews,
        updateNews,
        deleteNews,
        addPlayer,
        updatePlayer,
        deletePlayer,
        addMatch,
        updateMatch,
        deleteMatch,
        addProduct,
        updateProduct,
        deleteProduct,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        addTimelineEvent,
        updateTimelineEvent,
        deleteTimelineEvent,
        addTrophy,
        updateTrophy,
        deleteTrophy,
        addChampionship,
        updateChampionship,
        deleteChampionship,
        submitAthleteApplication,
        updateAthleteApplication,
        approveAthleteApplication,
        rejectAthleteApplication,
        deleteAthleteApplication,
        resetToDefaults,
        exportDataJSON,
        importDataJSON,
        isAdminAuthenticated,
        adminUsername: firebaseUser?.email || creds.user,
        loginAdmin,
        loginWithFirebase,
        loginWithGoogle,
        logoutAdmin,
        updateAdminCredentials,
      }}
    >
      {children}
    </ClubDataContext.Provider>
  );
};

export const useClubData = () => {
  const context = useContext(ClubDataContext);
  if (!context) {
    throw new Error('useClubData must be used within a ClubDataProvider');
  }
  return context;
};

