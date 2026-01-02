export type UserRole = 'agent' | 'contractor';

export type JobStatus = 'open' | 'assigned' | 'in_progress' | 'under_review' | 'completed' | 'paid' | 'cancelled';

export type PriorityLevel = 'low' | 'normal' | 'high' | 'urgent';

export type IssueType = 'plumbing' | 'electrical' | 'hvac' | 'carpentry' | 'painting' | 'roofing' | 'landscaping' | 'general' | 'others';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  // Agent specific
  company?: string;
  properties_managed?: number;
  // Contractor specific
  specialties?: IssueType[];
  years_experience?: number;
  rating?: number;
  certifications?: string[];
  hourly_rate?: number;
  total_earnings?: number;
}

export interface Property {
  id: string;
  agent_id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  type: 'apartment' | 'house' | 'commercial';
  size_sqft?: number;
  bedrooms?: number;
  bathrooms?: number;
  images: string[];
  active_jobs: number;
  completed_jobs: number;
}

export interface Job {
  id: string;
  property_id: string;
  agent_id: string;
  title: string;
  description: string;
  issue_type: IssueType;
  priority: PriorityLevel;
  status: JobStatus;
  budget_min: number;
  budget_max: number;
  preferred_start_date?: string;
  estimated_duration_hours?: number;
  required_certifications?: string[];
  posted_date: string;
  assigned_contractor_id?: string;
  completed_date?: string;
  urgency_score?: number; // 0-100
  images?: string[];
  distance_km?: number; // For contractor view
}

export interface Application {
  id: string;
  job_id: string;
  contractor_id: string;
  bid_amount: number;
  quote_breakdown: QuoteItem[];
  availability_start: string;
  estimated_completion_days: number;
  cover_message: string;
  portfolio_images?: string[];
  submitted_date: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface QuoteItem {
  description: string;
  quantity: number;
  unit_cost: number;
  total: number;
}

export interface ProgressUpdate {
  id: string;
  job_id: string;
  contractor_id: string;
  date: string;
  status: JobStatus;
  description: string;
  hours_worked: number;
  materials_used: MaterialItem[];
  photos: string[];
}

export interface MaterialItem {
  name: string;
  quantity: number;
  unit_cost: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  job_id: string;
  contractor_id: string;
  agent_id: string;
  issue_date: string;
  due_date: string;
  labor_hours: number;
  hourly_rate: number;
  labor_total: number;
  materials: MaterialItem[];
  materials_total: number;
  additional_charges?: QuoteItem[];
  subtotal: number;
  vat_percentage: number;
  vat_amount: number;
  total: number;
  status: 'draft' | 'sent' | 'approved' | 'paid';
  paid_date?: string;
}

export interface Message {
  id: string;
  job_id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  timestamp: string;
  read: boolean;
  attachments?: string[];
}

export interface Conversation {
  id: string;
  job_id: string;
  participants: string[]; // user IDs
  last_message: string;
  last_message_time: string;
  unread_count: number;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: string;
  action_url?: string;
}