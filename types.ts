export interface BusinessType {
  id: string;
  name: string;
  description: string;
  cost: number;
  baseRevenue: number;
  revenuePerSecond: number; // Base revenue potential
  riskLevel: 'Low' | 'Medium' | 'High';
  growthRate: number;
  icon: string; // Lucide icon name
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  multiplier: number; // e.g., 1.1 for +10%
  type: 'efficiency' | 'revenue' | 'risk_reduction';
  purchased: boolean;
}

export interface Employee {
  id: string;
  name: string;
  salary: number; // Daily salary
  skill: number; // 0-1 multiplier
  morale: number; // 0-1
  type: 'manager' | 'worker' | 'marketer';
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  impact: {
    money?: number;
    reputation?: number;
    demand?: number;
  };
  duration: number; // In game days
}

export interface FinancialRecord {
  day: number;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface GameState {
  cash: number;
  day: number;
  reputation: number; // 0-5 stars
  ownedBusinessIds: string[]; // CHANGED: Array of strings to support multiple businesses
  upgrades: string[]; // IDs of purchased upgrades
  employees: Employee[];
  loan: {
    amount: number;
    interestRate: number;
  };
  history: FinancialRecord[];
  marketDemand: number; // 0.5 to 1.5
  events: GameEvent[];
  lastSaveTime: number;
  settings: {
    soundEnabled: boolean;
  };
}

export interface UserProfile {
  uid: string;
  email: string | null;
  isAnonymous: boolean;
  lastLogin: number;
}

export type ViewState = 'dashboard' | 'business' | 'upgrades' | 'employees' | 'finance' | 'settings';