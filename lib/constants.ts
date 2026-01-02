export const APP_NAME = 'PropertyCare';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  
  // Agent routes
  AGENT_DASHBOARD: '/agent/dashboard',
  AGENT_PROPERTIES: '/agent/properties',
  AGENT_JOBS: '/agent/jobs',
  AGENT_POST_JOB: '/agent/jobs/post',
  AGENT_PAYMENTS: '/agent/payments',
  AGENT_MESSAGES: '/agent/messages',
  
  // Contractor routes
  CONTRACTOR_DASHBOARD: '/contractor/dashboard',
  CONTRACTOR_BROWSE: '/contractor/jobs/browse',
  CONTRACTOR_ACTIVE: '/contractor/jobs/active',
  CONTRACTOR_APPLICATIONS: '/contractor/applications',
  CONTRACTOR_MESSAGES: '/contractor/messages',
} as const;

export const ISSUE_TYPES = [
  { value: 'plumbing', label: 'Plumbing', icon: '🔧' },
  { value: 'electrical', label: 'Electrical', icon: '⚡' },
  { value: 'hvac', label: 'HVAC', icon: '❄️' },
  { value: 'carpentry', label: 'Carpentry', icon: '🪚' },
  { value: 'painting', label: 'Painting', icon: '🎨' },
  { value: 'roofing', label: 'Roofing', icon: '🏠' },
  { value: 'landscaping', label: 'Landscaping', icon: '🌳' },
  { value: 'general', label: 'General', icon: '🔨' },
  { value: 'others', label: 'Others', icon: '📋' },
] as const;

export const PRIORITY_LEVELS = [
  { value: 'low', label: 'Low', color: 'blue' },
  { value: 'normal', label: 'Normal', color: 'yellow' },
  { value: 'high', label: 'High', color: 'orange' },
  { value: 'urgent', label: 'Urgent', color: 'red' },
] as const;

export const JOB_STATUSES = [
  { value: 'open', label: 'Open', color: 'blue' },
  { value: 'assigned', label: 'Assigned', color: 'purple' },
  { value: 'in_progress', label: 'In Progress', color: 'yellow' },
  { value: 'under_review', label: 'Under Review', color: 'orange' },
  { value: 'completed', label: 'Completed', color: 'green' },
  { value: 'paid', label: 'Paid', color: 'emerald' },
  { value: 'cancelled', label: 'Cancelled', color: 'red' },
] as const;

export const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'commercial', label: 'Commercial' },
] as const;

export const CERTIFICATIONS = [
  'Licensed Plumber',
  'Licensed Electrician',
  'Master Electrician',
  'HVAC Certified',
  'EPA Certified',
  'OSHA 30',
  'Lead-Safe Certified',
  'PDCA Member',
  'General Contractor License',
] as const;

export const TOAST_DURATION = 5000;

export const PAGINATION_LIMIT = 10;