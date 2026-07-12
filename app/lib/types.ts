import React from "react";

// ============================================================
// Growth Space Co — Shared TypeScript Interfaces
// ============================================================
// Every entity that will eventually come from a backend API is
// typed here. Static data in data.ts conforms to these shapes,
// making the migration to dynamic data a drop-in replacement.
// ============================================================

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  href: string;
}

export interface Program {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  modules: ProgramModule[];
  duration: string;
  certification: string;
  icon: React.ReactNode;
  href: string;
}

export interface ProgramModule {
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  program?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  featured?: boolean;
}

export type BlogCategory =
  | "Emotional Space"
  | "Relational Space"
  | "Financial Space"
  | "NLP"
  | "Hypnosis"
  | "Growth Mindset";

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  qualifications: string[];
  image?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface Stat {
  value: string;
  label: string;
  numericValue?: number; // for animated counting
  suffix?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface UpcomingEvent {
  title: string;
  description: string;
  date: string;
  time: string;
  type: "webinar" | "masterclass" | "workshop";
  registrationLink?: string;
}
