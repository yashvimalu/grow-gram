/**
 * Dummy data for the green credit application
 */

export interface User {
  id: string;
  name: string;
  email: string;
  type: 'individual' | 'enterprise';
  greenCredits: number;
  joinedDate: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  products: string[];
  greenCreditScore: number;
  sustainabilityRating: number;
  location: string;
  description: string;
  image: string;
  totalCreditsEarned: number;
}

export interface Enterprise {
  id: string;
  name: string;
  industry: string;
  size: 'startup' | 'small' | 'medium' | 'large';
  greenCreditScore: number;
  location: string;
  description: string;
  image: string;
  carbonFootprint: number;
  sustainabilityGoals: string[];
}

export interface Transaction {
  id: string;
  userId: string;
  vendorId?: string;
  enterpriseId?: string;
  amount: number;
  greenCreditsEarned: number;
  type: 'purchase' | 'investment' | 'trade';
  status: 'completed' | 'pending' | 'failed';
  date: string;
  description: string;
}

export interface InvestmentPlan {
  id: string;
  name: string;
  risk: 'Low' | 'Medium' | 'High';
  growth: 'Stable' | 'Moderate' | 'Aggressive';
  description: string;
  suggestedAmount: number;
  expectedReturn: number;
  duration: string;
  greenImpact: string;
}

// Generate 59 vendors
export const vendors: Vendor[] = Array.from({ length: 59 }, (_, i) => {
  const categories = ['Solar Energy', 'Wind Power', 'Electric Vehicles', 'Sustainable Food', 'Green Building', 'Waste Management', 'Water Conservation', 'Carbon Capture'];
  const locations = ['New York', 'San Francisco', 'London', 'Berlin', 'Tokyo', 'Sydney', 'Toronto', 'Amsterdam'];
  
  return {
    id: `vendor_${i + 1}`,
    name: `EcoVendor ${i + 1}`,
    category: categories[i % categories.length],
    products: [`Product A${i + 1}`, `Product B${i + 1}`, `Product C${i + 1}`],
    greenCreditScore: Math.floor(Math.random() * 50) + 50,
    sustainabilityRating: Math.floor(Math.random() * 5) + 1,
    location: locations[i % locations.length],
    description: `Leading sustainable ${categories[i % categories.length].toLowerCase()} provider committed to environmental excellence.`,
    image: `/api/placeholder/200/150?text=Vendor${i + 1}`,
    totalCreditsEarned: Math.floor(Math.random() * 10000) + 1000,
  };
});

// Generate 50 enterprises
export const enterprises: Enterprise[] = Array.from({ length: 50 }, (_, i) => {
  const industries = ['Technology', 'Manufacturing', 'Healthcare', 'Finance', 'Retail', 'Transportation', 'Energy', 'Construction'];
  const sizes: ('startup' | 'small' | 'medium' | 'large')[] = ['startup', 'small', 'medium', 'large'];
  const locations = ['New York', 'San Francisco', 'London', 'Berlin', 'Tokyo', 'Sydney', 'Toronto', 'Amsterdam'];
  
  return {
    id: `enterprise_${i + 1}`,
    name: `GreenCorp ${i + 1}`,
    industry: industries[i % industries.length],
    size: sizes[i % sizes.length],
    greenCreditScore: Math.floor(Math.random() * 40) + 60,
    location: locations[i % locations.length],
    description: `Innovative ${industries[i % industries.length].toLowerCase()} company focused on sustainable business practices.`,
    image: `/api/placeholder/200/150?text=Corp${i + 1}`,
    carbonFootprint: Math.floor(Math.random() * 1000) + 100,
    sustainabilityGoals: ['Carbon Neutral by 2030', 'Renewable Energy Usage', 'Waste Reduction'],
  };
});

// Sample transactions
export const sampleTransactions: Transaction[] = [
  {
    id: 'tx_001',
    userId: 'user_1',
    vendorId: 'vendor_1',
    amount: 250,
    greenCreditsEarned: 25,
    type: 'purchase',
    status: 'completed',
    date: '2024-01-15',
    description: 'Solar panel installation consultation',
  },
  {
    id: 'tx_002',
    userId: 'enterprise_1',
    vendorId: 'vendor_3',
    amount: 5000,
    greenCreditsEarned: 150,
    type: 'purchase',
    status: 'completed',
    date: '2024-01-10',
    description: 'Electric vehicle fleet upgrade',
  },
];

// Sample investment plans
export const sampleInvestmentPlans: InvestmentPlan[] = [
  {
    id: 'plan_001',
    name: 'Green Starter Fund',
    risk: 'Low',
    growth: 'Stable',
    description: 'Conservative investment in established green technologies with steady returns.',
    suggestedAmount: 1000,
    expectedReturn: 5.5,
    duration: '12 months',
    greenImpact: 'Low carbon footprint, renewable energy focus',
  },
  {
    id: 'plan_002',
    name: 'Eco Growth Portfolio',
    risk: 'Medium',
    growth: 'Moderate',
    description: 'Balanced approach targeting emerging sustainable technologies.',
    suggestedAmount: 2500,
    expectedReturn: 8.2,
    duration: '18 months',
    greenImpact: 'Medium impact, diverse sustainability sectors',
  },
  {
    id: 'plan_003',
    name: 'Climate Innovation Fund',
    risk: 'High',
    growth: 'Aggressive',
    description: 'High-growth investment in cutting-edge climate solutions and carbon capture.',
    suggestedAmount: 5000,
    expectedReturn: 12.8,
    duration: '24 months',
    greenImpact: 'High impact, breakthrough climate technologies',
  },
];

// Sample users
export const sampleUsers: User[] = [
  {
    id: 'user_1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    type: 'individual',
    greenCredits: 1250,
    joinedDate: '2023-12-01',
  },
  {
    id: 'enterprise_1',
    name: 'TechCorp Ltd',
    email: 'admin@techcorp.com',
    type: 'enterprise',
    greenCredits: 8500,
    joinedDate: '2023-10-15',
  },
];
