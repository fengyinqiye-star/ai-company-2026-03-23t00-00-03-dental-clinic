// --- 医院基本情報 ---
export type ClinicInfo = {
  name: string;
  nameKana: string;
  director: string;
  postalCode: string;
  address: string;
  telephone: string;
  fax?: string;
  email: string;
  instagram?: string;
  nearestStation: string;
  walkMinutes: number;
  parking: string;
};

export type DaySchedule = {
  morning: boolean | 'half';
  afternoon: boolean | 'half';
};

export type ClinicSchedule = {
  days: Record<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun', DaySchedule>;
  morningHours: string;
  afternoonHours: string;
  saturdayNote: string;
  closedNote: string;
};

// --- 診療科 ---
export type ServiceCategory = {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  imageSrc: string;
  imageAlt: string;
  overview: string;
  treatments: {
    title: string;
    description: string;
  }[];
  flow?: {
    step: number;
    title: string;
    description: string;
  }[];
  symptoms?: string[];
  prices?: PriceItem[];
  ctaText: string;
};

export type PriceItem = {
  name: string;
  price: string;
  note?: string;
};

// --- 設備 ---
export type Equipment = {
  name: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

// --- 3つのこだわり ---
export type Feature = {
  number: number;
  title: string;
  description: string;
  icon: string;
};

// --- FAQ ---
export type FAQCategory = {
  category: string;
  items: FAQItem[];
};

export type FAQItem = {
  question: string;
  answer: string;
};

// --- ナビゲーション ---
export type NavItem = {
  label: string;
  href: string;
};

// --- 予約フォーム ---
export type ReservationFormData = {
  name: string;
  nameKana: string;
  telephone: string;
  email?: string;
  preferredDate1: string;
  preferredTimeSlot1: string;
  preferredDate2?: string;
  preferredTimeSlot2?: string;
  serviceType: ServiceType;
  symptoms?: string;
  visitType: 'first' | 'return';
  honeypot?: string;
};

export type ServiceType =
  | 'general'
  | 'pediatric'
  | 'orthodontics'
  | 'whitening'
  | 'checkup'
  | 'other';

export type ReservationAPIResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

// --- 院内ギャラリー ---
export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

// --- 院長プロフィール ---
export type DirectorProfile = {
  name: string;
  title: string;
  imageSrc: string;
  greeting: string;
  career: string[];
  philosophy: string;
};

// --- SEO メタデータ ---
export type PageMeta = {
  title: string;
  description: string;
  ogImage?: string;
  path: string;
};
