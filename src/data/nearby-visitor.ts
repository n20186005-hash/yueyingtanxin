import content from './nearby-visitor.json';

type Source = { label: string; url: string };
type Question = { question: string; answer: string };

export interface VisitorGuide {
  category: string;
  address: string;
  hours: string;
  fees: string;
  duration: string;
  intro: string;
  advice: string;
  culture: string;
  experience: string;
  nextStop: string;
  nextName: string;
  notice: string;
  stay: string;
  review: string;
  faqs: Question[];
  entry: string;
  entrySource: Source;
  reviewUrl: string;
  sources: Source[];
  phone?: string;
  rating?: { score: number; count: number; date: string };
}

export const visitorGuides: Record<string, VisitorGuide> = content;
