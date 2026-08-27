export type PersonaId = 
  | 'creator' 
  | 'analyst' 
  | 'connector' 
  | 'explorer' 
  | 'trendsetter' 
  | 'ecoChanger';

export interface PersonaStats {
  creativity: number;
  logic: number;
  social: number;
  execution: number;
  trend: number;
}

export interface PersonaType {
  id: PersonaId;
  title: string;
  subtitle: string;
  badgeEmoji: string;
  keywords: string[];
  description: string;
  strengths: string[];
  bestPartner: string;
  recommendedFields: string[];
  stats: PersonaStats;
  color: string;
  gradient: string;
  lightBg: string;
  borderColor: string;
  quote: string;
}

export interface QuizOption {
  id: string;
  text: string;
  subtext?: string;
  emoji: string;
  personaPoints: Partial<Record<PersonaId, number>>;
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  scenario: string;
  iconName: string;
  options: QuizOption[];
}

export interface StartupItem {
  id?: string;
  title: string;
  tagline: string;
  category: string;
  problem: string;
  solution: string;
  target: string;
  revenueModel: string;
  difficulty?: string;
  icon: string;
  vibe: string;
}

export interface BrandNamingOption {
  name: string;
  english: string;
  meaning: string;
}

export interface ColorPalette {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

export interface BrandingConfig {
  brandName: string;
  brandEnglish: string;
  slogan: string;
  meaning: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoEmoji: string;
  logoShape: 'circle' | 'square' | 'shield' | 'hexagon' | 'diamond' | 'star';
  logoStyle: 'modern' | 'playful' | 'premium' | 'cyber';
  fontStyle: 'sans' | 'serif' | 'display' | 'mono';
  emblemPattern: 'glow' | 'dots' | 'grid' | 'clean';
}

export interface PitchOption {
  style: string;
  template: string;
  fullText: string;
}

export interface BusinessCardComment {
  id: string;
  author: string;
  text: string;
  emoji: string;
  createdAt: string;
}

export interface BusinessCardVotes {
  creative: number;   // 🏆 가장 창의적인 브랜드상
  innovation: number; // 💡 세상을 바꿀 혁신상
  visual: number;     // 🎨 비주얼 대박 로고상
  funny: number;      // 😄 빵 터지는 유쾌상
  invest: number;     // 🤝 꼭 투자하고 싶은 기업상
}

export type VoteCategory = keyof BusinessCardVotes;

export type CardThemeId = 
  | 'clean-white' 
  | 'golden-royal'
  | 'cyber-neon'
  | 'cherry-blossom'
  | 'galaxy-aurora'
  | 'emerald-mint'
  | 'sunset-vibes'
  | 'midnight-black' 
  | 'champagne-gold' 
  | 'lavender-bloom' 
  | 'fresh-mint' 
  | 'ocean-blue'
  | 'hologram' 
  | 'dark-gold' 
  | 'neon-cyber' 
  | 'nature-green' 
  | 'sunset-coral';

export interface BusinessCard {
  id: string;
  founderName: string;
  schoolOrClass: string;
  persona: PersonaType;
  item: StartupItem;
  branding: BrandingConfig;
  pitch: string;
  createdAt: string;
  cardTheme: CardThemeId;
  votes: BusinessCardVotes;
  comments: BusinessCardComment[];
  isOriginalUser?: boolean;
}
