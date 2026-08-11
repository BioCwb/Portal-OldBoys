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
  DollarSign,
  Tag,
  Layout,
  Star,
  Image,
} from 'lucide-react';
import { useClubData } from '../context/ClubDataContext';
import { NewsArticle, Player, Match, Product, HeroConfig } from '../types';
import { CLUB_IMAGES } from '../data/mockData';
import { ImageUploadField } from './ImageUploadField';

interface AdminPanelProps {
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const {
    newsArticles,
    squadPlayers,
    matchHistory,
    storeProducts,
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

  const [activeTab, setActiveTab] = useState<'hero' | 'news' | 'squad' | 'matches' | 'store' | 'config'>('hero');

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
      age: Number(playerForm.age),
      joinedYear: Number(playerForm.joinedYear),
      favoriteLeg: playerForm.favoriteLeg,
      radarStats: {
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
    competition: 'Torneio Municipal Master',
    date: '30/07/2026',
    time: '16:00',
    venue: 'Arena Old Boys - Pq. Central',
    homeName: 'Old Boys FC',
    homeScore: 3,
    homeLogo: CLUB_IMAGES.crest,
    awayName: 'Veteranos do Sul',
    awayScore: 1,
    awayLogo: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80&w=200',
    status: 'FINISHED',
    summary: 'Grande partida com vitória dos veteranos.',
    scorers: 'Roberto (2x), Carlos Eduardo (1x)',
  });

  const openCreateMatch = () => {
    setMatchForm({
      competition: 'Torneio Municipal Master',
      date: new Date().toLocaleDateString('pt-BR'),
      time: '16:00',
      venue: 'Arena Old Boys - Pq. Central',
      homeName: 'Old Boys FC',
      homeScore: 2,
      homeLogo: CLUB_IMAGES.crest,
      awayName: 'Adversário FC',
      awayScore: 0,
      awayLogo: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80&w=200',
      status: 'FINISHED',
      summary: 'Partida oficial pela categoria Master.',
      scorers: 'Alencar, Marcos',
    });
    setIsCreatingMatch(true);
  };

  const openEditMatch = (match: Match) => {
    setEditingMatch(match);
    setMatchForm({
      competition: match.competition,
      date: match.date,
      time: match.time || '16:00',
      venue: match.venue,
      homeName: match.homeTeam.name,
      homeScore: match.homeTeam.score || 0,
      homeLogo: match.homeTeam.logoUrl,
      awayName: match.awayTeam.name,
      awayScore: match.awayTeam.score || 0,
      awayLogo: match.awayTeam.logoUrl,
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

    const payload = {
      competition: matchForm.competition,
      date: matchForm.date,
      time: matchForm.time,
      venue: matchForm.venue,
      homeTeam: {
        name: matchForm.homeName,
        score: Number(matchForm.homeScore),
        logoUrl: matchForm.homeLogo || CLUB_IMAGES.crest,
      },
      awayTeam: {
        name: matchForm.awayName,
        score: Number(matchForm.awayScore),
        logoUrl: matchForm.awayLogo || CLUB_IMAGES.crest,
      },
      status: matchForm.status,
      summary: matchForm.summary,
      scorers: scorersArr,
    };

    if (isCreatingMatch) {
      addMatch(payload);
      showStatus('Partida registrada com sucesso!');
      setIsCreatingMatch(false);
    } else if (editingMatch) {
      updateMatch(editingMatch.id, payload);
      showStatus('Partida atualizada com sucesso!');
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

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    Destaque do Card do Último Resultado (Canto Inferior da Foto)
                  </label>
                  <input
                    type="text"
                    value={heroForm.featuredMatchHighlight || ''}
                    onChange={(e) => setHeroForm({ ...heroForm, featuredMatchHighlight: e.target.value })}
                    placeholder='Ex: 3 Gols do artilheiro Roberto "Canhota"'
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    * O placar do último jogo (ex: Oldboys FC 3 x 1 FC União) é atualizado automaticamente com base nos jogos finalizados cadastrados na aba "Jogos".
                  </p>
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
                      <h3 className="font-extrabold text-white text-base">{player.name}</h3>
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
            TAB 3: JOGOS & RESULTADOS
           ========================================================== */}
        {activeTab === 'matches' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-white font-serif">Gerenciar Jogos & Resultados</h2>
                <p className="text-xs text-slate-400">
                  Adicione resultados, placares e gols de jogos passados e torneios de veteranos.
                </p>
              </div>
              <button
                onClick={openCreateMatch}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs uppercase flex items-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Plus className="w-4 h-4" />
                <span>Registrar Jogo</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {matchHistory.map((match) => (
                <div
                  key={match.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg"
                >
                  <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-800">
                    <span className="font-bold text-amber-400 uppercase tracking-wider">{match.competition}</span>
                    <span className="text-slate-400">{match.date}</span>
                  </div>

                  <div className="flex items-center justify-between px-2 py-2">
                    <div className="flex items-center gap-3 w-5/12">
                      <img
                        src={match.homeTeam.logoUrl}
                        alt={match.homeTeam.name}
                        className="w-10 h-10 rounded-full object-cover bg-black p-0.5 border border-slate-700"
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-extrabold text-sm text-white truncate">{match.homeTeam.name}</span>
                    </div>

                    <div className="bg-slate-950 px-4 py-1.5 rounded-xl border border-slate-800 text-lg font-black font-serif text-amber-400">
                      {match.homeTeam.score} - {match.awayTeam.score}
                    </div>

                    <div className="flex items-center justify-end gap-3 w-5/12 text-right">
                      <span className="font-extrabold text-sm text-white truncate">{match.awayTeam.name}</span>
                      <img
                        src={match.awayTeam.logoUrl}
                        alt={match.awayTeam.name}
                        className="w-10 h-10 rounded-full object-cover bg-black p-0.5 border border-slate-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                    <span className="text-xs text-slate-400">{match.venue}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditMatch(match)}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Editar</span>
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Remover resultado do jogo ${match.homeTeam.name} vs ${match.awayTeam.name}?`)) {
                            deleteMatch(match.id);
                            showStatus('Jogo removido!');
                          }
                        }}
                        className="bg-red-500/15 hover:bg-red-500/30 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-lg text-xs font-bold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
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
            TAB 5: CONFIGURAÇÕES & BACKUP
           ========================================================== */}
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
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-black text-white font-serif">
                {isCreatingMatch ? 'Registrar Novo Jogo' : 'Editar Jogo / Resultado'}
              </h3>
              <button
                onClick={() => {
                  setIsCreatingMatch(false);
                  setEditingMatch(null);
                }}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveMatch} className="space-y-4 text-left">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Competição / Torneio *</label>
                  <input
                    required
                    type="text"
                    value={matchForm.competition}
                    onChange={(e) => setMatchForm({ ...matchForm, competition: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Data *</label>
                  <input
                    required
                    type="text"
                    value={matchForm.date}
                    onChange={(e) => setMatchForm({ ...matchForm, date: e.target.value })}
                    placeholder="Ex: 30/07/2026"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Estádio / Local</label>
                <input
                  type="text"
                  value={matchForm.venue}
                  onChange={(e) => setMatchForm({ ...matchForm, venue: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              {/* Home Team */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase">Time Mandante (Casa)</span>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <input
                      type="text"
                      value={matchForm.homeName}
                      onChange={(e) => setMatchForm({ ...matchForm, homeName: e.target.value })}
                      placeholder="Nome do Mandante"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      value={matchForm.homeScore}
                      onChange={(e) => setMatchForm({ ...matchForm, homeScore: Number(e.target.value) })}
                      placeholder="Gols"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-center font-black text-amber-400"
                    />
                  </div>
                </div>
                <div className="pt-2">
                  <ImageUploadField
                    label="Escudo / Logo do Mandante"
                    value={matchForm.homeLogo}
                    onChange={(url) => setMatchForm({ ...matchForm, homeLogo: url })}
                    aspectRatio="square"
                  />
                </div>
              </div>

              {/* Away Team */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase">Time Visitante (Fora)</span>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <input
                      type="text"
                      value={matchForm.awayName}
                      onChange={(e) => setMatchForm({ ...matchForm, awayName: e.target.value })}
                      placeholder="Nome do Visitante"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      value={matchForm.awayScore}
                      onChange={(e) => setMatchForm({ ...matchForm, awayScore: Number(e.target.value) })}
                      placeholder="Gols"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-center font-black text-white"
                    />
                  </div>
                </div>
                <div className="pt-2">
                  <ImageUploadField
                    label="Escudo / Logo do Visitante"
                    value={matchForm.awayLogo}
                    onChange={(url) => setMatchForm({ ...matchForm, awayLogo: url })}
                    aspectRatio="square"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Resumo da partida
                </label>
                <input
                  type="text"
                  value={matchForm.summary}
                  onChange={(e) => setMatchForm({ ...matchForm, summary: e.target.value })}
                  placeholder="Ex: Vitória emocionante na estreia"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingMatch(false);
                    setEditingMatch(null);
                  }}
                  className="w-1/3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase shadow-lg"
                >
                  {isCreatingMatch ? 'Registrar Jogo' : 'Atualizar Jogo'}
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

    </div>
  );
};
