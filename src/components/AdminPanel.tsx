import React, { useState } from 'react';
import {
  Shield,
  Newspaper,
  Users,
  Trophy,
  ShoppingBag,
  Settings,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  ArrowLeft,
  Check,
  RefreshCw,
  Copy,
  AlertTriangle,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  DollarSign,
  Tag,
  Layout,
  Star,
  Filter,
  Image as ImageIcon,
  UserCheck,
  UserX,
  UserPlus,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Eye,
  Search,
} from 'lucide-react';
import { useClubData } from '../context/ClubDataContext';
import { NewsArticle, Player, Match, Product, HeroConfig, GalleryItem, TimelineEvent, Trophy as TrophyItem, AthleteApplication } from '../types';
import { CLUB_IMAGES } from '../data/mockData';
import { ImageUploadField } from './ImageUploadField';
import { AdminChampionshipsTab } from './AdminChampionshipsTab';

interface AdminPanelProps {
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const {
    newsArticles,
    squadPlayers,
    matchHistory,
    storeProducts,
    galleryItems,
    timelineEvents,
    trophies,
    athleteApplications,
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
    submitAthleteApplication,
    updateAthleteApplication,
    approveAthleteApplication,
    rejectAthleteApplication,
    deleteAthleteApplication,
    resetToDefaults,
    exportDataJSON,
    importDataJSON,
    isAdminAuthenticated,
    adminUsername,
    loginAdmin,
    loginWithFirebase,
    loginWithGoogle,
    logoutAdmin,
  } = useClubData();

  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    const successLocal = loginAdmin(loginUser, loginPass);
    if (successLocal) {
      setIsLoggingIn(false);
      return;
    }
    if (loginUser.includes('@') && loginWithFirebase) {
      const successFb = await loginWithFirebase(loginUser, loginPass);
      if (successFb) {
        setIsLoggingIn(false);
        return;
      }
    }
    setIsLoggingIn(false);
    setLoginError('Usuário ou senha incorretos. Tente admin / oldboys2017');
  };

  const handleGoogleLogin = async () => {
    setLoginError('');
    setIsLoggingIn(true);
    if (loginWithGoogle) {
      const success = await loginWithGoogle();
      if (!success) {
        setLoginError('Falha ao autenticar com Google Firebase.');
      }
    }
    setIsLoggingIn(false);
  };

  const [activeTab, setActiveTab] = useState<'hero' | 'news' | 'squad' | 'applications' | 'matches' | 'championships' | 'store' | 'gallery' | 'timeline' | 'trophies' | 'config'>('hero');

  // Athlete Applications State
  const [appFilter, setAppFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('ALL');
  const [appSearch, setAppSearch] = useState('');
  const [selectedAppDetail, setSelectedAppDetail] = useState<AthleteApplication | null>(null);
  const [approvingApp, setApprovingApp] = useState<AthleteApplication | null>(null);
  const [approveOverrides, setApproveOverrides] = useState<{
    number: number;
    position: Player['position'];
    bio: string;
  }>({
    number: 10,
    position: 'Meio-Campo',
    bio: '',
  });
  const [rejectingApp, setRejectingApp] = useState<AthleteApplication | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const [heroForm, setHeroForm] = useState<HeroConfig>(heroConfig);

  React.useEffect(() => {
    if (heroConfig) {
      setHeroForm(heroConfig);
    }
  }, [heroConfig]);

  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    updateHeroConfig(heroForm);
    showStatus('Configurações da Capa (Hero) salvas com sucesso!');
  };


  // Modals & Forms State
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null);
  const [isCreatingNews, setIsCreatingNews] = useState(false);

  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [isCreatingPlayer, setIsCreatingPlayer] = useState(false);

  const [editingMatch, setEditingMatch] = useState<Match | null>(null);
  const [isCreatingMatch, setIsCreatingMatch] = useState(false);

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);

  const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);
  const [isCreatingGalleryItem, setIsCreatingGalleryItem] = useState(false);
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState<string>('all');

  const [galleryForm, setGalleryForm] = useState<{
    title: string;
    category: GalleryItem['category'];
    date: string;
    imageUrl: string;
    description: string;
    featured: boolean;
  }>({
    title: '',
    category: 'Jogos',
    date: new Date().toLocaleDateString('pt-BR'),
    imageUrl: CLUB_IMAGES.hero,
    description: '',
    featured: false,
  });

  const openCreateGalleryItem = () => {
    setGalleryForm({
      title: '',
      category: 'Jogos',
      date: new Date().toLocaleDateString('pt-BR'),
      imageUrl: CLUB_IMAGES.hero,
      description: '',
      featured: false,
    });
    setIsCreatingGalleryItem(true);
  };

  const openEditGalleryItem = (item: GalleryItem) => {
    setEditingGalleryItem(item);
    setGalleryForm({
      title: item.title,
      category: item.category,
      date: item.date || '',
      imageUrl: item.imageUrl,
      description: item.description || '',
      featured: item.featured || false,
    });
  };

  const handleSaveGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title || !galleryForm.imageUrl) return;

    const payload = {
      title: galleryForm.title,
      category: galleryForm.category,
      date: galleryForm.date,
      imageUrl: galleryForm.imageUrl,
      description: galleryForm.description,
      featured: galleryForm.featured,
    };

    if (isCreatingGalleryItem) {
      addGalleryItem(payload);
      showStatus('Foto adicionada ao Mural de Memórias!');
      setIsCreatingGalleryItem(false);
    } else if (editingGalleryItem) {
      updateGalleryItem(editingGalleryItem.id, payload);
      showStatus('Foto atualizada no Mural de Memórias!');
      setEditingGalleryItem(null);
    }
  };

  // Timeline State & Handlers
  const [editingTimelineEvent, setEditingTimelineEvent] = useState<TimelineEvent | null>(null);
  const [isCreatingTimelineEvent, setIsCreatingTimelineEvent] = useState(false);
  const [timelineForm, setTimelineForm] = useState<{
    year: string;
    title: string;
    description: string;
    imageUrl: string;
  }>({
    year: '',
    title: '',
    description: '',
    imageUrl: '',
  });

  const openCreateTimelineEvent = () => {
    setTimelineForm({
      year: new Date().getFullYear().toString(),
      title: '',
      description: '',
      imageUrl: '',
    });
    setIsCreatingTimelineEvent(true);
  };

  const openEditTimelineEvent = (item: TimelineEvent) => {
    setEditingTimelineEvent(item);
    setTimelineForm({
      year: item.year,
      title: item.title,
      description: item.description,
      imageUrl: item.imageUrl || '',
    });
  };

  const handleSaveTimelineEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!timelineForm.year || !timelineForm.title) {
      alert('Ano e Título são obrigatórios!');
      return;
    }
    const payload = {
      year: timelineForm.year,
      title: timelineForm.title,
      description: timelineForm.description,
      imageUrl: timelineForm.imageUrl || undefined,
    };
    if (isCreatingTimelineEvent) {
      addTimelineEvent(payload);
      showStatus('Evento adicionado à Linha do Tempo!');
      setIsCreatingTimelineEvent(false);
    } else if (editingTimelineEvent) {
      updateTimelineEvent(editingTimelineEvent.id, payload);
      showStatus('Evento da Linha do Tempo atualizado!');
      setEditingTimelineEvent(null);
    }
  };

  // Trophy State & Handlers
  const [editingTrophy, setEditingTrophy] = useState<TrophyItem | null>(null);
  const [isCreatingTrophy, setIsCreatingTrophy] = useState(false);
  const [trophyForm, setTrophyForm] = useState<{
    year: string;
    title: string;
    category: string;
    description: string;
    iconName: string;
  }>({
    year: '',
    title: '',
    category: 'Campeonato',
    description: '',
    iconName: 'Trophy',
  });

  const openCreateTrophy = () => {
    setTrophyForm({
      year: new Date().getFullYear().toString(),
      title: '',
      category: 'Campeonato Oficial',
      description: '',
      iconName: 'Trophy',
    });
    setIsCreatingTrophy(true);
  };

  const openEditTrophy = (item: TrophyItem) => {
    setEditingTrophy(item);
    setTrophyForm({
      year: item.year,
      title: item.title,
      category: item.category,
      description: item.description,
      iconName: item.iconName || 'Trophy',
    });
  };

  const handleSaveTrophy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trophyForm.title || !trophyForm.year) {
      alert('Título e Ano do troféu são obrigatórios!');
      return;
    }
    const payload = {
      year: trophyForm.year,
      title: trophyForm.title,
      category: trophyForm.category,
      description: trophyForm.description,
      iconName: trophyForm.iconName,
    };
    if (isCreatingTrophy) {
      addTrophy(payload);
      showStatus('Troféu/Conquista adicionada com sucesso!');
      setIsCreatingTrophy(false);
    } else if (editingTrophy) {
      updateTrophy(editingTrophy.id, payload);
      showStatus('Troféu/Conquista atualizada com sucesso!');
      setEditingTrophy(null);
    }
  };

  // Backup state
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const showStatus = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3500);
  };

  // ----------------------------------------------------
  // NEWS FORM STATE & HANDLERS
  // ----------------------------------------------------
  const [newsForm, setNewsForm] = useState<{
    title: string;
    category: 'Jogos' | 'Elenco' | 'Clube' | 'Eventos';
    date: string;
    author: string;
    imageUrl: string;
    summary: string;
    content: string;
    readTime: string;
    featured: boolean;
  }>({
    title: '',
    category: 'Clube',
    date: '31/07/2026',
    author: 'Diretoria Old Boys',
    imageUrl: CLUB_IMAGES.hero,
    summary: '',
    content: '',
    readTime: '3 min de leitura',
    featured: false,
  });

  const openCreateNews = () => {
    setNewsForm({
      title: '',
      category: 'Clube',
      date: new Date().toLocaleDateString('pt-BR'),
      author: 'Diretoria Old Boys',
      imageUrl: CLUB_IMAGES.hero,
      summary: '',
      content: '',
      readTime: '3 min de leitura',
      featured: false,
    });
    setIsCreatingNews(true);
  };

  const openEditNews = (article: NewsArticle) => {
    setEditingNews(article);
    setNewsForm({
      title: article.title,
      category: article.category,
      date: article.date,
      author: article.author,
      imageUrl: article.imageUrl,
      summary: article.summary,
      content: article.content,
      readTime: article.readTime || '3 min de leitura',
      featured: article.featured || false,
    });
  };

  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsForm.title || !newsForm.summary) return;

    if (isCreatingNews) {
      addNews({
        title: newsForm.title,
        category: newsForm.category,
        date: newsForm.date,
        author: newsForm.author,
        imageUrl: newsForm.imageUrl || CLUB_IMAGES.hero,
        summary: newsForm.summary,
        content: newsForm.content || newsForm.summary,
        readTime: newsForm.readTime || '3 min de leitura',
        featured: newsForm.featured,
      });
      showStatus('Notícia publicada com sucesso!');
      setIsCreatingNews(false);
    } else if (editingNews) {
      updateNews(editingNews.id, {
        title: newsForm.title,
        category: newsForm.category,
        date: newsForm.date,
        author: newsForm.author,
        imageUrl: newsForm.imageUrl || CLUB_IMAGES.hero,
        summary: newsForm.summary,
        content: newsForm.content || newsForm.summary,
        readTime: newsForm.readTime || '3 min de leitura',
        featured: newsForm.featured,
      });
      showStatus('Notícia atualizada!');
      setEditingNews(null);
    }
  };

  // ----------------------------------------------------
  // PLAYER FORM STATE & HANDLERS
  // ----------------------------------------------------
  const [playerForm, setPlayerForm] = useState<{
    name: string;
    number: number;
    position: 'Goleiro' | 'Defensor' | 'Meio-Campo' | 'Atacante' | 'Comissão Técnica' | 'Lenda';
    nickname: string;
    photoUrl: string;
    bio: string;
    goals: number;
    assists: number;
    matches: number;
    age: number;
    joinedYear: number;
    favoriteLeg: 'Destro' | 'Canhoto' | 'Ambidestro';
  }>({
    name: '',
    number: 10,
    position: 'Meio-Campo',
    nickname: '',
    photoUrl: CLUB_IMAGES.crest,
    bio: '',
    goals: 0,
    assists: 0,
    matches: 0,
    age: 38,
    joinedYear: 2017,
    favoriteLeg: 'Destro',
  });

  const openCreatePlayer = () => {
    setPlayerForm({
      name: '',
      number: 10,
      position: 'Meio-Campo',
      nickname: '',
      photoUrl: CLUB_IMAGES.crest,
      bio: '',
      goals: 0,
      assists: 0,
      matches: 0,
      age: 38,
      joinedYear: 2017,
      favoriteLeg: 'Destro',
    });
    setIsCreatingPlayer(true);
  };

  const openEditPlayer = (player: Player) => {
    setEditingPlayer(player);
    setPlayerForm({
      name: player.name,
      number: player.number,
      position: player.position,
      nickname: player.nickname || '',
      photoUrl: player.photoUrl,
      bio: player.bio || '',
      goals: player.goals || 0,
      assists: player.assists || 0,
      matches: player.matches || 0,
      age: player.age || 38,
      joinedYear: player.joinedYear || 2017,
      favoriteLeg: player.favoriteLeg || 'Destro',
    });
  };

  const handleSavePlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerForm.name) return;

    const payload = {
      name: playerForm.name,
      number: Number(playerForm.number),
      position: playerForm.position,
      nickname: playerForm.nickname || playerForm.name.split(' ')[0],
      photoUrl: playerForm.photoUrl || CLUB_IMAGES.crest,
      bio: playerForm.bio || `Atleta veterano do Old Boys FC fundado em 17/12/2017.`,
      matches: Number(playerForm.matches),
      goals: Number(playerForm.goals),
      assists: Number(playerForm.assists),
      age: Number(playerForm.age) || 38,
      joinedYear: Number(playerForm.joinedYear) || 2017,
      favoriteLeg: playerForm.favoriteLeg || 'Destro',
      radarStats: editingPlayer?.radarStats || {
        speed: 80,
        passing: 85,
        shooting: 82,
        defense: 75,
        dribbling: 80,
        stamina: 78,
      },
    };

    if (isCreatingPlayer) {
      addPlayer(payload);
      showStatus('Atleta cadastrado no elenco com sucesso!');
      setIsCreatingPlayer(false);
    } else if (editingPlayer) {
      updatePlayer(editingPlayer.id, payload);
      showStatus('Atleta atualizado com sucesso!');
      setEditingPlayer(null);
    }
  };

  // ----------------------------------------------------
  // MATCH FORM STATE & HANDLERS
  // ----------------------------------------------------
  const [matchFilterTab, setMatchFilterTab] = useState<'all' | 'upcoming' | 'finished'>('all');

  const [matchForm, setMatchForm] = useState<{
    competition: string;
    date: string;
    time: string;
    venue: string;
    homeName: string;
    homeScore: number;
    homeLogo: string;
    awayName: string;
    awayScore: number;
    awayLogo: string;
    status: 'UPCOMING' | 'FINISHED' | 'LIVE';
    summary: string;
    scorers: string;
  }>({
    competition: 'Copa dos Campeões Veteranos - Rodada 8',
    date: '15/08/2026',
    time: '15:00',
    venue: 'Estádio Municipal das Lendas (Campo Principal)',
    homeName: 'Oldboys FC',
    homeScore: 0,
    homeLogo: CLUB_IMAGES.crest,
    awayName: 'Real Master FC',
    awayScore: 0,
    awayLogo: 'https://api.dicebear.com/7.x/identicon/svg?seed=RealMaster',
    status: 'UPCOMING',
    summary: 'Próximo confronto decisivo pela liderança do campeonato.',
    scorers: '',
  });

  const openCreateUpcomingMatch = () => {
    setMatchForm({
      competition: 'Copa dos Campeões Veteranos - Rodada 8',
      date: '15/08/2026',
      time: '15:00',
      venue: 'Estádio Municipal das Lendas (Campo Principal)',
      homeName: 'Oldboys FC',
      homeScore: 0,
      homeLogo: CLUB_IMAGES.crest,
      awayName: 'Real Master FC',
      awayScore: 0,
      awayLogo: 'https://api.dicebear.com/7.x/identicon/svg?seed=RealMaster',
      status: 'UPCOMING',
      summary: 'Próximo grande confronto oficial de veteranos.',
      scorers: '',
    });
    setEditingMatch(null);
    setIsCreatingMatch(true);
  };

  const openCreateFinishedMatch = () => {
    setMatchForm({
      competition: 'Copa dos Campeões Veteranos',
      date: new Date().toLocaleDateString('pt-BR'),
      time: '15:30',
      venue: 'Estádio Municipal',
      homeName: 'Oldboys FC',
      homeScore: 3,
      homeLogo: CLUB_IMAGES.crest,
      awayName: 'FC União',
      awayScore: 1,
      awayLogo: 'https://api.dicebear.com/7.x/identicon/svg?seed=FCUniao',
      status: 'FINISHED',
      summary: 'Grande atuação do Oldboys FC com gols dos artilheiros.',
      scorers: 'Roberto (2x), Fernando (1x)',
    });
    setEditingMatch(null);
    setIsCreatingMatch(true);
  };

  const openCreateMatch = () => {
    openCreateUpcomingMatch();
  };

  const openEditMatch = (match: Match) => {
    setEditingMatch(match);
    setMatchForm({
      competition: match.competition,
      date: match.date,
      time: match.time || '15:00',
      venue: match.venue,
      homeName: match.homeTeam.name,
      homeScore: match.homeTeam.score ?? 0,
      homeLogo: match.homeTeam.logoUrl || CLUB_IMAGES.crest,
      awayName: match.awayTeam.name,
      awayScore: match.awayTeam.score ?? 0,
      awayLogo: match.awayTeam.logoUrl || 'https://api.dicebear.com/7.x/identicon/svg?seed=' + match.awayTeam.name,
      status: match.status,
      summary: match.summary || '',
      scorers: match.scorers?.join(', ') || '',
    });
  };

  const handleSaveMatch = (e: React.FormEvent) => {
    e.preventDefault();
    const scorersArr = matchForm.scorers
      ? matchForm.scorers.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    const isUpcoming = matchForm.status === 'UPCOMING';

    const payload = {
      competition: matchForm.competition,
      date: matchForm.date,
      time: matchForm.time || '15:00',
      venue: matchForm.venue,
      homeTeam: {
        name: matchForm.homeName,
        score: isUpcoming ? undefined : Number(matchForm.homeScore),
        logoUrl: matchForm.homeLogo || CLUB_IMAGES.crest,
      },
      awayTeam: {
        name: matchForm.awayName,
        score: isUpcoming ? undefined : Number(matchForm.awayScore),
        logoUrl: matchForm.awayLogo || 'https://api.dicebear.com/7.x/identicon/svg?seed=' + matchForm.awayName,
      },
      status: matchForm.status,
      summary: matchForm.summary,
      scorers: scorersArr,
    };

    if (isCreatingMatch) {
      addMatch(payload);
      showStatus(isUpcoming ? 'Próximo compromisso oficial agendado com sucesso!' : 'Resultado do jogo registrado com sucesso!');
      setIsCreatingMatch(false);
    } else if (editingMatch) {
      updateMatch(editingMatch.id, payload);
      showStatus('Compromisso / Jogo atualizado com sucesso!');
      setEditingMatch(null);
    }
  };

  // ----------------------------------------------------
  // PRODUCT FORM STATE & HANDLERS
  // ----------------------------------------------------
  const [productForm, setProductForm] = useState<{
    name: string;
    price: number;
    oldPrice?: number;
    category: 'Camisas' | 'Agasalhos' | 'Acessórios' | 'Retrô';
    imageUrl: string;
    description: string;
    sizes: string;
    inStock: boolean;
    isNew?: boolean;
    rating: number;
  }>({
    name: '',
    price: 149.9,
    oldPrice: undefined,
    category: 'Camisas',
    imageUrl: CLUB_IMAGES.jersey,
    description: '',
    sizes: 'P, M, G, GG, XG',
    inStock: true,
    isNew: true,
    rating: 5,
  });

  const openCreateProduct = () => {
    setProductForm({
      name: '',
      price: 149.9,
      oldPrice: undefined,
      category: 'Camisas',
      imageUrl: CLUB_IMAGES.jersey,
      description: 'Produto oficial Old Boys FC, alta durabilidade e conforto.',
      sizes: 'P, M, G, GG, XG',
      inStock: true,
      isNew: true,
      rating: 5,
    });
    setIsCreatingProduct(true);
  };

  const openEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      price: prod.price,
      oldPrice: prod.oldPrice,
      category: prod.category,
      imageUrl: prod.imageUrl,
      description: prod.description,
      sizes: prod.sizes.join(', '),
      inStock: prod.inStock,
      isNew: prod.isNew,
      rating: prod.rating || 5,
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name) return;

    const sizesArray = productForm.sizes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: productForm.name,
      price: Number(productForm.price),
      oldPrice: productForm.oldPrice ? Number(productForm.oldPrice) : undefined,
      category: productForm.category,
      imageUrl: productForm.imageUrl || CLUB_IMAGES.jersey,
      description: productForm.description,
      sizes: sizesArray.length ? sizesArray : ['M', 'G', 'GG'],
      inStock: productForm.inStock,
      isNew: productForm.isNew,
      rating: Number(productForm.rating) || 5,
    };

    if (isCreatingProduct) {
      addProduct(payload);
      showStatus('Produto adicionado à loja!');
      setIsCreatingProduct(false);
    } else if (editingProduct) {
      updateProduct(editingProduct.id, payload);
      showStatus('Produto atualizado na loja!');
      setEditingProduct(null);
    }
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050B14] text-slate-100 font-sans flex flex-col items-center justify-center p-4 selection:bg-amber-500 selection:text-slate-950">
        <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md">
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800/80 p-6 text-center relative">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-blue-600 to-amber-500 p-0.5 shadow-xl shadow-blue-500/20">
              <img
                src={CLUB_IMAGES.crest}
                alt="Escudo Old Boys FC"
                className="w-full h-full object-cover rounded-2xl bg-black"
              />
            </div>
            <span className="inline-block text-[10px] uppercase font-extrabold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/30 mb-1">
              Acesso Restrito • Diretoria
            </span>
            <h2 className="text-xl font-black text-white font-serif tracking-wide uppercase">
              Login Administrativo
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Gerenciamento Old Boys FC &amp; Banco de Dados Firebase
            </p>
          </div>

          {/* Form Body */}
          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
            {loginError && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                Usuário ou E-mail Firebase
              </label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Ex: admin ou seu@email.com"
                required
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                Senha
              </label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3 rounded-xl uppercase text-xs tracking-wider shadow-lg shadow-amber-500/20 transition-all disabled:opacity-50"
            >
              {isLoggingIn ? 'Autenticando...' : 'Acessar Painel'}
            </button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-slate-900 px-2 text-slate-500 font-bold">ou continue com</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoggingIn}
              className="w-full bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.3 8.9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 14s.6 4.6 1.6 6.6l3.7-2.8z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.3-6.7-5.2L1.6 16c1.9 3.8 5.8 6.4 10.4 6.4z"
                />
              </svg>
              <span>Entrar com Google Firebase</span>
            </button>

            {/* Hint Box */}
            <div className="mt-4 p-3 bg-blue-950/40 border border-blue-500/20 rounded-xl text-center">
              <p className="text-[11px] text-blue-300">
                <span className="font-bold">Acesso Direto (Padrão):</span><br />
                Usuário: <code className="bg-blue-900/60 text-amber-300 px-1.5 py-0.5 rounded font-mono">admin</code> | Senha: <code className="bg-blue-900/60 text-amber-300 px-1.5 py-0.5 rounded font-mono">oldboys2017</code>
              </p>
            </div>
          </form>

          {/* Footer Back Button */}
          <div className="p-4 bg-slate-950 border-t border-slate-800/80 flex justify-center">
            <button
              onClick={onClose}
              className="text-xs text-slate-400 hover:text-amber-400 font-bold flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-400" />
              <span>Voltar ao site oficial</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-100 font-sans flex flex-col">
      {/* Top Admin Header Bar */}
      <header className="bg-slate-950 border-b border-slate-800 sticky top-0 z-30 px-4 sm:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-amber-500 p-0.5 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <img
              src={CLUB_IMAGES.crest}
              alt="Escudo Old Boys FC"
              className="w-full h-full object-cover rounded-xl bg-black"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                Acesso Restrito • Administração
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline">
                Est. 17/12/2017
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-white font-serif uppercase tracking-wider">
              Painel de Administração <span className="text-blue-400">• Old Boys FC</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {statusMsg && (
            <div className="hidden sm:flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-lg animate-fadeIn">
              <Check className="w-4 h-4" />
              <span>{statusMsg}</span>
            </div>
          )}

          <div className="hidden md:flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs text-slate-300">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-bold text-white">{adminUsername || 'admin'}</span>
          </div>

          <button
            onClick={logoutAdmin}
            className="flex items-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50 text-red-300 hover:text-red-200 font-bold px-3 py-2 rounded-xl text-xs transition-all"
            title="Sair do painel de administração"
          >
            <span>Sair</span>
          </button>

          <button
            onClick={onClose}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-200 font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-md"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Voltar ao Site</span>
          </button>
        </div>
      </header>


      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Mobile/Floating alert status */}
        {statusMsg && (
          <div className="sm:hidden mb-4 flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold px-4 py-2.5 rounded-xl animate-fadeIn">
            <Check className="w-4 h-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-800 mb-8">
          <button
            onClick={() => setActiveTab('hero')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'hero'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span>Capa & Destaque Topo</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'news'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Notícias ({newsArticles.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('squad')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'squad'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Elenco ({squadPlayers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all relative ${
              activeTab === 'applications'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <UserPlus className="w-4 h-4 text-amber-400" />
            <span>Candidaturas & Atletas ({athleteApplications.length})</span>
            {athleteApplications.filter((a) => a.status === 'PENDING').length > 0 && (
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded-full shadow animate-pulse">
                {athleteApplications.filter((a) => a.status === 'PENDING').length} novo(s)
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('matches')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'matches'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Jogos ({matchHistory.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('championships')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'championships'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span>Campeonatos</span>
          </button>

          <button
            onClick={() => setActiveTab('store')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'store'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Loja ({storeProducts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'gallery'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Mural & Galeria ({galleryItems.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('timeline')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'timeline'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>Linha do Tempo ({timelineEvents.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('trophies')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'trophies'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Conquistas ({trophies.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('config')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'config'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 font-black'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Configurações & Backup</span>
          </button>
        </div>

        {/* ==========================================================
            TAB 0: CAPA & DESTAQUE (HERO)
           ========================================================== */}
        {activeTab === 'hero' && (
          <div className="space-y-8 max-w-4xl">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-black text-white font-serif flex items-center gap-2">
                    <Layout className="w-5 h-5 text-amber-400" />
                    <span>Editar Capa & Destaque Principal (Topo do Site)</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Altere fotos, títulos, escudo do clube e destaques do topo em tempo real. As fotos podem ser enviadas direto do seu dispositivo ou por URL!
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveHero} className="space-y-6">
                {/* Foto Principal da Capa */}
                <ImageUploadField
                  label="Foto Principal de Capa (Comemoração / Campo / Elenco)"
                  value={heroForm.heroImageUrl}
                  onChange={(url) => setHeroForm({ ...heroForm, heroImageUrl: url })}
                  aspectRatio="video"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Escudo / Logo do Clube */}
                  <ImageUploadField
                    label="Escudo do Clube (Badge Flutuante)"
                    value={heroForm.crestUrl}
                    onChange={(url) => setHeroForm({ ...heroForm, crestUrl: url })}
                    aspectRatio="square"
                  />

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Etiqueta / Badge Superior
                      </label>
                      <input
                        type="text"
                        value={heroForm.badgeText}
                        onChange={(e) => setHeroForm({ ...heroForm, badgeText: e.target.value })}
                        placeholder="Ex: O Maior Clube de Futebol Veterano do Estado"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Ano de Fundação / Texto no Escudo
                      </label>
                      <input
                        type="text"
                        value={heroForm.foundedText}
                        onChange={(e) => setHeroForm({ ...heroForm, foundedText: e.target.value })}
                        placeholder="Ex: Fundado em 2005"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Título Principal - Linha 1
                    </label>
                    <input
                      type="text"
                      value={heroForm.titleLine1}
                      onChange={(e) => setHeroForm({ ...heroForm, titleLine1: e.target.value })}
                      placeholder="Ex: OLDBOYS FC:"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Título Principal - Linha 2 (Destaque Dourado)
                    </label>
                    <input
                      type="text"
                      value={heroForm.titleLine2}
                      onChange={(e) => setHeroForm({ ...heroForm, titleLine2: e.target.value })}
                      placeholder="Ex: A PAIXÃO NÃO ENVELHECE!"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    Texto de Apresentação / Descrição
                  </label>
                  <textarea
                    rows={3}
                    value={heroForm.description}
                    onChange={(e) => setHeroForm({ ...heroForm, description: e.target.value })}
                    placeholder="A tradição, o respeito e a pura raça do futebol de veteranos..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl p-3 text-xs text-white"
                  />
                </div>

                {/* Seção Card de Resultado em Destaque */}
                <div className="p-4 sm:p-5 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2.5">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <h3 className="text-xs font-black uppercase text-amber-400 tracking-wider">
                      Card de Resultado em Destaque (Canto Inferior da Foto Principal)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Rótulo do Card
                      </label>
                      <input
                        type="text"
                        value={heroForm.featuredMatchLabel || ''}
                        onChange={(e) => setHeroForm({ ...heroForm, featuredMatchLabel: e.target.value })}
                        placeholder="Ex: ÚLTIMO RESULTADO"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Placar / Confronto Personalizado
                      </label>
                      <input
                        type="text"
                        value={heroForm.featuredMatchScore || ''}
                        onChange={(e) => setHeroForm({ ...heroForm, featuredMatchScore: e.target.value })}
                        placeholder="Ex: Oldboys FC 3 x 2 Fanaticos"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Descrição / Resumo do Resultado
                    </label>
                    <textarea
                      rows={2}
                      value={heroForm.featuredMatchHighlight || ''}
                      onChange={(e) => setHeroForm({ ...heroForm, featuredMatchHighlight: e.target.value })}
                      placeholder="Ex: Com duas grandes defesas de Viana e 3 cobranças seguras de Seedorf..."
                      className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl p-3 text-xs text-white"
                    />
                    <p className="text-[11px] text-slate-400 mt-1">
                      💡 *Se preenchidos, os textos acima serão exibidos no card da foto. Caso fiquem em branco, o sistema usará automaticamente a última partida finalizada cadastrada na aba "Jogos".
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-105"
                  >
                    <Check className="w-4 h-4" />
                    <span>Salvar Alterações da Capa</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ==========================================================
            TAB 1: NOTÍCIAS
           ========================================================== */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-white font-serif">Gerenciar Notícias & Atualizações</h2>
                <p className="text-xs text-slate-400">
                  Qualquer nova notícia cadastrada ou editada é atualizada automaticamente em tempo real no site.
                </p>
              </div>
              <button
                onClick={openCreateNews}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs uppercase flex items-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>Nova Notícia</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg hover:border-slate-700 transition-all"
                >
                  <div>
                    <div className="relative h-40 w-full overflow-hidden bg-slate-950">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover opacity-85"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-slate-950/90 border border-slate-700 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded-md">
                        {article.category}
                      </div>
                      {article.featured && (
                        <div className="absolute top-3 right-3 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                          Destaque
                        </div>
                      )}
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>{article.date}</span>
                        <span>{article.author}</span>
                      </div>
                      <h3 className="font-bold text-white text-sm line-clamp-2">{article.title}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2">{article.summary}</p>
                    </div>
                  </div>

                  <div className="p-4 pt-0 flex items-center justify-end gap-2 border-t border-slate-800/80 mt-2">
                    <button
                      onClick={() => openEditNews(article)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Excluir a notícia "${article.title}"?`)) {
                          deleteNews(article.id);
                          showStatus('Notícia removida!');
                        }
                      }}
                      className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================================
            TAB 2: ELENCO / PLAYERS
           ========================================================== */}
        {activeTab === 'squad' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-white font-serif">Gerenciar Elenco & Lendas</h2>
                <p className="text-xs text-slate-400">
                  Adicione, edite números, posições, gols, assistências ou remova jogadores do time de veteranos.
                </p>
              </div>
              <button
                onClick={openCreatePlayer}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs uppercase flex items-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>Novo Atleta</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {squadPlayers.map((player) => (
                <div
                  key={player.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                      <img
                        src={player.photoUrl}
                        alt={player.name}
                        className="w-full h-full object-cover object-top opacity-90"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-xs px-2 py-0.5 rounded">
                        #{player.number}
                      </div>
                      <div className="absolute top-3 right-3 bg-slate-950/90 border border-slate-700 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
                        {player.position}
                      </div>
                    </div>

                    <div className="p-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-extrabold text-white text-base truncate">{player.name}</h3>
                        <span className="shrink-0 text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          {player.age || 38} anos
                        </span>
                      </div>
                      <p className="text-xs text-amber-400 font-semibold">"{player.nickname}"</p>
                      <div className="grid grid-cols-3 gap-1 pt-2 border-t border-slate-800 text-center text-xs">
                        <div>
                          <span className="block text-[10px] text-slate-400 uppercase font-bold">Jogos</span>
                          <span className="font-bold text-white">{player.matches || 0}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-400 uppercase font-bold">Gols</span>
                          <span className="font-bold text-amber-400">{player.goals || 0}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-400 uppercase font-bold">Assist.</span>
                          <span className="font-bold text-white">{player.assists || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950/60 border-t border-slate-800 flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditPlayer(player)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Remover o atleta "${player.name}" (#${player.number})?`)) {
                          deletePlayer(player.id);
                          showStatus('Atleta removido!');
                        }
                      }}
                      className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================================
            TAB: CANDIDATURAS & ATLETAS / APPLICATIONS
           ========================================================== */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            {/* Header & Stats */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-white font-serif flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-amber-400" />
                  <span>Candidaturas & Inscrições de Atletas</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Gerencie os atletas que se cadastraram pelo site. Ao aprovar, o atleta é integrado imediatamente ao elenco oficial do clube!
                </p>
              </div>

              {/* Status Counters */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
                  <span className="text-slate-400">Total:</span>
                  <span className="font-black text-white">{athleteApplications.length}</span>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
                  <span className="text-amber-400 font-bold">Pendentes:</span>
                  <span className="font-black text-amber-400">
                    {athleteApplications.filter((a) => a.status === 'PENDING').length}
                  </span>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
                  <span className="text-green-400 font-bold">Aprovados:</span>
                  <span className="font-black text-green-400">
                    {athleteApplications.filter((a) => a.status === 'APPROVED').length}
                  </span>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
                  <span className="text-red-400 font-bold">Recusados:</span>
                  <span className="font-black text-red-400">
                    {athleteApplications.filter((a) => a.status === 'REJECTED').length}
                  </span>
                </div>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                <button
                  onClick={() => setAppFilter('ALL')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    appFilter === 'ALL'
                      ? 'bg-amber-500 text-slate-950 font-black'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  Todas ({athleteApplications.length})
                </button>
                <button
                  onClick={() => setAppFilter('PENDING')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    appFilter === 'PENDING'
                      ? 'bg-amber-500 text-slate-950 font-black'
                      : 'bg-slate-950 text-amber-400 hover:bg-slate-800 border border-amber-500/30'
                  }`}
                >
                  <span>Pendentes</span>
                  {athleteApplications.filter((a) => a.status === 'PENDING').length > 0 && (
                    <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                      {athleteApplications.filter((a) => a.status === 'PENDING').length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setAppFilter('APPROVED')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    appFilter === 'APPROVED'
                      ? 'bg-green-500 text-slate-950 font-black'
                      : 'bg-slate-950 text-green-400 hover:bg-slate-800 border border-green-500/30'
                  }`}
                >
                  Aprovadas ({athleteApplications.filter((a) => a.status === 'APPROVED').length})
                </button>
                <button
                  onClick={() => setAppFilter('REJECTED')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    appFilter === 'REJECTED'
                      ? 'bg-red-500 text-white font-black'
                      : 'bg-slate-950 text-red-400 hover:bg-slate-800 border border-red-500/30'
                  }`}
                >
                  Recusadas ({athleteApplications.filter((a) => a.status === 'REJECTED').length})
                </button>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar por nome, posição, cidade..."
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none"
                />
              </div>
            </div>

            {/* Applications List Grid */}
            {athleteApplications
              .filter((app) => {
                if (appFilter !== 'ALL' && app.status !== appFilter) return false;
                if (!appSearch.trim()) return true;
                const q = appSearch.toLowerCase();
                return (
                  app.fullName.toLowerCase().includes(q) ||
                  (app.nickname && app.nickname.toLowerCase().includes(q)) ||
                  app.position.toLowerCase().includes(q) ||
                  app.city.toLowerCase().includes(q) ||
                  app.phone.includes(q) ||
                  app.email.toLowerCase().includes(q)
                );
              })
              .length === 0 ? (
              <div className="py-16 text-center bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3">
                <UserPlus className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-sm text-slate-400 font-medium">
                  Nenhuma candidatura encontrada com os filtros selecionados.
                </p>
                {appFilter !== 'ALL' && (
                  <button
                    onClick={() => setAppFilter('ALL')}
                    className="text-xs text-amber-400 hover:underline font-bold"
                  >
                    Ver todas as inscrições
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {athleteApplications
                  .filter((app) => {
                    if (appFilter !== 'ALL' && app.status !== appFilter) return false;
                    if (!appSearch.trim()) return true;
                    const q = appSearch.toLowerCase();
                    return (
                      app.fullName.toLowerCase().includes(q) ||
                      (app.nickname && app.nickname.toLowerCase().includes(q)) ||
                      app.position.toLowerCase().includes(q) ||
                      app.city.toLowerCase().includes(q) ||
                      app.phone.includes(q) ||
                      app.email.toLowerCase().includes(q)
                    );
                  })
                  .map((app) => {
                    const cleanPhone = app.phone.replace(/\D/g, '');
                    return (
                      <div
                        key={app.id}
                        className={`bg-slate-900 border rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between transition-all ${
                          app.status === 'PENDING'
                            ? 'border-amber-500/50 shadow-amber-500/5'
                            : app.status === 'APPROVED'
                            ? 'border-green-500/30'
                            : 'border-slate-800 opacity-80'
                        }`}
                      >
                        <div>
                          {/* Card Header & Photo */}
                          <div className="p-4 pb-3 flex items-start gap-3 border-b border-slate-800/80 bg-slate-950/40">
                            <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-950 border border-slate-700 shrink-0">
                              <img
                                src={
                                  app.photoUrl ||
                                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800'
                                }
                                alt={app.fullName}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              {app.preferredNumber && (
                                <span className="absolute bottom-0 right-0 bg-slate-950/90 text-amber-400 text-[10px] font-black px-1 rounded-tl border-t border-l border-amber-500/30 font-serif">
                                  #{app.preferredNumber}
                                </span>
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <h3 className="font-extrabold text-white text-sm truncate">
                                  {app.fullName}
                                </h3>
                              </div>
                              {app.nickname && (
                                <p className="text-xs text-amber-400 font-bold italic">
                                  "{app.nickname}"
                                </p>
                              )}
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[11px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                                  {app.age} anos
                                </span>
                                <span className="text-[10px] font-semibold text-slate-400">
                                  {app.position}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Card Info Details */}
                          <div className="p-4 space-y-2.5 text-xs">
                            {/* Status Badge */}
                            <div className="flex items-center justify-between">
                              <span className="text-slate-400 text-[11px]">Status:</span>
                              {app.status === 'PENDING' ? (
                                <span className="bg-amber-500/15 border border-amber-500/40 text-amber-300 font-extrabold text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1.5 animate-pulse">
                                  <Sparkles className="w-3 h-3" />
                                  AGUARDANDO APROVAÇÃO
                                </span>
                              ) : app.status === 'APPROVED' ? (
                                <span className="bg-green-500/15 border border-green-500/40 text-green-300 font-extrabold text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1.5">
                                  <CheckCircle2 className="w-3 h-3" />
                                  APROVADO NO ELENCO
                                </span>
                              ) : (
                                <span className="bg-red-500/15 border border-red-500/40 text-red-300 font-extrabold text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1.5">
                                  <XCircle className="w-3 h-3" />
                                  RECUSADO
                                </span>
                              )}
                            </div>

                            {/* City / Pé */}
                            <div className="grid grid-cols-2 gap-2 pt-1">
                              <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800">
                                <span className="block text-[10px] text-slate-500 font-bold uppercase">
                                  Cidade / Região
                                </span>
                                <span className="font-semibold text-slate-300 truncate block">
                                  {app.city || 'Não informada'}
                                </span>
                              </div>
                              <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800">
                                <span className="block text-[10px] text-slate-500 font-bold uppercase">
                                  Pé Preferido
                                </span>
                                <span className="font-semibold text-slate-300">
                                  {app.preferredFoot || 'Destro'}
                                </span>
                              </div>
                            </div>

                            {/* Contact Links */}
                            <div className="pt-1 flex flex-wrap gap-2">
                              <a
                                href={`https://wa.me/55${cleanPhone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 bg-green-950/40 hover:bg-green-900/50 border border-green-500/30 text-green-300 font-bold py-1.5 px-2.5 rounded-xl text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp ({app.phone})</span>
                              </a>
                              <a
                                href={`mailto:${app.email}`}
                                className="p-1.5 bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl transition-colors"
                                title={app.email}
                              >
                                <Mail className="w-3.5 h-3.5" />
                              </a>
                            </div>

                            {/* Experience Summary */}
                            {app.experience && (
                              <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                                <span className="block text-[10px] text-slate-500 font-bold uppercase mb-0.5">
                                  Histórico / Resumo
                                </span>
                                <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                                  {app.experience}
                                </p>
                              </div>
                            )}

                            {/* Admin Notes if any */}
                            {app.adminNotes && (
                              <div className="bg-blue-950/30 border border-blue-500/20 p-2 rounded-xl text-[11px] text-blue-200">
                                <span className="font-bold text-blue-400">Nota ADM: </span>
                                {app.adminNotes}
                              </div>
                            )}

                            <div className="text-[10px] text-slate-500 text-right pt-0.5">
                              Enviado em: {app.submittedAt}
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between gap-2">
                          <button
                            onClick={() => setSelectedAppDetail(app)}
                            className="text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5 text-amber-400" />
                            <span>Detalhes</span>
                          </button>

                          <div className="flex items-center gap-1.5">
                            {app.status !== 'APPROVED' ? (
                              <button
                                onClick={() => {
                                  setApprovingApp(app);
                                  setApproveOverrides({
                                    number: app.preferredNumber || 99,
                                    position: (app.position as Player['position']) || 'Meio-Campo',
                                    bio:
                                      app.experience ||
                                      `Atleta aprovado na seletiva em ${new Date().toLocaleDateString(
                                        'pt-BR'
                                      )}.`,
                                  });
                                }}
                                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-slate-950 font-black px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 shadow-md shadow-green-500/20 transition-all hover:scale-105"
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                                <span>Aprovar & Integrar</span>
                              </button>
                            ) : (
                              <span className="text-[10px] text-green-400 font-bold px-2 py-1 bg-green-500/10 rounded-lg border border-green-500/20">
                                Integrado ao Elenco
                              </span>
                            )}

                            {app.status === 'PENDING' && (
                              <button
                                onClick={() => {
                                  setRejectingApp(app);
                                  setRejectReason('');
                                }}
                                className="bg-red-500/10 hover:bg-red-500/25 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
                                title="Recusar Inscrição"
                              >
                                <UserX className="w-3.5 h-3.5" />
                              </button>
                            )}

                            <button
                              onClick={() => {
                                if (
                                  confirm(
                                    `Excluir o registro de candidatura de "${app.fullName}"?`
                                  )
                                ) {
                                  deleteAthleteApplication(app.id);
                                  showStatus('Candidatura removida!');
                                }
                              }}
                              className="p-1.5 bg-slate-900 hover:bg-red-500/20 text-slate-500 hover:text-red-400 rounded-lg transition-colors"
                              title="Excluir Registro"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {/* Approval Modal */}
            {approvingApp && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
                <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-green-400">
                      <UserCheck className="w-6 h-6" />
                      <h3 className="text-lg font-black text-white font-serif">
                        APROVAR ATLETA NO ELENCO
                      </h3>
                    </div>
                    <button
                      onClick={() => setApprovingApp(null)}
                      className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
                    <img
                      src={
                        approvingApp.photoUrl ||
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800'
                      }
                      alt={approvingApp.fullName}
                      className="w-16 h-16 rounded-xl object-cover border border-amber-500/40"
                    />
                    <div>
                      <h4 className="font-extrabold text-white text-base">
                        {approvingApp.fullName}
                      </h4>
                      <p className="text-xs text-amber-400 font-semibold">
                        "{approvingApp.nickname}" • {approvingApp.age} anos
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {approvingApp.city} • {approvingApp.phone}
                      </p>
                    </div>
                  </div>

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await approveAthleteApplication(approvingApp.id, {
                        number: Number(approveOverrides.number),
                        position: approveOverrides.position,
                        bio: approveOverrides.bio,
                      });
                      showStatus(
                        `Atleta ${approvingApp.fullName} aprovado e adicionado ao Elenco Oficial!`
                      );
                      setApprovingApp(null);
                    }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">
                          Nº da Camisa Oficial *
                        </label>
                        <input
                          required
                          type="number"
                          min="1"
                          max="99"
                          value={approveOverrides.number}
                          onChange={(e) =>
                            setApproveOverrides({
                              ...approveOverrides,
                              number: Number(e.target.value),
                            })
                          }
                          className="w-full bg-slate-950 border border-slate-800 focus:border-green-500 rounded-xl px-3.5 py-2 text-xs text-amber-400 font-extrabold outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">
                          Posição no Elenco *
                        </label>
                        <select
                          value={approveOverrides.position}
                          onChange={(e) =>
                            setApproveOverrides({
                              ...approveOverrides,
                              position: e.target.value as Player['position'],
                            })
                          }
                          className="w-full bg-slate-950 border border-slate-800 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-white font-bold outline-none"
                        >
                          <option value="Goleiro">Goleiro</option>
                          <option value="Defensor">Defensor</option>
                          <option value="Meio-Campo">Meio-Campo</option>
                          <option value="Atacante">Atacante</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        Biografia / Apresentação do Atleta
                      </label>
                      <textarea
                        rows={3}
                        value={approveOverrides.bio}
                        onChange={(e) =>
                          setApproveOverrides({
                            ...approveOverrides,
                            bio: e.target.value,
                          })
                        }
                        className="w-full bg-slate-950 border border-slate-800 focus:border-green-500 rounded-xl px-3.5 py-2 text-xs text-white outline-none resize-none"
                      />
                    </div>

                    <div className="pt-2 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setApprovingApp(null)}
                        className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-2.5 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-green-500/20"
                      >
                        Confirmar Aprovação
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Rejection Modal */}
            {rejectingApp && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
                <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-red-400">
                      <UserX className="w-5 h-5" />
                      <h3 className="text-base font-black text-white font-serif">
                        RECUSAR INSCRIÇÃO
                      </h3>
                    </div>
                    <button
                      onClick={() => setRejectingApp(null)}
                      className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-300">
                    Deseja marcar a inscrição de{' '}
                    <strong className="text-white">{rejectingApp.fullName}</strong> como recusada?
                  </p>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Motivo / Observação Interna (Opcional):
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Ex: Posição já preenchida nesta temporada, idade ou indisponibilidade de horário..."
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-red-500 rounded-xl p-3 text-xs text-white outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setRejectingApp(null)}
                      className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await rejectAthleteApplication(rejectingApp.id, rejectReason);
                        showStatus('Inscrição marcada como recusada.');
                        setRejectingApp(null);
                      }}
                      className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-500/20"
                    >
                      Confirmar Recusa
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Detailed View Modal */}
            {selectedAppDetail && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
                <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <UserPlus className="w-5 h-5 text-amber-400" />
                      <h3 className="text-lg font-black text-white font-serif">
                        FICHA COMPLETA DO ATLETA
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelectedAppDetail(null)}
                      className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                    <img
                      src={
                        selectedAppDetail.photoUrl ||
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800'
                      }
                      alt={selectedAppDetail.fullName}
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-500/40"
                    />
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-white text-lg">
                        {selectedAppDetail.fullName}
                      </h4>
                      {selectedAppDetail.nickname && (
                        <p className="text-xs text-amber-400 font-bold italic">
                          "{selectedAppDetail.nickname}"
                        </p>
                      )}
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          {selectedAppDetail.age} anos
                        </span>
                        <span className="text-xs text-slate-400">
                          {selectedAppDetail.position}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">
                        WhatsApp / Telefone
                      </span>
                      <a
                        href={`https://wa.me/55${selectedAppDetail.phone.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 font-bold hover:underline flex items-center gap-1 mt-0.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        {selectedAppDetail.phone}
                      </a>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">
                        E-mail
                      </span>
                      <span className="text-white font-medium truncate block mt-0.5">
                        {selectedAppDetail.email}
                      </span>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">
                        Cidade / Localidade
                      </span>
                      <span className="text-white font-medium block mt-0.5">
                        {selectedAppDetail.city}
                      </span>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">
                        Pé Preferido / Camisa
                      </span>
                      <span className="text-white font-medium block mt-0.5">
                        {selectedAppDetail.preferredFoot} • #{selectedAppDetail.preferredNumber || 'N/A'}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1">
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">
                      Histórico Esportivo & Experiência
                    </span>
                    <p className="text-slate-300 leading-relaxed">
                      {selectedAppDetail.experience || 'Sem observações adicionais.'}
                    </p>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setSelectedAppDetail(null)}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl"
                    >
                      Fechar
                    </button>
                    {selectedAppDetail.status !== 'APPROVED' && (
                      <button
                        onClick={() => {
                          const appToApprove = selectedAppDetail;
                          setSelectedAppDetail(null);
                          setApprovingApp(appToApprove);
                          setApproveOverrides({
                            number: appToApprove.preferredNumber || 99,
                            position:
                              (appToApprove.position as Player['position']) || 'Meio-Campo',
                            bio:
                              appToApprove.experience ||
                              `Atleta aprovado na seletiva em ${new Date().toLocaleDateString(
                                'pt-BR'
                              )}.`,
                          });
                        }}
                        className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-slate-950 font-black text-xs uppercase rounded-xl flex items-center gap-1.5 shadow-lg shadow-green-500/20"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>Aprovar Atleta</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==========================================================
            TAB 3: JOGOS & RESULTADOS
           ========================================================== */}
        {activeTab === 'matches' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-white font-serif flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span>Gerenciar Jogos & Compromissos</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Cadastre novos confrontos agendados (Próximo jogo/compromisso oficial do time) ou registre placares e resultados de partidas passadas.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={openCreateUpcomingMatch}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs uppercase flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-105"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Novo Próximo Confronto</span>
                </button>
                <button
                  onClick={openCreateFinishedMatch}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs uppercase flex items-center gap-2 transition-all hover:border-amber-500/40"
                >
                  <Plus className="w-4 h-4 text-amber-400" />
                  <span>Registrar Resultado</span>
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 pt-2 border-b border-slate-800 pb-4">
              <button
                onClick={() => setMatchFilterTab('all')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  matchFilterTab === 'all'
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                Todos os Jogos ({matchHistory.length})
              </button>
              <button
                onClick={() => setMatchFilterTab('upcoming')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  matchFilterTab === 'upcoming'
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                📅 Próximos Compromissos ({matchHistory.filter((m) => m.status === 'UPCOMING').length})
              </button>
              <button
                onClick={() => setMatchFilterTab('finished')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  matchFilterTab === 'finished'
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                ✅ Resultados Anteriores ({matchHistory.filter((m) => m.status === 'FINISHED').length})
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {matchHistory
                .filter((match) => {
                  if (matchFilterTab === 'upcoming') return match.status === 'UPCOMING';
                  if (matchFilterTab === 'finished') return match.status === 'FINISHED';
                  return true;
                })
                .map((match, idx) => {
                  const isUpcoming = match.status === 'UPCOMING';
                  const isLive = match.status === 'LIVE';
                  const isFeaturedBanner = isUpcoming && idx === 0;

                  return (
                    <div
                      key={match.id}
                      className={`bg-slate-900 border rounded-2xl p-5 space-y-4 shadow-lg transition-all ${
                        isFeaturedBanner
                          ? 'border-amber-500/60 ring-1 ring-amber-500/30'
                          : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-800">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-amber-400 uppercase tracking-wider">{match.competition}</span>
                          {isUpcoming && (
                            <span className="bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded">
                              📅 Agendado
                            </span>
                          )}
                          {isLive && (
                            <span className="bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px] font-extrabold px-2 py-0.5 rounded animate-pulse">
                              🔴 Ao Vivo
                            </span>
                          )}
                          {match.status === 'FINISHED' && (
                            <span className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded">
                              ✅ Finalizado
                            </span>
                          )}
                        </div>
                        <span className="text-slate-400 font-semibold">
                          {match.date} {match.time ? `• ${match.time}` : ''}
                        </span>
                      </div>

                      <div className="flex items-center justify-between px-2 py-2">
                        <div className="flex items-center gap-3 w-5/12">
                          <img
                            src={match.homeTeam.logoUrl}
                            alt={match.homeTeam.name}
                            className="w-10 h-10 rounded-full object-cover bg-black p-0.5 border border-slate-700"
                            referrerPolicy="no-referrer"
                          />
                          <div className="truncate">
                            <span className="font-extrabold text-sm text-white block truncate">{match.homeTeam.name}</span>
                            <span className="text-[10px] text-amber-400 font-semibold">Mandante</span>
                          </div>
                        </div>

                        <div className="bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 text-center">
                          {isUpcoming ? (
                            <div className="text-center">
                              <span className="text-sm font-black font-serif text-amber-400">VS</span>
                              <span className="block text-[10px] text-slate-400 font-bold">{match.time || '15:00'}</span>
                            </div>
                          ) : (
                            <span className="text-lg font-black font-serif text-amber-400">
                              {match.homeTeam.score ?? 0} - {match.awayTeam.score ?? 0}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-end gap-3 w-5/12 text-right">
                          <div className="truncate text-right">
                            <span className="font-extrabold text-sm text-white block truncate">{match.awayTeam.name}</span>
                            <span className="text-[10px] text-slate-400 font-semibold">Visitante</span>
                          </div>
                          <img
                            src={match.awayTeam.logoUrl}
                            alt={match.awayTeam.name}
                            className="w-10 h-10 rounded-full object-cover bg-black p-0.5 border border-slate-700"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>

                      {match.summary && (
                        <p className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                          {match.summary}
                        </p>
                      )}

                      {match.scorers && match.scorers.length > 0 && (
                        <p className="text-xs text-amber-300/90 font-medium">
                          ⚽ Gols: {match.scorers.join(', ')}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                        <span className="text-xs text-slate-400 truncate max-w-[200px]">{match.venue}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditMatch(match)}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Editar</span>
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Remover o compromisso/jogo ${match.homeTeam.name} vs ${match.awayTeam.name}?`)) {
                                deleteMatch(match.id);
                                showStatus('Jogo removido com sucesso!');
                              }
                            }}
                            className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ==========================================================
            TAB 4: LOJA OFICIAL / PRODUCTS
           ========================================================== */}
        {activeTab === 'store' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-white font-serif">Gerenciar Loja Oficial</h2>
                <p className="text-xs text-slate-400">
                  Cadastre camisas, agasalhos, canecas e produtos oficiais com preços e tamanhos.
                </p>
              </div>
              <button
                onClick={openCreateProduct}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs uppercase flex items-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>Novo Produto</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {storeProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {prod.isNew && (
                        <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded">
                          Novo
                        </div>
                      )}
                    </div>

                    <div className="p-4 space-y-1">
                      <span className="text-[10px] uppercase font-bold text-amber-400 block">{prod.category}</span>
                      <h3 className="font-bold text-white text-sm">{prod.name}</h3>
                      <p className="text-lg font-black text-amber-400 font-serif">
                        R$ {prod.price.toFixed(2)}
                      </p>
                      <p className="text-xs text-slate-400 pt-1 line-clamp-2">{prod.description}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950/60 border-t border-slate-800 flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditProduct(prod)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Remover o produto "${prod.name}" da loja?`)) {
                          deleteProduct(prod.id);
                          showStatus('Produto excluído!');
                        }
                      }}
                      className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-lg text-xs font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================================
            TAB 5: MURAL DE MEMÓRIAS & GALERIA DE FOTOS
           ========================================================== */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <div>
                <h2 className="text-xl font-black text-white font-serif flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-amber-400" />
                  <span>Gerenciar Mural de Memórias & Galeria de Fotos</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Adicione fotos de jogos, festas, títulos e resenhas. Todas as fotos ficam sincronizadas com o banco Firebase.
                </p>
              </div>
              <button
                onClick={openCreateGalleryItem}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs uppercase flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Nova Foto no Mural</span>
              </button>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              <Filter className="w-4 h-4 text-slate-500 shrink-0" />
              {[
                { id: 'all', label: 'Todas as Fotos' },
                { id: 'Jogos', label: '⚽ Jogos' },
                { id: 'Conquistas', label: '🏆 Conquistas' },
                { id: 'Resenha', label: '🍻 Resenha' },
                { id: 'Histórico', label: '📜 Histórico' },
                { id: 'Torcida', label: '📣 Torcida' },
                { id: 'Bastidores', label: '👟 Bastidores' },
              ].map((cat) => {
                const count =
                  cat.id === 'all'
                    ? galleryItems.length
                    : galleryItems.filter((i) => i.category === cat.id).length;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setGalleryCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                      galleryCategoryFilter === cat.id
                        ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800/80 text-slate-300">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Photos Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {galleryItems
                .filter((item) => {
                  if (galleryCategoryFilter === 'all') return true;
                  return item.category === galleryCategoryFilter;
                })
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg hover:border-slate-700 transition-colors"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full bg-slate-950 overflow-hidden">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md text-amber-400 border border-slate-700/80 text-[10px] font-extrabold uppercase">
                          {item.category}
                        </span>

                        {item.featured && (
                          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-black uppercase flex items-center gap-1 shadow-md">
                            <Sparkles className="w-3 h-3" />
                            Destaque
                          </span>
                        )}
                      </div>

                      <div className="p-4 space-y-1.5">
                        <h3 className="font-bold text-white text-sm line-clamp-2">{item.title}</h3>
                        {item.description && (
                          <p className="text-xs text-slate-400 line-clamp-2">{item.description}</p>
                        )}
                        {item.date && (
                          <p className="text-[11px] text-amber-400 font-semibold pt-1">
                            📅 {item.date}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-3 bg-slate-950/60 border-t border-slate-800 flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditGalleryItem(item)}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Editar</span>
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Excluir a foto "${item.title}" do mural?`)) {
                            deleteGalleryItem(item.id);
                            showStatus('Foto removida do mural!');
                          }
                        }}
                        className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-lg text-xs font-bold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ==========================================================
            TAB 6: LINHA DO TEMPO
           ========================================================== */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <div>
                <h2 className="text-xl font-black text-white font-serif flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span>Gerenciar Linha do Tempo</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Adicione e edite os marcos históricos desde a fundação do clube em 17/12/2017.
                </p>
              </div>

              <button
                onClick={openCreateTimelineEvent}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-5 py-3 rounded-2xl text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Novo Marco Histórico</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {timelineEvents.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-lg hover:border-slate-700 transition-colors space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md">
                        📅 {item.year}
                      </span>
                    </div>
                    <h3 className="font-bold text-white text-base font-serif">{item.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                    {item.imageUrl && (
                      <div className="mt-2 rounded-xl overflow-hidden border border-slate-800 max-h-36">
                        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditTimelineEvent(item)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Excluir o evento "${item.title}" da linha do tempo?`)) {
                          deleteTimelineEvent(item.id);
                          showStatus('Evento removido da linha do tempo!');
                        }
                      }}
                      className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-lg text-xs font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================================
            TAB 7: GALERIA DE CONQUISTAS & TAÇAS (TROPHIES)
           ========================================================== */}
        {activeTab === 'trophies' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <div>
                <h2 className="text-xl font-black text-white font-serif flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span>Gerenciar Galeria de Conquistas & Taças</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Cadastre títulos, troféus e premiações conquistadas pelo Old Boys FC.
                </p>
              </div>

              <button
                onClick={openCreateTrophy}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-5 py-3 rounded-2xl text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Nova Conquista / Troféu</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {trophies.map((trophy) => (
                <div
                  key={trophy.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-lg hover:border-slate-700 transition-colors space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black text-amber-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                        {trophy.year}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-extrabold text-amber-300/80 tracking-wider">
                        {trophy.category}
                      </span>
                      <h3 className="font-bold text-white text-base font-serif">{trophy.title}</h3>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">{trophy.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditTrophy(trophy)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Excluir a conquista "${trophy.title}"?`)) {
                          deleteTrophy(trophy.id);
                          showStatus('Troféu removido da galeria!');
                        }
                      }}
                      className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-lg text-xs font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================================
            TAB 8: CONFIGURAÇÕES & BACKUP
           ========================================================== */}
        {activeTab === 'championships' && (
          <AdminChampionshipsTab />
        )}

        {activeTab === 'config' && (
          <div className="space-y-8 max-w-4xl">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/15 text-amber-400">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white font-serif">
                    Restaurar Dados Padrão (Factory Reset)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Restaura as notícias, elenco original (fundação 17/12/2017), placares e produtos oficiais para o padrão de fábrica.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    if (
                      confirm(
                        'Atenção: Isso irá redefinir todas as alterações feitas no painel para os dados originais do Old Boys FC. Deseja continuar?'
                      )
                    ) {
                      resetToDefaults();
                      showStatus('Dados originais restaurados com sucesso!');
                    }
                  }}
                  className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 font-bold px-5 py-3 rounded-xl text-xs uppercase flex items-center gap-2 transition-all"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Restaurar Padrão do Old Boys FC</span>
                </button>
              </div>
            </div>

            {/* Export / Import JSON */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-lg font-black text-white font-serif">Exportar & Importar Backup (JSON)</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Exporte todas as suas notícias, jogadores e produtos para salvar um backup, ou importe um backup salvo anteriormente.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    const json = exportDataJSON();
                    navigator.clipboard.writeText(json);
                    showStatus('Backup JSON copiado para sua área de transferência!');
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-4 rounded-xl border border-slate-700 flex items-center justify-center gap-2 text-xs uppercase transition-all"
                >
                  <Copy className="w-4 h-4 text-amber-400" />
                  <span>Copiar Backup JSON para Área de Transferência</span>
                </button>

                <button
                  onClick={() => {
                    const json = exportDataJSON();
                    const blob = new Blob([json], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `oldboys_fc_backup_${new Date().toISOString().slice(0, 10)}.json`;
                    a.click();
                    showStatus('Arquivo JSON de backup baixado!');
                  }}
                  className="bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs uppercase transition-all"
                >
                  <span>Baixar Arquivo JSON (.json)</span>
                </button>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800">
                <label className="block text-xs font-bold text-slate-300 uppercase">
                  Importar Backup de Dados (Cole o texto JSON aqui)
                </label>
                <textarea
                  rows={4}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder='Cole o arquivo JSON de backup aqui: {"newsArticles": [...], "squadPlayers": [...]}'
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 font-mono focus:outline-none focus:border-amber-500"
                />
                <button
                  onClick={() => {
                    if (!importText.trim()) return;
                    const success = importDataJSON(importText);
                    if (success) {
                      showStatus('Dados de backup importados com sucesso!');
                      setImportText('');
                    } else {
                      alert('Erro ao importar JSON. Verifique se o formato está correto.');
                    }
                  }}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase transition-all"
                >
                  Importar e Substituir Dados
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ==============================================================
          MODALS FOR CREATING / EDITING
         ============================================================== */}

      {/* 1. NEWS MODAL */}
      {(isCreatingNews || editingNews) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-white font-serif">
                {isCreatingNews ? 'Nova Notícia ou Informe' : 'Editar Notícia'}
              </h3>
              <button
                onClick={() => {
                  setIsCreatingNews(false);
                  setEditingNews(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveNews} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Título da Notícia *</label>
                <input
                  required
                  type="text"
                  value={newsForm.title}
                  onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                  placeholder="Ex: Vitória Inesquecível no Parque Central"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Categoria</label>
                  <select
                    value={newsForm.category}
                    onChange={(e) =>
                      setNewsForm({
                        ...newsForm,
                        category: e.target.value as 'Jogos' | 'Elenco' | 'Clube' | 'Eventos',
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  >
                    <option value="Clube">Clube</option>
                    <option value="Jogos">Jogos</option>
                    <option value="Elenco">Elenco</option>
                    <option value="Eventos">Eventos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Data</label>
                  <input
                    type="text"
                    value={newsForm.date}
                    onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Autor</label>
                <input
                  type="text"
                  value={newsForm.author}
                  onChange={(e) => setNewsForm({ ...newsForm, author: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div>
                <ImageUploadField
                  label="Foto Principal da Notícia (Salvo no Banco Firebase)"
                  value={newsForm.imageUrl}
                  onChange={(url) => setNewsForm({ ...newsForm, imageUrl: url })}
                  aspectRatio="video"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Resumo Curto *</label>
                <textarea
                  required
                  rows={2}
                  value={newsForm.summary}
                  onChange={(e) => setNewsForm({ ...newsForm, summary: e.target.value })}
                  placeholder="Resumo que aparece no card..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Texto Completo
                </label>
                <textarea
                  rows={4}
                  value={newsForm.content}
                  onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                  placeholder="Conteúdo detalhado da notícia..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="featuredNews"
                  checked={newsForm.featured}
                  onChange={(e) => setNewsForm({ ...newsForm, featured: e.target.checked })}
                  className="w-4 h-4 rounded text-amber-500"
                />
                <label htmlFor="featuredNews" className="text-xs font-bold text-amber-300 cursor-pointer">
                  Marcar como Notícia Principal em Destaque ★
                </label>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingNews(false);
                    setEditingNews(null);
                  }}
                  className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase shadow-lg"
                >
                  {isCreatingNews ? 'Publicar Notícia' : 'Salvar Alterações'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. PLAYER MODAL */}
      {(isCreatingPlayer || editingPlayer) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-white font-serif">
                {isCreatingPlayer ? 'Cadastrar Novo Atleta' : 'Editar Atleta / Lenda'}
              </h3>
              <button
                onClick={() => {
                  setIsCreatingPlayer(false);
                  setEditingPlayer(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePlayer} className="space-y-4 text-left">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-300 mb-1">Nome Completo *</label>
                  <input
                    required
                    type="text"
                    value={playerForm.name}
                    onChange={(e) => setPlayerForm({ ...playerForm, name: e.target.value })}
                    placeholder="Ex: Carlos Eduardo"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Número *</label>
                  <input
                    required
                    type="number"
                    value={playerForm.number}
                    onChange={(e) => setPlayerForm({ ...playerForm, number: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Posição no Campo</label>
                  <select
                    value={playerForm.position}
                    onChange={(e) =>
                      setPlayerForm({
                        ...playerForm,
                        position: e.target.value as Player['position'],
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  >
                    <option value="Goleiro">Goleiro</option>
                    <option value="Defensor">Defensor</option>
                    <option value="Meio-Campo">Meio-Campo</option>
                    <option value="Atacante">Atacante</option>
                    <option value="Comissão Técnica">Comissão Técnica</option>
                    <option value="Lenda">Lenda / Fundador</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Apelido na Camisa</label>
                  <input
                    type="text"
                    value={playerForm.nickname}
                    onChange={(e) => setPlayerForm({ ...playerForm, nickname: e.target.value })}
                    placeholder='Ex: "Carlão"'
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <ImageUploadField
                  label="Foto do Atleta / Lenda (Salvo no Banco Firebase)"
                  value={playerForm.photoUrl}
                  onChange={(url) => setPlayerForm({ ...playerForm, photoUrl: url })}
                  aspectRatio="square"
                />
              </div>

              {/* Informações Pessoais / Físicas */}
              <div className="grid grid-cols-3 gap-3 p-3.5 bg-slate-950 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-xs font-bold text-amber-300 mb-1">
                    Idade (Anos) *
                  </label>
                  <input
                    required
                    type="number"
                    min="15"
                    max="99"
                    value={playerForm.age}
                    onChange={(e) => setPlayerForm({ ...playerForm, age: Number(e.target.value) })}
                    placeholder="Ex: 38"
                    className="w-full bg-slate-900 border border-slate-700 focus:border-amber-400 rounded-xl px-3.5 py-2 text-xs text-amber-400 font-extrabold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    No Clube Desde
                  </label>
                  <input
                    type="number"
                    min="2000"
                    max="2035"
                    value={playerForm.joinedYear}
                    onChange={(e) => setPlayerForm({ ...playerForm, joinedYear: Number(e.target.value) })}
                    placeholder="Ex: 2017"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Pé Preferido
                  </label>
                  <select
                    value={playerForm.favoriteLeg}
                    onChange={(e) =>
                      setPlayerForm({
                        ...playerForm,
                        favoriteLeg: e.target.value as Player['favoriteLeg'],
                      })
                    }
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-bold"
                  >
                    <option value="Destro">Destro</option>
                    <option value="Canhoto">Canhoto</option>
                    <option value="Ambidestro">Ambidestro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Jogos</label>
                  <input
                    type="number"
                    value={playerForm.matches}
                    onChange={(e) => setPlayerForm({ ...playerForm, matches: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Gols</label>
                  <input
                    type="number"
                    value={playerForm.goals}
                    onChange={(e) => setPlayerForm({ ...playerForm, goals: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white font-bold text-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Assistências</label>
                  <input
                    type="number"
                    value={playerForm.assists}
                    onChange={(e) => setPlayerForm({ ...playerForm, assists: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Biografia Curta</label>
                <textarea
                  rows={3}
                  value={playerForm.bio}
                  onChange={(e) => setPlayerForm({ ...playerForm, bio: e.target.value })}
                  placeholder="História do jogador no Old Boys FC (desde 17/12/2017)..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingPlayer(false);
                    setEditingPlayer(null);
                  }}
                  className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase shadow-lg"
                >
                  {isCreatingPlayer ? 'Salvar Atleta' : 'Atualizar Atleta'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. MATCH MODAL */}
      {(isCreatingMatch || editingMatch) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-black text-white font-serif">
                  {editingMatch
                    ? 'Editar Jogo / Compromisso Oficial'
                    : matchForm.status === 'UPCOMING'
                    ? 'Agendar Próximo Confronto Oficial'
                    : 'Registrar Resultado de Jogo'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Preencha os detalhes da partida, adversário, data, local e placar.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCreatingMatch(false);
                  setEditingMatch(null);
                }}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMatch} className="space-y-5 text-left">
              {/* Tipo de Compromisso / Status Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wider">
                  Tipo / Status do Compromisso *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setMatchForm({ ...matchForm, status: 'UPCOMING' })}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      matchForm.status === 'UPCOMING'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold ring-1 ring-amber-400'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold leading-tight">Próximo Jogo (Agendado)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMatchForm({ ...matchForm, status: 'FINISHED' })}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      matchForm.status === 'FINISHED'
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold ring-1 ring-emerald-400'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Trophy className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold leading-tight">Jogo Finalizado (Placar)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMatchForm({ ...matchForm, status: 'LIVE' })}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      matchForm.status === 'LIVE'
                        ? 'bg-rose-500/20 border-rose-400 text-rose-300 font-bold ring-1 ring-rose-400'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
                    <span className="text-xs font-bold leading-tight">Ao Vivo (Em Andamento)</span>
                  </button>
                </div>
              </div>

              {/* Competição */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Competição / Torneio / Amistoso *
                </label>
                <input
                  required
                  type="text"
                  value={matchForm.competition}
                  onChange={(e) => setMatchForm({ ...matchForm, competition: e.target.value })}
                  placeholder="Ex: Copa dos Campeões Veteranos - Rodada 8"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              {/* Data, Horário e Local */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Data da Partida *</label>
                  <input
                    required
                    type="text"
                    value={matchForm.date}
                    onChange={(e) => setMatchForm({ ...matchForm, date: e.target.value })}
                    placeholder="Ex: 15/08/2026 ou Sábado, 15 de Agosto"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Horário do Jogo</label>
                  <input
                    type="text"
                    value={matchForm.time}
                    onChange={(e) => setMatchForm({ ...matchForm, time: e.target.value })}
                    placeholder="Ex: 15:00 ou 15:00h"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Estádio / Campo / Local *</label>
                <input
                  required
                  type="text"
                  value={matchForm.venue}
                  onChange={(e) => setMatchForm({ ...matchForm, venue: e.target.value })}
                  placeholder="Ex: Estádio Municipal das Lendas (Campo Principal)"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              {/* Home Team (Mandante) */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-400 uppercase tracking-wider">
                    Time Mandante (Casa)
                  </span>
                  {matchForm.status === 'UPCOMING' && (
                    <span className="text-[10px] text-slate-400 font-semibold">Placar oculto para jogos futuros</span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className={matchForm.status === 'UPCOMING' ? 'sm:col-span-3' : 'sm:col-span-2'}>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Nome do Time Mandante</label>
                    <input
                      type="text"
                      value={matchForm.homeName}
                      onChange={(e) => setMatchForm({ ...matchForm, homeName: e.target.value })}
                      placeholder="Nome do Mandante (Ex: Oldboys FC)"
                      className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-white font-bold"
                    />
                  </div>

                  {matchForm.status !== 'UPCOMING' && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">Gols Mandante</label>
                      <input
                        type="number"
                        value={matchForm.homeScore}
                        onChange={(e) => setMatchForm({ ...matchForm, homeScore: Number(e.target.value) })}
                        placeholder="Gols"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-center font-black text-amber-400"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-1">
                  <ImageUploadField
                    label="Escudo / Logo do Mandante"
                    value={matchForm.homeLogo}
                    onChange={(url) => setMatchForm({ ...matchForm, homeLogo: url })}
                    aspectRatio="square"
                  />
                </div>
              </div>

              {/* Away Team (Visitante) */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-400 uppercase tracking-wider">
                    Time Visitante (Fora)
                  </span>
                  {matchForm.status === 'UPCOMING' && (
                    <span className="text-[10px] text-slate-400 font-semibold">Placar oculto para jogos futuros</span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className={matchForm.status === 'UPCOMING' ? 'sm:col-span-3' : 'sm:col-span-2'}>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Nome do Time Adversário</label>
                    <input
                      type="text"
                      value={matchForm.awayName}
                      onChange={(e) => setMatchForm({ ...matchForm, awayName: e.target.value })}
                      placeholder="Nome do Visitante (Ex: Real Master FC)"
                      className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-white font-bold"
                    />
                  </div>

                  {matchForm.status !== 'UPCOMING' && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">Gols Visitante</label>
                      <input
                        type="number"
                        value={matchForm.awayScore}
                        onChange={(e) => setMatchForm({ ...matchForm, awayScore: Number(e.target.value) })}
                        placeholder="Gols"
                        className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-center font-black text-white"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-1">
                  <ImageUploadField
                    label="Escudo / Logo do Adversário"
                    value={matchForm.awayLogo}
                    onChange={(url) => setMatchForm({ ...matchForm, awayLogo: url })}
                    aspectRatio="square"
                  />
                </div>
              </div>

              {/* Súmula e Gols (se finalizado/ao vivo) */}
              {matchForm.status !== 'UPCOMING' && (
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Gols & Marcadores (Súmula)
                  </label>
                  <input
                    type="text"
                    value={matchForm.scorers}
                    onChange={(e) => setMatchForm({ ...matchForm, scorers: e.target.value })}
                    placeholder="Ex: Roberto 'Canhota' (14', 68'), Fernando 'Flecha' (82')"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Separe por vírgulas para múltiplos marcadores</span>
                </div>
              )}

              {/* Resumo da partida */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Resumo / Destaque da Partida
                </label>
                <input
                  type="text"
                  value={matchForm.summary}
                  onChange={(e) => setMatchForm({ ...matchForm, summary: e.target.value })}
                  placeholder="Ex: Grande duelo decisivo valendo liderança absoluta na Copa de Veteranos."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingMatch(false);
                    setEditingMatch(null);
                  }}
                  className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase shadow-lg shadow-amber-500/20 transition-all"
                >
                  {editingMatch
                    ? 'Atualizar Partida'
                    : matchForm.status === 'UPCOMING'
                    ? 'Salvar Próximo Compromisso'
                    : 'Registrar Resultado do Jogo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. PRODUCT MODAL */}
      {(isCreatingProduct || editingProduct) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-white font-serif">
                {isCreatingProduct ? 'Adicionar Novo Produto' : 'Editar Produto da Loja'}
              </h3>
              <button
                onClick={() => {
                  setIsCreatingProduct(false);
                  setEditingProduct(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-left">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-300 mb-1">Nome do Produto *</label>
                  <input
                    required
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    placeholder="Ex: Camisa Oficial Old Boys IV"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Preço (R$) *</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white font-black text-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Categoria</label>
                  <select
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        category: e.target.value as Product['category'],
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  >
                    <option value="Camisas">Camisas</option>
                    <option value="Agasalhos">Agasalhos</option>
                    <option value="Acessórios">Acessórios</option>
                    <option value="Retrô">Retrô</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Preço Antigo (R$ opcional)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.oldPrice || ''}
                    onChange={(e) => setProductForm({ ...productForm, oldPrice: Number(e.target.value) })}
                    placeholder="Opcional"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <ImageUploadField
                  label="Foto / Imagem do Produto (Salvo no Banco Firebase)"
                  value={productForm.imageUrl}
                  onChange={(url) => setProductForm({ ...productForm, imageUrl: url })}
                  aspectRatio="square"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Tamanhos (separe por vírgula)</label>
                <input
                  type="text"
                  value={productForm.sizes}
                  onChange={(e) => setProductForm({ ...productForm, sizes: e.target.value })}
                  placeholder="Ex: P, M, G, GG, XG"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Descrição</label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Descrição técnica ou história do produto..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingProduct(false);
                    setEditingProduct(null);
                  }}
                  className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase shadow-lg"
                >
                  {isCreatingProduct ? 'Adicionar Produto' : 'Salvar Alterações'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. GALLERY ITEM MODAL */}
      {(isCreatingGalleryItem || editingGalleryItem) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-white font-serif flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-amber-400" />
                <span>
                  {isCreatingGalleryItem ? 'Adicionar Foto ao Mural' : 'Editar Foto do Mural'}
                </span>
              </h3>
              <button
                onClick={() => {
                  setIsCreatingGalleryItem(false);
                  setEditingGalleryItem(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveGalleryItem} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Título da Foto / Momento *</label>
                <input
                  required
                  type="text"
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  placeholder="Ex: Conquista do Título Master 2026"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Categoria *</label>
                  <select
                    value={galleryForm.category}
                    onChange={(e) =>
                      setGalleryForm({
                        ...galleryForm,
                        category: e.target.value as GalleryItem['category'],
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  >
                    <option value="Jogos">⚽ Jogos</option>
                    <option value="Conquistas">🏆 Conquistas</option>
                    <option value="Resenha">🍻 Resenha</option>
                    <option value="Histórico">📜 Histórico</option>
                    <option value="Torcida">📣 Torcida</option>
                    <option value="Bastidores">👟 Bastidores</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Data do Registro</label>
                  <input
                    type="text"
                    value={galleryForm.date}
                    onChange={(e) => setGalleryForm({ ...galleryForm, date: e.target.value })}
                    placeholder="Ex: 15 de Agosto de 2026"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <ImageUploadField
                  label="Foto em Alta Resolução (Salvo no Banco Firebase)"
                  value={galleryForm.imageUrl}
                  onChange={(url) => setGalleryForm({ ...galleryForm, imageUrl: url })}
                  aspectRatio="landscape"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">História / Descrição do Momento</label>
                <textarea
                  rows={3}
                  value={galleryForm.description}
                  onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                  placeholder="Conte os detalhes deste momento inesquecível do Oldboys FC..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-2.5 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <input
                  type="checkbox"
                  id="featuredGalleryItem"
                  checked={galleryForm.featured}
                  onChange={(e) => setGalleryForm({ ...galleryForm, featured: e.target.checked })}
                  className="w-4 h-4 rounded text-amber-500"
                />
                <label htmlFor="featuredGalleryItem" className="text-xs font-bold text-amber-300 cursor-pointer">
                  Destacar no Mural da Página Principal ★
                </label>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingGalleryItem(false);
                    setEditingGalleryItem(null);
                  }}
                  className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase shadow-lg"
                >
                  {isCreatingGalleryItem ? 'Adicionar Foto' : 'Salvar Alterações'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. TIMELINE EVENT MODAL */}
      {(isCreatingTimelineEvent || editingTimelineEvent) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-white font-serif flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <span>
                  {isCreatingTimelineEvent ? 'Novo Marco na Linha do Tempo' : 'Editar Marco Histórico'}
                </span>
              </h3>
              <button
                onClick={() => {
                  setIsCreatingTimelineEvent(false);
                  setEditingTimelineEvent(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTimelineEvent} className="space-y-4 text-left">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Ano / Data *</label>
                  <input
                    required
                    type="text"
                    value={timelineForm.year}
                    onChange={(e) => setTimelineForm({ ...timelineForm, year: e.target.value })}
                    placeholder="Ex: 2017 (17/12)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-amber-400 font-bold"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-300 mb-1">Título do Marco *</label>
                  <input
                    required
                    type="text"
                    value={timelineForm.title}
                    onChange={(e) => setTimelineForm({ ...timelineForm, title: e.target.value })}
                    placeholder="Ex: Fundação do Old Boys FC"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Descrição Detalhada *</label>
                <textarea
                  required
                  rows={4}
                  value={timelineForm.description}
                  onChange={(e) => setTimelineForm({ ...timelineForm, description: e.target.value })}
                  placeholder="Escreva a história deste momento da nossa trajetória..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
              </div>

              <div>
                <ImageUploadField
                  label="Foto Ilustrativa (Opcional)"
                  value={timelineForm.imageUrl}
                  onChange={(url) => setTimelineForm({ ...timelineForm, imageUrl: url })}
                  aspectRatio="landscape"
                />
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingTimelineEvent(false);
                    setEditingTimelineEvent(null);
                  }}
                  className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase shadow-lg"
                >
                  {isCreatingTimelineEvent ? 'Salvar Marco Histórico' : 'Salvar Alterações'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. TROPHY MODAL */}
      {(isCreatingTrophy || editingTrophy) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-white font-serif flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>
                  {isCreatingTrophy ? 'Cadastrar Nova Conquista' : 'Editar Troféu / Conquista'}
                </span>
              </h3>
              <button
                onClick={() => {
                  setIsCreatingTrophy(false);
                  setEditingTrophy(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTrophy} className="space-y-4 text-left">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Ano *</label>
                  <input
                    required
                    type="text"
                    value={trophyForm.year}
                    onChange={(e) => setTrophyForm({ ...trophyForm, year: e.target.value })}
                    placeholder="Ex: 2026"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-amber-400 font-bold"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-300 mb-1">Categoria / Torneio *</label>
                  <input
                    required
                    type="text"
                    value={trophyForm.category}
                    onChange={(e) => setTrophyForm({ ...trophyForm, category: e.target.value })}
                    placeholder="Ex: Campeonato Estadual Master"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Título da Conquista *</label>
                <input
                  required
                  type="text"
                  value={trophyForm.title}
                  onChange={(e) => setTrophyForm({ ...trophyForm, title: e.target.value })}
                  placeholder="Ex: Campeão Invicto Sul-Americano"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Descrição / Detalhes da Campanha</label>
                <textarea
                  rows={3}
                  value={trophyForm.description}
                  onChange={(e) => setTrophyForm({ ...trophyForm, description: e.target.value })}
                  placeholder="Descreva a campanha vitoriosa, placar da final ou destaques..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingTrophy(false);
                    setEditingTrophy(null);
                  }}
                  className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase shadow-lg"
                >
                  {isCreatingTrophy ? 'Salvar Conquista' : 'Salvar Alterações'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
