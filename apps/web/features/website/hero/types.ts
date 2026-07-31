import type { AboutData } from "../about";
export interface HeroButton {
  text: string;
  href: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  backgroundImage: string;

  primaryButton: HeroButton;
  secondaryButton: HeroButton;
}

export interface HeroStat {
  label: string;
  value: string;
}

export interface HomeResponse {
  hero: HeroData;
  stats: HeroStat[];
  about: AboutData;

  services: {
    title: string;
    description: string;
    icon: string;
  }[];

  whyChooseUs: {
    title: string;
    icon: string;
  }[];

  testimonials: {
    name: string;
    city: string;
    review: string;
    rating: number;
  }[];

  faqs: {
    question: string;
    answer: string;
  }[];
}