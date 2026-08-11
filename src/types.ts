export interface Service {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  heroImage: string;
  beforeAfter?: {
    beforeImage: string;
    afterImage: string;
    caption: string;
  };
  painPoints: string[];
  benefits: string[];
  includes: string[];
  processSteps: { title: string; description: string }[];
  priceRange: string;
  popularAddons: string[];
  faqs: { question: string; answer: string }[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  category: 'Kitchens' | 'Bathrooms' | 'Outdoor Living' | 'Decks & Patios' | 'Landscaping' | 'Exteriors' | 'Basements';
  timeline: string;
  investmentRange: string;
  mainImage: string;
  galleryImages: string[];
  beforeImage?: string;
  afterImage?: string;
  challenge: string;
  solution: string;
  highlights: string[];
  materialsUsed: string[];
  clientQuote: {
    text: string;
    author: string;
    role: string;
  };
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  serviceCategory: string;
  title: string;
  comment: string;
  verifiedHomeowner: boolean;
  projectSlug?: string;
}

export interface LocationArea {
  id: string;
  slug: string;
  cityName: string;
  stateOrProvince: string;
  country: 'USA' | 'Canada';
  tagline: string;
  heroImage: string;
  description: string;
  popularProjectsInArea: string[];
  localArchitecturalStyle: string;
  neighborhoodsServed: string[];
  officeOrContactNote: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  heroImage: string;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  image: string;
  specialty: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface QuoteFormData {
  serviceTypes: string[];
  budgetRange: string;
  timeline: string;
  propertyType: string;
  city: string;
  stateOrProvince: string;
  postalCode: string;
  fullName: string;
  email: string;
  phone: string;
  preferredContact: 'phone' | 'email' | 'text';
  projectDetails: string;
}

export interface BookingFormData {
  consultationType: 'Virtual 3D Walkthrough' | 'In-Home Site Visit' | 'Design Studio Session';
  bookingDate: string;
  bookingTime: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  serviceInterest: string;
  notes?: string;
}
