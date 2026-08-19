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
} from '../types';
import {
  NEWS_ARTICLES as DEFAULT_NEWS,
  SQUAD_PLAYERS as DEFAULT_PLAYERS,
  MATCH_HISTORY as DEFAULT_MATCHES,
  STORE_PRODUCTS as DEFAULT_PRODUCTS,
  GALLERY_ITEMS as DEFAULT_GALLERY,
  CLUB_IMAGES,
} from '../data/mockData';

const DEFAULT_HERO_CONFIG: HeroConfig = {
  badgeText: 'O Maior Clube de Futebol Veterano do Estado',
  titleLine1: 'OLDBOYS FC:',
  titleLine2: 'A PAIXÃO NÃO ENVELHECE!',
  description: 'A tradição, o respeito e a pura raça do futebol de veteranos. Desde 17/12/2017 unindo amizade, conquistas inesquecíveis e futebol de altíssimo nível.',
  heroImageUrl: CLUB_IMAGES.hero,
  crestUrl: CLUB_IMAGES.crest,
  foundedText: 'Fundado em 2005',
  featuredMatchHighlight: '3 Gols do artilheiro Roberto "Canhota"',
};

interface ClubDataContextType {
  newsArticles: NewsArticle[];
  squadPlayers: Player[];
  matchHistory: Match[];
  storeProducts: Product[];
  galleryItems: GalleryItem[];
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
    return DEFAULT_NEWS;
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
    return DEFAULT_PLAYERS;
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
    return DEFAULT_MATCHES;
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
    return DEFAULT_PRODUCTS;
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
    return DEFAULT_GALLERY;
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
        } else {
          setDoc(doc(db, 'settings', 'hero'), DEFAULT_HERO_CONFIG).catch(() => {});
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
        if (snapshot.empty) {
          // Seed initial news to Firestore
          DEFAULT_NEWS.forEach(async (item) => {
            try {
              await setDoc(doc(db, 'news', item.id), item);
            } catch (err) {}
          });
        } else {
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
        if (snapshot.empty) {
          DEFAULT_PLAYERS.forEach(async (item) => {
            try {
              await setDoc(doc(db, 'players', item.id), item);
            } catch (err) {}
          });
        } else {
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
        if (snapshot.empty) {
          DEFAULT_MATCHES.forEach(async (item) => {
            try {
              await setDoc(doc(db, 'matches', item.id), item);
            } catch (err) {}
          });
        } else {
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
        if (snapshot.empty) {
          DEFAULT_PRODUCTS.forEach(async (item) => {
            try {
              await setDoc(doc(db, 'products', item.id), item);
            } catch (err) {}
          });
        } else {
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
        if (snapshot.empty) {
          DEFAULT_GALLERY.forEach(async (item) => {
            try {
              await setDoc(doc(db, 'gallery', item.id), item);
            } catch (err) {}
          });
        } else {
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

  // Automatically save to localStorage whenever any state changes
  useEffect(() => {
    try {
      const payload: StoredData = {
        newsArticles,
        squadPlayers,
        matchHistory,
        storeProducts,
        galleryItems,
        heroConfig,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }, [newsArticles, squadPlayers, matchHistory, storeProducts, galleryItems, heroConfig]);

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

  // Reset to original data
  const resetToDefaults = () => {
    setNewsArticles(DEFAULT_NEWS);
    setSquadPlayers(DEFAULT_PLAYERS);
    setMatchHistory(DEFAULT_MATCHES);
    setStoreProducts(DEFAULT_PRODUCTS);
    setGalleryItems(DEFAULT_GALLERY);
    setHeroConfig(DEFAULT_HERO_CONFIG);
    DEFAULT_NEWS.forEach((item) => setDoc(doc(db, 'news', item.id), item).catch(() => {}));
    DEFAULT_PLAYERS.forEach((item) => setDoc(doc(db, 'players', item.id), item).catch(() => {}));
    DEFAULT_MATCHES.forEach((item) => setDoc(doc(db, 'matches', item.id), item).catch(() => {}));
    DEFAULT_PRODUCTS.forEach((item) => setDoc(doc(db, 'products', item.id), item).catch(() => {}));
    DEFAULT_GALLERY.forEach((item) => setDoc(doc(db, 'gallery', item.id), item).catch(() => {}));
    setDoc(doc(db, 'settings', 'hero'), DEFAULT_HERO_CONFIG).catch(() => {});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  };

  const exportDataJSON = () => {
    const data: StoredData = {
      newsArticles,
      squadPlayers,
      matchHistory,
      storeProducts,
      galleryItems,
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

