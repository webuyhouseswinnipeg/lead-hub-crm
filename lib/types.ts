export type LeadSource =
  | "website"
  | "facebook"
  | "instagram"
  | "flyer"
  | "call"
  | "referral"
  | "other";

export type LeadTemperature = "hot" | "warm" | "cold";

export type LeadStage =
  | "new"
  | "contacted"
  | "offer_sent"
  | "follow_up"
  | "under_contract"
  | "closed"
  | "dead";

export interface Lead {
  id: string;
  full_name: string;
  phone: string | null;
  email: string | null;
  property_address: string | null;
  city: string | null;
  source: LeadSource;
  temperature: LeadTemperature;
  stage: LeadStage;
  motivation: string | null;
  timeline: string | null;
  asking_price: number | null;
  last_contact_at: string | null;
  next_follow_up_at: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface DashboardMetrics {
  totalLeads: number;
  byStage: Record<LeadStage, number>;
  byTemperature: Record<LeadTemperature, number>;
  overdueFollowUps: number;
  newLeadsThisWeek: number;
  newLeadsThisMonth: number;
}

export interface LeadActivity {
  id: string;
  lead_id: string;
  type: "call" | "text" | "email" | "meeting" | "note";
  summary: string;
  happened_at: string;
  created_at: string;
}
