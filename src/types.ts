export interface NewsArticle {
  id: string;
  title: string;
  category: 'Jogos' | 'Elenco' | 'Clube' | 'Eventos';
  date: string;
  author: string;
  summary: string;
  content: string;
  imageUrl: string;
  readTime: string;
  featured?: boolean;
}

export interface Player {
  id: string;
  number: number;
  name: string;
  nickname?: string;
  position: 'Goleiro' | 'Defensor' | 'Meio-Campo' | 'Atacante' | 'Comissão Técnica' | 'Lenda';
  age: number;
  joinedYear: number;
  matches: number;
  goals: number;
  assists: number;
  photoUrl: string;
  bio: string;
  favoriteLeg: 'Destro' | 'Canhoto' | 'Ambidestro';
  radarStats: {
    speed: number;
    passing: number;
    shooting: number;
    defense: number;
    dribbling: number;
    stamina: number;
  };
}

export interface Match {
  id: string;
  homeTeam: {
    name: string;
    logoUrl: string;
    score?: number;
  };
  awayTeam: {
    name: string;
    logoUrl: string;
    score?: number;
  };
  date: string;
  time: string;
  venue: string;
  competition: string;
  status: 'UPCOMING' | 'FINISHED' | 'LIVE';
  scorers?: string[];
  summary?: string;
  highlightsUrl?: string;
}

export interface ChampionshipTeam {
  id: string;
  name: string;
  logoUrl?: string;
}

export interface ChampionshipMatch {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore?: number;
  awayScore?: number;
  status: 'SCHEDULED' | 'FINISHED';
  date: string;
  round?: number;
}

export interface Championship {
  id: string;
  name: string;
  year: string;
  teams: ChampionshipTeam[];
  matches: ChampionshipMatch[];
  isActive: boolean;
}

export interface StandingEntry {
  position: number;
  teamId: string;
  teamName: string;
  logoUrl?: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

export interface Product {
  id: string;
  name: string;
  category: 'Camisas' | 'Agasalhos' | 'Acessórios' | 'Retrô';
  price: number;
  oldPrice?: number;
  imageUrl: string;
  description: string;
  sizes: string[];
  inStock: boolean;
  isNew?: boolean;
  rating: number;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface Trophy {
  id: string;
  year: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Jogos' | 'Conquistas' | 'Resenha' | 'Histórico' | 'Torcida' | 'Bastidores';
  date?: string;
  imageUrl: string;
  description?: string;
  featured?: boolean;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  badge: string;
  priceMonthly: number;
  benefits: string[];
  recommended?: boolean;
  colorTheme: string;
}

export interface HeroConfig {
  badgeText: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  heroImageUrl: string;
  crestUrl: string;
  foundedText: string;
  featuredMatchLabel?: string;
  featuredMatchScore?: string;
  featuredMatchHighlight?: string;
}

export interface AthleteApplication {
  id: string;
  fullName: string;
  nickname: string;
  age: number;
  birthDate?: string;
  phone: string;
  email: string;
  position: 'Goleiro' | 'Defensor' | 'Meio-Campo' | 'Atacante';
  preferredFoot: 'Destro' | 'Canhoto' | 'Ambidestro';
  preferredNumber?: number;
  experience: string;
  city?: string;
  photoUrl?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  submittedAt: string;
  adminNotes?: string;
}

