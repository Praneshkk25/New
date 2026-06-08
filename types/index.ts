// Type definitions for the portfolio website

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  demoUrl?: string;
  repoUrl?: string;
  image?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  tags: string[];
  readTime: string;
}

export interface Education {
  institution: string;
  location: string;
  degree?: string;
  cgpa?: number;
  percentage?: number;
  period: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Certificate {
  name: string;
  issuer: string;
  year?: string;
}

export interface Internship {
  title: string;
  company: string;
  period: string;
  description?: string;
}

export interface Workshop {
  title: string;
  organization: string;
  period?: string;
}
