import { FamilyMember, ConnectedAccount, FinancialGoal, AssetClass, LiabilityClass, DocumentItem, AIRecommendation } from './types';

export const FAMILY_SUMMARY = {
  familyName: "The Agarwal Family",
  constitutionType: "Hindu Undivided Family (HUF)",
  wealthScore: 89,
  totalNetWorth: 72500000, // ₹7.25 Cr
  totalAssets: 106000000,  // ₹10.6 Cr
  totalLiabilities: 33500000, // ₹3.35 Cr
  monthlyIncome: 1280000,    // ₹12.8 L
  monthlyExpenses: 820000,   // ₹8.2 L
  monthlySavings: 460000,    // ₹4.6 L
  savingsRate: 36,
  membersCount: 8,
  accountsConnected: 27,
  documentsAnalysed: 143,
  activeGoalsCount: 16,
  aiConfidence: 98.7,
};

export const FAMILY_MEMBERS: FamilyMember[] = [
  {
    id: "mem_1",
    name: "Ramesh Chandra Agarwal",
    relation: "Grandfather / Patriarch",
    age: 72,
    role: "Karta",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80", // Using clean fallback styled avatar or high quality profile
    monthlyIncome: 150000, // Pension & rental income
    monthlyExpenses: 45000,
    panNumber: "AAAAA1234B",
    insuranceCover: "₹15 L Senior Citizen Health",
  },
  {
    id: "mem_2",
    name: "Savitri Devi Agarwal",
    relation: "Grandmother / Matriarch",
    age: 68,
    role: "Member",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=150&h=150&q=80",
    monthlyIncome: 40000, // Interest income
    monthlyExpenses: 30000,
    panNumber: "AAAAA5678C",
    insuranceCover: "₹15 L Senior Citizen Health",
  },
  {
    id: "mem_3",
    name: "Alok Agarwal",
    relation: "Elder Son",
    age: 46,
    role: "Co-Coparcener",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    monthlyIncome: 550000, // Manufacturing business profit
    monthlyExpenses: 280000, // Family household pool & personal
    panNumber: "AAAAA9876D",
    insuranceCover: "₹1.5 Cr Term Life, ₹20 L Family Floater",
  },
  {
    id: "mem_4",
    name: "Meera Agarwal",
    relation: "Daughter-in-law (Alok's Wife)",
    age: 43,
    role: "Member",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    monthlyIncome: 85000, // High School Administrator
    monthlyExpenses: 50000,
    panNumber: "AAAAA4321E",
    insuranceCover: "₹20 L Family Floater",
  },
  {
    id: "mem_5",
    name: "Amit Agarwal",
    relation: "Younger Son",
    age: 41,
    role: "Co-Coparcener",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    monthlyIncome: 350000, // Sr. Software Architect
    monthlyExpenses: 180000,
    panNumber: "AAAAA8765F",
    insuranceCover: "₹2 Cr Corporate Term, ₹50 L Super Topup",
  },
  {
    id: "mem_6",
    name: "Dr. Priya Agarwal",
    relation: "Daughter-in-law (Amit's Wife)",
    age: 38,
    role: "Member",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    monthlyIncome: 105000, // Pediatrician Practice
    monthlyExpenses: 65000,
    panNumber: "AAAAA2468G",
    insuranceCover: "₹10 L Professional Indemnity, ₹20 L Floater",
  },
  {
    id: "mem_7",
    name: "Rohan Agarwal",
    relation: "Grandson (Alok's Son)",
    age: 18,
    role: "Member",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80",
    monthlyIncome: 0, // Student
    monthlyExpenses: 110000, // Includes university course fees
    panNumber: "AAAAA1357H",
    insuranceCover: "₹20 L Family Floater",
  },
  {
    id: "mem_8",
    name: "Diya Agarwal",
    relation: "Granddaughter (Amit's Daughter)",
    age: 14,
    role: "Guardian", // Amit/Priya act as Guardians
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
    monthlyIncome: 0, // Student
    monthlyExpenses: 60000, // School and coaching
    panNumber: "Pending Minor",
    insuranceCover: "₹20 L Family Floater",
  }
];

export const ASSET_CLASSES: AssetClass[] = [
  { name: "Real Estate", amount: 48000000, percentage: 45.3, icon: "Building", color: "#0E4D45" },
  { name: "Equity & Mutual Funds", amount: 21000000, percentage: 19.8, icon: "TrendingUp", color: "#1E824C" },
  { name: "Business Equity", amount: 12000000, percentage: 11.3, icon: "Briefcase", color: "#3A539B" },
  { name: "Retirement Funds (EPF/PPF)", amount: 7200000, percentage: 6.8, icon: "Shield", color: "#8E44AD" },
  { name: "Fixed Deposits & Bonds", amount: 6500000, percentage: 6.1, icon: "Percent", color: "#D35400" },
  { name: "Physical Gold", amount: 5500000, percentage: 5.2, icon: "Coins", color: "#C99A2E" },
  { name: "Cash & Bank Balance", amount: 3800000, percentage: 3.6, icon: "Wallet", color: "#16A085" },
  { name: "HUF Reserves / Others", amount: 2000000, percentage: 1.9, icon: "FolderLock", color: "#7F8C8D" }
];

export const LIABILITY_CLASSES: LiabilityClass[] = [
  { name: "Home Loan (SBI MaxGain)", amount: 26000000, percentage: 77.6, interestRate: "8.40% p.a.", lender: "State Bank of India" },
  { name: "Business Expansion Loan", amount: 5500000, percentage: 16.4, interestRate: "10.25% p.a.", lender: "HDFC Bank" },
  { name: "Vehicle Loan (Audi A4)", amount: 1200000, percentage: 3.6, interestRate: "8.75% p.a.", lender: "ICICI Bank" },
  { name: "Education Loan (Rohan US Edu)", amount: 800000, percentage: 2.4, interestRate: "9.10% p.a.", lender: "Bank of Baroda" }
];

export const CONNECTED_ACCOUNTS: ConnectedAccount[] = [
  { id: "acc_1", institution: "State Bank of India", accountType: "Bank Account", holder: "Ramesh Chandra Agarwal (HUF)", balance: 1850000, accountNumber: "******49302", status: "Synced", lastSynced: "Today, 10:15 AM" },
  { id: "acc_2", institution: "HDFC Bank Ltd", accountType: "Bank Account", holder: "Alok Agarwal", balance: 1250000, accountNumber: "******92841", status: "Synced", lastSynced: "Today, 10:12 AM" },
  { id: "acc_3", institution: "ICICI Bank Ltd", accountType: "Bank Account", holder: "Amit Agarwal", balance: 700000, accountNumber: "******74910", status: "Synced", lastSynced: "Yesterday, 09:30 PM" },
  { id: "acc_4", institution: "Zerodha Demat", accountType: "Demat/Equity", holder: "Amit Agarwal", balance: 11200000, accountNumber: "BO8491023", status: "Synced", lastSynced: "Today, 10:30 AM" },
  { id: "acc_5", institution: "Groww Mutual Fund", accountType: "Mutual Fund Folio", holder: "Meera Agarwal", balance: 6400000, accountNumber: "FOL-83921", status: "Synced", lastSynced: "Today, 08:45 AM" },
  { id: "acc_6", institution: "SBI Mutual Fund", accountType: "Mutual Fund Folio", holder: "Savitri Devi Agarwal", balance: 3400000, accountNumber: "FOL-10392", status: "Synced", lastSynced: "Today, 08:45 AM" },
  { id: "acc_7", institution: "Public Provident Fund (SBI)", accountType: "PPF/EPF", holder: "Ramesh Chandra Agarwal", balance: 4200000, accountNumber: "PPF-49032", status: "Synced", lastSynced: "3 days ago" },
  { id: "acc_8", institution: "Employees Provident Fund", accountType: "PPF/EPF", holder: "Amit Agarwal", balance: 3000000, accountNumber: "EPF-MH-9321", status: "Review Required", lastSynced: "5 days ago" },
  { id: "acc_9", institution: "Tanishq Digital Gold", accountType: "Gold Locker", holder: "Savitri Devi Agarwal", balance: 5500000, accountNumber: "GL-TSQ-9842", status: "Synced", lastSynced: "Today, 09:00 AM" },
  { id: "acc_10", institution: "HDFC Home Finance", accountType: "Real Estate Deed", holder: "Alok & Amit (Joint)", balance: -26000000, accountNumber: "HL-SBI-83021", status: "Synced", lastSynced: "Today, 10:15 AM" }
];

export const FINANCIAL_GOALS: FinancialGoal[] = [
  { id: "goal_1", name: "Rohan's Ivy League MS Fund", category: "Education", targetAmount: 12000000, currentAmount: 9000000, targetYear: 2028, priority: "High", status: "On Track" },
  { id: "goal_2", name: "Diya's Undergraduate Medical Fund", category: "Education", targetAmount: 18000000, currentAmount: 8500000, targetYear: 2030, priority: "High", status: "At Risk" },
  { id: "goal_3", name: "Family Retirement Kitty (Ramesh/Savitri)", category: "Retirement", targetAmount: 25000000, currentAmount: 25000000, targetYear: 2026, priority: "High", status: "On Track" },
  { id: "goal_4", name: "Ancestral Haveli Restructuring (Jaipur)", category: "Real Estate", targetAmount: 6000000, currentAmount: 3200000, targetYear: 2029, priority: "Medium", status: "Needs Attention" },
  { id: "goal_5", name: "Rohan's Wedding Provision", category: "Wedding", targetAmount: 8000000, currentAmount: 2500000, targetYear: 2033, priority: "Low", status: "On Track" },
  { id: "goal_6", name: "HUF Wealth Generational Legacy Pool", category: "Wealth Preservation", targetAmount: 50000000, currentAmount: 12000000, targetYear: 2040, priority: "Medium", status: "On Track" }
];

export const DOCUMENT_VAULT: DocumentItem[] = [
  { id: "doc_1", name: "HUF Trust Deed & Declaration.pdf", category: "Will & Estate", owner: "Ramesh Chandra Agarwal (Karta)", fileSize: "4.2 MB", uploadedDate: "2026-01-15", status: "Verified", ocrSummary: "Establishes 'Ramesh Chandra Agarwal HUF' with 8 coparceners/members. Delineates ancestral property bounds and rights." },
  { id: "doc_2", name: "ITR-V FY 2025-26 (HUF Consolidation).pdf", category: "Tax (ITR)", owner: "Ramesh Chandra Agarwal (HUF)", fileSize: "2.8 MB", uploadedDate: "2026-06-20", status: "Verified", ocrSummary: "Consolidated HUF return reporting net business income, farm rents, and capital gains. Total gross income declared: ₹32.4 L." },
  { id: "doc_3", name: "Jaipur Commercial Land Deed.pdf", category: "Property Deed", owner: "Ramesh Chandra Agarwal (Joint)", fileSize: "12.4 MB", uploadedDate: "2024-11-05", status: "Verified", ocrSummary: "Title clear certificate for 2,400 sq. yard plot at Mansarovar, Jaipur. Valuation: ₹2.80 Cr. Zero encumbrances registered." },
  { id: "doc_4", name: "Amit Agarwal PAN & Aadhaar KYC.pdf", category: "Identity/KYC", owner: "Amit Agarwal", fileSize: "1.1 MB", uploadedDate: "2025-08-12", status: "Verified", ocrSummary: "Valid identity documents verified against NSDL. Linked to Demat Zerodha and EPFO databases perfectly." },
  { id: "doc_5", name: "Ramesh Chandra Draft Will 2026.docx", category: "Will & Estate", owner: "Ramesh Chandra Agarwal", fileSize: "750 KB", uploadedDate: "2026-05-18", status: "Analyzing", ocrSummary: "Draft outline bequeathing corporate shareholdings to co-coparceners and establishing Savitri Devi's life-interest in residential properties." },
  { id: "doc_6", name: "Max Life Term Plan Premium Receipts.pdf", category: "Investment Statement", owner: "Alok Agarwal", fileSize: "1.5 MB", uploadedDate: "2026-04-10", status: "Needs Update", ocrSummary: "Term plan premium of ₹48,500 acknowledged for policy ending in 2045. Sum assured: ₹1.5 Cr." }
];

export const AI_RECOMMENDATIONS: AIRecommendation[] = [
  {
    id: "rec_1",
    title: "Incorporate Family Trust for HUF Estate",
    description: "Ramesh Chandra's draft will should be coupled with a Private Family Trust. This shields the Jaipur commercial asset (₹2.8 Cr) from estate challenges, saves legal fees, and ensures seamless transition of title to the grandchildren without probate delays.",
    impact: "Saves ₹8.5 L in potential probate fees & ensures immediate post-Karta asset continuity",
    category: "Estate Law",
    priority: "High",
    status: "Active"
  },
  {
    id: "rec_2",
    title: "Leverage SBI MaxGain Home Loan Account",
    description: "The family has ₹38 L cash in SBI and HDFC savings accounts earning ~3%. By sweeping ₹25 L surplus into the SBI MaxGain Home Loan Account (interest 8.4%), you immediately reduce the principal component on which loan interest is calculated.",
    impact: "Saves ₹2.1 L annually in home loan interest tax-free",
    category: "Asset Allocation",
    priority: "High",
    status: "Active"
  },
  {
    id: "rec_3",
    title: "Establish Section 80C Limits for Coparceners",
    description: "Meera and Priya Agarwal's public provident funds are currently underfunded by a combined ₹1.8 Lakhs for the current assessment period, which would cause lost tax deductions.",
    impact: "Direct tax savings of ₹55,800 under Section 80C",
    category: "Tax Planning",
    priority: "Medium",
    status: "Active"
  },
  {
    id: "rec_4",
    title: "Rebalance Portfolio: Over-allocated in Physical Gold",
    description: "The Agarwal family's physical gold reserves stand at ₹55 L (5.2% of total assets), yielding no active dividend. Transitioning 50% to Sovereign Gold Bonds (SGB) yields an extra 2.5% p.a. guaranteed interest while retaining pure gold price appreciation tax-free.",
    impact: "Generates ₹68,750 cash yield per year while retaining gold price exposure",
    category: "Asset Allocation",
    priority: "Medium",
    status: "Active"
  },
  {
    id: "rec_5",
    title: "Re-align HUF Business Loan",
    description: "Alok's business loan of ₹55 L at 10.25% p.a. can be collateralized against the Jaipur property (clear title deed analysed). Refinancing this as a Loan Against Property (LAP) lowers the cost to 8.10% p.a.",
    impact: "Lowers annual business borrowing costs by ₹1.18 L",
    category: "HUF Setup",
    priority: "High",
    status: "Active"
  }
];

export const MOCK_AI_QA = [
  {
    question: "How can the Agarwal HUF save tax this financial year?",
    answer: "As an Indian Hindu Undivided Family (HUF), you are treated as a separate tax entity under the Income Tax Act, 1961 (Section 2(31)). Here is how the **Agarwal HUF** can optimize taxes based on your current connected profiles:\n\n1. **Separate Section 80C Deduction**: The HUF can claim a separate deduction of up to **₹1.5 Lakhs** by investing in the HUF's PPF account or 5-year bank FDs. This is on top of individual deductions claimed by Ramesh, Alok, or Amit.\n2. **Gift Splitting**: Coparceners can gift money to the HUF. While gifts from members are tax-free in the hands of the HUF, any income generated from investing those gifted funds is subject to **clubbing of income rules** under Section 64(2). However, if the HUF invests in tax-free instruments (such as tax-free public bonds or equity mutual funds held for long term), clubbing has zero net tax impact!\n3. **Salary to Coparceners**: If Alok or Ramesh actively manages HUF assets, the HUF can pay them a reasonable salary. This salary is deductible for the HUF (reducing HUF business tax) and taxed in their individual hands (where they might have lower slab rates or 80C deductions).\n\n*Action Suggested*: Transfer ₹1.5 L from cash reserves to SBI HUF PPF account immediately."
  },
  {
    question: "Analyze our family's asset allocation and estate safety.",
    answer: "Our AI analysis of the **Agarwal Family's ₹10.6 Cr assets** shows strong fundamentals but significant concentration risk:\n\n1. **Real Estate Concentration (45.3%)**: At ₹4.8 Cr (including the Jaipur commercial land at ₹2.8 Cr and family residence), your estate is illiquid. If an emergency arises, real estate cannot be parsed quickly. We suggest maintaining the ₹38 L cash buffer and utilizing SBI MaxGain as your primary liquidity facility.\n2. **Gold Assets (5.2%)**: Your gold holding of ₹55 L is stored physically. It generates no yield and incurs locker charges. As analyzed, switching to **Sovereign Gold Bonds (SGB)** would provide ₹68,750 in yearly payouts plus capital gains tax exemptions on maturity.\n3. **Estate Continuity (Karta Transition)**: As Ramesh Chandra Agarwal is 72, the HUF Karta succession must be documented. Under Hindu law, upon the Karta's demise, the senior-most coparcener (Alok Agarwal) automatically becomes Karta. To prevent any business account freezes, a registered HUF Declaration of Coparcenary and a Private Family Trust are highly advised. This ensures banks can transition operations instantly without freezing the SBI HUF accounts."
  },
  {
    question: "Are we on track for Rohan's Ivy League education fund?",
    answer: "Yes, you are currently **On Track**, but with adjustments needed soon:\n- **Goal Target**: ₹1.2 Cr (₹12,000,000) by **2028** (2 years away).\n- **Current Saved**: ₹90 L (₹9,000,000) primarily in Amit's Zerodha portfolio and Meera's Groww folio.\n- **Required Monthly Sinking Contribution**: To bridge the remaining ₹30 L in 24 months, you require approximately **₹1.15 L/month** compounding at 10%.\n- **Current Allocation**: Since your family is saving **₹4.6 L/month** (36% savings rate), allocating ₹1.2 L/month specifically to conservative arbitrage/short-duration hybrid funds is highly recommended. This shields Rohan's fees from any sudden equity market downturns right before payment."
  }
];
