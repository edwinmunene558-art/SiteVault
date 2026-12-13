export interface SiteListing {
  id: number;
  name: string;
  cat: string;
  price: number;
  tags: string;
  desc: string;
  image?: string;
  highlights?: string[];
  turnaround?: string;
}

export interface LeadRecord {
  id: string;
  date: string;
  needs: string;
  site: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  recommendedSiteId?: number | null;
  error?: boolean;
}
