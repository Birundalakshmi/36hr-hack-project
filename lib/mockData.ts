import { User, Property, Job, Application, ProgressUpdate, Invoice, Message, Conversation, Notification } from './types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'agent-1',
    email: 'sarah.johnson@propertycare.com',
    name: 'Sarah Johnson',
    role: 'agent',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=3b82f6&color=fff',
    phone: '+1 (555) 123-4567',
    company: 'PropertyCare Management',
    properties_managed: 45,
  },
  {
    id: 'contractor-1',
    email: 'mike@mikesplumbing.com',
    name: 'Mike Rodriguez',
    role: 'contractor',
    avatar: 'https://ui-avatars.com/api/?name=Mike+Rodriguez&background=059669&color=fff',
    phone: '+1 (555) 987-6543',
    specialties: ['plumbing', 'general'],
    years_experience: 12,
    rating: 4.8,
    certifications: ['Licensed Plumber', 'EPA Certified'],
    hourly_rate: 85,
    total_earnings: 45600,
  },
  {
    id: 'contractor-2',
    email: 'lisa@eliteelectrical.com',
    name: 'Lisa Chen',
    role: 'contractor',
    avatar: 'https://ui-avatars.com/api/?name=Lisa+Chen&background=7c3aed&color=fff',
    phone: '+1 (555) 456-7890',
    specialties: ['electrical', 'general'],
    years_experience: 8,
    rating: 4.9,
    certifications: ['Master Electrician', 'OSHA 30'],
    hourly_rate: 95,
    total_earnings: 38200,
  },
  {
    id: 'contractor-3',
    email: 'david@paintpro.com',
    name: 'David Thompson',
    role: 'contractor',
    avatar: 'https://ui-avatars.com/api/?name=David+Thompson&background=ea580c&color=fff',
    phone: '+1 (555) 321-0987',
    specialties: ['painting', 'carpentry'],
    years_experience: 15,
    rating: 4.7,
    certifications: ['Lead-Safe Certified', 'PDCA Member'],
    hourly_rate: 65,
    total_earnings: 52800,
  },
];

// Mock Properties
export const mockProperties: Property[] = [
  {
    id: 'prop-1',
    agent_id: 'agent-1',
    address: '123 Oak Street, Apt 4B',
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    type: 'apartment',
    size_sqft: 850,
    bedrooms: 2,
    bathrooms: 1,
    images: [
      'https://picsum.photos/400/300?random=1',
      'https://picsum.photos/400/300?random=2',
    ],
    active_jobs: 2,
    completed_jobs: 8,
  },
  {
    id: 'prop-2',
    agent_id: 'agent-1',
    address: '456 Maple Drive',
    city: 'San Francisco',
    state: 'CA',
    zip: '94103',
    type: 'house',
    size_sqft: 2200,
    bedrooms: 3,
    bathrooms: 2,
    images: [
      'https://picsum.photos/400/300?random=3',
      'https://picsum.photos/400/300?random=4',
    ],
    active_jobs: 1,
    completed_jobs: 12,
  },
  {
    id: 'prop-3',
    agent_id: 'agent-1',
    address: '789 Corporate Plaza, Suite 200',
    city: 'San Francisco',
    state: 'CA',
    zip: '94104',
    type: 'commercial',
    size_sqft: 5000,
    images: [
      'https://picsum.photos/400/300?random=5',
      'https://picsum.photos/400/300?random=6',
    ],
    active_jobs: 0,
    completed_jobs: 5,
  },
];

// Mock Jobs
export const mockJobs: Job[] = [
  {
    id: 'job-1',
    property_id: 'prop-1',
    agent_id: 'agent-1',
    title: 'Leaking kitchen faucet - urgent repair needed',
    description: 'The kitchen faucet has been leaking for 2 days. Water is dripping constantly and the tenant is concerned about water damage. Need immediate repair or replacement.',
    issue_type: 'plumbing',
    priority: 'urgent',
    status: 'open',
    budget_min: 150,
    budget_max: 400,
    preferred_start_date: '2024-01-15',
    estimated_duration_hours: 3,
    required_certifications: ['Licensed Plumber'],
    posted_date: '2024-01-12T10:30:00Z',
    urgency_score: 85,
    images: ['https://picsum.photos/400/300?random=10'],
    distance_km: 2.5,
  },
  {
    id: 'job-2',
    property_id: 'prop-2',
    agent_id: 'agent-1',
    title: 'Repaint living room and hallway',
    description: 'Need to repaint the living room and hallway. Walls have some scuff marks and the paint is starting to fade. Looking for a professional finish with quality paint.',
    issue_type: 'painting',
    priority: 'normal',
    status: 'assigned',
    budget_min: 800,
    budget_max: 1500,
    preferred_start_date: '2024-01-20',
    estimated_duration_hours: 16,
    posted_date: '2024-01-10T14:15:00Z',
    assigned_contractor_id: 'contractor-3',
    urgency_score: 35,
    distance_km: 4.2,
  },
  {
    id: 'job-3',
    property_id: 'prop-1',
    agent_id: 'agent-1',
    title: 'Electrical outlet not working in bedroom',
    description: 'One of the electrical outlets in the master bedroom stopped working. Need an electrician to diagnose and fix the issue.',
    issue_type: 'electrical',
    priority: 'high',
    status: 'in_progress',
    budget_min: 200,
    budget_max: 500,
    preferred_start_date: '2024-01-14',
    estimated_duration_hours: 4,
    required_certifications: ['Licensed Electrician'],
    posted_date: '2024-01-11T09:00:00Z',
    assigned_contractor_id: 'contractor-2',
    urgency_score: 70,
    distance_km: 2.5,
  },
  {
    id: 'job-4',
    property_id: 'prop-2',
    agent_id: 'agent-1',
    title: 'HVAC maintenance and inspection',
    description: 'Annual HVAC maintenance required. System needs cleaning, filter replacement, and general inspection to ensure optimal performance.',
    issue_type: 'hvac',
    priority: 'low',
    status: 'under_review',
    budget_min: 300,
    budget_max: 600,
    preferred_start_date: '2024-01-25',
    estimated_duration_hours: 6,
    posted_date: '2024-01-08T11:30:00Z',
    assigned_contractor_id: 'contractor-1',
    urgency_score: 25,
    distance_km: 4.2,
  },
  {
    id: 'job-5',
    property_id: 'prop-3',
    agent_id: 'agent-1',
    title: 'Fix squeaky office door hinges',
    description: 'Several office doors have squeaky hinges that need lubrication or replacement. Affecting the professional environment.',
    issue_type: 'general',
    priority: 'low',
    status: 'completed',
    budget_min: 100,
    budget_max: 250,
    posted_date: '2024-01-05T16:45:00Z',
    assigned_contractor_id: 'contractor-1',
    completed_date: '2024-01-09T14:30:00Z',
    urgency_score: 15,
    distance_km: 6.8,
  },
];

// Mock Applications
export const mockApplications: Application[] = [
  {
    id: 'app-1',
    job_id: 'job-1',
    contractor_id: 'contractor-1',
    bid_amount: 320,
    quote_breakdown: [
      { description: 'Labor (3 hours)', quantity: 3, unit_cost: 85, total: 255 },
      { description: 'Faucet replacement parts', quantity: 1, unit_cost: 65, total: 65 },
    ],
    availability_start: '2024-01-15',
    estimated_completion_days: 1,
    cover_message: 'I have 12 years of plumbing experience and can fix this leak quickly. I carry quality replacement parts and offer a 1-year warranty on all work.',
    portfolio_images: ['https://picsum.photos/300/200?random=20'],
    submitted_date: '2024-01-12T11:15:00Z',
    status: 'pending',
  },
  {
    id: 'app-2',
    job_id: 'job-1',
    contractor_id: 'contractor-2',
    bid_amount: 280,
    quote_breakdown: [
      { description: 'Emergency repair service', quantity: 1, unit_cost: 150, total: 150 },
      { description: 'Parts and materials', quantity: 1, unit_cost: 130, total: 130 },
    ],
    availability_start: '2024-01-14',
    estimated_completion_days: 1,
    cover_message: 'While I specialize in electrical work, I also handle plumbing emergencies. Can start immediately.',
    submitted_date: '2024-01-12T12:30:00Z',
    status: 'pending',
  },
];

// Mock Progress Updates
export const mockProgressUpdates: ProgressUpdate[] = [
  {
    id: 'progress-1',
    job_id: 'job-3',
    contractor_id: 'contractor-2',
    date: '2024-01-14T09:00:00Z',
    status: 'in_progress',
    description: 'Started diagnostic work. Found the issue is with the GFCI outlet. Ordering replacement parts.',
    hours_worked: 2,
    materials_used: [],
    photos: ['https://picsum.photos/300/200?random=30'],
  },
  {
    id: 'progress-2',
    job_id: 'job-3',
    contractor_id: 'contractor-2',
    date: '2024-01-14T15:30:00Z',
    status: 'in_progress',
    description: 'Replaced GFCI outlet and tested all connections. Everything working properly now.',
    hours_worked: 2,
    materials_used: [
      { name: 'GFCI Outlet', quantity: 1, unit_cost: 25, total: 25 },
      { name: 'Wire nuts', quantity: 4, unit_cost: 0.5, total: 2 },
    ],
    photos: ['https://picsum.photos/300/200?random=31'],
  },
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: 'inv-1',
    invoice_number: 'INV-2024-001',
    job_id: 'job-5',
    contractor_id: 'contractor-1',
    agent_id: 'agent-1',
    issue_date: '2024-01-09',
    due_date: '2024-01-24',
    labor_hours: 2,
    hourly_rate: 85,
    labor_total: 170,
    materials: [
      { name: 'Door hinge lubricant', quantity: 3, unit_cost: 8, total: 24 },
      { name: 'Replacement hinges', quantity: 2, unit_cost: 15, total: 30 },
    ],
    materials_total: 54,
    subtotal: 224,
    vat_percentage: 10,
    vat_amount: 22.4,
    total: 246.4,
    status: 'paid',
    paid_date: '2024-01-11T10:00:00Z',
  },
];

// Mock Messages
export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    job_id: 'job-3',
    sender_id: 'agent-1',
    receiver_id: 'contractor-2',
    content: 'Hi Lisa, when do you think you can start on the electrical outlet repair?',
    timestamp: '2024-01-13T10:30:00Z',
    read: true,
  },
  {
    id: 'msg-2',
    job_id: 'job-3',
    sender_id: 'contractor-2',
    receiver_id: 'agent-1',
    content: 'Hi Sarah! I can start tomorrow morning around 9 AM. I\'ll bring my testing equipment to diagnose the issue first.',
    timestamp: '2024-01-13T11:15:00Z',
    read: true,
  },
  {
    id: 'msg-3',
    job_id: 'job-3',
    sender_id: 'agent-1',
    receiver_id: 'contractor-2',
    content: 'Perfect! The tenant will be available to let you in. Please keep me updated on what you find.',
    timestamp: '2024-01-13T11:20:00Z',
    read: false,
  },
];

// Mock Conversations
export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    job_id: 'job-3',
    participants: ['agent-1', 'contractor-2'],
    last_message: 'Perfect! The tenant will be available to let you in. Please keep me updated on what you find.',
    last_message_time: '2024-01-13T11:20:00Z',
    unread_count: 1,
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    user_id: 'agent-1',
    title: 'New Application Received',
    message: 'Mike Rodriguez applied for the kitchen faucet repair job',
    type: 'info',
    read: false,
    timestamp: '2024-01-12T11:15:00Z',
    action_url: '/agent/jobs/job-1/applications',
  },
  {
    id: 'notif-2',
    user_id: 'contractor-2',
    title: 'Job Assignment Confirmed',
    message: 'You have been assigned to the electrical outlet repair job',
    type: 'success',
    read: true,
    timestamp: '2024-01-13T09:00:00Z',
    action_url: '/contractor/jobs/active',
  },
];

// Helper functions
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const getPropertyById = (id: string): Property | undefined => {
  return mockProperties.find(property => property.id === id);
};

export const cancelJobById = (id: string): boolean => {
  const jobIndex = mockJobs.findIndex(job => job.id === id);
  if (jobIndex !== -1) {
    mockJobs[jobIndex].status = 'cancelled';
    return true;
  }
  return false;
};

export const getJobById = (id: string): Job | undefined => {
  return mockJobs.find(job => job.id === id);
};

export const getJobsByAgentId = (agentId: string): Job[] => {
  return mockJobs.filter(job => job.agent_id === agentId);
};

export const getJobsByStatus = (status: string): Job[] => {
  return mockJobs.filter(job => job.status === status);
};

export const getApplicationsByJobId = (jobId: string): Application[] => {
  return mockApplications.filter(app => app.job_id === jobId);
};

export const getPropertiesByAgentId = (agentId: string): Property[] => {
  return mockProperties.filter(property => property.agent_id === agentId);
};