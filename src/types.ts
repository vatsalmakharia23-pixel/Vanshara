export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  role: 'Karta' | 'Co-Coparcener' | 'Member' | 'Guardian';
  avatar: string;
  monthlyIncome: number;
  monthlyExpenses: number;
  panNumber: string;
  insuranceCover: string;
}

export interface ConnectedAccount {
  id: string;
  institution: string;
  accountType: 'Bank Account' | 'Demat/Equity' | 'Mutual Fund Folio' | 'PPF/EPF' | 'Fixed Deposit' | 'Gold Locker' | 'Real Estate Deed';
  holder: string;
  balance: number;
  accountNumber: string;
  status: 'Synced' | 'Review Required' | 'Disconnected';
  lastSynced: string;
}

export interface FinancialGoal {
  id: string;
  name: string;
  category: 'Education' | 'Wedding' | 'Retirement' | 'Real Estate' | 'Wealth Preservation';
  targetAmount: number;
  currentAmount: number;
  targetYear: number;
  priority: 'High' | 'Medium' | 'Low';
  status: 'On Track' | 'At Risk' | 'Needs Attention';
}

export interface AssetClass {
  name: string;
  amount: number;
  percentage: number;
  icon: string;
  color: string;
}

export interface LiabilityClass {
  name: string;
  amount: number;
  percentage: number;
  interestRate: string;
  lender: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  category: 'Tax (ITR)' | 'Property Deed' | 'Identity/KYC' | 'Will & Estate' | 'Investment Statement';
  owner: string;
  fileSize: string;
  uploadedDate: string;
  status: 'Verified' | 'Analyzing' | 'Needs Update';
  ocrSummary: string;
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impact: string;
  category: 'Tax Planning' | 'Asset Allocation' | 'Estate Law' | 'Insurance Optimization' | 'HUF Setup';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Active' | 'Implemented' | 'Dismissed';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
