export type OutreachCity = "Kocaeli" | "Yalova" | "Kocaeli & Yalova";

export type OutreachStatus =
  | "sent"
  | "followup_sent"
  | "replied"
  | "meeting"
  | "won"
  | "not_interested";

export interface OutreachTemplate {
  id: string;
  name: string;
  shortName: string;
  sectorTag: string;
  regionHint: string;
  servicesSummary: string;
  utmCampaign: string;
  subject: string;
  body: string;
  isFollowUp?: boolean;
}

export interface OutreachSettings {
  senderName: string;
  replyTo: string;
  dailyLimit: number;
  followUpDays: number;
}

export interface OutreachRecord {
  id: string;
  company: string;
  contactName: string;
  email: string;
  city: OutreachCity;
  sectorId: string;
  sectorName: string;
  templateId: string;
  subject: string;
  customNote: string;
  sentAt: string; // ISO string
  followUpSentAt?: string; // ISO string
  status: OutreachStatus;
  notes: string;
  resendId?: string;
}

export interface OutreachData {
  settings: OutreachSettings;
  templates: OutreachTemplate[];
  records: OutreachRecord[];
}
