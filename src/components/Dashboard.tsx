import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  Coins,
  Building,
  Percent,
  Shield,
  Wallet,
  Target,
  FolderLock,
  Sparkles,
  Scale,
  UserCheck,
  BarChart as BarChartIcon,
  Settings,
  ChevronRight,
  ChevronDown,
  LogOut,
  Plus,
  Search,
  FileText,
  Send,
  Check,
  Briefcase,
  ShieldAlert,
  RefreshCw,
  Download,
  Upload,
  Calendar,
  Layers,
  ArrowUpRight,
  TrendingDown,
  Clock,
  Heart,
  FileSpreadsheet,
  Phone,
  Mail,
  Sliders,
  CheckCircle,
  Bell,
  Mic,
  Info,
  Activity,
  Star,
  User,
  Menu,
  X
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  LineChart, 
  Line 
} from 'recharts';

interface DashboardProps {
  onLogout: () => void;
}

// 12 Months Net Worth Growth (from 6.10 Cr to 7.25 Cr)
const netWorthGrowthData = [
  { month: 'Jul 2025', value: 6.10 },
  { month: 'Aug 2025', value: 6.20 },
  { month: 'Sep 2025', value: 6.32 },
  { month: 'Oct 2025', value: 6.45 },
  { month: 'Nov 2025', value: 6.52 },
  { month: 'Dec 2025', value: 6.68 },
  { month: 'Jan 2026', value: 6.75 },
  { month: 'Feb 2026', value: 6.88 },
  { month: 'Mar 2026', value: 6.95 },
  { month: 'Apr 2026', value: 7.08 },
  { month: 'May 2026', value: 7.18 },
  { month: 'Jun 2026', value: 7.25 }
];

// Donut Chart: Asset Allocation
const assetAllocationData = [
  { name: 'Real Estate', value: 4.80, color: '#0E4D45', percentage: '45.3%' },
  { name: 'Equity & MF', value: 2.10, color: '#1E824C', percentage: '19.8%' },
  { name: 'Business', value: 1.20, color: '#3A539B', percentage: '11.3%' },
  { name: 'Retirement', value: 0.72, color: '#8E44AD', percentage: '6.8%' },
  { name: 'FD & Bonds', value: 0.65, color: '#D35400', percentage: '6.1%' },
  { name: 'Gold', value: 0.55, color: '#C99A2E', percentage: '5.2%' },
  { name: 'Cash', value: 0.38, color: '#16A085', percentage: '3.6%' }
];

// Custom Colors for Donut Chart
const COLORS = ['#0E4D45', '#1E824C', '#3A539B', '#8E44AD', '#D35400', '#C99A2E', '#16A085'];

export default function Dashboard({ onLogout }: DashboardProps) {
  // Current Tab ID: lowercased snake_case representing the 15 requested items
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  
  // Simulation states
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([
    {
      id: "welcome",
      sender: "assistant",
      content: "Good evening, Vatsal. I have updated the Vanshara joint ledger with today's banking reports. Your consolidated wealth score remains strong at 89. How can I assist you with HUF inheritance divisions, tax sweeps, or SIP optimization today?",
      timestamp: "08:30 PM"
    }
  ]);
  const [userPrompt, setUserPrompt] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);

  // Goal State
  const [goalsList, setGoalsList] = useState<any[]>([
    { id: 1, name: "Priya — US Master's Education", group: "Individual", target: 1.15, saved: 0.4255, year: 2031, progress: 37, monthlyContribution: "₹1,20,000", projectedCompletion: "July 2031", aiProbability: 88, status: "At Risk" },
    { id: 2, name: "Vatsal — Buy a Car", group: "Individual", target: 0.18, saved: 0.1152, year: 2027, progress: 64, monthlyContribution: "₹45,000", projectedCompletion: "October 2027", aiProbability: 94, status: "On Track" },
    { id: 3, name: "Vatsal — Personal Investing", group: "Individual", target: 0.50, saved: 0.205, year: 2028, progress: 41, monthlyContribution: "₹80,000", projectedCompletion: "March 2028", aiProbability: 85, status: "At Risk" },
    { id: 4, name: "Anjali — Clinic Upgrade", group: "Individual", target: 0.25, saved: 0.1275, year: 2028, progress: 51, monthlyContribution: "₹35,000", projectedCompletion: "December 2028", aiProbability: 91, status: "On Track" },
    { id: 5, name: "Home Renovation", group: "Household", target: 0.35, saved: 0.252, year: 2027, progress: 72, monthlyContribution: "₹60,000", projectedCompletion: "May 2027", aiProbability: 97, status: "On Track" },
    { id: 6, name: "Emergency Fund", group: "Household", target: 0.50, saved: 0.50, year: 2026, progress: 100, monthlyContribution: "₹0 (Complete)", projectedCompletion: "Completed", aiProbability: 100, status: "Fully Funded" },
    { id: 7, name: "Family Vacation (Europe)", group: "Household", target: 0.12, saved: 0.0696, year: 2027, progress: 58, monthlyContribution: "₹25,000", projectedCompletion: "April 2027", aiProbability: 89, status: "On Track" },
    { id: 8, name: "New Property Purchase", group: "Household", target: 3.00, saved: 0.57, year: 2033, progress: 19, monthlyContribution: "₹2,10,000", projectedCompletion: "November 2033", aiProbability: 72, status: "At Risk" },
    { id: 9, name: "Father's Retirement Corpus", group: "Family", target: 9.20, saved: 7.728, year: 2032, progress: 84, monthlyContribution: "₹4,50,000", projectedCompletion: "September 2032", aiProbability: 96, status: "On Track" },
    { id: 10, name: "Family Business Expansion", group: "Family", target: 1.50, saved: 0.69, year: 2029, progress: 46, monthlyContribution: "₹1,50,000", projectedCompletion: "January 2029", aiProbability: 90, status: "On Track" },
    { id: 11, name: "Grandchildren Education Fund", group: "Family", target: 0.40, saved: 0.088, year: 2038, progress: 22, monthlyContribution: "₹15,000", projectedCompletion: "August 2038", aiProbability: 79, status: "At Risk" },
    { id: 12, name: "Trust Creation Readiness", group: "Family", target: 0.10, saved: 0.057, year: 2026, progress: 57, monthlyContribution: "N/A (One-time)", projectedCompletion: "December 2026", aiProbability: 95, status: "On Track" },
    { id: 13, name: "Rohan — Ivy League MS Fund", group: "Individual", target: 1.20, saved: 0.90, year: 2028, progress: 75, monthlyContribution: "₹1,10,000", projectedCompletion: "August 2028", aiProbability: 93, status: "On Track", isExtra: true },
    { id: 14, name: "Diya — Undergraduate Medical", group: "Individual", target: 1.80, saved: 0.846, year: 2030, progress: 47, monthlyContribution: "₹95,000", projectedCompletion: "June 2030", aiProbability: 86, status: "At Risk", isExtra: true },
    { id: 15, name: "Solar Grid Power Installation", group: "Household", target: 0.08, saved: 0.072, year: 2026, progress: 90, monthlyContribution: "₹40,000", projectedCompletion: "September 2026", aiProbability: 99, status: "On Track", isExtra: true },
    { id: 16, name: "HUF Charitable Trust Fund", group: "Family", target: 1.00, saved: 0.30, year: 2035, progress: 30, monthlyContribution: "₹50,000", projectedCompletion: "October 2035", aiProbability: 81, status: "At Risk", isExtra: true }
  ]);
  const [showAddGoalModal, setShowAddGoalModal] = useState<boolean>(false);
  const [newGoalName, setNewGoalName] = useState<string>('');
  const [newGoalTarget, setNewGoalTarget] = useState<string>('');
  const [newGoalYear, setNewGoalYear] = useState<string>('2030');
  const [newGoalGroup, setNewGoalGroup] = useState<string>('Individual');

  // Assets State
  const [assetsList, setAssetsList] = useState<any[]>([
    { id: 1, name: "3 BHK Apartment, Pune", type: "Property", value: "₹2.6 Cr", owner: "Mahesh", nomineeStatus: "Nominee set", nomineeName: "Sushila Agarwal" },
    { id: 2, name: "Family Bungalow, Nashik", type: "Property", value: "₹1.8 Cr", owner: "Rajendra", nomineeStatus: "Nominee MISSING", nomineeName: "" },
    { id: 3, name: "Commercial Shop, Pune", type: "Property", value: "₹40 L", owner: "Joint", nomineeStatus: "Nominee set", nomineeName: "Mahesh Agarwal" },
    { id: 4, name: "Agarwal Textiles Pvt Ltd", type: "Business", value: "₹1.2 Cr", owner: "Mahesh & Suresh", nomineeStatus: "N/A", nomineeName: "" },
    { id: 5, name: "Gold (1.1 kg)", type: "Gold", value: "₹55 L", owner: "Sushila", nomineeStatus: "Nominee MISSING", nomineeName: "" },
    { id: 6, name: "Vehicles (2 cars + 1 SUV)", type: "Vehicle", value: "₹38 L", owner: "Family", nomineeStatus: "—", nomineeName: "" }
  ]);
  const [selectedAssetForNominee, setSelectedAssetForNominee] = useState<any | null>(null);
  const [nomineeInputName, setNomineeInputName] = useState<string>('');
  const [assetFilter, setAssetFilter] = useState<string>('All');
  const [goalFilter, setGoalFilter] = useState<string>('All');
  const [showAllGoals, setShowAllGoals] = useState<boolean>(false);

  // Document Vault state
  const [uploadedDocs, setUploadedDocs] = useState<any[]>([
    { id: 1, name: "Apartment Sale Deed.pdf", category: "Property Papers", owner: "Mahesh Agarwal", date: "2026-05-10", size: "4.2 MB", status: "AI-extracted" },
    { id: 2, name: "HDFC Term Plan 2024.pdf", category: "Insurance Policies", owner: "Sushila Agarwal", date: "2026-06-20", size: "2.8 MB", status: "AI-extracted" },
    { id: 3, name: "ITR FY24-25.pdf", category: "Tax Returns", owner: "Mahesh Agarwal", date: "2024-11-15", size: "1.2 MB", status: "AI-extracted" },
    { id: 4, name: "Home Loan Agreement.pdf", category: "Loan Documents", owner: "Joint (Mahesh & Suresh)", date: "2026-06-25", size: "5.5 MB", status: "AI-extracted" },
    { id: 5, name: "Mutual Fund CAS.pdf", category: "Investment Statements", owner: "Vatsal Agarwal", date: "2026-06-26", size: "3.1 MB", status: "AI-extracted" },
    { id: 6, name: "Draft Will – Rajendra.pdf", category: "Wills & Trust", owner: "Rajendra Agarwal", date: "2026-06-27", size: "1.9 MB", status: "AI-extracted" }
  ]);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // What-If Simulator & Voice Assistant State
  const [isListening, setIsListening] = useState<boolean>(false);
  const [simulatorIncome, setSimulatorIncome] = useState<number>(6.5);
  const [simulatorExpenses, setSimulatorExpenses] = useState<number>(2.8);
  const [simulatorRetirementAge, setSimulatorRetirementAge] = useState<number>(60);

  // Settings & Subscription State
  const [mfaEnabled, setMfaEnabled] = useState<boolean>(true);
  const [rbacEnabled, setRbacEnabled] = useState<boolean>(true);
  const [consentSharingEnabled, setConsentSharingEnabled] = useState<boolean>(true);
  const [biometricLoginEnabled, setBiometricLoginEnabled] = useState<boolean>(false);
  const [currentPlan, setCurrentPlan] = useState<string>("Family Plus");
  const [emailNotifications, setEmailNotifications] = useState<boolean>(true);
  const [smsNotifications, setSmsNotifications] = useState<boolean>(true);
  const [whatsappNotifications, setWhatsappNotifications] = useState<boolean>(true);

  // --- FAMILY MEMBERS STATE & INTERFACES ---
  interface FamilyMember {
    id: string;
    name: string;
    role: string;
    relation: string;
    age: number;
    annualIncome: string;
    investments: string;
    insuranceCover: string;
    activeGoals: number;
    risk: 'Low' | 'Moderate' | 'High';
    permission: 'Admin' | 'Viewer' | 'Editor' | 'Owner';
    household: 'Rajendra' | 'Suresh';
    email: string;
  }

  const DEFAULT_MEMBERS: FamilyMember[] = [
    {
      id: 'rajendra',
      name: 'Rajendra Agarwal',
      role: 'Patriarch / Grandfather',
      relation: 'Patriarch',
      age: 68,
      annualIncome: '₹18 L (pension + rent)',
      investments: '₹1.4 Cr',
      insuranceCover: '₹50 L',
      activeGoals: 1,
      risk: 'Low',
      permission: 'Admin',
      household: 'Rajendra',
      email: 'rajendra.agarwal@vanshara.com'
    },
    {
      id: 'sushila',
      name: 'Sushila Agarwal',
      role: 'Grandmother',
      relation: 'Grandmother',
      age: 64,
      annualIncome: '—',
      investments: '₹35 L',
      insuranceCover: '₹25 L',
      activeGoals: 1,
      risk: 'Low',
      permission: 'Viewer',
      household: 'Rajendra',
      email: 'sushila.agarwal@vanshara.com'
    },
    {
      id: 'mahesh',
      name: 'Mahesh Agarwal',
      role: 'Father / Business Owner',
      relation: 'Father',
      age: 53,
      annualIncome: '₹62 L',
      investments: '₹1.9 Cr',
      insuranceCover: '₹1.5 Cr',
      activeGoals: 4,
      risk: 'Moderate',
      permission: 'Admin',
      household: 'Rajendra',
      email: 'mahesh.agarwal@vanshara.com'
    },
    {
      id: 'anjali',
      name: 'Dr. Anjali Agarwal',
      role: 'Mother / Doctor',
      relation: 'Mother',
      age: 49,
      annualIncome: '₹48 L',
      investments: '₹95 L',
      insuranceCover: '₹1 Cr',
      activeGoals: 3,
      risk: 'Moderate',
      permission: 'Admin',
      household: 'Rajendra',
      email: 'anjali.agarwal@vanshara.com'
    },
    {
      id: 'suresh',
      name: 'Suresh Agarwal',
      role: 'Uncle / Senior Executive',
      relation: 'Uncle',
      age: 50,
      annualIncome: '₹54 L',
      investments: '₹1.1 Cr',
      insuranceCover: '₹1.2 Cr',
      activeGoals: 3,
      risk: 'Moderate',
      permission: 'Editor',
      household: 'Suresh',
      email: 'suresh.agarwal@vanshara.com'
    },
    {
      id: 'kavita',
      name: 'Kavita Agarwal',
      role: 'Aunt / Chartered Accountant',
      relation: 'Aunt',
      age: 46,
      annualIncome: '₹40 L',
      investments: '₹70 L',
      insuranceCover: '₹60 L',
      activeGoals: 2,
      risk: 'Moderate',
      permission: 'Editor',
      household: 'Suresh',
      email: 'kavita.agarwal@vanshara.com'
    },
    {
      id: 'vatsal',
      name: 'Vatsal Agarwal',
      role: 'Son (You) / Software Engineer',
      relation: 'Son',
      age: 27,
      annualIncome: '₹28 L',
      investments: '₹32 L',
      insuranceCover: '₹40 L',
      activeGoals: 2,
      risk: 'High',
      permission: 'Owner',
      household: 'Rajendra',
      email: 'vatsal.agarwal@vanshara.com'
    },
    {
      id: 'priya',
      name: 'Priya Agarwal',
      role: 'Daughter / Student',
      relation: 'Daughter',
      age: 22,
      annualIncome: '—',
      investments: '₹6 L',
      insuranceCover: '₹15 L',
      activeGoals: 1,
      risk: 'High',
      permission: 'Viewer',
      household: 'Rajendra',
      email: 'priya.agarwal@vanshara.com'
    }
  ];

  const [membersList, setMembersList] = useState<FamilyMember[]>(DEFAULT_MEMBERS);
  const [showInviteModal, setShowInviteModal] = useState<boolean>(false);
  
  // Invite Form States
  const [inviteName, setInviteName] = useState('');
  const [inviteRole, setInviteRole] = useState('');
  const [inviteRelation, setInviteRelation] = useState('');
  const [inviteAge, setInviteAge] = useState('');
  const [inviteIncome, setInviteIncome] = useState('');
  const [inviteInvestments, setInviteInvestments] = useState('');
  const [inviteInsurance, setInviteInsurance] = useState('');
  const [inviteGoals, setInviteGoals] = useState('1');
  const [inviteRisk, setInviteRisk] = useState<'Low' | 'Moderate' | 'High'>('Moderate');
  const [invitePermission, setInvitePermission] = useState<'Admin' | 'Viewer' | 'Editor' | 'Owner'>('Editor');
  const [inviteHousehold, setInviteHousehold] = useState<'Rajendra' | 'Suresh'>('Rajendra');
  const [inviteEmail, setInviteEmail] = useState('');
  // ------------------------------------------

  // Today's Date formatting
  const todayDateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Sidebar items: (icon + label, in this order)
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'family_members', label: 'Family Members', icon: Users },
    { id: 'wealth_overview', label: 'Wealth Overview', icon: TrendingUp },
    { id: 'investments', label: 'Investments', icon: Coins },
    { id: 'banking', label: 'Banking', icon: Building },
    { id: 'loans', label: 'Loans', icon: Percent },
    { id: 'insurance', label: 'Insurance', icon: Shield },
    { id: 'assets', label: 'Assets', icon: Wallet },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'document_vault', label: 'Document Vault', icon: FolderLock },
    { id: 'ai_family_cfo', label: 'AI Family CFO', icon: Sparkles },
    { id: 'estate_planning', label: 'Estate Planning', icon: Scale },
    { id: 'advisors', label: 'Advisors', icon: UserCheck },
    { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSync = () => {
    setIsSyncing(true);
    triggerToast("Contacting Zerodha, Groww & State Bank of India APIs...");
    setTimeout(() => {
      setIsSyncing(false);
      triggerToast("All family bank nodes and demat portfolios synced successfully.");
    }, 2000);
  };

  const handleSendMessage = (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    const promptToSend = customPrompt || userPrompt;
    if (!promptToSend.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', content: promptToSend, timestamp: "Just now" };
    setChatMessages(prev => [...prev, userMsg]);
    if (!customPrompt) {
      setUserPrompt('');
    }
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "I have analyzed your family assets and checked the latest sovereign tax guidelines. Based on your current liquid reserves, we recommend routing excess capital into the SBI MaxGain sweep account to reduce your home loan interest.";
      
      const lower = promptToSend.toLowerCase();
      
      if (lower.includes('healthy') || lower.includes('health') || lower.includes('how financially healthy')) {
        replyText = "Family Wealth Score 89/100, Net Worth ₹7.25 Cr, Monthly Savings Rate 36%, Emergency Fund 12 months, Diversification Excellent, Retirement Readiness 84%, Estate Readiness 57%. Strong overall; estate planning, nominee updates and insurance optimisation need attention.";
      } else if (lower.includes('retire') || lower.includes('father') || lower.includes('three years') || lower.includes('3 years')) {
        replyText = "Achievable. Increase SIP by ₹15,000/mo, continue current retirement investments, avoid new long-term loans, build a healthcare reserve. Projected Retirement Corpus ₹9.2 Cr, Success Probability 95%.";
      } else if (lower.includes('close our home loan') || lower.includes('home loan') || lower.includes('close') || lower.includes('repayment')) {
        replyText = "Home loan rate 8.25% vs expected portfolio return 11.4%. Continue EMIs and investing; use annual bonuses for partial prepayment. Estimated extra wealth after 15 years: ₹48.6 L.";
      } else if (lower.includes('study in the us') || lower.includes('daughter') || lower.includes('study') || lower.includes('education')) {
        replyText = "Cost ₹1.15 Cr, current fund ₹42 L, gap ₹73 L. Increase monthly investment by ₹62,000, invest bonuses, reduce idle cash, shift low-performers. Goal probability 92%.";
      } else if (lower.includes('estate planning') || lower.includes('estate') || lower.includes('when should our family start')) {
        replyText = "Assets > ₹7 Cr, multiple property owners, business ownership, 8 beneficiaries — begin within 12–18 months. Sequence: Asset Mapping → Nominee Review → Will Preparation → Trust Consultation → Distribution Planning → Annual Review.";
      } else if (lower.includes('optimize') || lower.includes('investments') || lower.includes('portfolio')) {
        replyText = "Based on our analysis, your current portfolio yields 11.4% expected annual returns. Reallocating ₹21 L idle cash from savings accounts into liquid debt funds or equity arbitrage can boost annual yields by ₹1.8 L while keeping risk profiles stable.";
      } else if (lower.includes('tax') || lower.includes('saving') || lower.includes('opportunities')) {
        replyText = "We have identified active tax saving opportunities up to ₹2.3 L this financial year. Under the HUF (Hindu Undivided Family) framework, creating a separate HUF demat account and maximizing Section 80C, 80D, and NPS allocations can reduce overall tax brackets substantially.";
      } else if (lower.includes('30-year') || lower.includes('forecast') || lower.includes('wealth forecast')) {
        replyText = "With your current savings rate of 36% and net worth of ₹7.25 Cr, compounding at a conservative 11% CAGR over 30 years projects a multi-generational legacy pool of ~₹145 Cr. Ensuring trust structures are in place will prevent 30% inheritance leakages.";
      } else if (lower.includes('emergency') || lower.includes('emergency fund') || lower.includes('safety')) {
        replyText = "Your emergency reserves stand at ₹52 L (equivalent to 12 months of expenses), which is highly secure and ₹4 L above your optimized target of ₹48 L. We recommend deploying the excess ₹4 L into tax-efficient liquid funds.";
      }

      setChatMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'assistant',
        content: replyText,
        timestamp: "Just now"
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleAddGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalName || !newGoalTarget) return;
    const targetVal = parseFloat(newGoalTarget);
    const item = {
      id: Date.now(),
      name: newGoalName,
      group: newGoalGroup,
      target: targetVal,
      saved: 0.00,
      year: parseInt(newGoalYear),
      progress: 0,
      monthlyContribution: "₹25,000",
      projectedCompletion: `Dec ${newGoalYear}`,
      aiProbability: 85,
      status: "On Track"
    };
    setGoalsList(prev => [...prev, item]);
    setNewGoalName('');
    setNewGoalTarget('');
    setShowAddGoalModal(false);
    triggerToast(`Added new family goal: "${newGoalName}" successfully.`);
  };

  const handleSaveNominee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetForNominee) return;
    setAssetsList(prev => prev.map(a => 
      a.id === selectedAssetForNominee.id 
        ? { ...a, nomineeStatus: nomineeInputName.trim() ? "Nominee set" : "Nominee MISSING", nomineeName: nomineeInputName.trim() }
        : a
    ));
    triggerToast(`Successfully updated nominee for "${selectedAssetForNominee.name}".`);
    setSelectedAssetForNominee(null);
    setNomineeInputName('');
  };

  const handleFileUploadMock = () => {
    setIsUploading(true);
    triggerToast("Uploading document to Vanshara Secure Cloud...");
    setTimeout(() => {
      const doc = {
        id: Date.now(),
        name: "Uploaded_Statement_" + Math.floor(Math.random() * 1000) + ".pdf",
        category: "Investment Statements",
        owner: "Mahesh Agarwal",
        size: "1.4 MB",
        date: new Date().toISOString().split('T')[0],
        status: "AI-extracted"
      };
      setUploadedDocs(prev => [doc, ...prev]);
      setIsUploading(false);
      triggerToast("AI OCR parsed and extracted the document successfully.");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1A1A1A] flex flex-col md:flex-row font-sans relative">
      
      {/* Dynamic Toast Message */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#0E4D45] text-white px-6 py-3 rounded-xl border border-[#C99A2E] shadow-2xl flex items-center gap-2 text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 text-[#C99A2E] animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE TOP NAVIGATION HEADER BAR */}
      <div className="md:hidden flex items-center justify-between bg-[#0C2A27] text-[#FAF8F4] px-4 py-3 border-b border-[#C99A2E]/20 sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setMobileSidebarOpen(true)}
            className="p-1.5 hover:bg-white/10 rounded-lg text-[#C99A2E] cursor-pointer focus:outline-none"
            title="Open Menu"
            id="mobile-hamburger-btn"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#0E4D45] rounded-lg flex items-center justify-center border border-[#C99A2E]/40 shadow-sm">
              <span className="font-serif text-[#C99A2E] text-sm font-bold">V</span>
            </div>
            <span className="font-serif text-base font-bold text-white tracking-tight">Vanshara</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <button 
            onClick={handleSync}
            className="p-1.5 hover:bg-white/10 rounded-lg text-gray-300 focus:outline-none"
            title="Sync Assets"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className="w-7 h-7 rounded-full bg-[#C99A2E] text-[#0C2A27] flex items-center justify-center font-bold text-[10px] border border-[#C99A2E]/30 focus:outline-none"
          >
            VA
          </button>
        </div>
      </div>

      {/* MOBILE SIDEBAR DRAWER BACKDROP */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* RESPONSIVE LEFT SIDEBAR (Dark Emerald #0C2A27) */}
      <aside className={`fixed md:sticky inset-y-0 left-0 z-50 md:z-30 w-72 h-full md:h-screen bg-[#0C2A27] text-[#FAF8F4] flex flex-col shrink-0 border-r border-[#C99A2E]/20 overflow-y-auto justify-between transition-transform duration-300 ${
        mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        
        {/* Top of Sidebar: Vanshara Logo & Close Button */}
        <div>
          <div className="p-6 border-b border-[#FAF8F4]/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#0E4D45] rounded-xl flex items-center justify-center border border-[#C99A2E]/40 shadow-inner">
                <span className="font-serif text-[#C99A2E] text-lg font-bold">V</span>
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight text-white block">Vanshara</span>
                <span className="block text-[9px] uppercase tracking-widest font-mono text-[#C99A2E]/80">Family Wealth OS</span>
              </div>
            </div>
            {/* Close button inside sidebar on mobile */}
            <button 
              onClick={() => setMobileSidebarOpen(false)}
              className="p-1.5 hover:bg-white/10 rounded-lg text-[#C99A2E] md:hidden cursor-pointer focus:outline-none"
              title="Close Menu"
              id="mobile-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links in exact order */}
          <nav className="p-4 space-y-1">
            {sidebarItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all text-left ${
                    isActive
                      ? 'bg-[#0E4D45] text-[#C99A2E] border-l-4 border-[#C99A2E] shadow-sm font-bold'
                      : 'text-[#FAF8F4]/75 hover:bg-white/5 hover:text-white'
                  }`}
                  id={`nav-${item.id}`}
                >
                  <item.icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#C99A2E]' : 'text-[#C99A2E]/60'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom of Sidebar: User Chip with Logout */}
        <div className="p-4 border-t border-[#FAF8F4]/10 bg-[#0E4D45]/20">
          <div className="flex items-center justify-between gap-2.5 bg-[#0C2A27]/60 p-2.5 rounded-xl border border-[#C99A2E]/10">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8.5 h-8.5 rounded-full bg-[#C99A2E] text-[#0C2A27] flex items-center justify-center font-bold text-xs shrink-0 border border-[#C99A2E]/30">
                VA
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-white truncate">Vatsal Agarwal</h4>
                <span className="text-[10px] text-gray-400 block font-mono truncate">Owner</span>
              </div>
            </div>
            <button 
              onClick={onLogout}
              className="text-[#C99A2E] hover:text-[#e5b343] p-1.5 hover:bg-white/5 rounded-lg transition-colors shrink-0"
              title="Logout"
              id="logout-button"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
          <div className="text-[9px] text-center text-gray-500 mt-2 font-mono">
            SECURE HUF NODES COMPLIANT • 2026
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#FAF8F4] overflow-x-hidden pb-20 md:pb-0">
        
        {/* VIEW 1: DASHBOARD HOME */}
        {activeTab === 'dashboard' && (
          <div className="p-4 md:p-8 space-y-6">

            {/* MOBILE HOME VIEW */}
            <div className="md:hidden space-y-5">
              {/* Greetings Header Card */}
              <div className="flex justify-between items-center bg-[#0E4D45] text-white p-4.5 rounded-2xl border border-[#C99A2E]/20 shadow-md relative overflow-hidden">
                <div className="space-y-0.5 relative z-10">
                  <span className="text-[9px] uppercase tracking-wider font-mono text-[#C99A2E]/90">Sovereign HUF OS</span>
                  <h2 className="text-base font-serif font-bold text-white">Good Evening, Vatsal</h2>
                  <p className="text-[9px] text-gray-300 font-mono">{todayDateStr}</p>
                </div>
                <button 
                  onClick={handleSync}
                  className="bg-[#0C2A27] text-[#C99A2E] text-[10px] font-bold py-1.5 px-3 rounded-xl border border-[#C99A2E]/40 flex items-center gap-1.5 cursor-pointer shadow-sm focus:outline-none relative z-10"
                >
                  <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>Sync</span>
                </button>
                {/* Visual decoration overlay */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#C99A2E]/5 to-transparent rounded-full pointer-events-none" />
              </div>

              {/* Net Worth & Family Wealth Score Side-by-Side */}
              <div className="grid grid-cols-12 gap-3.5">
                {/* Net Worth */}
                <div className="col-span-7 bg-white p-4 rounded-2xl border border-[#C99A2E]/10 shadow-3xs flex flex-col justify-between relative overflow-hidden">
                  {isSyncing && (
                    <div className="absolute inset-0 bg-white/75 z-10 flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-[#0E4D45] border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  <div>
                    <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider block">Net Worth</span>
                    <span className="text-xl font-serif font-extrabold text-[#0E4D45] tracking-tight mt-1 block">₹7.25 Cr</span>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">↑ 18.8%</span>
                    <span className="text-[8px] text-gray-400 font-mono">8 Demats</span>
                  </div>
                </div>

                {/* Family Wealth Score */}
                <div className="col-span-5 bg-white p-4 rounded-2xl border border-[#C99A2E]/10 shadow-3xs flex flex-col justify-between text-center relative overflow-hidden">
                  <div className="mx-auto w-11 h-11 rounded-full border-4 border-emerald-500/10 border-t-[#C99A2E] flex items-center justify-center relative">
                    <span className="text-sm font-serif font-bold text-[#0E4D45]">89</span>
                  </div>
                  <div className="mt-1">
                    <span className="text-[8px] text-gray-400 font-mono uppercase block">HUF Score</span>
                    <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded block mt-0.5 w-max mx-auto">Premium</span>
                  </div>
                </div>
              </div>

              {/* Today's AI Insight */}
              <div className="bg-[#FAF2E8] border border-[#C99A2E]/30 p-4 rounded-2xl shadow-3xs space-y-2 relative overflow-hidden">
                <div className="flex items-center gap-2 text-amber-950 font-serif font-bold text-xs">
                  <Sparkles className="w-4 h-4 text-[#C99A2E] shrink-0" />
                  <span>Today's AI Insight</span>
                </div>
                <p className="text-[11px] text-gray-700 leading-relaxed font-sans">
                  HUF partition optimization can reduce family tax liabilities by <strong className="text-[#0E4D45]">₹2.3L</strong> this quarter. Route excess cash sweeps into SBI MaxGain.
                </p>
                <div className="flex gap-2 pt-1">
                  <button 
                    onClick={() => {
                      setActiveTab('ai_family_cfo');
                      triggerToast("Switching to AI Family CFO console...");
                    }}
                    className="bg-[#0E4D45] text-white text-[10px] font-bold py-1.5 px-3 rounded-lg border border-[#C99A2E]/20 cursor-pointer"
                  >
                    Ask AI CFO
                  </button>
                  <button 
                    onClick={() => triggerToast("Insight saved to active report drafts.")}
                    className="bg-white text-gray-700 text-[10px] font-bold py-1.5 px-3 rounded-lg border border-gray-200 cursor-pointer"
                  >
                    Save Draft
                  </button>
                </div>
                <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#C99A2E]/5 rounded-tl-full pointer-events-none" />
              </div>

              {/* Upcoming Bills */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <h3 className="font-serif font-bold text-[#0E4D45] text-xs">Upcoming Commitments</h3>
                  <span className="text-[8px] font-mono text-red-500 font-bold bg-red-50 px-1.5 py-0.5 rounded animate-pulse">Action Required</span>
                </div>
                <div className="bg-white border border-gray-150 rounded-2xl shadow-3xs divide-y divide-gray-100">
                  <div className="p-3 flex items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <strong className="block text-[#0E4D45] font-serif text-xs">HDFC Life Premium</strong>
                      <span className="text-[9px] text-red-500 font-mono font-semibold block font-semibold">₹24,500 • Due in 3 days</span>
                    </div>
                    <button 
                      onClick={() => triggerToast("Redirecting to secured bill pay... OTP generated.")}
                      className="bg-[#0E4D45] hover:bg-[#0C2A27] text-white text-[10px] font-bold py-1 px-2.5 rounded-lg border border-[#C99A2E]/30 cursor-pointer"
                    >
                      Pay
                    </button>
                  </div>
                  <div className="p-3 flex items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <strong className="block text-[#0E4D45] font-serif text-xs">SBI Home Loan EMI</strong>
                      <span className="text-[9px] text-gray-400 font-mono block font-medium">₹1,85,000 • Due in 7 days</span>
                    </div>
                    <span className="text-[9px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded font-bold font-mono">Auto-Pay</span>
                  </div>
                  <div className="p-3 flex items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <strong className="block text-[#0E4D45] font-serif text-xs">CA Retainer Invoice</strong>
                      <span className="text-[9px] text-amber-600 font-mono block font-semibold">₹15,000 • Due in 10 days</span>
                    </div>
                    <button 
                      onClick={() => triggerToast("CA Retainer retainer invoice approved & auto-scheduled.")}
                      className="bg-gray-50 border border-gray-200 text-gray-700 text-[10px] font-bold py-1 px-2.5 rounded-lg cursor-pointer"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-2">
                <h3 className="font-serif font-bold text-[#0E4D45] text-xs px-1">Quick HUF Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => { setActiveTab('family_members'); }}
                    className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-3xs hover:border-[#C99A2E]/40 text-left space-y-1.5 focus:outline-none"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#0E4D45] flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0E4D45] text-xs leading-none">Add Member</h4>
                      <span className="text-[9px] text-gray-400 font-sans block mt-1">Invite coparceners</span>
                    </div>
                  </button>

                  <button 
                    onClick={() => { setActiveTab('document_vault'); }}
                    className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-3xs hover:border-[#C99A2E]/40 text-left space-y-1.5 focus:outline-none"
                  >
                    <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Upload className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0E4D45] text-xs leading-none">Upload File</h4>
                      <span className="text-[9px] text-gray-400 font-sans block mt-1">OCR document parse</span>
                    </div>
                  </button>

                  <button 
                    onClick={() => { setActiveTab('advisors'); }}
                    className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-3xs hover:border-[#C99A2E]/40 text-left space-y-1.5 focus:outline-none"
                  >
                    <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0E4D45] text-xs leading-none">Consult Expert</h4>
                      <span className="text-[9px] text-gray-400 font-sans block mt-1">Connect with CA/RM</span>
                    </div>
                  </button>

                  <button 
                    onClick={() => { setActiveTab('ai_family_cfo'); }}
                    className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-3xs hover:border-[#C99A2E]/40 text-left space-y-1.5 focus:outline-none"
                  >
                    <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-[#C99A2E]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0E4D45] text-xs leading-none">AI What-If</h4>
                      <span className="text-[9px] text-gray-400 font-sans block mt-1">Simulate investments</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Monthly Savings */}
              <div className="bg-white p-4.5 rounded-2xl border border-gray-150 shadow-3xs space-y-3 relative overflow-hidden">
                {isSyncing && (
                  <div className="absolute inset-0 bg-white/75 z-10 flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-[#0E4D45] border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                <div className="flex justify-between items-baseline">
                  <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider block">Monthly Net Savings</span>
                  <span className="text-base font-serif font-bold text-[#0E4D45]">₹4.6 L / mo</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#0E4D45] h-full w-[36%] rounded-full" />
                </div>
                <div className="flex justify-between items-center text-[10px] text-gray-500">
                  <span>Savings Rate: <strong className="text-[#0E4D45]">36%</strong></span>
                  <span>Target: ₹12.5L</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] pt-2 border-t border-gray-50 font-sans font-sans">
                  <div className="bg-[#FAF8F4] p-2 rounded-lg border border-gray-100">
                    <span className="text-gray-400 block font-mono text-[8px] uppercase">Mutual Fund SIPs</span>
                    <span className="font-serif font-bold text-gray-800">₹2.1 L / mo</span>
                  </div>
                  <div className="bg-[#FAF8F4] p-2 rounded-lg border border-gray-100">
                    <span className="text-gray-400 block font-mono text-[8px] uppercase">SBI Sweep Reserves</span>
                    <span className="font-serif font-bold text-[#C99A2E]">₹2.5 L / mo</span>
                  </div>
                </div>
              </div>

            </div>

            {/* DESKTOP HOME VIEW */}
            <div className="hidden md:block space-y-6">
            
            {/* Header Area */}
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200/50 pb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#0E4D45]">
                  Good Evening, Vatsal
                </h1>
                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-[#C99A2E]" />
                  <span>{todayDateStr}</span>
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleSync}
                  className="bg-white border border-[#0E4D45]/10 hover:border-[#0E4D45]/30 text-[#0E4D45] text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#C99A2E] ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>Sync Assets</span>
                </button>
                <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-2 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#0E4D45] flex items-center justify-center text-[11px] text-white font-bold font-mono">
                    89
                  </div>
                  <div className="text-left">
                    <span className="block text-[8px] font-mono text-gray-500 uppercase tracking-wider leading-none">HUF Score</span>
                    <span className="text-[10px] font-bold text-[#0E4D45] block mt-0.5">Premium Health</span>
                  </div>
                </div>
              </div>
            </header>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
              
              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">Family Wealth Score</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-serif font-bold text-[#0E4D45]">89</span>
                  <span className="text-xs text-gray-400">/ 100</span>
                </div>
                <span className="text-[9px] text-emerald-600 font-bold mt-1 bg-emerald-50 px-1.5 py-0.5 rounded w-max">Excellent</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">Members Connected</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-serif font-bold text-[#0E4D45]">8</span>
                  <span className="text-xs text-gray-400">Coparceners</span>
                </div>
                <span className="text-[9px] text-blue-600 font-bold mt-1 bg-blue-50 px-1.5 py-0.5 rounded w-max">Full Joint Pool</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">Total Net Worth</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-serif font-bold text-[#C99A2E]">₹7.25 Cr</span>
                </div>
                <span className="text-[9px] text-emerald-600 font-bold mt-1 block">↑ 18.8% YoY</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">Monthly Savings</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-serif font-bold text-[#0E4D45]">₹4.6 L</span>
                </div>
                <span className="text-[9px] text-amber-600 font-bold mt-1 bg-amber-50 px-1.5 py-0.5 rounded w-max">36% Savings Rate</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">Active Goals</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-serif font-bold text-[#0E4D45]">16</span>
                  <span className="text-xs text-gray-400">Goals</span>
                </div>
                <span className="text-[9px] text-purple-600 font-bold mt-1 bg-purple-50 px-1.5 py-0.5 rounded w-max">2 At Risk</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">AI Insights Today</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-serif font-bold text-amber-600">9</span>
                  <span className="text-xs text-gray-400">Alerts</span>
                </div>
                <span className="text-[9px] text-red-600 font-bold mt-1 bg-red-50 px-1.5 py-0.5 rounded w-max">Action Required</span>
              </div>

            </div>

            {/* Family Wealth Overview Panel & Growth charts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Side: Overview Panel and Growth Chart (8 columns) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Family Wealth Overview panel */}
                <div className="bg-white rounded-2xl p-6 border border-[#C99A2E]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg font-bold text-[#0E4D45]">Family Wealth Overview</h3>
                    <span className="text-[10px] font-mono font-bold bg-[#C99A2E]/10 text-[#C99A2E] border border-[#C99A2E]/20 px-2 py-0.5 rounded-full uppercase">
                      HUF Asset Allocation
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    
                    <div className="bg-[#FAF8F4] p-4 rounded-xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 uppercase font-mono block">Total Assets</span>
                      <span className="text-base font-bold text-[#0E4D45] mt-1 block">₹10.6 Cr</span>
                      <span className="text-[9px] text-gray-400 block mt-1">Sovereign valuation</span>
                    </div>

                    <div className="bg-[#FAF8F4] p-4 rounded-xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 uppercase font-mono block">Total Investments</span>
                      <span className="text-base font-bold text-[#0E4D45] mt-1 block">₹2.1 Cr</span>
                      <span className="text-[9px] text-gray-400 block mt-1">Demat & Mutual Funds</span>
                    </div>

                    <div className="bg-[#FAF8F4] p-4 rounded-xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 uppercase font-mono block">Net Cash Flow</span>
                      <span className="text-base font-bold text-emerald-600 mt-1 block">+₹4.6 L/mo</span>
                      <span className="text-[9px] text-gray-400 block mt-1">Surplus liquid index</span>
                    </div>

                    <div className="bg-[#FAF8F4] p-4 rounded-xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 uppercase font-mono block">Monthly Income</span>
                      <span className="text-base font-bold text-[#0E4D45] mt-1 block">₹12.8 L</span>
                      <span className="text-[9px] text-gray-400 block mt-1">Aggregate coparceners</span>
                    </div>

                    <div className="bg-[#FAF8F4] p-4 rounded-xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 uppercase font-mono block">Monthly Expenses</span>
                      <span className="text-base font-bold text-gray-700 mt-1 block">₹8.2 L</span>
                      <span className="text-[9px] text-gray-400 block mt-1">Household pool & EMIs</span>
                    </div>

                    <div className="bg-[#FAF8F4] p-4 rounded-xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 uppercase font-mono block">Liabilities</span>
                      <span className="text-base font-bold text-red-600 mt-1 block">₹3.35 Cr</span>
                      <span className="text-[9px] text-gray-400 block mt-1">Home & Business Loans</span>
                    </div>

                    <div className="bg-[#FAF8F4] p-4 rounded-xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 uppercase font-mono block">Emergency Fund</span>
                      <span className="text-base font-bold text-[#C99A2E] mt-1 block">₹50 L</span>
                      <span className="text-[9px] text-gray-400 block mt-1">(12 months expenses)</span>
                    </div>

                    <div className="bg-[#FAF8F4] p-4 rounded-xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 uppercase font-mono block">Retirement Corpus</span>
                      <span className="text-base font-bold text-[#0E4D45] mt-1 block">₹72 L</span>
                      <span className="text-[9px] text-gray-400 block mt-1">EPF/PPF state ledger</span>
                    </div>

                  </div>
                </div>

                {/* Net Worth Growth line chart */}
                <div className="bg-white rounded-2xl p-6 border border-[#C99A2E]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#0E4D45]">Net Worth Growth Trend</h3>
                      <p className="text-[11px] text-gray-400 mt-0.5">Consolidated 12 months rising trajectory</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-[#C99A2E] bg-[#C99A2E]/10 px-2 py-0.5 rounded">
                        ₹6.10 Cr → ₹7.25 Cr
                      </span>
                    </div>
                  </div>

                  {/* Chart container */}
                  <div className="h-64 w-full relative">
                    {isSyncing && (
                      <div className="absolute inset-0 bg-white/85 backdrop-blur-3xs z-10 flex flex-col items-center justify-center space-y-2.5 rounded-xl">
                        <div className="w-9 h-9 border-3 border-[#0E4D45]/15 border-t-[#C99A2E] rounded-full animate-spin" />
                        <span className="text-[10px] font-mono font-extrabold text-[#0E4D45] tracking-widest animate-pulse">RE-INDEXING LEDGERS...</span>
                      </div>
                    )}
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={netWorthGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="month" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val} Cr`} />
                        <Tooltip 
                          formatter={(value: any) => [`₹${value} Cr`, 'Consolidated Net Worth']}
                          contentStyle={{ background: '#FAF8F4', borderRadius: '12px', border: '1px solid #0E4D4522', fontSize: '11px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#C99A2E" 
                          strokeWidth={3} 
                          dot={{ fill: '#0E4D45', stroke: '#C99A2E', strokeWidth: 2, r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

              {/* Right Side: Allocation Donut & AI Insights Today (4 columns) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Asset Allocation donut chart */}
                <div className="bg-white rounded-2xl p-6 border border-[#C99A2E]/10 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-[#0E4D45] mb-2">Asset Allocation</h3>
                  <span className="text-[10px] text-gray-400 block font-mono uppercase mb-4">Core asset classes distribution</span>
                  
                  <div className="h-48 w-full relative flex items-center justify-center">
                    {isSyncing && (
                      <div className="absolute inset-0 bg-white/85 backdrop-blur-3xs z-10 flex flex-col items-center justify-center space-y-1.5 rounded-xl">
                        <div className="w-8 h-8 border-3 border-[#0E4D45]/15 border-t-[#C99A2E] rounded-full animate-spin" />
                        <span className="text-[9px] font-mono font-extrabold text-[#0E4D45] tracking-widest animate-pulse">RE-ALIGNING ASSETS...</span>
                      </div>
                    )}
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={assetAllocationData}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={75}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {assetAllocationData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `₹${value} Cr`} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xl font-bold font-serif text-[#0E4D45]">₹10.60 Cr</span>
                      <span className="text-[8px] text-gray-400 uppercase tracking-widest font-mono">Gross Assets</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-4 border-t border-gray-100">
                    {assetAllocationData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                          <span className="text-gray-700 font-medium">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2 font-mono">
                          <span className="font-bold text-[#0E4D45]">₹{item.value.toFixed(2)} Cr</span>
                          <span className="text-[10px] text-gray-400">({item.percentage})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* "AI Insights Today" card */}
                <div className="bg-[#FAF2E8] rounded-2xl p-6 border border-[#C99A2E]/30 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-xl bg-[#0E4D45] flex items-center justify-center shadow-md">
                        <Sparkles className="w-4 h-4 text-[#C99A2E] animate-pulse" />
                      </div>
                      <div>
                        <h3 className="font-serif text-sm font-bold text-amber-950">AI Insights Today</h3>
                        <span className="text-[9px] uppercase tracking-wider font-mono text-amber-800">CFO Rule Optimization</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      
                      <div className="bg-white/80 p-3 rounded-xl border border-[#C99A2E]/10 flex items-start gap-2.5 shadow-sm">
                        <ArrowUpRight className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Increase SIP by ₹15,000</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">Route underfunded PPF allocations directly to mutual funds.</p>
                        </div>
                      </div>

                      <div className="bg-white/80 p-3 rounded-xl border border-[#C99A2E]/10 flex items-start gap-2.5 shadow-sm">
                        <CheckCircle className="w-4 h-4 text-[#C99A2E] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Close Car Loan before Home Loan</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">Car loan at 8.75% has no tax benefits compared to Home Loan interest.</p>
                        </div>
                      </div>

                      <div className="bg-white/80 p-3 rounded-xl border border-[#C99A2E]/10 flex items-start gap-2.5 shadow-sm">
                        <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Two insurance policies overlap</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">Amit's corporate group floater covers redundant medical nodes.</p>
                        </div>
                      </div>

                      <div className="bg-white/80 p-3 rounded-xl border border-[#C99A2E]/10 flex items-start gap-2.5 shadow-sm">
                        <Coins className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-gray-800">₹22 L lying idle in savings</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">Earning ~3% interest. Sweep to high-yield or liquid mutual funds.</p>
                        </div>
                      </div>

                      <div className="bg-white/80 p-3 rounded-xl border border-[#C99A2E]/10 flex items-start gap-2.5 shadow-sm">
                        <Scale className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Estate planning should begin this year</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">Ramesh's legacy needs codification under a Private Family Trust deed.</p>
                        </div>
                      </div>

                      <div className="bg-white/80 p-3 rounded-xl border border-[#C99A2E]/10 flex items-start gap-2.5 shadow-sm">
                        <Target className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-gray-800">Child Education Goal is 81% funded</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">On track, but requires ₹18 L premium lock by 2028.</p>
                        </div>
                      </div>

                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveTab('ai_family_cfo')}
                    className="w-full mt-5 py-2.5 bg-[#0E4D45] hover:bg-[#0C2A27] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C99A2E]" />
                    <span>Ask AI CFO Anything</span>
                  </button>
                </div>

              </div>

            </div>

            </div> {/* End of DESKTOP HOME VIEW */}
          </div>
        )}

        {/* VIEW 2: FAMILY MEMBERS */}
        {activeTab === 'family_members' && (
          <div className="p-6 md:p-8 space-y-6">
            
            {/* Header with quick count, Invite Button */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-200">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">HUF Family Members & Coparcenary Pool</h1>
                <p className="text-xs text-gray-500 mt-1">Sovereign partition claims, separate households, and individual wealth parameters</p>
              </div>
              <button 
                onClick={() => setShowInviteModal(true)}
                className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] border border-[#C99A2E]/40 text-xs font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#C99A2E]" />
                <span>Invite Member</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/10 shadow-xs">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Total Members</span>
                <span className="text-xl font-bold font-serif text-[#0E4D45]">{membersList.length} Coparceners</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/10 shadow-xs">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Active Households</span>
                <span className="text-xl font-bold font-serif text-[#0E4D45]">2 Branches</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/10 shadow-xs">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Joint Investments</span>
                <span className="text-xl font-bold font-serif text-[#C99A2E]">₹7.25 Cr</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/10 shadow-xs">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Joint Cover Pool</span>
                <span className="text-xl font-bold font-serif text-[#0E4D45]">₹6.15 Cr</span>
              </div>
            </div>

            {/* FAMILY-TREE STYLE HEADER */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#C99A2E]" />
                <h3 className="font-serif font-bold text-sm text-[#0E4D45]">Interactive Joint Family Corporate Tree</h3>
              </div>
              
              <div className="bg-white border border-[#C99A2E]/15 rounded-2xl p-6 shadow-sm overflow-x-auto">
                <div className="min-w-[900px] flex flex-col items-center py-4">
                  
                  {/* Root Node: Vanshara Joint Family HUF */}
                  <div className="flex flex-col items-center mb-8 relative">
                    <div className="bg-[#0C2A27] text-[#FAF8F4] px-8 py-3 rounded-2xl border-2 border-[#C99A2E] shadow-lg text-center max-w-sm">
                      <span className="text-[9px] uppercase tracking-widest font-mono text-[#C99A2E] font-bold block mb-1">Corporate HUF Entity</span>
                      <h3 className="font-serif font-bold text-base">Vanshara Joint Family</h3>
                      <p className="text-[10px] text-gray-300 font-mono mt-0.5">Connected Members: {membersList.length} • Est. 1985</p>
                    </div>
                    {/* Down connection line */}
                    <div className="w-0.5 h-8 bg-gradient-to-b from-[#C99A2E]/60 to-[#C99A2E]/30" />
                  </div>

                  {/* Households Horizontal Splitting */}
                  <div className="grid grid-cols-2 gap-12 w-full relative">
                    
                    {/* Connecting horizontal line */}
                    <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-[#C99A2E]/30" />
                    
                    {/* Left side connection down line */}
                    <div className="absolute top-0 left-1/4 w-0.5 h-6 bg-[#C99A2E]/30" />
                    
                    {/* Right side connection down line */}
                    <div className="absolute top-0 right-1/4 w-0.5 h-6 bg-[#C99A2E]/30" />

                    {/* HOUSEHOLD 1: RAJENDRA'S HOUSEHOLD */}
                    <div className="flex flex-col items-center pt-6 relative border-t border-[#C99A2E]/20 rounded-tl-xl">
                      <div className="absolute -top-3 left-6 bg-[#FAF8F4] px-3 py-1 rounded-full border border-[#C99A2E]/20 text-[9px] font-mono text-amber-800 font-bold uppercase tracking-wider">
                        Rajendra's Household (Primary)
                      </div>

                      {/* Generation 1: Grandparents */}
                      <div className="flex gap-4 mb-6">
                        {/* Rajendra Card */}
                        {membersList.find(m => m.id === 'rajendra') && (
                          <div className="bg-[#FFFDF9] border border-[#C99A2E]/20 p-3 rounded-xl text-center w-48 shadow-2xs transition-all duration-300">
                            <div className="w-9 h-9 rounded-full bg-[#0E4D45] text-white flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-[#C99A2E]">
                              RA
                            </div>
                            <h4 className="text-xs font-bold text-[#0E4D45]">Rajendra Agarwal</h4>
                            <span className="text-[9px] text-amber-800 font-semibold bg-amber-50 px-2 py-0.5 rounded-full mt-0.5 inline-block">Patriarch / Grandfather</span>
                            <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                              <span>Age: 68</span>
                              <span>Inv: ₹1.4 Cr</span>
                            </div>
                          </div>
                        )}

                        {/* Sushila Card */}
                        {membersList.find(m => m.id === 'sushila') && (
                          <div className="bg-white border border-gray-200 p-3 rounded-xl text-center w-48 shadow-2xs transition-all duration-300">
                            <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-800 flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-slate-300">
                              SA
                            </div>
                            <h4 className="text-xs font-bold text-[#0E4D45]">Sushila Agarwal</h4>
                            <span className="text-[9px] text-slate-600 font-semibold bg-slate-50 px-2 py-0.5 rounded-full mt-0.5 inline-block">Grandmother</span>
                            <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                              <span>Age: 64</span>
                              <span>Inv: ₹35 L</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="w-0.5 h-4 bg-dashed bg-[#C99A2E]/30 mb-4" />

                      {/* Generation 2: Mahesh & Anjali */}
                      <div className="flex gap-4 mb-6">
                        {/* Mahesh Card */}
                        {membersList.find(m => m.id === 'mahesh') && (
                          <div className="bg-white border border-gray-200 p-3 rounded-xl text-center w-48 shadow-2xs transition-all duration-300">
                            <div className="w-9 h-9 rounded-full bg-[#0E4D45] text-white flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-[#C99A2E]">
                              MA
                            </div>
                            <h4 className="text-xs font-bold text-[#0E4D45]">Mahesh Agarwal</h4>
                            <span className="text-[9px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full mt-0.5 inline-block">Father / Owner</span>
                            <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                              <span>Age: 53</span>
                              <span>Inv: ₹1.9 Cr</span>
                            </div>
                          </div>
                        )}

                        {/* Anjali Card */}
                        {membersList.find(m => m.id === 'anjali') && (
                          <div className="bg-white border border-gray-200 p-3 rounded-xl text-center w-48 shadow-2xs transition-all duration-300">
                            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-emerald-200">
                              AA
                            </div>
                            <h4 className="text-xs font-bold text-[#0E4D45]">Dr. Anjali Agarwal</h4>
                            <span className="text-[9px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full mt-0.5 inline-block">Mother / Doctor</span>
                            <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                              <span>Age: 49</span>
                              <span>Inv: ₹95 L</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="w-0.5 h-4 bg-dashed bg-[#C99A2E]/30 mb-4" />

                      {/* Generation 3: Vatsal & Priya */}
                      <div className="flex gap-4">
                        {/* Vatsal Card */}
                        {membersList.find(m => m.id === 'vatsal') && (
                          <div className="bg-[#FFFDF9] border-2 border-[#C99A2E] p-3 rounded-xl text-center w-48 shadow-xs hover:shadow-md transition-all duration-300">
                            <div className="w-9 h-9 rounded-full bg-[#0E4D45] text-white flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-[#C99A2E]">
                              VA
                            </div>
                            <h4 className="text-xs font-bold text-[#0E4D45] flex items-center justify-center gap-1">
                              Vatsal Agarwal
                              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" title="Owner Status" />
                            </h4>
                            <span className="text-[9px] text-[#C99A2E] font-bold bg-[#0C2A27] px-2 py-0.5 rounded-full mt-0.5 inline-block">Son (You)</span>
                            <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                              <span>Age: 27</span>
                              <span>Inv: ₹32 L</span>
                            </div>
                          </div>
                        )}

                        {/* Priya Card */}
                        {membersList.find(m => m.id === 'priya') && (
                          <div className="bg-white border border-gray-200 p-3 rounded-xl text-center w-48 shadow-2xs transition-all duration-300">
                            <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-purple-200">
                              PA
                            </div>
                            <h4 className="text-xs font-bold text-[#0E4D45]">Priya Agarwal</h4>
                            <span className="text-[9px] text-purple-700 font-semibold bg-purple-50 px-2 py-0.5 rounded-full mt-0.5 inline-block">Daughter / Student</span>
                            <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                              <span>Age: 22</span>
                              <span>Inv: ₹6 L</span>
                            </div>
                          </div>
                        )}
                      </div>

                    </div>

                    {/* HOUSEHOLD 2: SURESH'S HOUSEHOLD */}
                    <div className="flex flex-col items-center pt-6 relative border-t border-[#C99A2E]/20 rounded-tr-xl">
                      <div className="absolute -top-3 right-6 bg-[#FAF8F4] px-3 py-1 rounded-full border border-[#C99A2E]/20 text-[9px] font-mono text-blue-800 font-bold uppercase tracking-wider">
                        Suresh's Household (Branch)
                      </div>

                      {/* Suresh & Kavita */}
                      <div className="flex gap-4">
                        {/* Suresh Card */}
                        {membersList.find(m => m.id === 'suresh') && (
                          <div className="bg-white border border-gray-200 p-3 rounded-xl text-center w-48 shadow-2xs transition-all duration-300">
                            <div className="w-9 h-9 rounded-full bg-[#0E4D45] text-white flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-[#C99A2E]">
                              SA
                            </div>
                            <h4 className="text-xs font-bold text-[#0E4D45]">Suresh Agarwal</h4>
                            <span className="text-[9px] text-blue-700 font-semibold bg-blue-50 px-2 py-0.5 rounded-full mt-0.5 inline-block">Uncle / Senior Exec</span>
                            <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                              <span>Age: 50</span>
                              <span>Inv: ₹1.1 Cr</span>
                            </div>
                          </div>
                        )}

                        {/* Kavita Card */}
                        {membersList.find(m => m.id === 'kavita') && (
                          <div className="bg-white border border-gray-200 p-3 rounded-xl text-center w-48 shadow-2xs transition-all duration-300">
                            <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-indigo-200">
                              KA
                            </div>
                            <h4 className="text-xs font-bold text-[#0E4D45]">Kavita Agarwal</h4>
                            <span className="text-[9px] text-indigo-700 font-semibold bg-indigo-50 px-2 py-0.5 rounded-full mt-0.5 inline-block">Aunt / CA</span>
                            <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                              <span>Age: 46</span>
                              <span>Inv: ₹70 L</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Render extra dynamic members invited to Suresh's Household */}
                      {membersList.filter(m => m.household === 'Suresh' && m.id !== 'suresh' && m.id !== 'kavita').length > 0 && (
                        <div className="flex flex-col items-center w-full">
                          <div className="w-0.5 h-4 bg-dashed bg-[#C99A2E]/30 mt-4 mb-4" />
                          <div className="flex gap-4 flex-wrap justify-center w-full">
                            {membersList.filter(m => m.household === 'Suresh' && m.id !== 'suresh' && m.id !== 'kavita').map(m => (
                              <div key={m.id} className="bg-gradient-to-br from-[#0C2A27]/5 to-[#0C2A27]/0 hover:from-[#C99A2E]/5 border border-dashed border-[#C99A2E]/35 p-3 rounded-xl text-center w-48 shadow-2xs transition-all duration-300">
                                <div className="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-xs mx-auto mb-1.5 border border-[#C99A2E]">
                                  {m.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <h4 className="text-xs font-bold text-[#0E4D45] truncate">{m.name}</h4>
                                <span className="text-[9px] text-teal-700 font-semibold bg-teal-50 px-2 py-0.5 rounded-full mt-0.5 inline-block truncate max-w-[160px]">{m.role}</span>
                                <div className="mt-1.5 text-[9px] text-gray-500 font-mono flex justify-around border-t border-gray-100 pt-1">
                                  <span>Age: {m.age}</span>
                                  <span>Inv: {m.investments || '—'}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-6 bg-amber-500/5 p-3.5 rounded-xl border border-dashed border-amber-500/10 text-center text-[10px] text-amber-900/70 max-w-[320px]">
                        <strong>Sovereign Node Partition Rights</strong>: Co-ownership fractions are computed in real time. Dynamic updates will propagate automatically to taxation registers.
                      </div>

                    </div>

                  </div>

                </div>
              </div>
            </div>

            {/* DETAILED HOUSEHOLD MEMBERS CARDS SECTION */}
            <div className="space-y-6">
              
              {/* Rajendra Household Group */}
              <div>
                <div className="flex items-center gap-2 mb-4 border-l-4 border-[#C99A2E] pl-3">
                  <h3 className="font-serif font-bold text-base text-[#0E4D45]">Rajendra's Household Members</h3>
                  <span className="text-[10px] font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                    {membersList.filter(m => m.household === 'Rajendra').length} Members
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {membersList.filter(m => m.household === 'Rajendra').map((member) => (
                    <div 
                      key={member.id} 
                      className="bg-white border border-[#C99A2E]/10 hover:border-[#C99A2E]/30 p-5 rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
                    >
                      {/* Permission Header Ribbon */}
                      <div className="absolute top-0 right-0">
                        <span className={`text-[8px] font-mono font-bold px-2.5 py-1 rounded-bl-xl uppercase border-l border-b border-gray-100 ${
                          member.permission === 'Owner' ? 'bg-amber-50 text-amber-800 border-amber-100' :
                          member.permission === 'Admin' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' :
                          member.permission === 'Editor' ? 'bg-blue-50 text-blue-800 border-blue-100' :
                          'bg-slate-50 text-slate-600 border-slate-100'
                        }`}>
                          {member.permission}
                        </span>
                      </div>

                      <div>
                        {/* Member Initials & Name */}
                        <div className="flex items-start gap-3 mt-1.5">
                          <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 border-2 ${
                            member.permission === 'Owner' ? 'bg-[#0E4D45] text-[#C99A2E] border-[#C99A2E]' :
                            member.permission === 'Admin' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' :
                            member.permission === 'Editor' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                            'bg-slate-100 text-slate-700 border-slate-300'
                          }`}>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="min-w-0 pr-12">
                            <h4 className="font-serif font-bold text-[#0E4D45] text-sm truncate">{member.name}</h4>
                            <span className="text-[10px] text-gray-500 font-mono block truncate mt-0.5">{member.role}</span>
                          </div>
                        </div>

                        {/* Metadata Rows */}
                        <div className="space-y-2 mt-4 pt-4 border-t border-gray-100 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Age:</span>
                            <span className="font-bold text-gray-700">{member.age} years</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Annual Income:</span>
                            <span className="font-bold text-gray-700">{member.annualIncome || '—'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Investments:</span>
                            <span className="font-bold text-[#0E4D45]">{member.investments || '—'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Insurance Cover:</span>
                            <span className="font-bold text-blue-700">{member.insuranceCover || '—'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Footer Badge metrics */}
                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px]">
                        <span className="text-gray-400 font-mono">Goals: <strong className="text-[#0E4D45]">{member.activeGoals}</strong></span>
                        <span className={`px-2 py-0.5 rounded-full font-mono text-[9px] font-bold ${
                          member.risk === 'High' ? 'bg-red-50 text-red-700 border border-red-100' :
                          member.risk === 'Moderate' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                          'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        }`}>
                          {member.risk} Risk
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suresh Household Group */}
              <div>
                <div className="flex items-center gap-2 mb-4 border-l-4 border-blue-500 pl-3">
                  <h3 className="font-serif font-bold text-base text-[#0E4D45]">Suresh's Household Members</h3>
                  <span className="text-[10px] font-mono bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    {membersList.filter(m => m.household === 'Suresh').length} Members
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {membersList.filter(m => m.household === 'Suresh').map((member) => (
                    <div 
                      key={member.id} 
                      className="bg-white border border-[#C99A2E]/10 hover:border-[#C99A2E]/30 p-5 rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
                    >
                      {/* Permission Header Ribbon */}
                      <div className="absolute top-0 right-0">
                        <span className={`text-[8px] font-mono font-bold px-2.5 py-1 rounded-bl-xl uppercase border-l border-b border-gray-100 ${
                          member.permission === 'Owner' ? 'bg-amber-50 text-amber-800 border-amber-100' :
                          member.permission === 'Admin' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' :
                          member.permission === 'Editor' ? 'bg-blue-50 text-blue-800 border-blue-100' :
                          'bg-slate-50 text-slate-600 border-slate-100'
                        }`}>
                          {member.permission}
                        </span>
                      </div>

                      <div>
                        {/* Member Initials & Name */}
                        <div className="flex items-start gap-3 mt-1.5">
                          <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 border-2 ${
                            member.permission === 'Owner' ? 'bg-[#0E4D45] text-[#C99A2E] border-[#C99A2E]' :
                            member.permission === 'Admin' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' :
                            member.permission === 'Editor' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                            'bg-slate-100 text-slate-700 border-slate-300'
                          }`}>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="min-w-0 pr-12">
                            <h4 className="font-serif font-bold text-[#0E4D45] text-sm truncate">{member.name}</h4>
                            <span className="text-[10px] text-gray-500 font-mono block truncate mt-0.5">{member.role}</span>
                          </div>
                        </div>

                        {/* Metadata Rows */}
                        <div className="space-y-2 mt-4 pt-4 border-t border-gray-100 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Age:</span>
                            <span className="font-bold text-gray-700">{member.age} years</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Annual Income:</span>
                            <span className="font-bold text-gray-700">{member.annualIncome || '—'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Investments:</span>
                            <span className="font-bold text-[#0E4D45]">{member.investments || '—'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Insurance Cover:</span>
                            <span className="font-bold text-blue-700">{member.insuranceCover || '—'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Footer Badge metrics */}
                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px]">
                        <span className="text-gray-400 font-mono">Goals: <strong className="text-[#0E4D45]">{member.activeGoals}</strong></span>
                        <span className={`px-2 py-0.5 rounded-full font-mono text-[9px] font-bold ${
                          member.risk === 'High' ? 'bg-red-50 text-red-700 border border-red-100' :
                          member.risk === 'Moderate' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                          'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        }`}>
                          {member.risk} Risk
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* DETAILED COPARCENERS SPREADSHEET TABLE */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#C99A2E]" />
                  <h3 className="font-serif font-bold text-sm text-[#0E4D45]">Consolidated Legal & Financial Ledger ({membersList.length} Members)</h3>
                </div>
                <span className="text-[10px] text-gray-400 font-mono">Last updated: Just now</span>
              </div>

              <div className="bg-white border border-[#C99A2E]/10 rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#0C2A27]/5 text-[#0C2A27] text-[10px] font-mono uppercase tracking-wider border-b border-gray-200">
                        <th className="py-3 px-4">Name</th>
                        <th className="py-3 px-4">Role / Relation</th>
                        <th className="py-3 px-4">Age</th>
                        <th className="py-3 px-4 text-right">Annual Income</th>
                        <th className="py-3 px-4 text-right">Investments</th>
                        <th className="py-3 px-4 text-right">Insurance Cover</th>
                        <th className="py-3 px-4 text-center">Active Goals</th>
                        <th className="py-3 px-4 text-center">Risk Profile</th>
                        <th className="py-3 px-4 text-center">System Perms</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs">
                      {membersList.map((member) => (
                        <tr key={member.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3.5 px-4">
                            <div>
                              <strong className="text-gray-800 font-serif block text-xs">{member.name}</strong>
                              <span className="text-[10px] text-gray-400 font-mono">{member.email}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-gray-600 font-medium">{member.role}</td>
                          <td className="py-3.5 px-4 font-mono text-gray-600">{member.age}</td>
                          <td className="py-3.5 px-4 text-right font-mono font-bold text-gray-700">{member.annualIncome}</td>
                          <td className="py-3.5 px-4 text-right font-mono font-bold text-[#0E4D45]">{member.investments}</td>
                          <td className="py-3.5 px-4 text-right font-mono font-bold text-blue-700">{member.insuranceCover}</td>
                          <td className="py-3.5 px-4 text-center font-mono text-gray-700">{member.activeGoals}</td>
                          <td className="py-3.5 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                              member.risk === 'High' ? 'bg-red-50 text-red-700 border border-red-100' :
                              member.risk === 'Moderate' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                              'bg-emerald-50 text-emerald-700 border border-emerald-100'
                            }`}>
                              {member.risk}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-md text-[9px] font-mono font-bold border ${
                              member.permission === 'Owner' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                              member.permission === 'Admin' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                              member.permission === 'Editor' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                              'bg-slate-50 text-slate-600 border-slate-200'
                            }`}>
                              {member.permission}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Invite Member Dialog Modal */}
            <AnimatePresence>
              {showInviteModal && (
                <div className="fixed inset-0 bg-[#0C2A27]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="bg-[#FAF8F4] border-2 border-[#C99A2E] rounded-2xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 text-gray-800 relative"
                  >
                    <button 
                      onClick={() => setShowInviteModal(false)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-lg font-bold font-mono cursor-pointer"
                    >
                      ✕
                    </button>

                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-gray-200">
                      <div className="w-8 h-8 rounded-lg bg-[#0E4D45] flex items-center justify-center">
                        <Users className="w-4 h-4 text-[#C99A2E]" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-lg text-[#0E4D45]">Invite Family Member</h3>
                        <p className="text-[10px] text-gray-500 font-mono">Extend secure Vanshara ledger access & assign co-ownership</p>
                      </div>
                    </div>

                    <form onSubmit={(e) => {
                      e.preventDefault();
                      if (!inviteName) {
                        triggerToast("Please enter a member name.");
                        return;
                      }
                      const newId = inviteName.toLowerCase().replace(/\s+/g, '_');
                      const newMember: FamilyMember = {
                        id: newId,
                        name: inviteName,
                        role: inviteRole || 'Family Member',
                        relation: inviteRelation || 'Coparcener',
                        age: parseInt(inviteAge) || 30,
                        annualIncome: inviteIncome ? `₹${inviteIncome} L` : '—',
                        investments: inviteInvestments ? `₹${inviteInvestments} Cr` : '—',
                        insuranceCover: inviteInsurance ? `₹${inviteInsurance} L` : '—',
                        activeGoals: parseInt(inviteGoals) || 1,
                        risk: inviteRisk,
                        permission: invitePermission,
                        household: inviteHousehold,
                        email: inviteEmail || `${newId}@vanshara.com`
                      };

                      setMembersList(prev => [...prev, newMember]);
                      setShowInviteModal(false);
                      triggerToast(`Invited ${inviteName} successfully! Sent ledger sync code.`);
                      
                      // Clear state
                      setInviteName('');
                      setInviteRole('');
                      setInviteRelation('');
                      setInviteAge('');
                      setInviteIncome('');
                      setInviteInvestments('');
                      setInviteInsurance('');
                      setInviteGoals('1');
                      setInviteRisk('Moderate');
                      setInvitePermission('Editor');
                      setInviteHousehold('Rajendra');
                      setInviteEmail('');
                    }} className="space-y-4">
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Full Name *</label>
                          <input 
                            type="text"
                            required
                            placeholder="e.g. Ramesh Agarwal"
                            value={inviteName}
                            onChange={(e) => setInviteName(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Email Address</label>
                          <input 
                            type="email"
                            placeholder="e.g. ramesh@vanshara.com"
                            value={inviteEmail}
                            onChange={(e) => setInviteEmail(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Role / Designation</label>
                          <input 
                            type="text"
                            placeholder="e.g. Chartered Accountant"
                            value={inviteRole}
                            onChange={(e) => setInviteRole(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Relation Group</label>
                          <input 
                            type="text"
                            placeholder="e.g. Uncle, Aunt"
                            value={inviteRelation}
                            onChange={(e) => setInviteRelation(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Age *</label>
                          <input 
                            type="number"
                            required
                            placeholder="e.g. 45"
                            value={inviteAge}
                            onChange={(e) => setInviteAge(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Household Branch *</label>
                          <select
                            value={inviteHousehold}
                            onChange={(e: any) => setInviteHousehold(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          >
                            <option value="Rajendra">Rajendra's Household (Primary)</option>
                            <option value="Suresh">Suresh's Household (Branch)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">System Permission *</label>
                          <select
                            value={invitePermission}
                            onChange={(e: any) => setInvitePermission(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          >
                            <option value="Viewer">Viewer (Read-only)</option>
                            <option value="Editor">Editor (Modify Portfolio)</option>
                            <option value="Admin">Admin (Tax & Goals Signoff)</option>
                            <option value="Owner">Owner (Complete Authority)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Annual Income (₹ L)</label>
                          <input 
                            type="number"
                            placeholder="e.g. 24"
                            value={inviteIncome}
                            onChange={(e) => setInviteIncome(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Investments (₹ Cr)</label>
                          <input 
                            type="number"
                            step="0.01"
                            placeholder="e.g. 1.2"
                            value={inviteInvestments}
                            onChange={(e) => setInviteInvestments(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Insurance Cover (₹ L)</label>
                          <input 
                            type="number"
                            placeholder="e.g. 40"
                            value={inviteInsurance}
                            onChange={(e) => setInviteInsurance(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Active Goals count</label>
                          <input 
                            type="number"
                            placeholder="e.g. 2"
                            value={inviteGoals}
                            onChange={(e) => setInviteGoals(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-gray-500 mb-1">Risk Profile *</label>
                          <select
                            value={inviteRisk}
                            onChange={(e: any) => setInviteRisk(e.target.value)}
                            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                          >
                            <option value="Low">Low Risk (Conservative)</option>
                            <option value="Moderate">Moderate Risk (Balanced)</option>
                            <option value="High">High Risk (Aggressive)</option>
                          </select>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200 flex justify-end gap-3 text-xs">
                        <button 
                          type="button"
                          onClick={() => setShowInviteModal(false)}
                          className="border border-gray-300 text-gray-600 font-bold py-2 px-4 rounded-xl hover:bg-gray-50 transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button 
                          type="submit"
                          className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] font-bold py-2 px-5 rounded-xl border border-[#C99A2E]/40 shadow-md transition-all cursor-pointer"
                        >
                          Send Invitation
                        </button>
                      </div>

                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Legal Notice */}
            <div className="bg-[#FAF2E8] p-5 rounded-2xl border border-[#C99A2E]/25 flex gap-3.5 items-start">
              <Shield className="w-5 h-5 text-[#C99A2E] mt-0.5 shrink-0" />
              <div className="text-xs text-amber-950">
                <h4 className="font-serif font-bold">Joint Family Partition & Mutual Consent Codification:</h4>
                <p className="mt-1 text-[11px] leading-relaxed text-amber-900/85">
                  Under the Hindu Succession Amendment Act, every female member holds independent coparcenary rights identical to male descendants. All investment pools, mutual fund demat holdings, and real estate properties listed within Vanshara joint-ledger represent consolidated family assets. Individual partition actions require a signed consensus deed drafted under advisor supervision.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 3: WEALTH OVERVIEW */}
        {activeTab === 'wealth_overview' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">Consolidated Wealth Overview</h1>
                <p className="text-xs text-gray-500 mt-1">Real-time simulation of aggregate wealth score, emergency reserves, and liabilities overheads</p>
              </div>
              <div className="bg-[#0E4D45]/5 border border-[#C99A2E]/20 px-4 py-3 rounded-xl flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-[#C99A2E]" />
                <div>
                  <span className="text-[10px] text-gray-400 font-mono uppercase block">Joint Net Worth</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl font-bold text-[#0E4D45] font-serif">₹7.25 Cr</span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-mono">+18.9% YoY</span>
                  </div>
                </div>
              </div>
            </header>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Asset/Liabilities Master Balance Sheet Summary Card */}
              <div className="bg-white p-6 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-400 font-mono text-[10px] uppercase block">Assets vs Liabilities</span>
                    <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200">Balance Sheet</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Aggregate Assets</span>
                        <span className="font-bold text-[#0E4D45]">₹10.60 Cr</span>
                      </div>
                      <div className="h-2 w-full bg-emerald-50 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-600 rounded-full" style={{ width: '76%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Total Liabilities</span>
                        <span className="font-bold text-red-600">₹3.35 Cr</span>
                      </div>
                      <div className="h-2 w-full bg-red-50 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 rounded-full" style={{ width: '24%' }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100 mt-4 text-xs space-y-2">
                  <div className="flex justify-between text-gray-500">
                    <span>Physical Real Estate:</span> 
                    <span className="font-semibold text-gray-700">₹5.35 Cr</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Financial Investments:</span> 
                    <span className="font-semibold text-gray-700">₹5.25 Cr</span>
                  </div>
                  <div className="flex justify-between text-[#0E4D45] font-semibold pt-1 border-t border-dashed border-gray-100">
                    <span>HUF Net Worth Cap:</span> 
                    <span className="font-bold">₹7.25 Cr</span>
                  </div>
                </div>
              </div>

              {/* Monthly Cash Flow Pool Summary Card */}
              <div className="bg-white p-6 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-400 font-mono text-[10px] uppercase block">Monthly Cash Flow</span>
                    <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-100">36% Savings Rate</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Monthly Income</span>
                        <span className="font-bold text-[#0E4D45]">₹12.80 L</span>
                      </div>
                      <div className="h-2 w-full bg-emerald-50 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0E4D45] rounded-full" style={{ width: '100%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Monthly Expenses</span>
                        <span className="font-bold text-gray-700">₹8.20 L</span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gray-500 rounded-full" style={{ width: '64%' }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100 mt-4 text-xs space-y-2">
                  <div className="flex justify-between text-gray-500">
                    <span>Rent & Pension Inflow:</span> 
                    <span className="font-semibold text-gray-700">₹1.80 L</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Business & Salaries:</span> 
                    <span className="font-semibold text-gray-700">₹11.00 L</span>
                  </div>
                  <div className="flex justify-between text-emerald-600 font-semibold pt-1 border-t border-dashed border-gray-100">
                    <span>Net Savings Margin:</span> 
                    <span className="font-bold">₹4.60 L</span>
                  </div>
                </div>
              </div>

              {/* Retirement Corpus Card */}
              <div className="bg-white p-6 rounded-2xl border border-[#C99A2E]/10 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-400 font-mono text-[10px] uppercase block">Retirement Pool Target</span>
                    <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-150">Active Sweep</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif font-bold text-gray-800">₹72 Lakhs</span>
                    <span className="text-xs text-gray-500">Current</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
                    Insulated retirement corpus built through low-risk bond sweeps and grandfather's safe mutual fund plans to guarantee inflation-proof returns.
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 mt-3 text-[11px] space-y-2 font-mono">
                  <div className="flex justify-between text-gray-500">
                    <span>SWR Projection (4%):</span> 
                    <span className="font-bold text-[#0E4D45]">₹24,000 /mo</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>SBI Mutual Funds Portion:</span> 
                    <span className="font-bold text-blue-600">₹34.00 L</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Visual Charts Layout - Two Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Cash Flow Last 6 Months Trend */}
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-serif font-bold text-[#0E4D45] text-sm">6-Month Cash Flow Timeline</h3>
                    <p className="text-[10px] text-gray-400">Monthly tracking of gross income inflow vs expenses</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Avg Surplus: ₹4.17 L /mo</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: 'Jan', Income: 11.5, Expenses: 7.8, Savings: 3.7 },
                      { month: 'Feb', Income: 12.0, Expenses: 8.0, Savings: 4.0 },
                      { month: 'Mar', Income: 12.2, Expenses: 8.1, Savings: 4.1 },
                      { month: 'Apr', Income: 12.5, Expenses: 8.2, Savings: 4.3 },
                      { month: 'May', Income: 12.6, Expenses: 8.3, Savings: 4.3 },
                      { month: 'Jun', Income: 12.8, Expenses: 8.2, Savings: 4.6 },
                    ]}>
                      <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}L`} />
                      <Tooltip formatter={(v) => `₹${v} Lakhs`} />
                      <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                      <Line type="monotone" dataKey="Income" name="Monthly Income" stroke="#0E4D45" strokeWidth={2.5} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="Expenses" name="Monthly Expenses" stroke="#D35400" strokeWidth={2.0} />
                      <Line type="monotone" dataKey="Savings" name="Monthly Savings" stroke="#2ECC71" strokeWidth={2.0} strokeDasharray="3 3" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Assets vs Liabilities Breakdown Chart */}
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-serif font-bold text-[#0E4D45] text-sm">HUF Consolidated Ledger Parameters</h3>
                    <p className="text-[10px] text-gray-400">Balance sheet assets and liabilities alongside cash margins</p>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: "Assets", Amount: 10.6, fill: "#0E4D45" },
                      { name: "Liabilities", Amount: 3.35, fill: "#C0392B" },
                      { name: "Net Worth", Amount: 7.25, fill: "#C99A2E" },
                      { name: "Income", Amount: 1.28, fill: "#1F618D" }, // Scale proportional for comparison (values divided by 10 internally to look neat or direct)
                      { name: "Expenses", Amount: 0.82, fill: "#A04000" },
                      { name: "Savings", Amount: 0.46, fill: "#1E8449" }
                    ]}>
                      <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v} Cr`} />
                      <Tooltip formatter={(v, name, props) => {
                        const isLakhs = props.payload.name === 'Income' || props.payload.name === 'Expenses' || props.payload.name === 'Savings';
                        return isLakhs ? `₹${(Number(v) * 100).toFixed(1)} L` : `₹${v} Cr`;
                      }} />
                      <Bar dataKey="Amount" radius={[4, 4, 0, 0]}>
                        {
                          [
                            { fill: "#0E4D45" },
                            { fill: "#C0392B" },
                            { fill: "#C99A2E" },
                            { fill: "#1F618D" },
                            { fill: "#A04000" },
                            { fill: "#1E8449" }
                          ].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))
                        }
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Bottom Section with Emergency Cushion */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Emergency Fund Gauge Card */}
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm md:col-span-2 flex flex-col md:flex-row items-center gap-6 justify-between">
                <div className="space-y-3 max-w-md text-center md:text-left">
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <Shield className="w-5 h-5 text-[#C99A2E]" />
                    <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Emergency Fund Buffer</h3>
                  </div>
                  <h4 className="text-xl font-bold font-serif text-gray-800">Emergency Fund: ₹50 L (12 months covered)</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Retained entirely across liquid debt mutual funds and quick-access high interest sweeping savings accounts. Insulation completely covers average family survival overhead for a full calendar year.
                  </p>
                  <div className="pt-1.5 flex flex-wrap gap-2 justify-center md:justify-start text-[10px] font-mono">
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-2.5 py-0.5 rounded-full font-bold">100% SECURE</span>
                    <span className="bg-blue-50 text-blue-800 border border-blue-100 px-2.5 py-0.5 rounded-full font-bold">T+1 SETTLED</span>
                    <span className="bg-amber-50 text-amber-800 border border-amber-100 px-2.5 py-0.5 rounded-full font-bold">SWEEP ACTIVE</span>
                  </div>
                </div>

                {/* SVG Gauge Component */}
                <div className="relative flex flex-col items-center justify-center shrink-0">
                  <svg className="w-36 h-36 transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="58"
                      className="stroke-gray-100"
                      strokeWidth="8"
                      fill="transparent"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="58"
                      className="stroke-[#0E4D45]"
                      strokeWidth="10"
                      fill="transparent"
                      strokeDasharray="364.42"
                      strokeDashoffset="91.1" // 75% complete for robust coverage visualization
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-xl font-bold font-mono text-[#0E4D45] block">12 M</span>
                    <span className="text-[9px] text-gray-400 block font-mono uppercase tracking-wider">Cushioned</span>
                  </div>
                </div>
              </div>

              {/* Cash-flow re-investment callout banner */}
              <div className="bg-[#FAF2E8] p-6 rounded-2xl border border-[#C99A2E]/25 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#C99A2E]" />
                    <h4 className="font-serif font-bold text-xs text-amber-950 uppercase">Capital Sweep Advisory</h4>
                  </div>
                  <p className="text-[11px] text-amber-900 leading-relaxed">
                    Vanshara currently retains a net savings surplus of **₹4.60 Lakhs** each month. Sweeping this extra liquidity automatically into Nifty 50 or short-term liquid accounts increases compounding rates by **3.8%** annually.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#C99A2E]/15 text-[10px] font-mono text-amber-950 flex justify-between items-center">
                  <span>Current Sweep Rate: <strong>85%</strong></span>
                  <span className="text-emerald-700 font-bold">Optimal</span>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 4: INVESTMENTS */}
        {activeTab === 'investments' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">Consolidated Investment Portfolio</h1>
                <p className="text-xs text-gray-500 mt-1">Live aggregated holdings across family demat linkages, direct securities, and gold tokens</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => triggerToast("Syncing portfolio balances across Zerodha and Groww platforms...")}
                  className="text-xs text-[#0E4D45] hover:bg-gray-50 font-bold border border-gray-200 px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" /> Re-Sync
                </button>
                <button 
                  onClick={() => triggerToast("Compiling full capital gains tax and holding reports...")}
                  className="text-xs bg-[#0E4D45] hover:bg-[#0C2A27] text-white font-bold px-4 py-2 rounded-xl border border-[#C99A2E]/30 flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> Download Valuation
                </button>
              </div>
            </header>

            {/* Headline Dashboard Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm">
                <span className="text-gray-400 font-mono text-[10px] uppercase block">Total Portfolio Value</span>
                <span className="text-3xl font-serif font-bold text-[#0E4D45] mt-1.5 block">₹2.10 Cr</span>
                <div className="mt-2.5 flex items-center gap-1.5 text-[11px]">
                  <span className="font-mono font-bold text-emerald-600">Active</span>
                  <span className="text-gray-400">9 Connected Accounts</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm">
                <span className="text-gray-400 font-mono text-[10px] uppercase block">Today's Movement</span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-2xl font-mono font-bold text-emerald-600">+₹84,200</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-mono">+0.41%</span>
                </div>
                <div className="mt-2 text-[10px] text-gray-400 font-mono">As of BSE/NSE close today</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm">
                <span className="text-gray-400 font-mono text-[10px] uppercase block">Absolute 1-Year Return</span>
                <span className="text-2xl font-mono font-bold text-[#0E4D45] mt-1.5 block">+14.2%</span>
                <div className="mt-2.5 flex items-center gap-1">
                  <span className="text-emerald-600 font-bold font-mono text-[11px]">↑ ₹26.1 Lakhs</span>
                  <span className="text-gray-400 text-[10px]">earned YoY</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#C99A2E]/10 shadow-sm">
                <span className="text-gray-400 font-mono text-[10px] uppercase block">Aggregate XIRR Return</span>
                <span className="text-2xl font-mono font-bold text-amber-700 mt-1.5 block">13.6%</span>
                <div className="mt-2.5 flex items-center gap-1">
                  <span className="text-gray-500 font-semibold text-[11px]">Benchmark Nifty:</span>
                  <span className="text-emerald-600 font-mono font-bold text-[11px]">12.8%</span>
                </div>
              </div>

            </div>

            {/* Asset Allocation Donut Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Donut Chart (2/3 width on wide screen) */}
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm lg:col-span-2 flex flex-col md:flex-row items-center gap-6 justify-between">
                <div className="space-y-4 max-w-sm">
                  <div>
                    <h3 className="font-serif font-bold text-[#0E4D45] text-base">Asset Allocation Mix</h3>
                    <p className="text-xs text-gray-400 mt-1">Strategic distribution of HUF assets to optimize compounding while sheltering from sharp volatility</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#0E4D45]" />
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase">Equity</span>
                        <span className="font-bold text-[#0E4D45]">38% (₹79.8 L)</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#1E824C]" />
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase">Mutual Funds</span>
                        <span className="font-bold text-[#0E4D45]">34% (₹71.4 L)</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#2E86C1]" />
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase">Debt / FD</span>
                        <span className="font-bold text-[#0E4D45]">13% (₹27.3 L)</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#C99A2E]" />
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase">Gold</span>
                        <span className="font-bold text-[#C99A2E]">8% (₹16.8 L)</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 col-span-2 border-t border-gray-50 pt-2">
                      <div className="w-3 h-3 rounded-full bg-[#7F8C8D]" />
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase">Liquid Cash</span>
                        <span className="font-bold text-gray-600">7% (₹14.7 L)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pie chart donut */}
                <div className="relative w-52 h-52 flex items-center justify-center shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Equity', value: 38, amount: '₹79.8 L', color: '#0E4D45' },
                          { name: 'Mutual Funds', value: 34, amount: '₹71.4 L', color: '#1E824C' },
                          { name: 'Debt / FD', value: 13, amount: '₹27.3 L', color: '#2E86C1' },
                          { name: 'Gold', value: 8, amount: '₹16.8 L', color: '#C99A2E' },
                          { name: 'Cash', value: 7, amount: '₹14.7 L', color: '#7F8C8D' }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {[
                          '#0E4D45',
                          '#1E824C',
                          '#2E86C1',
                          '#C99A2E',
                          '#7F8C8D'
                        ].map((color, index) => (
                          <Cell key={`cell-${index}`} fill={color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v, name, props) => [`${v}% (${props.payload.amount})`, name]} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute text-center">
                    <span className="text-2xl font-serif font-bold text-[#0E4D45] block">₹2.1 Cr</span>
                    <span className="text-[9px] text-gray-400 block font-mono uppercase tracking-wider">Invested</span>
                  </div>
                </div>

              </div>

              {/* Portfolio Risk and Diversification Panel */}
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Diversification & Risk</h3>
                    <span className="text-[10px] font-mono font-bold bg-[#0E4D45]/5 text-[#0E4D45] border border-[#0E4D45]/10 px-2 py-0.5 rounded">Healthy</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-baseline text-xs text-gray-500 mb-1">
                        <span>Risk Profile Rating</span>
                        <span className="font-bold text-amber-700">Moderately Aggressive</span>
                      </div>
                      <div className="h-2 w-full bg-amber-50 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-600 rounded-full" style={{ width: '75%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-baseline text-xs text-gray-500 mb-1">
                        <span>Diversification Score</span>
                        <span className="font-mono font-bold text-emerald-600">84 / 100</span>
                      </div>
                      <div className="h-2 w-full bg-emerald-50 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0E4D45] rounded-full" style={{ width: '84%' }} />
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-500 mt-4 leading-relaxed">
                    Strong consolidation in core indices and institutional bluechip MFs gives excellent downside insulation. Exposure to physical real estate (₹5.35 Cr) balances the aggressive equity bias.
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 mt-4 text-[10px] font-mono text-[#0E4D45] flex justify-between items-center">
                  <span>Equities & MFs: <strong>72.0%</strong></span>
                  <span>Debt & Gold: <strong>21.0%</strong></span>
                </div>
              </div>

            </div>

            {/* Holdings Table Section */}
            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4 border-b border-gray-100 pb-3">
                <div>
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Aggregated Holding Sheet</h3>
                  <p className="text-[10px] text-gray-400">Comprehensive breakdown of all mutual fund allocations, direct equities, sovereign bonds, and debt structures</p>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-gray-400 bg-gray-50 px-2.5 py-1 rounded-lg">
                  <span>Total Securities: <strong>9 Core Blocks</strong></span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-gray-150 text-gray-400 font-mono text-[10px] uppercase">
                      <th className="py-3 px-3">Asset Name</th>
                      <th className="py-3 px-3">Type</th>
                      <th className="py-3 px-3 text-right">Holding Value</th>
                      <th className="py-3 px-3 text-right">1-Year Return</th>
                      <th className="py-3 px-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-gray-700 font-sans">
                    
                    {/* 1. Nifty 50 Index Fund */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">Nifty 50 Index Fund</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">HUF Capital Sweep Reserve</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-[#0E4D45]/5 text-[#0E4D45] border border-[#0E4D45]/15 font-semibold px-2 py-0.5 rounded text-[10px]">Index</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹28.5 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+16.1%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-emerald-600 font-semibold font-mono">STABLE</td>
                    </tr>

                    {/* 2. ICICI Pru Bluechip Fund */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">ICICI Pru Bluechip Fund</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Large Cap Core Compounder</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-emerald-50 text-emerald-800 border border-emerald-150 font-semibold px-2 py-0.5 rounded text-[10px]">MF</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹22.4 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+14.8%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-emerald-600 font-semibold font-mono">STABLE</td>
                    </tr>

                    {/* 3. Parag Parikh Flexi Cap */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">Parag Parikh Flexi Cap</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Active Global Diversified Allocator</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-emerald-50 text-emerald-800 border border-emerald-150 font-semibold px-2 py-0.5 rounded text-[10px]">MF</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹19.3 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+18.2%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-emerald-600 font-semibold font-mono">STABLE</td>
                    </tr>

                    {/* 4. HDFC Bank */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">HDFC Bank Ltd.</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Direct Equity • Core Financial Node</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-blue-50 text-blue-800 border border-blue-150 font-semibold px-2 py-0.5 rounded text-[10px]">Stock</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹18.2 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+9.4%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-gray-400 font-semibold font-mono">HOLD</td>
                    </tr>

                    {/* 5. Nippon Small Cap Fund */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">Nippon Small Cap Fund</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">High Beta Growth Multiplier</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-emerald-50 text-emerald-800 border border-emerald-150 font-semibold px-2 py-0.5 rounded text-[10px]">MF</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹16.8 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+22.6%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-amber-600 font-semibold font-mono">OVERWEIGHT</td>
                    </tr>

                    {/* 6. Reliance Industries */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">Reliance Industries Ltd.</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Direct Equity • Energy & Retail Giant</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-blue-50 text-blue-800 border border-blue-150 font-semibold px-2 py-0.5 rounded text-[10px]">Stock</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹15.6 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+11.3%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-gray-400 font-semibold font-mono">HOLD</td>
                    </tr>

                    {/* 7. SGB Sovereign Gold Bonds */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">SGB Sovereign Gold Bonds</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">2.5% Tax-Free Coupon Yielding Sovereign Gold</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-amber-50 text-amber-800 border border-amber-200 font-semibold px-2 py-0.5 rounded text-[10px]">Gold</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹14.2 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+13.7%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-gray-400 font-semibold font-mono">HOLD</td>
                    </tr>

                    {/* 8. Infosys */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">Infosys Ltd.</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Direct Equity • IT Export Services Core</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-blue-50 text-blue-800 border border-blue-150 font-semibold px-2 py-0.5 rounded text-[10px]">Stock</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹12.1 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+7.9%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-gray-400 font-semibold font-mono">HOLD</td>
                    </tr>

                    {/* 9. Govt Bonds & FDs */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3 px-3">
                        <span className="font-bold text-gray-800 block">Govt Bonds & FDs</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Sovereign Debt and High Interest Sweeps</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="bg-purple-50 text-purple-800 border border-purple-150 font-semibold px-2 py-0.5 rounded text-[10px]">Debt</span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gray-800">₹52.9 Lakhs</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">+7.2%</td>
                      <td className="py-3 px-3 text-center text-[10px] text-emerald-600 font-semibold font-mono">SECURE</td>
                    </tr>

                  </tbody>
                </table>
              </div>
            </div>

            {/* AI Advisor Recommendations (4 Actions) */}
            <div className="bg-[#FAF2E8] p-6 rounded-2xl border border-[#C99A2E]/25">
              <div className="flex items-center gap-2 mb-4 border-b border-[#C99A2E]/15 pb-3">
                <Sparkles className="w-5 h-5 text-[#C99A2E]" />
                <div>
                  <h3 className="font-serif font-bold text-[#0E4D45] text-base">AI Advisor Asset Optimization Recommendations</h3>
                  <p className="text-[11px] text-amber-900 mt-0.5">Automated deep portfolio sweeps based on risk tolerance, cash holdings, and inflation variables</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Rec 1: Rebalance 5% from small-cap to large-cap */}
                <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/15 flex flex-col justify-between hover:shadow-sm transition-all">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded">REBALANCE</span>
                      <span className="text-[10px] text-emerald-600 font-semibold font-mono">Tax-Harvester Active</span>
                    </div>
                    <h4 className="font-serif font-bold text-xs text-gray-800 pt-1">Rebalance Small-Cap Weight</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      Small-cap fund weight has increased beyond the threshold to 8%. We recommend shifting **5% allocation** (₹10.5 L) to the Nifty 50 Index Fund to harvest gains tax-neutrally and locked into bluechips.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-50 flex justify-end gap-2">
                    <button 
                      onClick={() => triggerToast("Initiating allocation switch of ₹10.5 Lakhs from Nippon Small Cap to Nifty 50 Index Fund via Zerodha...")}
                      className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-[10px] font-bold px-3 py-1.5 rounded-lg border border-[#C99A2E]/30 transition-colors"
                    >
                      Execute Rebalance
                    </button>
                  </div>
                </div>

                {/* Rec 2: Start ₹15,000 step-up SIP */}
                <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/15 flex flex-col justify-between hover:shadow-sm transition-all">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded">STEP-UP SIP</span>
                      <span className="text-[10px] text-blue-600 font-semibold font-mono">Compound Booster</span>
                    </div>
                    <h4 className="font-serif font-bold text-xs text-gray-800 pt-1">Start ₹15,000 Step-Up SIP</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      Given the current stable cash surplus of **₹4.60 L** monthly, compounding efficiency will increase by establishing an automated **₹15,000 step-up SIP** inside Parag Parikh Flexi Cap.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-50 flex justify-end gap-2">
                    <button 
                      onClick={() => triggerToast("Setting up automated ₹15,000 monthly step-up SIP with Groww integration...")}
                      className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-[10px] font-bold px-3 py-1.5 rounded-lg border border-[#C99A2E]/30 transition-colors"
                    >
                      Set Up Step-Up SIP
                    </button>
                  </div>
                </div>

                {/* Rec 3: Move ₹22 L idle cash to a liquid fund */}
                <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/15 flex flex-col justify-between hover:shadow-sm transition-all">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-800 px-2 py-0.5 rounded">LIQUID SWEEP</span>
                      <span className="text-[10px] text-amber-700 font-semibold font-mono">T+0 Settlement</span>
                    </div>
                    <h4 className="font-serif font-bold text-xs text-gray-800 pt-1">Mobilize ₹22 L Idle Bank Cash</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      Over **₹22 Lakhs** remains in simple savings bank nodes earning just 3%. Shifting this idle capital instantly to a liquid debt fund yields up to **7.2%**, increasing annual interest income by **₹92,400**.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-50 flex justify-end gap-2">
                    <button 
                      onClick={() => triggerToast("Mobilizing ₹22 Lakhs from HDFC, SBI and Kotak nodes into SBI Liquid Fund (Direct-Growth)...")}
                      className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-[10px] font-bold px-3 py-1.5 rounded-lg border border-[#C99A2E]/30 transition-colors"
                    >
                      Mobilize Idle Cash
                    </button>
                  </div>
                </div>

                {/* Rec 4: Book partial gold profit */}
                <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/15 flex flex-col justify-between hover:shadow-sm transition-all">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono font-bold bg-red-50 text-red-800 px-2 py-0.5 rounded">PROFIT BOOKING</span>
                      <span className="text-[10px] text-gray-500 font-semibold font-mono">Gold Peak Sweep</span>
                    </div>
                    <h4 className="font-serif font-bold text-xs text-gray-800 pt-1">Book Partial Gold Profit</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      Gold prices have spiked 13.7% in the last 12 months. We suggest liquidating a minor **2% portion** of digital gold tokens to harvest high returns and store cash buffer in tax-efficient liquid bonds.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-50 flex justify-end gap-2">
                    <button 
                      onClick={() => triggerToast("Authorizing order to book partial gold profit on Tanishq Digital Gold platform...")}
                      className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-[10px] font-bold px-3 py-1.5 rounded-lg border border-[#C99A2E]/30 transition-colors"
                    >
                      Book Gold Profit
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* VIEW 5: BANKING */}
        {activeTab === 'banking' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">Sovereign Banking Connections</h1>
                <p className="text-xs text-gray-500 mt-1">Real-time feeds from all 6 family bank nodes and corporate checking accounts</p>
              </div>
              <div className="bg-[#0E4D45]/5 border border-[#C99A2E]/25 px-4 py-3 rounded-xl">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Total Connected Balance</span>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-[#0E4D45] font-mono">₹38,00,000</span>
                  <span className="text-[9px] bg-emerald-100 text-emerald-800 font-mono px-1.5 py-0.5 rounded font-bold">6 LIVE</span>
                </div>
              </div>
            </header>

            {/* Prominent AI Highlight Note */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50/50 p-5 rounded-2xl border border-[#C99A2E]/30 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex gap-3 items-start">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0 border border-amber-200 text-amber-800">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#0E4D45]">AI Sweep Optimizer Alert</h4>
                  <p className="text-xs text-amber-900/85 mt-1">
                    <strong className="text-[#0E4D45]">₹22 L lying idle</strong> across savings accounts — consider a liquid fund to yield up to <strong className="text-emerald-700">7.2% p.a.</strong> with instant T+0 withdrawal rights.
                  </p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button 
                  onClick={() => triggerToast("Analyzing overnight liquid fund rates... Recommended: SBI Liquid Fund Direct.")}
                  className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-xs font-bold py-2 px-3.5 rounded-xl transition-all"
                >
                  View Options
                </button>
                <button 
                  onClick={() => triggerToast("Initiating ₹22 L sweep into high-yield liquid mutual funds...")}
                  className="bg-[#0E4D45] hover:bg-[#0C2A27] text-white text-xs font-bold py-2 px-4 rounded-xl border border-[#C99A2E]/30 shadow-sm transition-all"
                >
                  Deploy Sweep Now
                </button>
              </div>
            </div>

            {/* Connected Accounts Grid (6 Items) */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-serif font-bold text-sm text-[#0E4D45]">Active Account Nodes (Total ₹38 L)</h3>
                <span className="text-[10px] text-gray-400 font-mono">Last updated: Just now</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* 1. HDFC Bank — Savings (Mahesh) */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-blue-300 transition-all">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-sm text-blue-900">HDFC Bank</span>
                      <span className="text-[8px] bg-emerald-50 text-emerald-700 font-mono px-1.5 py-0.5 rounded font-bold">SAVINGS</span>
                    </div>
                    <span className="text-[11px] text-gray-500 mt-0.5 block">Mahesh Agarwal</span>
                    <span className="text-2xl font-bold font-mono text-[#0E4D45] mt-3 block">₹9,20,000</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-50 text-[10px] text-gray-400 font-mono">
                    <span>A/C: ******9821</span>
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">● SYNCED</span>
                  </div>
                </div>

                {/* 2. ICICI Bank — Salary (Vatsal) */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-orange-300 transition-all">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-sm text-orange-600">ICICI Bank</span>
                      <span className="text-[8px] bg-[#0E4D45]/5 text-[#0E4D45] font-mono px-1.5 py-0.5 rounded font-bold">SALARY</span>
                    </div>
                    <span className="text-[11px] text-gray-500 mt-0.5 block">Vatsal Agarwal</span>
                    <span className="text-2xl font-bold font-mono text-[#0E4D45] mt-3 block">₹3,40,000</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-50 text-[10px] text-gray-400 font-mono">
                    <span>A/C: ******4810</span>
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">● SYNCED</span>
                  </div>
                </div>

                {/* 3. SBI — Joint Savings (Rajendra) */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-teal-300 transition-all">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-sm text-teal-700">State Bank of India</span>
                      <span className="text-[8px] bg-emerald-50 text-emerald-700 font-mono px-1.5 py-0.5 rounded font-bold">JOINT</span>
                    </div>
                    <span className="text-[11px] text-gray-500 mt-0.5 block">Rajendra Agarwal</span>
                    <span className="text-2xl font-bold font-mono text-[#0E4D45] mt-3 block">₹6,80,000</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-50 text-[10px] text-gray-400 font-mono">
                    <span>A/C: ******2049</span>
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">● SYNCED</span>
                  </div>
                </div>

                {/* 4. Axis Bank — Current (Agarwal Textiles) */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-pink-300 transition-all">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-sm text-[#800020]">Axis Bank</span>
                      <span className="text-[8px] bg-blue-50 text-blue-700 font-mono px-1.5 py-0.5 rounded font-bold">CURRENT</span>
                    </div>
                    <span className="text-[11px] text-gray-500 mt-0.5 block">Agarwal Textiles HUF</span>
                    <span className="text-2xl font-bold font-mono text-[#0E4D45] mt-3 block">₹11,50,000</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-50 text-[10px] text-gray-400 font-mono">
                    <span>A/C: ******9412</span>
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">● SYNCED</span>
                  </div>
                </div>

                {/* 5. Kotak — Savings (Dr. Anjali) */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-red-300 transition-all">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-sm text-red-700">Kotak Mahindra</span>
                      <span className="text-[8px] bg-emerald-50 text-emerald-700 font-mono px-1.5 py-0.5 rounded font-bold">SAVINGS</span>
                    </div>
                    <span className="text-[11px] text-gray-500 mt-0.5 block">Dr. Anjali Agarwal</span>
                    <span className="text-2xl font-bold font-mono text-[#0E4D45] mt-3 block">₹4,10,000</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-50 text-[10px] text-gray-400 font-mono">
                    <span>A/C: ******7495</span>
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">● SYNCED</span>
                  </div>
                </div>

                {/* 6. HDFC Bank — Savings (Suresh) */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between hover:border-blue-300 transition-all">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-sm text-blue-900">HDFC Bank Ltd</span>
                      <span className="text-[8px] bg-emerald-50 text-emerald-700 font-mono px-1.5 py-0.5 rounded font-bold">SAVINGS</span>
                    </div>
                    <span className="text-[11px] text-gray-500 mt-0.5 block">Suresh Agarwal</span>
                    <span className="text-2xl font-bold font-mono text-[#0E4D45] mt-3 block">₹3,00,000</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-50 text-[10px] text-gray-400 font-mono">
                    <span>A/C: ******3984</span>
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">● SYNCED</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Recent Transactions List (8 Rows) */}
            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
              <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                <div>
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Recent Ledger Transactions</h3>
                  <p className="text-[10px] text-gray-400">Consolidated audit log of immediate cash activities across HUF channels</p>
                </div>
                <button 
                  onClick={() => triggerToast("Downloading transaction CSV report...")}
                  className="text-xs text-[#0E4D45] hover:text-[#0C2A27] font-semibold border border-gray-200 px-3 py-1.5 rounded-lg flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Export Ledger
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-gray-100 text-gray-400 font-mono text-[10px] uppercase">
                      <th className="py-3 px-2">Type</th>
                      <th className="py-3 px-2">Transaction Detail</th>
                      <th className="py-3 px-2">Source Node</th>
                      <th className="py-3 px-2">Status</th>
                      <th className="py-3 px-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-gray-700">
                    
                    {/* Row 1: Salary Credit */}
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-2">
                        <span className="bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded text-[10px]">CREDIT</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-800 block">Salary Credit</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Tech Corporation Inflow</span>
                      </td>
                      <td className="py-3 px-2 font-mono text-[11px] text-gray-500">ICICI Salary (Vatsal)</td>
                      <td className="py-3 px-2 text-[10px] font-semibold text-emerald-600">CLEARED</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-emerald-600">+₹2,30,000</td>
                    </tr>

                    {/* Row 2: Rent received */}
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-2">
                        <span className="bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded text-[10px]">CREDIT</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-800 block">Rent Received</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Jaipur Warehouse Tenant</span>
                      </td>
                      <td className="py-3 px-2 font-mono text-[11px] text-gray-500">SBI Joint (Rajendra)</td>
                      <td className="py-3 px-2 text-[10px] font-semibold text-emerald-600">CLEARED</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-emerald-600">+₹1,15,000</td>
                    </tr>

                    {/* Row 3: FD interest */}
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-2">
                        <span className="bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded text-[10px]">CREDIT</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-800 block">FD Interest</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">HDFC Sweep Deposit Yield</span>
                      </td>
                      <td className="py-3 px-2 font-mono text-[11px] text-gray-500">Kotak Savings (Anjali)</td>
                      <td className="py-3 px-2 text-[10px] font-semibold text-emerald-600">CLEARED</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-emerald-600">+₹21,500</td>
                    </tr>

                    {/* Row 4: Home Loan EMI */}
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-2">
                        <span className="bg-red-50 text-red-800 font-semibold px-2 py-0.5 rounded text-[10px]">DEBIT</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-800 block">Home Loan EMI</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">SBI Maxgain Repayment</span>
                      </td>
                      <td className="py-3 px-2 font-mono text-[11px] text-gray-500">HDFC Savings (Mahesh)</td>
                      <td className="py-3 px-2 text-[10px] font-semibold text-gray-500">AUTO-DEBIT</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-red-600">-₹2,10,000</td>
                    </tr>

                    {/* Row 5: SIP debit */}
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-2">
                        <span className="bg-red-50 text-red-800 font-semibold px-2 py-0.5 rounded text-[10px]">DEBIT</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-800 block">SIP Mutual Fund</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Parag Parikh Flexi Cap</span>
                      </td>
                      <td className="py-3 px-2 font-mono text-[11px] text-gray-500">ICICI Salary (Vatsal)</td>
                      <td className="py-3 px-2 text-[10px] font-semibold text-gray-500">AUTO-DEBIT</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-red-600">-₹45,000</td>
                    </tr>

                    {/* Row 6: Insurance premium */}
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-2">
                        <span className="bg-red-50 text-red-800 font-semibold px-2 py-0.5 rounded text-[10px]">DEBIT</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-800 block">Insurance Premium</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Max Life Policy Annual Sweep</span>
                      </td>
                      <td className="py-3 px-2 font-mono text-[11px] text-gray-500">HDFC Savings (Suresh)</td>
                      <td className="py-3 px-2 text-[10px] font-semibold text-gray-500">AUTO-DEBIT</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-red-600">-₹38,000</td>
                    </tr>

                    {/* Row 7: UPI groceries */}
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-2">
                        <span className="bg-red-50 text-red-800 font-semibold px-2 py-0.5 rounded text-[10px]">DEBIT</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-800 block">UPI Groceries</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">Blinkit/Zepto Household Delivery</span>
                      </td>
                      <td className="py-3 px-2 font-mono text-[11px] text-gray-500">ICICI Salary (Vatsal)</td>
                      <td className="py-3 px-2 text-[10px] font-semibold text-[#0E4D45]">COMPLETED</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-red-600">-₹12,600</td>
                    </tr>

                    {/* Row 8: Electricity */}
                    <tr className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-2">
                        <span className="bg-red-50 text-red-800 font-semibold px-2 py-0.5 rounded text-[10px]">DEBIT</span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold text-gray-800 block">Jaipur Electricity</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">HUF C-Scheme Bungalow Utility</span>
                      </td>
                      <td className="py-3 px-2 font-mono text-[11px] text-gray-500">Kotak Savings (Anjali)</td>
                      <td className="py-3 px-2 text-[10px] font-semibold text-[#0E4D45]">COMPLETED</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-red-600">-₹8,400</td>
                    </tr>

                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 6: LOANS */}
        {activeTab === 'loans' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">Consolidated Debt & Liabilities</h1>
                <p className="text-xs text-gray-500 mt-1">Outstanding liabilities of ₹3.35 Cr across all family branches and businesses</p>
              </div>
              <div className="bg-red-50 border border-red-200/60 px-4 py-3 rounded-xl flex items-center gap-3">
                <Percent className="w-5 h-5 text-red-600" />
                <div>
                  <span className="text-[10px] text-gray-400 font-mono uppercase block">Total Outstanding Debt</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl font-bold text-red-700 font-serif">₹3.35 Cr</span>
                    <span className="text-[9px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded font-mono">5 ACTIVE</span>
                  </div>
                </div>
              </div>
            </header>

            {/* Loans Table Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Liabilities Portfolio</h3>
                  <p className="text-[10px] text-gray-400">Detailed breakdown of amortizations, interest rates, and EMI sweeps</p>
                </div>
                <div className="text-[10px] text-gray-400 font-mono bg-gray-50 border border-gray-100 px-3 py-1 rounded-lg">
                  Total Monthly EMI: <strong className="text-red-600">₹3,16,000</strong>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-gray-150 text-gray-400 font-mono text-[10px] uppercase">
                      <th className="py-3 px-3">Loan Type / Purpose</th>
                      <th className="py-3 px-3 text-right">Outstanding Principal</th>
                      <th className="py-3 px-3 text-right">Interest Rate</th>
                      <th className="py-3 px-3 text-right">Monthly EMI</th>
                      <th className="py-3 px-3 text-right font-mono">Tenure Left</th>
                      <th className="py-3 px-3 text-center">Security Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-gray-700 font-sans">
                    {/* Home Loan */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-gray-800 block">Home Loan</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">SBI MaxGain Account • C-Scheme Bungalow</span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-gray-800">₹2.6 Cr</td>
                      <td className="py-3.5 px-3 text-right font-mono font-semibold text-gray-700">8.25%</td>
                      <td className="py-3.5 px-3 text-right font-mono text-red-600 font-semibold">₹2,10,000</td>
                      <td className="py-3.5 px-3 text-right font-mono text-gray-600">18 yrs</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="bg-emerald-50 text-emerald-800 font-mono text-[9px] px-2 py-0.5 rounded font-bold">COLLATERALIZED</span>
                      </td>
                    </tr>

                    {/* Business Loan */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-gray-800 block">Business Loan</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">HDFC Bank • Agarwal Textiles Expansion</span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-gray-800">₹55 L</td>
                      <td className="py-3.5 px-3 text-right font-mono font-semibold text-gray-700">10.5%</td>
                      <td className="py-3.5 px-3 text-right font-mono text-red-600 font-semibold">₹68,000</td>
                      <td className="py-3.5 px-3 text-right font-mono text-gray-600">6 yrs</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="bg-amber-50 text-amber-800 font-mono text-[9px] px-2 py-0.5 rounded font-bold">HYPOTHECATED</span>
                      </td>
                    </tr>

                    {/* Vehicle Loan */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-gray-800 block">Vehicle Loan</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">ICICI Bank • Audi A4 Luxury Sedan</span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-gray-800">₹12 L</td>
                      <td className="py-3.5 px-3 text-right font-mono font-semibold text-gray-700">9.1%</td>
                      <td className="py-3.5 px-3 text-right font-mono text-red-600 font-semibold">₹24,000</td>
                      <td className="py-3.5 px-3 text-right font-mono text-gray-600">4 yrs</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="bg-amber-50 text-amber-800 font-mono text-[9px] px-2 py-0.5 rounded font-bold">HYPOTHECATED</span>
                      </td>
                    </tr>

                    {/* Education Loan */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-gray-800 block">Education Loan</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">SBI • Diya's Postgrad Abroad</span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-gray-800">₹8 L</td>
                      <td className="py-3.5 px-3 text-right font-mono font-semibold text-gray-700">9.5%</td>
                      <td className="py-3.5 px-3 text-right font-mono text-red-600 font-semibold">₹14,000</td>
                      <td className="py-3.5 px-3 text-right font-mono text-gray-600">5 yrs</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="bg-gray-100 text-gray-700 font-mono text-[9px] px-2 py-0.5 rounded font-bold">GUARANTEED</span>
                      </td>
                    </tr>

                    {/* Credit Cards */}
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-gray-800 block">Credit Cards</span>
                        <span className="text-[10px] text-gray-400 mt-0.5 block">HDFC & ICICI Consolidated Cards</span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-gray-800">₹1.8 L</td>
                      <td className="py-3.5 px-3 text-right font-mono font-semibold text-red-600">42% APR</td>
                      <td className="py-3.5 px-3 text-right font-mono text-gray-400">—</td>
                      <td className="py-3.5 px-3 text-right font-mono text-gray-400">—</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="bg-red-50 text-red-800 font-mono text-[9px] px-2 py-0.5 rounded font-bold">UNSECURED</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI Debt Payoff Order Strategy Card */}
            <div className="bg-[#FAF2E8] p-6 rounded-2xl border border-[#C99A2E]/25">
              <div className="flex items-center gap-2.5 mb-4 border-b border-[#C99A2E]/15 pb-3">
                <Sparkles className="w-5 h-5 text-[#C99A2E]" />
                <div>
                  <h3 className="font-serif font-bold text-[#0E4D45] text-base">AI Recommended Payoff Order</h3>
                  <p className="text-[11px] text-amber-900 mt-0.5">Custom structured liquidation path to optimize cash-flow buffers while minimizing total interest outgo</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Step 1: Credit Cards */}
                <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/15 relative">
                  <span className="absolute top-3 right-3 text-xl font-bold font-mono text-amber-200">01</span>
                  <span className="text-[9px] font-mono font-bold bg-red-50 text-red-800 px-2 py-0.5 rounded block w-max uppercase">Critical</span>
                  <h4 className="font-serif font-bold text-xs text-gray-800 mt-2">Credit Cards</h4>
                  <div className="mt-2 space-y-1 font-mono text-[10px] text-gray-500">
                    <div>Balance: <strong className="text-gray-700 font-semibold">₹1.8 L</strong></div>
                    <div>Cost: <strong className="text-red-600">42% APR</strong></div>
                  </div>
                  <p className="text-[10px] text-amber-950 mt-2 leading-relaxed">
                    Extremely high interest drain. Settle this immediately using idle bank cash reserves.
                  </p>
                </div>

                {/* Step 2: Vehicle Loan */}
                <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/15 relative">
                  <span className="absolute top-3 right-3 text-xl font-bold font-mono text-amber-200">02</span>
                  <span className="text-[9px] font-mono font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded block w-max uppercase">Prepay First</span>
                  <h4 className="font-serif font-bold text-xs text-gray-800 mt-2">Vehicle Loan</h4>
                  <div className="mt-2 space-y-1 font-mono text-[10px] text-gray-500">
                    <div>Balance: <strong className="text-gray-700 font-semibold">₹12 L</strong></div>
                    <div>Cost: <strong className="text-amber-700">9.1%</strong></div>
                  </div>
                  <p className="text-[10px] text-amber-950 mt-2 leading-relaxed">
                    Car loans carry no tax write-offs. Cleaving this frees **₹24k/mo** in liquid budget.
                  </p>
                </div>

                {/* Step 3: Business Loan */}
                <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/15 relative">
                  <span className="absolute top-3 right-3 text-xl font-bold font-mono text-amber-200">03</span>
                  <span className="text-[9px] font-mono font-bold bg-blue-50 text-blue-800 px-2 py-0.5 rounded block w-max uppercase">Optimize</span>
                  <h4 className="font-serif font-bold text-xs text-gray-800 mt-2">Business Loan</h4>
                  <div className="mt-2 space-y-1 font-mono text-[10px] text-gray-500">
                    <div>Balance: <strong className="text-gray-700 font-semibold">₹55 L</strong></div>
                    <div>Cost: <strong className="text-blue-700">10.5%</strong></div>
                  </div>
                  <p className="text-[10px] text-amber-950 mt-2 leading-relaxed">
                    Partially tax-deductible as business cost. Maintain standard EMIs for now.
                  </p>
                </div>

                {/* Step 4: Home Loan */}
                <div className="bg-white p-4 rounded-xl border border-[#C99A2E]/15 relative">
                  <span className="absolute top-3 right-3 text-xl font-bold font-mono text-amber-200">04</span>
                  <span className="text-[9px] font-mono font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded block w-max uppercase">Keep Running</span>
                  <h4 className="font-serif font-bold text-xs text-gray-800 mt-2">Home Loan</h4>
                  <div className="mt-2 space-y-1 font-mono text-[10px] text-gray-500">
                    <div>Balance: <strong className="text-gray-700 font-semibold">₹2.6 Cr</strong></div>
                    <div>Cost: <strong className="text-emerald-700">8.25%</strong></div>
                  </div>
                  <p className="text-[10px] text-amber-950 mt-2 leading-relaxed">
                    Tax shielded. Portfolio return (**14.2%**) easily beats the low **8.25%** loan rate.
                  </p>
                </div>
              </div>

              {/* Summary note block */}
              <div className="bg-white/80 border border-[#C99A2E]/15 p-4 rounded-xl mt-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-950 leading-relaxed">
                  <strong>Closing the Vehicle Loan first frees ₹24k/mo; keep the Home Loan running — portfolio return (14.2%) beats the 8.25% rate.</strong> Recommended payoff order path: 1) Credit Cards, 2) Vehicle Loan, 3) Business Loan, 4) Home Loan.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 7: INSURANCE */}
        {activeTab === 'insurance' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">Insurance Cover & Pool Registry</h1>
                <p className="text-xs text-gray-500 mt-1">Unified ledger of term life, health floaters, and commercial liability safeguards</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => triggerToast("Directing to Secure Policy Locker to upload insurance receipts...")}
                  className="text-xs text-[#0E4D45] hover:bg-gray-50 font-bold border border-gray-200 px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all"
                >
                  <Upload className="w-3.5 h-3.5" /> Upload Policy
                </button>
              </div>
            </header>

            {/* Renewal Alerts Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-200 p-4 rounded-2xl flex items-start gap-3 shadow-xs">
                <div className="p-2 bg-red-100 text-red-800 rounded-lg shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono font-bold bg-red-100 text-red-800 px-1.5 py-0.5 rounded uppercase">Urgent Alert</span>
                    <h4 className="font-serif font-bold text-xs text-red-950">Family Health Floater Renewal</h4>
                  </div>
                  <p className="text-[11px] text-red-900 mt-1 leading-relaxed">
                    Family health floater (₹50 L) renews in **14 days**. Ensure auto-pay is funded to prevent coverage lapse.
                  </p>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3 shadow-xs">
                <div className="p-2 bg-amber-100 text-amber-800 rounded-lg shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded uppercase">Premium Due</span>
                    <h4 className="font-serif font-bold text-xs text-amber-950">Mahesh's Term Plan</h4>
                  </div>
                  <p className="text-[11px] text-amber-900 mt-1 leading-relaxed">
                    Mahesh's term plan premium is due in **9 days**. Max Life Insurance annual billing scheduled sweep.
                  </p>
                </div>
              </div>
            </div>

            {/* Policy Category Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              
              {/* 1. Life Insurance */}
              <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs hover:border-[#0E4D45]/40 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-gray-400 font-mono uppercase block">Life Cover</span>
                  <h4 className="font-serif font-bold text-sm text-[#0E4D45] mt-1">Life Insurance</h4>
                  <p className="text-[11px] text-gray-500 mt-1.5">Term life shield providing **₹4.25 Cr** total cover distributed across 5 active family members.</p>
                </div>
                <div className="mt-4 pt-2 border-t border-gray-50 flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <span>5 Members</span>
                  <span className="text-emerald-600 font-semibold">Active</span>
                </div>
              </div>

              {/* 2. Health Insurance */}
              <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs hover:border-[#0E4D45]/40 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-gray-400 font-mono uppercase block">Health Shield</span>
                  <h4 className="font-serif font-bold text-sm text-[#0E4D45] mt-1">Health Insurance</h4>
                  <p className="text-[11px] text-gray-500 mt-1.5">Family floater of **₹50 L** sum assured with **3 individual** health top-ups linked.</p>
                </div>
                <div className="mt-4 pt-2 border-t border-gray-50 flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <span>Floater + 3 Top-ups</span>
                  <span className="text-emerald-600 font-semibold">Active</span>
                </div>
              </div>

              {/* 3. Vehicle Insurance */}
              <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs hover:border-[#0E4D45]/40 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-gray-400 font-mono uppercase block">Motor Shield</span>
                  <h4 className="font-serif font-bold text-sm text-[#0E4D45] mt-1">Vehicle Insurance</h4>
                  <p className="text-[11px] text-gray-500 mt-1.5">Comprehensive insurance policies covering **3 transport vehicles** (Audi, SUV, Commercial Cargo).</p>
                </div>
                <div className="mt-4 pt-2 border-t border-gray-50 flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <span>3 Policies</span>
                  <span className="text-emerald-600 font-semibold">Active</span>
                </div>
              </div>

              {/* 4. Property Insurance */}
              <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs hover:border-[#0E4D45]/40 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-gray-400 font-mono uppercase block">Property Shield</span>
                  <h4 className="font-serif font-bold text-sm text-[#0E4D45] mt-1">Property Insurance</h4>
                  <p className="text-[11px] text-gray-500 mt-1.5">Fire, earthquake and damage shields across **2 core real estate** blocks (Bungalow & Factory).</p>
                </div>
                <div className="mt-4 pt-2 border-t border-gray-50 flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <span>2 Policies</span>
                  <span className="text-emerald-600 font-semibold">Active</span>
                </div>
              </div>

              {/* 5. Business Insurance */}
              <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs hover:border-[#0E4D45]/40 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-gray-400 font-mono uppercase block">Commercial</span>
                  <h4 className="font-serif font-bold text-sm text-[#0E4D45] mt-1">Business Insurance</h4>
                  <p className="text-[11px] text-gray-500 mt-1.5">**1 comprehensive policy** covering inventory liability, warehouse transit, and transit cargo.</p>
                </div>
                <div className="mt-4 pt-2 border-t border-gray-50 flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <span>1 Policy</span>
                  <span className="text-emerald-600 font-semibold">Active</span>
                </div>
              </div>

            </div>

            {/* Coverage Analysis Donut & Warnings Block */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Left Column: Recharts Donut Chart */}
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Coverage Allocation Analysis</h3>
                    <p className="text-[10px] text-gray-400">Sum assured distribution across all insurance shield segments</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 justify-between">
                  <div className="space-y-2 text-xs font-mono max-w-[220px]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#0E4D45]" />
                      <span>Life Coverage: <strong>₹4.25 Cr</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#2E86C1]" />
                      <span>Health Floater: <strong>₹50 L</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#28B463]" />
                      <span>Health Top-ups: <strong>₹30 L</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#C99A2E]" />
                      <span>Property & Biz: <strong>₹4.80 Cr</strong></span>
                    </div>
                  </div>

                  <div className="relative w-44 h-44 flex items-center justify-center shrink-0 mx-auto">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Life Insurance', value: 425, color: '#0E4D45' },
                            { name: 'Health Floater', value: 50, color: '#2E86C1' },
                            { name: 'Health Top-ups', value: 30, color: '#28B463' },
                            { name: 'Property & Biz', value: 480, color: '#C99A2E' }
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={48}
                          outerRadius={70}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {[
                            '#0E4D45',
                            '#2E86C1',
                            '#28B463',
                            '#C99A2E'
                          ].map((color, index) => (
                            <Cell key={`cell-${index}`} fill={color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v, name) => [`₹${(Number(v) >= 100 ? (Number(v)/100).toFixed(2) + ' Cr' : v + ' L')}`, name]} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute text-center">
                      <span className="text-lg font-serif font-bold text-[#0E4D45] block">₹9.85 Cr</span>
                      <span className="text-[8px] text-gray-400 block font-mono uppercase tracking-wider">Total Sum Assured</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Risk Warnings / Missing Coverage */}
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm mb-4">Missing Coverage Warnings & Overlaps</h3>
                  
                  <div className="space-y-4">
                    
                    {/* Priya Missing top-up */}
                    <div className="flex gap-3 items-start">
                      <div className="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-2" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono font-bold bg-red-50 text-red-800 px-1.5 py-0.5 rounded">MISSING COVERAGE</span>
                          <h4 className="font-serif font-bold text-xs text-gray-800">Priya has no health top-up</h4>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                          Priya has no health top-up. She is mapped under the basic ₹50 L family health floater but lacks an independent high-deductible cover. Metros hospitalizations present high liability.
                        </p>
                      </div>
                    </div>

                    {/* Suresh under-insured on life */}
                    <div className="flex gap-3 items-start pt-3 border-t border-gray-50">
                      <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-2" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono font-bold bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded">UNDER-INSURED</span>
                          <h4 className="font-serif font-bold text-xs text-gray-800">Suresh is under-insured on life by ~₹40 L</h4>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                          Suresh has a term cover deficit. His life coverage limit is below the recommended 10x annual income threshold by ~₹40 Lakhs. Suggest taking a top-up term rider.
                        </p>
                      </div>
                    </div>

                    {/* Motor policies overlap */}
                    <div className="flex gap-3 items-start pt-3 border-t border-gray-50">
                      <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono font-bold bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded">OVERLAPPING POLICIES</span>
                          <h4 className="font-serif font-bold text-xs text-gray-800">Two motor policies overlap</h4>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                          Two overlapping vehicle/motor insurance packages share duplicating third-party liability lines. Consolidating third-party riders saves approximately ₹6,200 annually.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 mt-4 flex justify-end gap-2 text-[10px]">
                  <button 
                    onClick={() => triggerToast("Compiling optimized health top-ups and motor renewals options...")}
                    className="bg-[#0E4D45] hover:bg-[#0C2A27] text-white font-bold px-3 py-1.5 rounded-lg border border-[#C99A2E]/25 shadow-xs transition-colors"
                  >
                    Address Warnings
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 8: ASSETS */}
        {activeTab === 'assets' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">Asset Registry Ledger</h1>
                <p className="text-xs text-gray-500 mt-1">Detailed inventory of physical property, business equity, precious holdings, and vehicles</p>
              </div>
              <div className="flex gap-2.5">
                <div className="bg-emerald-50 border border-emerald-100 px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-2xs">
                  <Coins className="w-5 h-5 text-emerald-700" />
                  <div>
                    <span className="text-[9px] text-emerald-800 font-mono uppercase block font-semibold">Total Asset Value</span>
                    <span className="text-base font-serif font-bold text-[#0E4D45]">₹6.93 Cr</span>
                  </div>
                </div>
              </div>
            </header>

            {/* Dynamic Nominee Warning Banner */}
            {assetsList.filter(a => a.nomineeStatus === "Nominee MISSING").length > 0 ? (
              <div className="bg-amber-50 border border-amber-200/80 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-3xs">
                <div className="flex gap-3">
                  <div className="p-2 bg-amber-100 text-amber-800 rounded-lg shrink-0 mt-0.5">
                    <ShieldAlert className="w-5 h-5 text-amber-700 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xs text-amber-950">Estate Nominee Gaps Found</h4>
                    <p className="text-[11px] text-amber-900 mt-1 leading-relaxed">
                      <strong>{assetsList.filter(a => a.nomineeStatus === "Nominee MISSING").length} assets missing nominees — fix before estate planning.</strong> Assign registered nominees to bypass prolonged Indian probate/succession hurdles.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    const firstMissing = assetsList.find(a => a.nomineeStatus === "Nominee MISSING");
                    if (firstMissing) {
                      setSelectedAssetForNominee(firstMissing);
                      setNomineeInputName("");
                    }
                  }}
                  className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-xs font-bold py-2 px-4 rounded-xl shadow-xs transition-all whitespace-nowrap"
                >
                  Fix Nominees Now
                </button>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl flex items-center gap-3 shadow-3xs">
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg shrink-0">
                  <CheckCircle className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xs text-emerald-950">Perfect Nominee Compliance</h4>
                  <p className="text-[11px] text-emerald-900 mt-0.5">
                    All registered family assets have active nominees assigned. Excellent estate planning and succession preparedness.
                  </p>
                </div>
              </div>
            )}

            {/* Rental Income and Valuation Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Rental Income Card */}
              <div className="lg:col-span-1 bg-[#F5FAF6] border border-emerald-100 p-6 rounded-2xl flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded uppercase">Monthly Yield</span>
                    <span className="text-[9px] font-mono font-bold text-emerald-700 bg-emerald-100/50 px-1.5 py-0.5 rounded">STABLE FLOW</span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#0E4D45] mt-3">Rental Income</h3>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-emerald-800 font-serif">₹1.15 L</span>
                    <span className="text-xs text-emerald-700 font-mono">/ month</span>
                  </div>
                </div>
                <p className="text-[11px] text-emerald-900 mt-4 leading-relaxed font-sans">
                  Consolidated monthly real estate yield originating from **3 BHK Apartment, Pune** (₹75k/mo) and **Commercial Shop, Pune** (₹40k/mo).
                </p>
              </div>

              {/* Asset Allocation Breakdown Chart */}
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-150 shadow-2xs flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="space-y-3 shrink-0">
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Asset Class Distribution</h3>
                  <p className="text-[10px] text-gray-400 max-w-[200px]">Strategic allocation across real estate properties, business equities, and precious metals</p>
                  <div className="space-y-1.5 text-[11px] font-mono text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#0E4D45]" />
                      <span>Property: <strong>₹4.80 Cr</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#3498DB]" />
                      <span>Business: <strong>₹1.20 Cr</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#F1C40F]" />
                      <span>Gold / Metals: <strong>₹55.00 L</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#95A5A6]" />
                      <span>Vehicle: <strong>₹38.00 L</strong></span>
                    </div>
                  </div>
                </div>

                <div className="relative w-40 h-40 flex items-center justify-center mx-auto sm:mx-0 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Property', value: 4.80, color: '#0E4D45' },
                          { name: 'Business', value: 1.20, color: '#3498DB' },
                          { name: 'Gold', value: 0.55, color: '#F1C40F' },
                          { name: 'Vehicle', value: 0.38, color: '#95A5A6' }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={65}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {[
                          '#0E4D45',
                          '#3498DB',
                          '#F1C40F',
                          '#95A5A6'
                        ].map((color, index) => (
                          <Cell key={`cell-${index}`} fill={color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => [`₹${v} Cr`]} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute text-center">
                    <span className="text-base font-serif font-bold text-[#0E4D45] block">₹6.93 Cr</span>
                    <span className="text-[8px] text-gray-400 block font-mono uppercase tracking-wider">Asset base</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Filter categories tabs */}
            <div className="flex gap-1.5 overflow-x-auto border-b border-gray-100 pb-1.5 text-xs font-mono">
              {['All', 'Property', 'Business', 'Gold', 'Vehicle'].map((type) => (
                <button
                  key={type}
                  onClick={() => setAssetFilter(type)}
                  className={`px-4 py-2 rounded-xl border transition-all font-semibold shrink-0 cursor-pointer ${
                    assetFilter === type
                      ? 'bg-[#0E4D45] text-white border-[#0E4D45] shadow-xs'
                      : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                  }`}
                >
                  {type === 'All' ? 'All Assets' : type}
                </button>
              ))}
            </div>

            {/* Assets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assetsList
                .filter(a => assetFilter === 'All' ? true : a.type === assetFilter)
                .map((a) => {
                  return (
                    <div 
                      key={a.id} 
                      className="p-5 bg-white border border-gray-150 rounded-2xl shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-300 relative group"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-lg shrink-0 ${
                              a.type === 'Property' ? 'bg-[#0E4D45]/10 text-[#0E4D45]' :
                              a.type === 'Business' ? 'bg-blue-50 text-blue-800' :
                              a.type === 'Gold' ? 'bg-amber-50 text-amber-800' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {a.type === 'Property' && <Building className="w-4 h-4 text-[#C99A2E]" />}
                              {a.type === 'Business' && <Briefcase className="w-4 h-4" />}
                              {a.type === 'Gold' && <Coins className="w-4 h-4" />}
                              {a.type === 'Vehicle' && <Percent className="w-4 h-4" />}
                            </div>
                            <span className="text-[10px] font-mono font-bold uppercase text-gray-400 tracking-wider">{a.type}</span>
                          </div>
                          
                          {/* Owner Badge */}
                          <span className="text-[9px] bg-gray-50 border border-gray-100 text-gray-500 font-semibold px-2 py-0.5 rounded font-mono">
                            OWNER: {a.owner}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-serif font-bold text-gray-800 text-sm leading-tight">{a.name}</h4>
                          <div className="mt-3 flex items-baseline gap-1">
                            <span className="text-2xl font-serif font-bold text-[#0E4D45]">{a.value}</span>
                            <span className="text-[9px] text-gray-400 uppercase font-mono">Est. Value</span>
                          </div>
                        </div>
                      </div>

                      {/* Nominee Status Block */}
                      <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between">
                        <span className="text-[9px] text-gray-400 uppercase font-mono font-bold">Nominee Status</span>
                        
                        {a.nomineeStatus === "Nominee set" ? (
                          <div className="flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-150 px-2 py-0.5 rounded text-[10px] font-medium font-mono">
                            <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span>{a.nomineeName}</span>
                          </div>
                        ) : a.nomineeStatus === "Nominee MISSING" ? (
                          <button 
                            onClick={() => {
                              setSelectedAssetForNominee(a);
                              setNomineeInputName("");
                            }}
                            className="flex items-center gap-1 bg-red-50 text-red-800 hover:bg-red-100 border border-red-150 px-2 py-0.5 rounded text-[10px] font-bold font-mono animate-pulse cursor-pointer transition-colors"
                          >
                            <ShieldAlert className="w-3 h-3 text-red-600 shrink-0" />
                            <span>MISSING</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-gray-400 font-semibold bg-gray-50 px-2 py-0.5 rounded border border-gray-100 font-mono">
                            {a.nomineeStatus}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Asset Nominee Setting Modal */}
            {selectedAssetForNominee && (
              <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl p-6 border border-[#C99A2E]/30 shadow-2xl max-w-md w-full text-xs animate-in fade-in zoom-in duration-200">
                  <h3 className="font-serif font-bold text-[#0E4D45] text-lg mb-2">Register Asset Nominee</h3>
                  <p className="text-[11px] text-gray-500 mb-4 font-sans leading-relaxed">
                    Set the legal registered nominee for <strong>{selectedAssetForNominee.name}</strong> to bypass probate challenges under Indian succession acts.
                  </p>
                  <form onSubmit={handleSaveNominee} className="space-y-4">
                    <div>
                      <label className="block text-gray-600 font-semibold mb-1 uppercase font-mono text-[9px] tracking-wider">Nominee Full Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Sushila Agarwal" 
                        value={nomineeInputName} 
                        onChange={(e) => setNomineeInputName(e.target.value)}
                        className="w-full bg-[#FAF8F4] border border-gray-200 rounded-lg p-2.5 font-sans text-xs"
                      />
                    </div>
                    <div className="flex justify-end gap-2 pt-2 font-mono text-[10px]">
                      <button 
                        type="button" 
                        onClick={() => {
                          setSelectedAssetForNominee(null);
                          setNomineeInputName('');
                        }} 
                        className="py-2 px-4 hover:bg-gray-100 rounded-lg text-gray-500"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        className="bg-[#0E4D45] text-white py-2 px-5 rounded-lg font-bold hover:bg-[#0C2A27] transition-colors"
                      >
                        Register Nominee
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* VIEW 9: GOALS */}
        {activeTab === 'goals' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 pb-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">Family Generational Goals</h1>
                <p className="text-xs text-gray-500 mt-1">Consolidated view of 16 active targets grouped by Individual, Household, and Family milestones</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button 
                  onClick={() => setShowAddGoalModal(true)}
                  className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-xs font-bold py-2.5 px-4 rounded-xl border border-[#C99A2E]/30 flex items-center gap-1.5 transition-all shadow-xs"
                >
                  <Plus className="w-4 h-4 text-[#C99A2E]" />
                  <span>Add Goal</span>
                </button>
              </div>
            </header>

            {/* Goal Creation Modal */}
            {showAddGoalModal && (
              <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl p-6 border border-[#C99A2E]/30 shadow-2xl max-w-md w-full text-xs">
                  <h3 className="font-serif font-bold text-[#0E4D45] text-lg mb-4">Add Family Generational Goal</h3>
                  <form onSubmit={handleAddGoalSubmit} className="space-y-4">
                    <div>
                      <label className="block text-gray-600 font-semibold mb-1">Goal Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Stanford University MS Fund" 
                        value={newGoalName} 
                        onChange={(e) => setNewGoalName(e.target.value)}
                        className="w-full bg-[#FAF8F4] border border-gray-200 rounded-lg p-2.5"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-gray-600 font-semibold mb-1">Target Amount (₹ Cr)</label>
                        <input 
                          type="number" 
                          step="0.01" 
                          required 
                          placeholder="e.g. 1.2" 
                          value={newGoalTarget} 
                          onChange={(e) => setNewGoalTarget(e.target.value)}
                          className="w-full bg-[#FAF8F4] border border-gray-200 rounded-lg p-2.5"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-600 font-semibold mb-1">Target Year</label>
                        <input 
                          type="number" 
                          required 
                          value={newGoalYear} 
                          onChange={(e) => setNewGoalYear(e.target.value)}
                          className="w-full bg-[#FAF8F4] border border-gray-200 rounded-lg p-2.5"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-600 font-semibold mb-1">Goal Group Category</label>
                      <select
                        value={newGoalGroup}
                        onChange={(e) => setNewGoalGroup(e.target.value)}
                        className="w-full bg-[#FAF8F4] border border-gray-200 rounded-lg p-2.5 font-sans"
                      >
                        <option value="Individual">Individual</option>
                        <option value="Household">Household</option>
                        <option value="Family">Family</option>
                      </select>
                    </div>
                    <div className="flex justify-end gap-2.5 pt-2 font-mono">
                      <button type="button" onClick={() => setShowAddGoalModal(false)} className="py-2 px-4 hover:bg-gray-100 rounded-lg text-gray-500">Cancel</button>
                      <button type="submit" className="bg-[#0E4D45] text-white py-2 px-5 rounded-lg font-bold hover:bg-[#0C2A27]">Add Goal</button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Filter Group Tabs */}
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <div className="flex gap-1.5 overflow-x-auto text-xs font-mono">
                {['All', 'Individual', 'Household', 'Family'].map((grp) => (
                  <button
                    key={grp}
                    onClick={() => setGoalFilter(grp)}
                    className={`px-3.5 py-1.5 rounded-lg border transition-all font-semibold shrink-0 cursor-pointer ${
                      goalFilter === grp
                        ? 'bg-[#0E4D45] text-white border-[#0E4D45]'
                        : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                    }`}
                  >
                    {grp === 'All' ? 'All Groups (16 Active)' : `${grp} Goals`}
                  </button>
                ))}
              </div>
              <div className="hidden sm:block text-[10px] text-gray-400 font-mono">
                Total Monthly SIP Inflow: <strong className="text-[#0E4D45]">₹14.8 L</strong>
              </div>
            </div>

            {/* Goals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {goalsList
                .filter(g => {
                  if (goalFilter !== 'All' && g.group !== goalFilter) return false;
                  if (goalFilter === 'All' && !showAllGoals && g.isExtra) return false;
                  return true;
                })
                .map((g) => {
                  const targetFormatted = g.target >= 1.0 ? `₹${g.target.toFixed(2)} Cr` : `₹${Math.round(g.target * 100)} L`;
                  const savedFormatted = g.saved >= 1.0 ? `₹${g.saved.toFixed(2)} Cr` : `₹${Math.round(g.saved * 100)} L`;
                  return (
                    <div 
                      key={g.id} 
                      className="p-5 bg-white border border-gray-150 rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4 relative"
                    >
                      <div>
                        {/* Top Metadata */}
                        <div className="flex justify-between items-start">
                          <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                            g.group === 'Individual' ? 'bg-blue-50 text-blue-800 border-blue-100' :
                            g.group === 'Household' ? 'bg-[#FAF2E8] text-amber-800 border-[#C99A2E]/10' :
                            'bg-[#0E4D45]/5 text-[#0E4D45] border-[#0E4D45]/10'
                          }`}>
                            {g.group}
                          </span>
                          
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                            g.status === 'Fully Funded' ? 'bg-emerald-50 text-emerald-800' :
                            g.status === 'On Track' ? 'bg-blue-50 text-blue-800' :
                            'bg-red-50 text-red-800'
                          }`}>
                            {g.status}
                          </span>
                        </div>

                        {/* Goal Title */}
                        <h4 className="font-serif font-bold text-gray-800 text-sm mt-3 leading-snug">{g.name}</h4>
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5">Target Year: {g.year}</span>
                      </div>

                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between items-center text-[10px] font-mono mb-1">
                          <span className="text-gray-400">Funding Level</span>
                          <span className="font-bold text-[#0E4D45]">{g.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-50 border border-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              g.progress === 100 ? 'bg-emerald-600' :
                              g.progress >= 60 ? 'bg-blue-600' :
                              g.progress >= 40 ? 'bg-[#C99A2E]' :
                              'bg-red-500'
                            }`} 
                            style={{ width: `${g.progress}%` }} 
                          />
                        </div>
                        <div className="flex justify-between items-center text-[9px] font-mono text-gray-400 mt-1">
                          <span>Accumulated: {savedFormatted}</span>
                          <span>Target: {targetFormatted}</span>
                        </div>
                      </div>

                      {/* 2x2 Detailed Parameters Grid */}
                      <div className="pt-3.5 border-t border-gray-50 grid grid-cols-2 gap-3 text-[10px] font-mono text-gray-500">
                        <div>
                          <span className="text-[8px] text-gray-400 block uppercase tracking-wider">Contribution</span>
                          <span className="font-semibold text-gray-700 block mt-0.5">{g.monthlyContribution ? `${g.monthlyContribution}/mo` : 'N/A'}</span>
                        </div>
                        <div>
                          <span className="text-[8px] text-gray-400 block uppercase tracking-wider">Est. Completion</span>
                          <span className="font-semibold text-gray-700 block mt-0.5">{g.projectedCompletion || `Dec ${g.year}`}</span>
                        </div>
                        <div className="col-span-2 flex justify-between items-center pt-1.5 border-t border-gray-50/50">
                          <span className="text-[8px] text-gray-400 uppercase tracking-wider">AI Success Probability</span>
                          <span className={`font-bold ${
                            g.aiProbability >= 90 ? 'text-emerald-700 bg-emerald-50 border border-emerald-100/60' :
                            g.aiProbability >= 80 ? 'text-blue-700 bg-blue-50 border border-blue-100/60' :
                            'text-amber-700 bg-amber-50 border border-amber-150/60'
                          } px-1.5 py-0.5 rounded text-[9px]`}>
                            {g.aiProbability}% Prob
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}

              {/* Show "+4 more goals" bento card if not expanded and on "All" view */}
              {goalFilter === 'All' && !showAllGoals && (
                <button 
                  onClick={() => setShowAllGoals(true)}
                  className="group p-6 bg-[#FAF2E8]/40 hover:bg-[#FAF2E8] border border-dashed border-[#C99A2E]/35 rounded-2xl flex flex-col justify-center items-center text-center gap-2.5 cursor-pointer transition-all duration-300 min-h-[220px]"
                >
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#C99A2E] shadow-2xs group-hover:scale-110 transition-transform border border-amber-100">
                    <Plus className="w-5 h-5 text-[#C99A2E]" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-gray-800 text-sm">Show +4 More Active Goals</h4>
                    <p className="text-[11px] text-gray-500 max-w-[210px] mt-1 mx-auto leading-relaxed">
                      Expand to view the complete multi-generational portfolio of 16 family, household and individual milestones.
                    </p>
                  </div>
                </button>
              )}
            </div>

            {/* Collapse button for expanded view */}
            {goalFilter === 'All' && showAllGoals && (
              <div className="flex justify-center pt-2">
                <button 
                  onClick={() => setShowAllGoals(false)}
                  className="text-xs font-bold text-[#0E4D45] hover:bg-gray-50 px-4 py-2 rounded-xl border border-gray-200 cursor-pointer transition-all flex items-center gap-1"
                >
                  Collapse Extra Goals
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW 10: DOCUMENT VAULT */}
        {activeTab === 'document_vault' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">Sovereign Document Vault</h1>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="bg-[#FAF2E8] text-[#C99A2E] text-[10px] font-mono px-2 py-0.5 rounded font-bold border border-amber-100">143 DOCUMENTS ANALYSED</span>
                  <p className="text-xs text-gray-500">Secure, end-to-end encrypted repository of all estate deeds, tax receipts and insurance policies</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                <button 
                  onClick={handleFileUploadMock}
                  disabled={isUploading}
                  className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-xs font-bold py-2.5 px-4 rounded-xl border border-[#C99A2E]/30 flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-[#C99A2E]" />
                  <span>{isUploading ? 'OCR Analyzing...' : 'Upload Document'}</span>
                </button>
              </div>
            </header>

            {/* AI OCR Notice Banner */}
            <div className="bg-[#FAF2E8]/40 border border-[#C99A2E]/25 p-4 rounded-2xl flex items-start gap-3 shadow-3xs">
              <div className="p-2 bg-white rounded-lg text-[#C99A2E] border border-amber-100 shrink-0">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xs text-amber-950">Intelligent Document Extraction (AI OCR)</h4>
                <p className="text-[11px] text-amber-900 mt-1 leading-relaxed font-sans">
                  AI OCR automatically extracts, categorises and links each document to the right family member, asset or policy. Uploaded PDFs undergo secure local parsing to preserve complete confidentiality.
                </p>
              </div>
            </div>

            {/* Category Grid */}
            <div className="space-y-3">
              <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Document Registry Categories</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Property Papers", count: 18, icon: Building, color: "text-[#C99A2E]", bg: "bg-amber-50 border-amber-100" },
                  { name: "Insurance Policies", count: 22, icon: Shield, color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-100" },
                  { name: "Tax Returns", count: 15, icon: FileText, color: "text-blue-700", bg: "bg-blue-50 border-blue-100" },
                  { name: "Bank Statements", count: 31, icon: Wallet, color: "text-purple-700", bg: "bg-purple-50 border-purple-100" },
                  { name: "Loan Documents", count: 12, icon: Briefcase, color: "text-red-700", bg: "bg-red-50 border-red-100" },
                  { name: "Investment Statements", count: 28, icon: TrendingUp, color: "text-indigo-700", bg: "bg-indigo-50 border-indigo-100" },
                  { name: "Wills & Trust", count: 4, icon: Scale, color: "text-teal-700", bg: "bg-teal-50 border-teal-100" },
                  { name: "Identity – PAN/Aadhaar", count: 13, icon: UserCheck, color: "text-rose-700", bg: "bg-rose-50 border-rose-100" }
                ].map((cat) => {
                  const IconComp = cat.icon;
                  return (
                    <div 
                      key={cat.name}
                      onClick={() => triggerToast(`Filtering document vaults by "${cat.name}"`)}
                      className="p-4 bg-white border border-gray-150 rounded-2xl transition-all duration-300 flex flex-col justify-between h-24 shadow-3xs hover:shadow-xs hover:border-[#0E4D45]/30 cursor-pointer"
                    >
                      <div className="flex justify-between items-start">
                        <div className={`p-2 rounded-xl ${cat.bg} border shrink-0`}>
                          <IconComp className={`w-4 h-4 ${cat.color}`} />
                        </div>
                        <span className="text-base font-serif font-bold text-[#0E4D45]">{cat.count}</span>
                      </div>
                      <span className="text-[11px] font-sans font-bold text-gray-700 truncate">{cat.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* File List section */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Extracted Sovereign Ledger Files ({uploadedDocs.length})</h3>
                <span className="text-[10px] text-gray-400 font-mono">MILITARY-GRADE SECURITY</span>
              </div>

              <div className="space-y-3">
                {uploadedDocs.map((doc) => (
                  <div 
                    key={doc.id} 
                    className="p-4 bg-white border border-gray-150 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-3xs hover:shadow-2xs transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#0E4D45]/5 rounded-lg flex items-center justify-center text-[#0E4D45] border border-gray-100 shrink-0 font-bold font-mono">
                        <FileText className="w-5 h-5 text-[#C99A2E]" />
                      </div>
                      <div>
                        <strong className="text-gray-800 font-serif block text-sm">{doc.name}</strong>
                        <div className="flex flex-wrap items-center gap-2 text-[10px] text-gray-400 mt-1.5 font-mono">
                          <span className="bg-gray-50 border border-gray-150 px-2 py-0.5 rounded text-gray-600 font-bold uppercase text-[9px]">{doc.category}</span>
                          <span>•</span>
                          <span className="text-gray-500 font-semibold">Owner: {doc.owner}</span>
                          <span>•</span>
                          <span>Size: {doc.size || "1.4 MB"}</span>
                          <span>•</span>
                          <span>Extracted: {doc.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 self-end sm:self-center">
                      <span className="flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-100 px-2.5 py-1 rounded-lg text-[9px] font-bold font-mono uppercase tracking-wider">
                        <Sparkles className="w-3 h-3 text-[#C99A2E]" />
                        <span>{doc.status || "AI-extracted"}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 11: AI FAMILY CFO */}
        {activeTab === 'ai_family_cfo' && (
          <div className="p-6 md:p-8 space-y-6 flex-1 flex flex-col h-full lg:h-[calc(100vh-110px)] lg:overflow-hidden">
            
            {/* Header + status panel */}
            <header className="border-b border-gray-200 pb-4 shrink-0">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-serif font-bold text-[#0E4D45] flex items-center gap-2">
                    <span>🤖</span> AI Family CFO — Your Personal AI Wealth Advisor
                  </h1>
                  <p className="text-xs text-gray-500 mt-1 font-sans">
                    Secure family balance ledgers, multi-generational tax optimization, and succession planning.
                  </p>
                </div>
                {/* Active Sync and Live Feed Indicator */}
                <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl self-start md:self-auto font-bold">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping shrink-0" />
                  <span>SECURE QUANTUM ADVISORY ONLINE</span>
                </div>
              </div>

              {/* Status Chips Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 mt-4">
                {[
                  { label: "AI Status", value: "Online", highlight: "text-emerald-700 bg-emerald-50 border-emerald-100 font-bold" },
                  { label: "Connected Members", value: "8", highlight: "text-gray-800 bg-gray-50 border-gray-100 font-bold" },
                  { label: "Financial Accounts", value: "27", highlight: "text-gray-800 bg-gray-50 border-gray-100 font-bold" },
                  { label: "Total Net Worth", value: "₹7.25 Cr", highlight: "text-[#0E4D45] bg-[#0E4D45]/5 border-[#0E4D45]/10 font-bold" },
                  { label: "Active Goals", value: "16", highlight: "text-gray-800 bg-gray-50 border-gray-100 font-bold" },
                  { label: "Docs Analysed", value: "143", highlight: "text-[#C99A2E] bg-[#FAF2E8] border-amber-100 font-bold" },
                  { label: "Last Sync", value: "2 min ago", highlight: "text-gray-500 bg-gray-50 border-gray-100 font-medium" },
                  { label: "AI Confidence", value: "98.7%", highlight: "text-[#C99A2E] bg-amber-50 border-amber-100 font-bold" }
                ].map((chip) => (
                  <div key={chip.label} className={`p-2 border rounded-xl flex flex-col justify-between text-center shadow-3xs ${chip.highlight}`}>
                    <span className="text-[8px] text-gray-400 font-mono uppercase tracking-wider block mb-1 truncate">{chip.label}</span>
                    <span className="text-xs font-serif font-bold truncate">{chip.value}</span>
                  </div>
                ))}
              </div>
            </header>

            {/* Main content grid: Left/Center Chat (2/3) + Right Rail (1/3) */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0 overflow-y-auto lg:overflow-hidden">
              
              {/* Left Column: Chat Area (lg:col-span-8) */}
              <div className="lg:col-span-7 xl:col-span-8 flex flex-col h-full lg:overflow-hidden space-y-4">
                
                {/* Quick AI Suggestions Chips Row */}
                <div className="shrink-0 space-y-2">
                  <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider block">Quick AI Suggestions</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "Analyze Family Financial Health", query: "How financially healthy is our family today?" },
                      { label: "Optimize Our Investments", query: "How can we optimize our investments?" },
                      { label: "Retirement Planning", query: "Can my father retire in the next three years?" },
                      { label: "Tax Saving Opportunities", query: "What tax saving opportunities are available for our family?" },
                      { label: "Estate Planning Readiness", query: "When should our family start estate planning?" },
                      { label: "Loan Repayment Strategy", query: "Should we close our home loan first or keep investing?" },
                      { label: "Child Education Planning", query: "Can we send our daughter to study in the US after 5 years?" },
                      { label: "30-Year Wealth Forecast", query: "Can we see a 30-year wealth forecast?" },
                      { label: "Emergency Fund Analysis", query: "Are we carrying enough emergency fund?" }
                    ].map((sug) => (
                      <button
                        key={sug.label}
                        onClick={() => handleSendMessage(undefined, sug.query)}
                        className="text-[10px] font-sans font-medium text-[#0E4D45] bg-white hover:bg-[#FAF2E8] border border-gray-150 hover:border-[#C99A2E] px-2.5 py-1.5 rounded-lg transition-all duration-200 shadow-3xs cursor-pointer select-none"
                      >
                        {sug.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat Messages Log */}
                <div className="flex-1 overflow-y-auto space-y-4 p-4 bg-[#FAF8F4]/30 border border-gray-150 rounded-2xl min-h-[300px] lg:min-h-0 shadow-3xs flex flex-col">
                  <div className="space-y-4 flex-1">
                    {chatMessages.map((msg) => {
                      const isUser = msg.sender === 'user';
                      return (
                        <div key={msg.id} className={`flex gap-3 max-w-[90%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}>
                          <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                            isUser ? 'bg-[#C99A2E] text-[#0C2A27]' : 'bg-[#0E4D45] text-white border border-[#C99A2E]/30'
                          }`}>
                            {isUser ? 'ME' : '🤖'}
                          </div>
                          <div className={`p-4 rounded-2xl text-xs leading-relaxed border shadow-3xs ${
                            isUser 
                              ? 'bg-amber-50/40 border-amber-100 text-gray-800 rounded-tr-none' 
                              : 'bg-white border-gray-100 text-gray-800 rounded-tl-none'
                          }`}>
                            <p className="whitespace-pre-line font-sans">{msg.content}</p>
                            
                            {/* Format key scores inside AI response for visual charm */}
                            {!isUser && msg.content.includes("Family Wealth Score") && (
                              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-gray-100 pt-3">
                                <div className="p-2 bg-emerald-50/50 border border-emerald-100 rounded-xl text-center">
                                  <span className="text-[9px] font-mono text-emerald-800 uppercase block">Wealth Score</span>
                                  <span className="text-base font-serif font-bold text-emerald-950">89/100</span>
                                </div>
                                <div className="p-2 bg-amber-50/50 border border-amber-100 rounded-xl text-center">
                                  <span className="text-[9px] font-mono text-amber-800 uppercase block">Estate Index</span>
                                  <span className="text-base font-serif font-bold text-amber-950">57/100</span>
                                </div>
                              </div>
                            )}

                            <span className="block text-[8px] text-gray-400 mt-2 text-right font-mono font-semibold uppercase">{msg.timestamp || "Just now"}</span>
                          </div>
                        </div>
                      );
                    })}
                    {isTyping && (
                      <div className="flex gap-3">
                        <div className="w-8.5 h-8.5 rounded-full bg-[#0E4D45] text-white flex items-center justify-center font-bold text-xs shrink-0">🤖</div>
                        <div className="bg-[#FAF8F4] border border-gray-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-3xs">
                          <span className="w-1.5 h-1.5 bg-[#0E4D45] rounded-full animate-bounce" />
                          <span className="w-1.5 h-1.5 bg-[#0E4D45] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1.5 h-1.5 bg-[#0E4D45] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Form Input + Voice Mic trigger */}
                <form onSubmit={handleSendMessage} className="shrink-0 flex gap-2.5 items-center">
                  <button 
                    type="button"
                    onClick={() => {
                      if (isListening) return;
                      setIsListening(true);
                      triggerToast("AI Voice Assistant Listening... Speak now.");
                      
                      const speechPrompts = [
                        "How financially healthy is our family today?",
                        "Can my father retire in the next three years?",
                        "Should we close our home loan first or keep investing?",
                        "Can we send our daughter to study in the US after 5 years?",
                        "When should our family start estate planning?"
                      ];
                      
                      setTimeout(() => {
                        const randomSpeech = speechPrompts[Math.floor(Math.random() * speechPrompts.length)];
                        handleSendMessage(undefined, randomSpeech);
                        setIsListening(false);
                      }, 2000);
                    }}
                    className={`p-3 rounded-xl border transition-all shrink-0 flex items-center justify-center cursor-pointer ${
                      isListening 
                        ? 'bg-rose-50 border-rose-200 text-rose-600 animate-pulse' 
                        : 'bg-white border-gray-150 hover:bg-gray-50 text-gray-500 hover:text-gray-800'
                    }`}
                    title="Speak using AI Voice Assistant"
                  >
                    <Mic className={`w-5 h-5 ${isListening ? 'scale-110' : ''}`} />
                  </button>

                  <input 
                    type="text" 
                    placeholder="Ask Vanshara AI about retirement readiness, US study funds, home loan paydowns..."
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#0E4D45] font-sans"
                  />
                  <button 
                    type="submit" 
                    className="bg-[#0E4D45] hover:bg-[#0C2A27] px-5 py-3 rounded-xl border border-[#C99A2E]/30 flex items-center justify-center font-bold text-xs cursor-pointer text-white"
                  >
                    <Send className="w-4 h-4 text-[#C99A2E]" />
                  </button>
                </form>

              </div>

              {/* Right Column: AI Insights & What-If Simulator (lg:col-span-4) */}
              <div className="lg:col-span-5 xl:col-span-4 space-y-5 h-full lg:overflow-y-auto pr-1">
                
                {/* Today's AI Recommendations list */}
                <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-3xs space-y-3.5">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <h3 className="font-serif font-bold text-[#0E4D45] text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#C99A2E]" />
                      <span>Today's AI Recommendations</span>
                    </h3>
                    <span className="text-[8px] bg-amber-50 text-[#C99A2E] font-bold font-mono px-2 py-0.5 rounded border border-amber-100">8 IDEAS</span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { text: "₹21 L idle; diversification can improve returns", priority: "high", color: "border-l-rose-500 bg-rose-50/20 text-rose-950 font-medium" },
                      { text: "home loan closeable 2 years early", priority: "medium", color: "border-l-[#C99A2E] bg-amber-50/20 text-amber-950" },
                      { text: "insurance needs optimisation", priority: "medium", color: "border-l-amber-500 bg-amber-50/10 text-amber-900" },
                      { text: "Child Education 78% funded", priority: "medium", color: "border-l-blue-500 bg-blue-50/20 text-blue-950" },
                      { text: "₹2.3 L tax-saving opportunity", priority: "high", color: "border-l-rose-500 bg-rose-50/25 text-rose-950 font-medium" },
                      { text: "estate planning this FY", priority: "high", color: "border-l-[#0E4D45] bg-[#0E4D45]/5 text-emerald-950" },
                      { text: "emergency fund ₹4 L above target", priority: "low", color: "border-l-emerald-500 bg-emerald-50/20 text-emerald-950" }
                    ].map((rec, i) => (
                      <div 
                        key={i} 
                        onClick={() => handleSendMessage(undefined, `Tell me more about recommendation: ${rec.text}`)}
                        className={`p-2.5 border border-gray-100 border-l-3 rounded-lg text-[11px] leading-relaxed cursor-pointer hover:shadow-3xs hover:border-gray-200 transition-all font-sans ${rec.color}`}
                      >
                        {rec.text}
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Financial Health Scores panel */}
                <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-3xs space-y-3.5">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <h3 className="font-serif font-bold text-[#0E4D45] text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-emerald-700" />
                      <span>AI Financial Health Scores</span>
                    </h3>
                    <span className="text-[9px] text-[#0E4D45] font-serif font-bold">OVERALL 89/100</span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: "Family Wealth", score: 89, color: "bg-emerald-600" },
                      { label: "Investment Health", score: 92, color: "bg-emerald-600" },
                      { label: "Financial Risk", score: 86, color: "bg-emerald-600" },
                      { label: "Emergency Preparedness", score: 95, color: "bg-emerald-600" },
                      { label: "Retirement Readiness", score: 84, color: "bg-amber-500" },
                      { label: "Estate Readiness", score: 57, color: "bg-amber-500" },
                      { label: "Tax Efficiency", score: 88, color: "bg-emerald-600" }
                    ].map((idx) => (
                      <div key={idx.label} className="space-y-1 text-xs">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-gray-600 font-medium font-sans">{idx.label}</span>
                          <span className="font-mono font-bold text-gray-800">{idx.score}/100</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full ${idx.color} rounded-full`} style={{ width: `${idx.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* What-If Scenario Simulator panel */}
                <div className="bg-[#FAF2E8]/40 border border-[#C99A2E]/20 p-5 rounded-2xl shadow-3xs space-y-4">
                  <div className="border-b border-amber-100/50 pb-2 flex justify-between items-center">
                    <h3 className="font-serif font-bold text-amber-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-[#C99A2E]" />
                      <span>What-If Scenario Simulator</span>
                    </h3>
                    <span className="text-[8px] bg-amber-100 text-amber-800 font-mono font-bold px-1.5 py-0.5 rounded uppercase">Interactive</span>
                  </div>

                  <div className="space-y-3.5">
                    {/* Slider 1: Income */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-sans">
                        <span className="text-gray-600 font-medium">Monthly Income:</span>
                        <span className="font-mono font-bold text-amber-950 font-bold">₹{simulatorIncome.toFixed(1)} L</span>
                      </div>
                      <input 
                        type="range" 
                        min="2.0" 
                        max="15.0" 
                        step="0.5"
                        value={simulatorIncome}
                        onChange={(e) => setSimulatorIncome(parseFloat(e.target.value))}
                        className="w-full accent-[#0E4D45] bg-gray-200 h-1 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Slider 2: Expenses */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-sans">
                        <span className="text-gray-600 font-medium">Monthly Expenses:</span>
                        <span className="font-mono font-bold text-amber-950 font-bold">₹{simulatorExpenses.toFixed(1)} L</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="6.0" 
                        step="0.1"
                        value={simulatorExpenses}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          if (val < simulatorIncome) {
                            setSimulatorExpenses(val);
                          }
                        }}
                        className="w-full accent-[#0E4D45] bg-gray-200 h-1 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Slider 3: Retirement Age */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-sans">
                        <span className="text-gray-600 font-medium">Father's Retirement Age:</span>
                        <span className="font-mono font-bold text-amber-950 font-bold">{simulatorRetirementAge} Yrs</span>
                      </div>
                      <input 
                        type="range" 
                        min="55" 
                        max="70" 
                        step="1"
                        value={simulatorRetirementAge}
                        onChange={(e) => setSimulatorRetirementAge(parseInt(e.target.value))}
                        className="w-full accent-[#0E4D45] bg-gray-200 h-1 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Simulator Reactive Outputs Grid */}
                    <div className="p-3 bg-white border border-amber-100 rounded-xl space-y-2 mt-2 shadow-2xs">
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="p-1.5 bg-amber-50/30 rounded-lg border border-amber-100/40">
                          <span className="text-[8px] text-gray-400 font-mono uppercase block">Savings Rate</span>
                          <span className="text-xs font-mono font-bold text-emerald-800">
                            {Math.max(0, Math.round(((simulatorIncome - simulatorExpenses) / simulatorIncome) * 100))}%
                          </span>
                        </div>
                        <div className="p-1.5 bg-amber-50/30 rounded-lg border border-amber-100/40">
                          <span className="text-[8px] text-gray-400 font-mono uppercase block">Success Probability</span>
                          <span className="text-xs font-mono font-bold text-[#0E4D45]">
                            {Math.min(99, Math.max(15, Math.round(50 + (simulatorIncome - simulatorExpenses) * 8 + (simulatorRetirementAge - 55) * 2)))}%
                          </span>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-amber-50 text-center">
                        <span className="text-[8px] text-gray-400 font-mono uppercase block">Projected Father's Retirement Corpus</span>
                        <span className="text-sm font-serif font-bold text-amber-950">
                          ₹{(7.25 + (simulatorIncome - simulatorExpenses) * 12 * Math.max(0, simulatorRetirementAge - 57) * 1.08 / 100).toFixed(2)} Cr
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* VIEW 12: ESTATE PLANNING */}
        {activeTab === 'estate_planning' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4">
              <h1 className="text-2xl font-serif font-bold text-[#0E4D45]">HUF Succession & Estate Plan</h1>
              <p className="text-xs text-gray-500 mt-1">Multi-generational trust structures, inheritance mapping, and succession checklists</p>
            </header>

            {/* Gauge & Sequence Bento Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Estate Readiness Score Amber Gauge */}
              <div className="lg:col-span-1 bg-white border border-gray-150 p-6 rounded-2xl flex flex-col justify-between items-center text-center shadow-3xs relative overflow-hidden">
                <div className="w-full text-left pb-2 border-b border-gray-100 flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-amber-800 uppercase tracking-wider">Readiness Matrix</span>
                  <span className="text-[9px] bg-amber-50 text-amber-700 border border-amber-200 font-bold px-2 py-0.5 rounded font-mono uppercase">Amber Watch</span>
                </div>
                
                <div className="relative w-44 h-40 mt-5 flex flex-col items-center justify-center">
                  {/* Gauge Ring */}
                  <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#F3F4F6"
                      strokeWidth="10"
                      strokeDasharray="251.2"
                      strokeDashoffset="62.8"
                      className="origin-center rotate-45"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#C99A2E" /* elegant amber/gold */
                      strokeWidth="10"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * 0.75 * 0.57)} /* 57% of active arc */
                      strokeLinecap="round"
                      className="origin-center rotate-45 transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pt-3">
                    <span className="text-3xl font-serif font-bold text-[#0E4D45]">57<span className="text-sm font-sans text-gray-400 font-semibold">/100</span></span>
                    <span className="text-[8px] font-mono text-amber-800 bg-[#FAF2E8] border border-amber-100 px-1.5 py-0.5 rounded mt-1.5 uppercase font-bold tracking-wider">HUF Index</span>
                  </div>
                </div>

                <p className="text-[11px] text-gray-500 font-sans leading-relaxed mt-1 px-2">
                  Estate planning contains moderate protection gaps. Draft registered wills for all adults and complete nominee designations to boost this index score.
                </p>
              </div>

              {/* Recommended Sequence Checklist */}
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-150 shadow-3xs flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center pb-2.5 border-b border-gray-100">
                    <h3 className="font-serif font-bold text-[#0E4D45] text-sm flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#C99A2E]" />
                      <span>Recommended Succession Sequence</span>
                    </h3>
                    <span className="text-[9px] font-mono text-gray-400">CHRONOLOGICAL PROTOCOLS</span>
                  </div>
                  
                  {/* Step Indicators */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-xs font-sans">
                    
                    {[
                      { step: 1, title: "Asset Mapping", status: "Completed", desc: "Digital consolidation of ₹6.93 Cr family asset base.", color: "border-emerald-100 bg-emerald-50/50", badge: "bg-emerald-100 text-emerald-800" },
                      { step: 2, title: "Nominee Review", status: "In Progress", desc: "Assigning registered nominees across physical properties.", color: "border-amber-100 bg-[#FAF2E8]/40 animate-pulse", badge: "bg-amber-100 text-amber-800" },
                      { step: 3, title: "Will Preparation", status: "In Progress", desc: "Drafting generational wills under Hindu Succession Acts.", color: "border-amber-100 bg-[#FAF2E8]/40", badge: "bg-amber-100 text-amber-800" },
                      { step: 4, title: "Trust Formation Consultation", status: "Pending", desc: "Tax exemption structuring for assets exceeding ₹7 Cr.", color: "border-gray-100 bg-gray-50/50", badge: "bg-gray-100 text-gray-500" },
                      { step: 5, title: "Wealth Distribution Planning", status: "Pending", desc: "Mapping coparceners and legal consensus clauses.", color: "border-gray-100 bg-gray-50/50", badge: "bg-gray-100 text-gray-500" },
                      { step: 6, title: "Annual Estate Review", status: "Pending", desc: "Setting periodic schedules for compliance checks.", color: "border-gray-100 bg-gray-50/50", badge: "bg-gray-100 text-gray-500" }
                    ].map((st) => (
                      <div key={st.step} className={`p-3 border rounded-xl ${st.color} flex gap-2.5 items-start`}>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center font-mono font-bold text-[10px] shrink-0 mt-0.5 ${
                          st.status === 'Completed' ? 'bg-emerald-600 text-white' :
                          st.status === 'In Progress' ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-500'
                        }`}>
                          {st.step}
                        </div>
                        <div>
                          <div className="flex justify-between items-center">
                            <h4 className="font-serif font-bold text-gray-800 text-xs">{st.title}</h4>
                            <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.2 rounded shrink-0 ${st.badge}`}>{st.status}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 mt-1 leading-normal">{st.desc}</p>
                        </div>
                      </div>
                    ))}

                  </div>
                </div>
              </div>

            </div>

            {/* Estate Key Elements Bento Grid */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-[#0E4D45] text-sm">HUF Estate Planning Metrics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                
                {/* Card 1: Will Status */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-3xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">Wills Registered</span>
                      <span className="text-[9px] bg-amber-50 text-amber-700 font-bold px-1.5 py-0.5 rounded font-mono uppercase">2 / 6 Drafted</span>
                    </div>
                    <h4 className="font-serif font-bold text-gray-800 text-sm">Will Status</h4>
                    <p className="text-[10px] text-gray-500 leading-normal">
                      Generational wills have been actively drafted and approved for <strong>2 out of 6 adults</strong> in the immediate HUF roster.
                    </p>
                  </div>
                  <div className="space-y-2 pt-2.5 border-t border-gray-50">
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: '33%' }} />
                    </div>
                    <div className="flex justify-between text-[8px] font-mono text-gray-400">
                      <span>33% Complete</span>
                      <span>4 Pending drafts</span>
                    </div>
                  </div>
                </div>

                {/* Card 2: Nominee Review */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-3xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">Nominee Status</span>
                      <span className="text-[9px] bg-red-50 text-red-700 font-bold px-1.5 py-0.5 rounded font-mono uppercase">4 Missing</span>
                    </div>
                    <h4 className="font-serif font-bold text-gray-800 text-sm">Nominee Review</h4>
                    <p className="text-[10px] text-gray-500 leading-normal">
                      Audit detects <strong>4 active accounts/assets missing nominees</strong>, leaving succession vulnerable to prolonged litigation delays.
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-gray-50">
                    <button 
                      onClick={() => {
                        setActiveTab('assets');
                        triggerToast("Loaded Asset registry. Filtered by missing nominees.");
                      }}
                      className="w-full bg-[#0E4D45]/5 hover:bg-[#0E4D45]/10 text-[#0E4D45] text-[10px] font-bold py-1.5 px-3 rounded-lg border border-[#0E4D45]/10 text-center font-mono cursor-pointer transition-all"
                    >
                      Resolve Nominee Gaps
                    </button>
                  </div>
                </div>

                {/* Card 3: Trust Readiness */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-3xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">Tax Optimization</span>
                      <span className="text-[9px] bg-[#FAF2E8] text-[#C99A2E] font-bold px-1.5 py-0.5 rounded font-mono uppercase border border-amber-100">Highly Recommended</span>
                    </div>
                    <h4 className="font-serif font-bold text-gray-800 text-sm">Trust Readiness</h4>
                    <p className="text-[10px] text-gray-500 leading-normal">
                      Structuring family assets inside a separate private trust is **highly recommended** since consolidated assets exceed **₹7 Cr**.
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-gray-50">
                    <button 
                      onClick={() => triggerToast("CA Anil Mehta notified for private trust setup draft.")}
                      className="w-full bg-[#FAF2E8] hover:bg-amber-100/50 text-[#C99A2E] text-[10px] font-bold py-1.5 px-3 rounded-lg border border-[#C99A2E]/20 text-center font-mono cursor-pointer transition-all"
                    >
                      Get Trust Blueprint
                    </button>
                  </div>
                </div>

                {/* Card 4: Asset Distribution */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-3xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">Wealth Allocation</span>
                      <span className="text-[9px] bg-emerald-50 text-emerald-800 font-bold px-1.5 py-0.5 rounded font-mono uppercase">60% Mapped</span>
                    </div>
                    <h4 className="font-serif font-bold text-gray-800 text-sm">Asset Distribution</h4>
                    <p className="text-[10px] text-gray-500 leading-normal">
                      <strong>60% of total wealth</strong> is explicitly mapped to specific legal heirs or coparceners in the primary estate ledger.
                    </p>
                  </div>
                  <div className="space-y-2 pt-2.5 border-t border-gray-50">
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: '60%' }} />
                    </div>
                    <div className="flex justify-between text-[8px] font-mono text-gray-400">
                      <span>₹4.15 Cr mapped</span>
                      <span>₹2.78 Cr pending</span>
                    </div>
                  </div>
                </div>

                {/* Card 5: Inheritance Plan */}
                <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-3xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">Coparcenary Deed</span>
                      <span className="text-[9px] bg-blue-50 text-blue-800 font-bold px-1.5 py-0.5 rounded font-mono uppercase">In Progress</span>
                    </div>
                    <h4 className="font-serif font-bold text-gray-800 text-sm">Inheritance Plan</h4>
                    <p className="text-[10px] text-gray-500 leading-normal">
                      HUF coparcener ledger and consensus deeds are active and undergo automatic reviews under the CA advisory module.
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-gray-50">
                    <button 
                      onClick={() => triggerToast("Loading generational inheritance mapping matrix...")}
                      className="w-full bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-[10px] font-bold py-1.5 px-3 rounded-lg text-center font-mono cursor-pointer transition-all"
                    >
                      View Distribution Matrix
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* CTA Block: Get Professional Assistance */}
            <div className="bg-[#FAF8F4] border border-gray-150 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mt-4">
              <div className="space-y-1 max-w-xl">
                <h4 className="font-serif font-bold text-sm text-[#0E4D45]">Need professional CA or legal coordination?</h4>
                <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                  Avoid Indian probate succession bottlenecks. Schedule a joint consultation with CA Anil Mehta or Adv. Rajesh Swarup to legalize wills, draft partition deeds or structure private trusts.
                </p>
              </div>
              <button 
                onClick={() => {
                  setActiveTab('advisors');
                  triggerToast("Coordination portal loaded. Secure channel enabled.");
                }}
                className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] text-xs font-bold py-2.5 px-5 rounded-xl border border-[#C99A2E]/30 flex items-center gap-1.5 shrink-0 transition-all shadow-xs cursor-pointer"
              >
                <Users className="w-4 h-4 text-[#C99A2E]" />
                <span>Get Professional Assistance</span>
              </button>
            </div>

          </div>
        )}

        {/* VIEW 13: ADVISORS */}
        {activeTab === 'advisors' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4">
              <h1 className="text-2xl font-serif font-bold text-[#0E4D45] flex items-center gap-2">
                <span>💼</span> Verified Family Advisors
              </h1>
              <p className="text-xs text-[#C99A2E] mt-1 font-mono font-bold tracking-wider uppercase">
                Vanshara connects you with verified CAs, wealth advisors and lawyers to execute AI recommendations.
              </p>
            </header>

            {/* Quick Note Card */}
            <div className="bg-[#FAF2E8] border border-[#C99A2E]/30 p-4.5 rounded-2xl flex items-start gap-3 shadow-3xs">
              <span className="text-xl">🛡️</span>
              <div className="text-xs space-y-1">
                <h4 className="font-serif font-bold text-[#0E4D45]">Compliance & Succession Framework Enabled</h4>
                <p className="text-gray-600 leading-relaxed">
                  All professionals are pre-vetted, licensed, and signed onto secure, zero-knowledge data-sharing protocols. With your consent, they receive precise, encrypted extracts of your family ledgers, ensuring immediate execution of tax savings or trusts.
                </p>
              </div>
            </div>

            {/* Advisors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {[
                {
                  name: "CA Rohan Desai",
                  specialty: "Chartered Accountant / Tax Optimization",
                  rating: 4.9,
                  experience: "12 yrs exp",
                  tags: ["HUF Specialist", "Corporate Tax", "SGB & PPF Planning"],
                  firm: "Desai & Partners LLP",
                  avatar: "RD",
                  bio: "Expert in maximizing Section 80C, 80D, and HUF partitions to reduce tax brackets."
                },
                {
                  name: "Meera Iyer",
                  specialty: "Wealth Advisor & Portfolio Optimization",
                  rating: 4.8,
                  experience: "SEBI-registered",
                  tags: ["Equities", "Debt Arbitrage", "Asset Allocation"],
                  firm: "Prime Wealth Advisors",
                  avatar: "MI",
                  bio: "Focuses on yield enhancement of idle capital and custom multi-asset wealth compounding."
                },
                {
                  name: "Adv. Sanjay Rao",
                  specialty: "Estate & Succession Lawyer",
                  rating: 4.9,
                  experience: "18 yrs exp",
                  tags: ["Wills & Trusts", "Hindu Succession Act", "Gift Deeds"],
                  firm: "Sanjay Rao Legal Chambers",
                  avatar: "SR",
                  bio: "Specializes in multi-generational wealth preservation and family trust formation."
                },
                {
                  name: "Neha Kulkarni",
                  specialty: "Tax & Compliance Consultant",
                  rating: 4.7,
                  experience: "9 yrs exp",
                  tags: ["NRI Taxation", "Filing & Audits", "Startup Planning"],
                  firm: "Kulkarni Consulting",
                  avatar: "NK",
                  bio: "Helps simplify complex high-net-worth filings and cross-border asset compliance."
                }
              ].map((adv) => (
                <div key={adv.name} className="bg-white p-5 rounded-2xl border border-gray-150 shadow-3xs flex flex-col justify-between hover:shadow-2xs hover:border-[#C99A2E]/30 transition-all duration-300">
                  <div className="space-y-3.5">
                    {/* Header profile info */}
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#0E4D45] text-[#C99A2E] flex items-center justify-center font-serif font-bold text-sm shadow-3xs shrink-0">
                        {adv.avatar}
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-[#0E4D45] text-sm flex items-center gap-1.5">
                          {adv.name}
                          <span className="text-emerald-500 text-[11px]" title="Vetted Advisor">✔</span>
                        </h3>
                        <p className="text-[10px] text-gray-500 font-sans leading-tight mt-0.5">{adv.specialty}</p>
                      </div>
                    </div>

                    {/* Rating & Exp badge */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5 bg-amber-50 text-amber-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-amber-100">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>{adv.rating}</span>
                      </div>
                      <span className="text-[10px] bg-gray-50 text-gray-600 font-mono font-semibold px-2 py-0.5 rounded border border-gray-100">
                        {adv.experience}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-600 leading-relaxed font-sans italic">
                      "{adv.bio}"
                    </p>

                    {/* Skill Pills */}
                    <div className="flex flex-wrap gap-1">
                      {adv.tags.map((tag) => (
                        <span key={tag} className="text-[9px] bg-[#0E4D45]/5 text-[#0E4D45] font-semibold px-2 py-0.5 rounded-lg border border-[#0E4D45]/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Connection action */}
                  <div className="pt-4 border-t border-gray-100 mt-5 space-y-2 text-xs shrink-0">
                    <span className="text-gray-400 font-mono text-[9px] uppercase tracking-wider block">Office: {adv.firm}</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => triggerToast(`Secure advisory channel opened with ${adv.name}.`)}
                        className="bg-[#0E4D45] hover:bg-[#0C2A27] text-white py-2 rounded-xl text-[11px] font-bold transition-all border border-[#C99A2E]/30 cursor-pointer text-center"
                      >
                        Connect Now
                      </button>
                      <button 
                        onClick={() => triggerToast(`Requested call back from ${adv.name}. Schedule sent.`)}
                        className="bg-white hover:bg-[#FAF8F4] text-gray-700 py-2 rounded-xl text-[11px] font-bold border border-gray-200 transition-all cursor-pointer text-center"
                      >
                        Book Call
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom help contact section */}
            <div className="p-6 bg-[#FAF8F4] rounded-2xl border border-gray-150 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="space-y-1 text-center md:text-left">
                <h4 className="font-serif font-bold text-[#0E4D45] text-sm">Need a specialized local expert?</h4>
                <p className="text-xs text-gray-500 font-sans">Our concierge desk can match you with family lawyers, CA firms, or land registrars in any tier-1 or tier-2 Indian city.</p>
              </div>
              <button 
                onClick={() => triggerToast("Contacting Vanshara Concierge Services. An advisor will contact you within 2 hours.")}
                className="bg-white hover:bg-[#FAF2E8] text-[#0E4D45] hover:text-[#C99A2E] border border-gray-200 hover:border-[#C99A2E] px-5 py-2.5 rounded-xl font-serif font-bold text-xs shadow-3xs cursor-pointer transition-all"
              >
                Inquire Concierge Match
              </button>
            </div>

          </div>
        )}

        {/* VIEW 14: REPORTS */}
        {activeTab === 'reports' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4">
              <h1 className="text-2xl font-serif font-bold text-[#0E4D45] flex items-center gap-2">
                <span>📊</span> Consolidated Wealth & Compliance Reports
              </h1>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                Download verified financial statements, tax estimates, and succession readiness scorecards.
              </p>
            </header>

            {/* Reports list */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[
                {
                  title: "Monthly Wealth Report (June 2026)",
                  date: "27-Jun-2026",
                  type: "Financial Ledger",
                  desc: "Comprehensive balance sheet, asset allocations, cash flow metrics, and monthly savings trajectory of ₹7.25 Cr Net Worth.",
                  tags: ["Consolidated", "Ledger"],
                  color: "from-emerald-50 to-teal-50/20 text-emerald-950 border-emerald-100",
                  // CSS Decorative thumbnail representing sheets/balance
                  thumb: (
                    <div className="w-14 h-16 bg-[#0E4D45] rounded-lg border border-[#C99A2E]/20 p-1.5 flex flex-col justify-between shrink-0 shadow-3xs select-none">
                      <div className="flex justify-between items-center border-b border-[#C99A2E]/20 pb-0.5">
                        <span className="text-[6px] font-mono text-emerald-100">BALANCE SHEET</span>
                        <span className="text-[5px] text-[#C99A2E] font-bold">PDF</span>
                      </div>
                      <div className="space-y-0.5">
                        <div className="h-0.5 w-full bg-emerald-700/60 rounded" />
                        <div className="h-0.5 w-4/5 bg-emerald-700/60 rounded" />
                        <div className="h-0.5 w-5/6 bg-[#C99A2E]/40 rounded" />
                        <div className="h-1 w-full bg-[#FAF2E8]/20 rounded mt-0.5 flex justify-between items-center px-0.5">
                          <span className="text-[4px] text-white">NW</span>
                          <span className="text-[4px] text-[#C99A2E]">₹7.25Cr</span>
                        </div>
                      </div>
                      <span className="text-[4px] font-mono text-emerald-200 block text-right mt-1">27-Jun</span>
                    </div>
                  )
                },
                {
                  title: "Quarterly Family Report (Q1 FY26-27)",
                  date: "25-Jun-2026",
                  type: "Performance Index",
                  desc: "Compounded CAGR review, goals contribution statements, member risk tracking, and liquidity ratios for the current fiscal quarter.",
                  tags: ["Performance", "Strategic"],
                  color: "from-amber-50/40 to-yellow-50/10 text-amber-950 border-amber-100",
                  thumb: (
                    <div className="w-14 h-16 bg-[#FAF2E8] rounded-lg border border-[#C99A2E]/30 p-1.5 flex flex-col justify-between shrink-0 shadow-3xs select-none">
                      <div className="flex justify-between items-center border-b border-[#C99A2E]/20 pb-0.5">
                        <span className="text-[5px] font-mono text-amber-800 uppercase font-bold">Quarterly</span>
                        <span className="text-[5px] text-amber-600 font-bold">PDF</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-end gap-0.5 h-4 justify-around">
                          <div className="w-1.5 h-2 bg-[#0E4D45]/40 rounded-t-xs" />
                          <div className="w-1.5 h-3 bg-[#0E4D45]/70 rounded-t-xs" />
                          <div className="w-1.5 h-4 bg-[#C99A2E] rounded-t-xs" />
                        </div>
                        <div className="h-0.5 w-full bg-amber-200 rounded" />
                      </div>
                      <span className="text-[4px] font-mono text-amber-700 block text-right mt-1">Q1 FY27</span>
                    </div>
                  )
                },
                {
                  title: "Tax Summary (FY25-26)",
                  date: "15-May-2026",
                  type: "Tax Compliance",
                  desc: "Detailed audit trail of Section 80C/80D utilization, HUF partition calculations, tax saving gaps, and filing readiness audits.",
                  tags: ["Tax Filing", "HUF Audit"],
                  color: "from-rose-50 to-red-50/10 text-rose-950 border-rose-100",
                  thumb: (
                    <div className="w-14 h-16 bg-[#FAF8F4] rounded-lg border border-rose-200 p-1.5 flex flex-col justify-between shrink-0 shadow-3xs select-none">
                      <div className="flex justify-between items-center border-b border-rose-100 pb-0.5">
                        <span className="text-[5px] font-mono text-rose-800 uppercase font-bold">TAX FILE</span>
                        <span className="text-[5px] text-rose-600 font-bold">PDF</span>
                      </div>
                      <div className="space-y-0.5">
                        <div className="h-0.5 w-full bg-rose-200 rounded" />
                        <div className="h-0.5 w-5/6 bg-rose-200 rounded" />
                        <div className="h-1 w-full bg-rose-50 rounded flex justify-between items-center px-0.5">
                          <span className="text-[3px] text-rose-700 font-mono font-bold">SAVED</span>
                          <span className="text-[4px] text-emerald-700 font-bold">₹2.3L</span>
                        </div>
                      </div>
                      <span className="text-[4px] font-mono text-rose-400 block text-right mt-1">FY25-26</span>
                    </div>
                  )
                },
                {
                  title: "Investment Report",
                  date: "20-Jun-2026",
                  type: "Asset Optimization",
                  desc: "Mutual fund consolidated account statement (CAS) analysis, gold holdings audit, real estate equity assessments, and return projections.",
                  tags: ["Asset CAS", "Yields"],
                  color: "from-blue-50 to-cyan-50/10 text-blue-950 border-blue-100",
                  thumb: (
                    <div className="w-14 h-16 bg-blue-50/80 rounded-lg border border-blue-200 p-1.5 flex flex-col justify-between shrink-0 shadow-3xs select-none">
                      <div className="flex justify-between items-center border-b border-blue-200 pb-0.5">
                        <span className="text-[5px] font-mono text-blue-800 uppercase font-bold">INVEST</span>
                        <span className="text-[5px] text-blue-600 font-bold">PDF</span>
                      </div>
                      <div className="space-y-0.5">
                        <div className="h-0.5 w-full bg-blue-300 rounded" />
                        <div className="h-1 bg-[#0E4D45]/15 rounded flex items-center justify-around">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0E4D45]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E]" />
                        </div>
                      </div>
                      <span className="text-[4px] font-mono text-blue-500 block text-right mt-1">11.4% Return</span>
                    </div>
                  )
                },
                {
                  title: "Goal Progress Report",
                  date: "18-Jun-2026",
                  type: "Aspirational Ledger",
                  desc: "Real-time updates on active goals (such as US study fund and retirement), contribution schedules, and step-up requirements.",
                  tags: ["Goals Audit", "Funding"],
                  color: "from-purple-50 to-indigo-50/10 text-purple-950 border-purple-100",
                  thumb: (
                    <div className="w-14 h-16 bg-[#FAF2E8]/40 rounded-lg border border-purple-200 p-1.5 flex flex-col justify-between shrink-0 shadow-3xs select-none">
                      <div className="flex justify-between items-center border-b border-purple-100 pb-0.5">
                        <span className="text-[5px] font-mono text-purple-800 uppercase font-bold">GOAL STATUS</span>
                        <span className="text-[5px] text-purple-600 font-bold">PDF</span>
                      </div>
                      <div className="space-y-1">
                        <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                          <div className="bg-purple-600 h-full w-4/5 rounded-full" />
                        </div>
                        <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                          <div className="bg-[#C99A2E] h-full w-[55%] rounded-full" />
                        </div>
                      </div>
                      <span className="text-[4px] font-mono text-purple-500 block text-right mt-1">16 Active Goals</span>
                    </div>
                  )
                },
                {
                  title: "Estate Readiness Report",
                  date: "12-Jun-2026",
                  type: "Succession Score",
                  desc: "Nomination validations, asset deeds registration mapping, Draft Will audits, and potential litigation exposure ratings.",
                  tags: ["Succession", "Deed Audit"],
                  color: "from-amber-50 to-orange-50/10 text-amber-950 border-amber-100",
                  thumb: (
                    <div className="w-14 h-16 bg-white rounded-lg border border-amber-200 p-1.5 flex flex-col justify-between shrink-0 shadow-3xs select-none">
                      <div className="flex justify-between items-center border-b border-amber-100 pb-0.5">
                        <span className="text-[5px] font-mono text-amber-800 uppercase font-bold">ESTATE WILL</span>
                        <span className="text-[5px] text-amber-600 font-bold">PDF</span>
                      </div>
                      <div className="space-y-0.5 text-center">
                        <span className="text-[7px] font-serif font-bold text-[#0E4D45]">57/100</span>
                        <div className="h-0.5 w-full bg-amber-200 rounded" />
                        <div className="h-0.5 w-4/5 bg-amber-100 rounded mx-auto" />
                      </div>
                      <span className="text-[4px] font-mono text-amber-500 block text-right mt-1">Audit Score 57%</span>
                    </div>
                  )
                }
              ].map((report) => (
                <div key={report.title} className="bg-white p-5 rounded-2xl border border-gray-150 shadow-3xs flex flex-col justify-between hover:shadow-2xs hover:border-[#C99A2E]/30 transition-all duration-300">
                  <div className="space-y-3">
                    {/* Upper decorative and type info */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider">{report.type}</span>
                        <h3 className="font-serif font-bold text-[#0E4D45] text-xs sm:text-sm leading-snug">{report.title}</h3>
                      </div>
                      {report.thumb}
                    </div>

                    <p className="text-[11px] text-gray-500 leading-relaxed font-sans">{report.desc}</p>

                    {/* Metadata chips */}
                    <div className="flex flex-wrap gap-1 border-t border-gray-50 pt-2.5">
                      <span className="text-[9px] text-gray-400 font-mono font-semibold">Generated: {report.date}</span>
                      <div className="flex gap-1 ml-auto">
                        {report.tags.map(t => (
                          <span key={t} className="text-[8px] font-mono bg-gray-50 text-gray-600 border border-gray-100 px-1.5 py-0.5 rounded font-bold">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-3.5 border-t border-gray-100">
                    <button 
                      onClick={() => triggerToast(`Exporting ${report.title} to secure Adobe PDF... Download initiated.`)}
                      className="bg-[#0E4D45] hover:bg-[#0C2A27] text-white py-1.5 sm:py-2 px-3 rounded-xl text-[10px] sm:text-xs font-bold transition-all border border-[#C99A2E]/30 cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3 h-3 text-[#C99A2E]" />
                      <span>Export to PDF</span>
                    </button>
                    <button 
                      onClick={() => triggerToast(`Opening online interactive ledger view for: ${report.title}.`)}
                      className="bg-white hover:bg-[#FAF8F4] text-gray-700 py-1.5 sm:py-2 px-3 rounded-xl text-[10px] sm:text-xs font-bold border border-gray-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <FileText className="w-3 h-3 text-gray-400" />
                      <span>View Online</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Request custom report block */}
            <div className="bg-[#FAF2E8] border border-[#C99A2E]/25 rounded-2xl p-6 flex flex-col xl:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center xl:text-left">
                <h4 className="font-serif font-bold text-[#0E4D45] text-sm">Need a custom ledger compilation or partition certificate?</h4>
                <p className="text-xs text-gray-600 font-sans">
                  Our Vanshara AI can compile multi-family gift deed registries, specific ancestral asset breakdowns, or customized debt audit logs on demand.
                </p>
              </div>
              <div className="flex gap-3">
                <input 
                  type="text" 
                  placeholder="e.g. HUF partition certificate for Rajendra..." 
                  className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs w-64 focus:outline-none focus:ring-1 focus:ring-[#0E4D45]"
                />
                <button 
                  onClick={() => triggerToast("Custom report prompt queued. Preparing compile in Document Vault...")}
                  className="bg-[#0E4D45] text-white px-4 py-2 rounded-xl text-xs font-bold border border-[#C99A2E]/30 cursor-pointer"
                >
                  Generate Report
                </button>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 15: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="p-6 md:p-8 space-y-6">
            <header className="border-b border-gray-200 pb-4">
              <h1 className="text-2xl font-serif font-bold text-[#0E4D45] flex items-center gap-2">
                <span>⚙️</span> Sovereign Console Settings
              </h1>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                Manage profile credentials, subscription tier parameters, notification channels, and compliance co-coparcener controls.
              </p>
            </header>

            {/* Profile + Plan settings split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Profile details & Security toggles (7/12) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Profile Card */}
                <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-3xs space-y-4">
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm border-b border-gray-100 pb-2 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#C99A2E]" />
                    <span>Active Profile & Primary Ownership</span>
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-[#FAF2E8] border-2 border-[#C99A2E]/30 flex items-center justify-center font-serif text-[#0E4D45] font-bold text-lg shadow-3xs">
                        VA
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="font-serif font-bold text-gray-800 text-sm">Vatsal Agarwal</h4>
                        <p className="text-[10px] text-gray-400 font-mono font-bold uppercase">Role: HUF Karta / Account Owner</p>
                        <p className="text-xs text-gray-500 font-sans">atvatsal@gmail.com</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-[#0E4D45]/10 text-[#0E4D45] font-mono font-bold px-2.5 py-1 rounded-full border border-[#0E4D45]/10 self-start sm:self-auto">
                      ✓ ACCOUNT VERIFIED
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs pt-2">
                    <div>
                      <span className="text-[10px] text-gray-400 font-mono uppercase">Primary Connected Phone</span>
                      <p className="font-semibold text-gray-800 font-mono mt-0.5">+91 98210 12345</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-mono uppercase">HUF Family Registration</span>
                      <p className="font-semibold text-gray-800 font-mono mt-0.5">Agarwal Hindu Undivided Family (H-8910)</p>
                    </div>
                  </div>
                </div>

                {/* Security Toggles Card */}
                <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-3xs space-y-4">
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm border-b border-gray-100 pb-2 flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#C99A2E]" />
                    <span>Interactive Console Security & Sharing Toggles</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Multi-Factor Authentication */}
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5 max-w-[80%]">
                        <strong className="block text-gray-800 text-xs font-serif">Multi-Factor Authentication (MFA)</strong>
                        <span className="text-[10px] text-gray-400 font-sans leading-tight block">
                          Secure all login attempts with TOTP apps or physical hardware security keys.
                        </span>
                      </div>
                      <button 
                        onClick={() => {
                          setMfaEnabled(!mfaEnabled);
                          triggerToast(`MFA is now ${!mfaEnabled ? 'Enabled' : 'Disabled'}.`);
                        }}
                        className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-200 ${mfaEnabled ? 'bg-[#0E4D45]' : 'bg-gray-200'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${mfaEnabled ? 'translate-x-5' : ''}`} />
                      </button>
                    </div>

                    {/* Role-Based Access Control */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="space-y-0.5 max-w-[80%]">
                        <strong className="block text-gray-800 text-xs font-serif">Role-Based Access (RBAC)</strong>
                        <span className="text-[10px] text-gray-400 font-sans leading-tight block">
                          Prevent viewing raw balance details for specific child coparceners or extended beneficiaries.
                        </span>
                      </div>
                      <button 
                        onClick={() => {
                          setRbacEnabled(!rbacEnabled);
                          triggerToast(`Role-Based Access Control is now ${!rbacEnabled ? 'Enabled' : 'Disabled'}.`);
                        }}
                        className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-200 ${rbacEnabled ? 'bg-[#0E4D45]' : 'bg-gray-200'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${rbacEnabled ? 'translate-x-5' : ''}`} />
                      </button>
                    </div>

                    {/* Consent-Based Sharing */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="space-y-0.5 max-w-[80%]">
                        <strong className="block text-gray-800 text-xs font-serif">Consent-Based Sharing with CAs/Advisors</strong>
                        <span className="text-[10px] text-gray-400 font-sans leading-tight block">
                          When checked, verified CA Rohan Desai can see specific extracts of document scans for automated audit.
                        </span>
                      </div>
                      <button 
                        onClick={() => {
                          setConsentSharingEnabled(!consentSharingEnabled);
                          triggerToast(`Consent-Based Sharing is now ${!consentSharingEnabled ? 'Enabled' : 'Disabled'}.`);
                        }}
                        className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-200 ${consentSharingEnabled ? 'bg-[#0E4D45]' : 'bg-gray-200'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${consentSharingEnabled ? 'translate-x-5' : ''}`} />
                      </button>
                    </div>

                    {/* Biometric Login */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="space-y-0.5 max-w-[80%]">
                        <strong className="block text-gray-800 text-xs font-serif">Biometric Hardware Passkey Access</strong>
                        <span className="text-[10px] text-gray-400 font-sans leading-tight block">
                          Login with Apple TouchID, FaceID, or Windows Hello biometrics.
                        </span>
                      </div>
                      <button 
                        onClick={() => {
                          setBiometricLoginEnabled(!biometricLoginEnabled);
                          triggerToast(`Biometric Passkey Login is now ${!biometricLoginEnabled ? 'Enabled' : 'Disabled'}.`);
                        }}
                        className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-200 ${biometricLoginEnabled ? 'bg-[#0E4D45]' : 'bg-gray-200'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${biometricLoginEnabled ? 'translate-x-5' : ''}`} />
                      </button>
                    </div>

                  </div>
                </div>

                {/* Notifications Panel */}
                <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-3xs space-y-4">
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm border-b border-gray-100 pb-2 flex items-center gap-1.5">
                    <Bell className="w-4 h-4 text-[#C99A2E]" />
                    <span>Notification Preferences</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { key: "Email", value: emailNotifications, set: setEmailNotifications, label: "Detailed PDF Digests" },
                      { key: "SMS", value: smsNotifications, set: setSmsNotifications, label: "Immediate Audit Alerts" },
                      { key: "WhatsApp", value: whatsappNotifications, set: setWhatsappNotifications, label: "Weekly CFO Summary" }
                    ].map((notif) => (
                      <div key={notif.key} className="p-3 bg-gray-50 border border-gray-100 rounded-xl space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-serif font-bold text-xs text-gray-800">{notif.key}</span>
                          <input 
                            type="checkbox" 
                            checked={notif.value}
                            onChange={() => {
                              notif.set(!notif.value);
                              triggerToast(`${notif.key} alerts are now ${!notif.value ? 'Enabled' : 'Disabled'}.`);
                            }}
                            className="rounded border-gray-300 text-[#0E4D45] focus:ring-[#0E4D45] cursor-pointer"
                          />
                        </div>
                        <p className="text-[10px] text-gray-500 font-sans">{notif.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Subscription parameters & support form (5/12) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Subscription Tier & Billing */}
                <div className="bg-[#FAF2E8]/60 border border-[#C99A2E]/25 p-5 rounded-2xl shadow-3xs space-y-4">
                  <div className="flex justify-between items-center border-b border-[#C99A2E]/20 pb-2">
                    <h3 className="font-serif font-bold text-amber-950 text-sm flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#C99A2E]" />
                      <span>Console Subscription Plan</span>
                    </h3>
                    <span className="text-[10px] bg-[#0E4D45] text-white px-2.5 py-0.5 rounded-full font-serif font-bold">
                      {currentPlan}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline text-xs font-sans">
                      <span className="text-gray-600">Active Membership Price:</span>
                      <span className="text-base font-serif font-bold text-amber-950">
                        {currentPlan === "Family Plus" ? "₹2,999/mo" : currentPlan === "Family Starter" ? "₹999/mo" : "₹7,999/mo"}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 font-sans">
                      Your current plan is configured for 8 coparceners, 27 accounts, and includes premium AI predictions with full estate readiness scores.
                    </p>
                  </div>

                  {/* Actions depending on current plan */}
                  {currentPlan !== "Family Legacy" ? (
                    <button 
                      onClick={() => {
                        setCurrentPlan("Family Legacy");
                        triggerToast("Sovereign subscription tier upgraded to Family Legacy! Welcome aboard.");
                      }}
                      className="w-full bg-[#0E4D45] hover:bg-[#0C2A27] text-white py-2.5 rounded-xl text-xs font-bold border border-[#C99A2E]/30 transition-all cursor-pointer text-center shadow-3xs flex items-center justify-center gap-1.5"
                    >
                      <span>Upgrade to Legacy Plan</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C99A2E]" />
                    </button>
                  ) : (
                    <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-center">
                      <p className="text-xs text-emerald-900 font-serif font-bold">🌟 Family Legacy Plan Active</p>
                      <p className="text-[10px] text-emerald-700 font-sans mt-0.5">Full Concierge and advisory network unlocked.</p>
                    </div>
                  )}
                </div>

                {/* Support Form */}
                <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-3xs space-y-4">
                  <h3 className="font-serif font-bold text-[#0E4D45] text-sm border-b border-gray-100 pb-2">
                    ✉️ Concierge Support & Feedbacks
                  </h3>
                  <div className="space-y-3.5 text-xs">
                    <div className="space-y-1">
                      <label className="text-gray-500 font-sans font-medium">Issue or Feature Request:</label>
                      <select 
                        className="w-full bg-[#FAF8F4] border border-gray-200 rounded-lg p-2 font-sans focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                        defaultValue="issue"
                      >
                        <option value="issue">Report a mismatch in bank balances</option>
                        <option value="ca">Request personal appointment with CA Rohan</option>
                        <option value="legal">Estate drafting query</option>
                        <option value="other">General feedback / Feature request</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-500 font-sans font-medium">Detailed Message:</label>
                      <textarea 
                        rows={3}
                        placeholder="Type your secure message to the concierge team..."
                        className="w-full bg-[#FAF8F4] border border-gray-200 rounded-lg p-2 font-sans text-xs focus:ring-1 focus:ring-[#0E4D45] focus:outline-none"
                      />
                    </div>
                    <button 
                      onClick={() => triggerToast("Your ticket has been logged. Support agent will contact you shortly.")}
                      className="w-full bg-[#FAF8F4] hover:bg-[#0E4D45]/10 text-gray-800 hover:text-[#0E4D45] py-2 rounded-xl text-xs font-bold border border-gray-200 transition-all cursor-pointer text-center"
                    >
                      Submit Secure Ticket
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* Pricing Feature Grids (reusable comparison table block) */}
            <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-3xs space-y-5">
              <div className="border-b border-gray-100 pb-3 text-center md:text-left">
                <h3 className="font-serif font-bold text-[#0E4D45] text-sm">Vanshara Subscription Plans & Feature Directory</h3>
                <p className="text-[11px] text-gray-500 font-sans">Compare starter, active advisory, and premium multi-generational legacy console frameworks.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Starter */}
                <div className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 shadow-3xs ${currentPlan === "Family Starter" ? "border-[#C99A2E] bg-amber-50/10" : "border-gray-150"}`}>
                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-serif font-bold text-gray-800 text-sm">Family Starter</h4>
                      <span className="text-xs font-serif font-bold text-gray-900">₹999/mo</span>
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                      Perfect for immediate balance sheet tracking and basic savings goals calculations.
                    </p>
                    <ul className="text-[10px] space-y-2.5 text-gray-600 border-t border-gray-100 pt-3">
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> AI Family Dashboard</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Up to 4 family members</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Wealth Overview & Goals</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> AI Chat (Limited scope)</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Financial Reports PDF</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> 10 GB Secure Vault</li>
                      <li className="flex items-center gap-1.5 text-gray-400 line-through font-sans"><span className="font-bold">✗</span> Investment Optimization</li>
                      <li className="flex items-center gap-1.5 text-gray-400 line-through font-sans"><span className="font-bold">✗</span> Estate Planning & Will Drafts</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => {
                      setCurrentPlan("Family Starter");
                      triggerToast("Switched subscription tier to Family Starter.");
                    }}
                    disabled={currentPlan === "Family Starter"}
                    className={`w-full py-2 rounded-xl text-xs font-bold text-center border cursor-pointer transition-all ${
                      currentPlan === "Family Starter" 
                        ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed" 
                        : "bg-white hover:bg-[#FAF8F4] text-gray-800 border-gray-200"
                    }`}
                  >
                    {currentPlan === "Family Starter" ? "Current Plan" : "Switch to Starter"}
                  </button>
                </div>

                {/* Plus */}
                <div className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 shadow-3xs relative overflow-hidden ${currentPlan === "Family Plus" ? "border-[#C99A2E] bg-amber-50/15" : "border-gray-150"}`}>
                  <div className="absolute top-0 right-0 bg-[#C99A2E] text-[#0C2A27] text-[8px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-bl-xl shadow-3xs">
                    Popular
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-serif font-bold text-[#0E4D45] text-sm">Family Plus</h4>
                      <span className="text-xs font-serif font-bold text-gray-900">₹2,999/mo</span>
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                      Perfect for full HUF assets optimization, custom goal tracking, and draft Wills.
                    </p>
                    <ul className="text-[10px] space-y-2.5 text-gray-600 border-t border-gray-100 pt-3">
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Everything in Starter</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Up to 10 family members</li>
                      <li className="flex items-center gap-1.5 font-sans font-bold text-[#0E4D45]"><span className="text-emerald-500">✔</span> Unlimited AI Conversations</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Investment Optimization</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Tax Saving Insights & HUFs</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> AI Wealth Forecasts (30 yrs)</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Estate Readiness Scorecards</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Unlimited Vault Storage</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => {
                      setCurrentPlan("Family Plus");
                      triggerToast("Switched subscription tier to Family Plus.");
                    }}
                    disabled={currentPlan === "Family Plus"}
                    className={`w-full py-2 rounded-xl text-xs font-bold text-center border cursor-pointer transition-all ${
                      currentPlan === "Family Plus" 
                        ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed" 
                        : "bg-[#0E4D45] hover:bg-[#0C2A27] text-white border-[#C99A2E]/30"
                    }`}
                  >
                    {currentPlan === "Family Plus" ? "Current Plan" : "Switch to Plus"}
                  </button>
                </div>

                {/* Legacy */}
                <div className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 shadow-3xs ${currentPlan === "Family Legacy" ? "border-[#C99A2E] bg-amber-50/10" : "border-gray-150"}`}>
                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-serif font-bold text-gray-800 text-sm">Family Legacy</h4>
                      <span className="text-xs font-serif font-bold text-gray-900">₹7,999/mo</span>
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                      The ultimate high-net-worth estate coordination suite. Includes pre-vetted legal/CA match.
                    </p>
                    <ul className="text-[10px] space-y-2.5 text-gray-600 border-t border-gray-100 pt-3">
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Everything in Plus</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Unlimited Connected Members</li>
                      <li className="flex items-center gap-1.5 font-sans font-bold text-[#0E4D45]"><span className="text-[#C99A2E]">✔</span> Dedicated Relationship Manager</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Quarterly Wealth Reviews</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Trust Formation Assistance</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Verified Law & CA Network</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Concierge Support desk</li>
                      <li className="flex items-center gap-1.5 font-sans"><span className="text-emerald-500 font-bold">✔</span> Premium AI Family CFO Console</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => {
                      setCurrentPlan("Family Legacy");
                      triggerToast("Switched subscription tier to Family Legacy.");
                    }}
                    disabled={currentPlan === "Family Legacy"}
                    className={`w-full py-2 rounded-xl text-xs font-bold text-center border cursor-pointer transition-all ${
                      currentPlan === "Family Legacy" 
                        ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed" 
                        : "bg-white hover:bg-[#FAF8F4] text-gray-800 border-gray-200"
                    }`}
                  >
                    {currentPlan === "Family Legacy" ? "Current Plan" : "Switch to Legacy"}
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0C2A27] border-t border-[#C99A2E]/20 py-2 px-3 flex justify-around items-center z-40 shadow-[0_-4px_12px_rgba(0,0,0,0.15)]">
        <button 
          onClick={() => {
            setActiveTab('dashboard');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer focus:outline-none ${
            activeTab === 'dashboard' ? 'text-[#C99A2E] font-bold' : 'text-[#FAF8F4]/60 hover:text-white'
          }`}
          id="btn-mobnav-home"
        >
          <LayoutDashboard className="w-5 h-5 shrink-0" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">Home</span>
        </button>

        <button 
          onClick={() => {
            setActiveTab('ai_family_cfo');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer focus:outline-none ${
            activeTab === 'ai_family_cfo' ? 'text-[#C99A2E] font-bold animate-pulse' : 'text-[#FAF8F4]/60 hover:text-white'
          }`}
          id="btn-mobnav-ai"
        >
          <Sparkles className="w-5 h-5 shrink-0 text-[#C99A2E]" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">AI</span>
        </button>

        <button 
          onClick={() => {
            setActiveTab('goals');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer focus:outline-none ${
            activeTab === 'goals' ? 'text-[#C99A2E] font-bold' : 'text-[#FAF8F4]/60 hover:text-white'
          }`}
          id="btn-mobnav-goals"
        >
          <Target className="w-5 h-5 shrink-0" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">Goals</span>
        </button>

        <button 
          onClick={() => {
            setActiveTab('family_members');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer focus:outline-none ${
            activeTab === 'family_members' ? 'text-[#C99A2E] font-bold' : 'text-[#FAF8F4]/60 hover:text-white'
          }`}
          id="btn-mobnav-family"
        >
          <Users className="w-5 h-5 shrink-0" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">Family</span>
        </button>

        <button 
          onClick={() => {
            setActiveTab('settings');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer focus:outline-none ${
            activeTab === 'settings' ? 'text-[#C99A2E] font-bold' : 'text-[#FAF8F4]/60 hover:text-white'
          }`}
          id="btn-mobnav-profile"
        >
          <User className="w-5 h-5 shrink-0" />
          <span className="text-[9px] mt-1 font-semibold tracking-wide">Profile</span>
        </button>
      </div>

    </div>
  );
}
