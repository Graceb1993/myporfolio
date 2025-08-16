export interface Project {
  title: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  location?: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Comment {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}