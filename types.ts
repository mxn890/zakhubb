
import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  icon: LucideIcon;
  id: string;
  href?: string;
  subItems?: NavItem[];
  badge?: string;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export interface StatMetric {
  title: string;
  value: string | number;
  change?: number; // percentage
  trend?: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  colorClass: string; // Tailwind class for icon background
}

export interface ActivityItem {
  id: string;
  text: string;
  timestamp: string;
  type: 'lead' | 'alert' | 'system' | 'export' | 'integration' | 'email' | 'campaign' | 'billing';
  date: Date; 
}

export interface ChartDataPoint {
  range: string;
  leads: number;
}

export interface Channel {
  id: string;
  name: string;
  category: string;
  subscribers: string;
  subscribersRaw: number; // For sorting/logic
  avgViews: string;
  avgViewsRaw: number;
  engagementRate: string; // e.g. "4.5%"
  uploadsPerWeek: number;
  topics: string[];
  avatarColor: string;
  initials: string;
  domain?: string;
  website?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    youtube?: string;
  };
  techStack?: string[];
  opportunityScore: number;
  riskScore: number;
  description?: string;
  latestVideo?: string;
  location?: string;
  verified?: boolean;
}

export interface CompanyResult {
  id: string;
  name: string;
  industry: string;
  location: string;
  employees: string;
  revenue: string;
  website: string;
  domain: string;
  email: string; // The extracted email address for outreach
  phone?: string; // New field
  rating?: number; // New field
  reviewCount?: number; // New field
  description: string;
  techStack: string[];
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
  };
  traffic: string; // Monthly visits
  domainAuthority: number; // 0-100
  opportunityScore: number;
  riskScore: number;
  avatarColor: string;
  initials: string;
}

export interface LinkedInProfile {
  id: string;
  name: string;
  title: string;
  company: string;
  companyId?: string;
  location: string;
  emailStatus: 'verified' | 'guess' | 'unavailable';
  linkedinUrl: string;
  keywords: string[];
  score: number;
  risk: 'low' | 'medium' | 'high';
  avatarColor: string;
  initials: string;
  previousCompany?: string;
  yearsExperience?: number;
  // New fields for filtering
  level?: string; // e.g., "C-Level", "VP", "Manager"
  department?: string; // e.g., "Engineering", "Sales", "Operations"
}

export interface LeadList {
  id: string;
  name: string;
  count: number;
}

export interface Lead {
  id: string;
  name: string;
  description: string;
  location: string;
  source: 'google' | 'youtube' | 'linkedin';
  score: number;
  risk: 'low' | 'medium' | 'high';
  initials: string;
  avatarColor: string;
  dateAdded: string; // ISO string
  email?: string;
  emailStatus?: 'verified' | 'guess' | 'unavailable';
  status?: 'new' | 'contacted' | 'replied' | 'converted' | 'archived';
  
  // Lists
  listIds?: string[];

  // Outreach / Sequence Tracking
  campaignId?: string;
  currentStep?: number; // 1-based index
  nextSendDate?: string | null; // ISO string
  lastEmailSentDate?: string;
  replyReceived?: boolean;
  openCount?: number;
  isDealWon?: boolean;
}

export type PlanTier = 'free' | 'pro' | 'enterprise';

export interface Integration {
  id: string;
  name: string;
  description: string;
  status: 'connected' | 'disconnected';
  enabled: boolean;
  hasRefresh?: boolean;
  lastSynced?: string;
  badges?: string[];
  minPlan: PlanTier; // The minimum plan required to access this feature
  isLocked?: boolean; // Dynamic status based on user plan
}

export interface UserProfile {
  name: string;
  email: string;
  darkMode: boolean;
  plan: PlanTier;
  notifications: {
    email: boolean;
    inApp: boolean;
    digest: boolean;
  };
  initial_outreach_email_set: boolean;
  outreach_email_id?: string | null;
  credits: {
    linkedin: number;
    google: number;
    youtube: number;
  };
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
  leadId?: string;
}

// --- NEW TYPES FOR CAMPAIGNS & INBOX ---

export interface EmailTemplate {
  subject: string;
  body: string;
}

export interface SequenceStep {
  id: string;
  order: number;
  delayDays: number;
  template: EmailTemplate;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft';
  steps: SequenceStep[];
  leadsCount: number;
  openRate: number;
  replyRate: number;
  createdAt: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'lead';
  body: string;
  timestamp: string;
  subject?: string;
}

export interface Conversation {
  id: string;
  leadId: string;
  leadName: string;
  leadSource?: string; // Added for context
  leadAvatarColor: string;
  leadInitials: string;
  subject: string;
  messages: Message[];
  lastMessageAt: string;
  isRead: boolean;
  needsAction: boolean;
  isArchived: boolean;
  isDealWon: boolean;
  campaignName?: string;
  opportunityScore: number;
}