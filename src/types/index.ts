export type Locale = "az" | "en" | "ru";

export type UniversityType = "dovlet" | "ozel";

export interface University {
  slug: string;
  name: string;
  nameEn?: string;
  city: string;
  country: string;
  countrySlug: string;
  type: UniversityType;
  languages: string[];
  popularPrograms: string[];
  tuitionMin: number;
  tuitionMax: number;
  currency: string;
  scholarship: boolean;
  applicationStatus: "aciq" | "tezlikle" | "bagli";
  admissionType: string[];
  overview: string;
  requirements: string[];
  documents: string[];
  faculties: string[];
  campus: string;
  accommodation: string;
  applicationDates: string;
  stats: {
    students: string;
    ranking?: string;
    founded: string;
  };
  image?: string;
  featured?: boolean;
}

export interface Country {
  slug: string;
  name: string;
  nameEn: string;
  flag: string;
  advantage: string;
  tuitionRange: string;
  livingCost: string;
  applicationPeriod: string;
  partnerUniversities: number;
  overview: string;
  educationSystem: string;
  popularCities: string[];
  popularUniversities: string[];
  visaDisclaimer: string;
  featured?: boolean;
}

export interface Program {
  slug: string;
  name: string;
  description: string;
  duration: string;
  suggestedUniversities: string[];
  icon?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  country: string;
  program: string;
  university: string;
  quote: string;
  story: string;
  before: string;
  after: string;
  year: string;
  image?: string;
  type: "video" | "written";
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image?: string;
  tags: string[];
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export interface NavItem {
  label: string;
  href: string;
  mega?: "universities" | "countries";
}

export interface ContactInfo {
  phones: string[];
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  social: {
    instagram: string;
    tiktok: string;
    telegram: string;
    whatsapp: string;
  };
}
