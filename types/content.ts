export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface HeroContent {
  badge: string;
  titleLine1: string;
  titleAccent: string;
  titleLine2: string;
  description: string;
  heroImage: string;
  whatsappNumber: string;
  stats: StatItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  desc: string;
}

export interface ReasonItem {
  id: string;
  number: string;
  title: string;
  desc: string;
}

export interface WhyUsContent {
  intro: string;
  whatsappNumber: string;
  reasons: ReasonItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  initial: string;
  text: string;
  stars: number;
}

export interface ContactContent {
  phone: string;
  phoneName: string;
  email: string;
  address: string;
  hours: string;
  whatsappNumber: string;
  whatsappMessage: string;
}

export interface BrandContent {
  logoImage: string;
  logoText: string;
  companyName: string;
  tagline: string;
}

export interface FooterContent {
  tagline: string;
  companyReg: string;
}

export interface SiteContent {
  brand: BrandContent;
  hero: HeroContent;
  services: ServiceItem[];
  whyUs: WhyUsContent;
  testimonials: TestimonialItem[];
  contact: ContactContent;
  footer: FooterContent;
}
