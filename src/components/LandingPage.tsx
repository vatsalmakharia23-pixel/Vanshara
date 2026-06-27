import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ArrowUpRight,
  Sparkles, 
  Coins, 
  Users, 
  ShieldCheck, 
  FolderLock, 
  CheckCircle, 
  TrendingUp, 
  ChevronRight,
  Shield, 
  Lock, 
  Layers, 
  User, 
  Calculator,
  HelpCircle,
  FileText,
  MessageSquare,
  Building,
  HeartHandshake,
  Check,
  X
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (screen: 'landing' | 'login' | 'signup' | 'dashboard') => void;
  onInstantLogin: () => void;
}

export default function LandingPage({ onNavigate, onInstantLogin }: LandingPageProps) {
  // HUF Tax Savings Calculator State (Kept as a premium interactive showcase)
  const [totalJointIncome, setTotalJointIncome] = useState<number>(3500000); // Default ₹35 Lakhs
  const [individualMembers, setIndividualMembers] = useState<number>(4);

  // Active AI Sample Question State for "How It Works"
  const [activeQuestion, setActiveQuestion] = useState<number>(0);
  
  // Consultant Modal State
  const [showConsultModal, setShowConsultModal] = useState(false);
  const [consultName, setConsultName] = useState('');
  const [consultPhone, setConsultPhone] = useState('');
  const [consultEmail, setConsultEmail] = useState('');
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  // Sample AI responses for the questions
  const aiAnswers = [
    {
      q: "Can we buy another house?",
      a: "Yes, based on the consolidated Agarwal HUF surplus of ₹4.6 Lakhs/month and the upcoming maturity of Alok's fixed deposit (₹85 Lakhs in Sept 2026), you can safely service a home loan of up to ₹1.8 Cr at 7.95% without compromising Ankit's medical education fund."
    },
    {
      q: "Should Dad retire next year?",
      a: "Dad (Ramesh, age 61) can retire comfortably in Dec 2027. His aggregated portfolio (EPF, sovereign gold bonds, rent from the Pune commercial property) yields a stable baseline of ₹1.9 Lakhs/month adjusted for 6.5% inflation. Transitioning his active business salary into dividend payouts will save the family ₹1.2L in tax annually."
    },
    {
      q: "How much tax can we save?",
      a: "By formalizing the Hindu Undivided Family (HUF) PAN and declaring the parental gifts under Section 56(2), you can immediately split ₹15 Lakhs of interest income into the HUF separate tax slab. This legally saves the family ₹2,82,500 in tax this financial year."
    }
  ];

  // Calculate approximate HUF savings:
  const calculateSavings = () => {
    const hufTaxFreeBenefit = 700000 * 0.15; // standard lower slab
    const standard80CBenefit = 150000 * 0.30; // 80C
    const slabSplitSavings = Math.min(totalJointIncome * 0.08, 250000);
    return Math.round(hufTaxFreeBenefit + standard80CBenefit + slabSplitSavings);
  };

  const savings = calculateSavings();

  const formattedCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultSubmitted(true);
    setTimeout(() => {
      setConsultSubmitted(false);
      setShowConsultModal(false);
      setConsultName('');
      setConsultPhone('');
      setConsultEmail('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1A1A1A] selection:bg-[#C99A2E] selection:text-white font-sans overflow-x-hidden">
      
      {/* Top Banner: Heritage Notice */}
      <div className="bg-[#0E4D45] text-[#FAF8F4] py-2 px-4 text-[10px] sm:text-xs tracking-wider font-mono text-center border-b border-[#C99A2E]/20 flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#C99A2E] animate-pulse shrink-0" />
        <span>Vanshara Financial OS: Preserving Sovereign Family Wealth Through Multi-Generational Engineering</span>
      </div>

      {/* Sticky top nav */}
      <nav className="sticky top-0 z-40 bg-[#FAF8F4]/90 backdrop-blur-md border-b border-[#0E4D45]/10 px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 bg-[#0E4D45] rounded-xl flex items-center justify-center border border-[#C99A2E]/40 shadow-md">
              <span className="font-serif-header text-[#C99A2E] text-xl font-bold">V</span>
            </div>
            <div>
              <span className="font-serif-header text-xl font-bold tracking-tight text-[#0E4D45] block">Vanshara</span>
              <span className="block text-[8px] uppercase tracking-widest font-mono text-[#C99A2E] font-bold">Family Financial OS</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center gap-7 text-xs xl:text-sm font-medium text-[#0E4D45]/90">
            <a href="#hero" className="hover:text-[#C99A2E] transition-colors">Home</a>
            <a href="#problem" className="hover:text-[#C99A2E] transition-colors">The Problem</a>
            <a href="#solution" className="hover:text-[#C99A2E] transition-colors">AI Family CFO</a>
            <a href="#features" className="hover:text-[#C99A2E] transition-colors">Features</a>
            <a href="#estate" className="hover:text-[#C99A2E] transition-colors">Estate Planning</a>
            <a href="#pricing" className="hover:text-[#C99A2E] transition-colors">Pricing</a>
            <a href="#why-different" className="hover:text-[#C99A2E] transition-colors">About</a>
            <a href="#faq" className="hover:text-[#C99A2E] transition-colors">Contact</a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate('login')}
              className="text-xs md:text-sm font-semibold text-[#0E4D45] hover:text-[#C99A2E] px-3.5 py-2 transition-colors cursor-pointer"
              id="btn-nav-signin"
            >
              Login
            </button>
            <button 
              onClick={() => onNavigate('signup')}
              className="bg-[#0E4D45] text-white hover:bg-[#0C2A27] font-semibold text-xs md:text-sm px-4 md:px-5 py-2.5 rounded-xl border border-[#C99A2E]/30 shadow-md transition-all cursor-pointer hover:translate-y-[-1px]"
              id="btn-nav-getstarted"
            >
              Get Started
            </button>
            
            {/* Quick Demo Assist */}
            <button 
              onClick={onInstantLogin}
              className="hidden sm:flex bg-[#FAF2E8] text-[#0E4D45] hover:bg-[#0E4D45] hover:text-white border border-[#C99A2E]/20 font-bold text-[11px] px-3 py-2 rounded-xl items-center gap-1.5 transition-all shadow-sm"
              title="Instantly bypass login to explore our preloaded demo family portfolio"
            >
              <span>Try Demo</span>
              <ArrowUpRight className="w-3 h-3 text-[#C99A2E]" />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="hero" className="relative pt-10 pb-20 px-4 sm:px-6 overflow-hidden">
        {/* Background glow elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#C99A2E]/4 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-[#0E4D45]/3 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto text-center">
          
          {/* Subheader tag */}
          <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-[#0E4D45]/5 border border-[#0E4D45]/15 px-4.5 py-1.5 rounded-full text-xs font-mono font-bold text-[#0E4D45] mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#C99A2E] animate-pulse" />
            <span className="tracking-wider">BUILD. MANAGE. PRESERVE. TRANSFER.</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif-header text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#0E4D45] leading-[1.12] tracking-tight max-w-5xl mx-auto"
          >
            India's First AI-Powered <br className="hidden sm:inline" />
            <span className="text-[#C99A2E] italic underline decoration-[#C99A2E]/20 decoration-wavy">Family Financial Operating System</span>
          </motion.h1>

          {/* Supporting line */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-sm sm:text-base md:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed"
          >
            Stop wasting hours compiling scattered bank statements, tracking tax splits across parents and children, or searching for lost property deeds. Vanshara aggregates your family’s entire financial world into a single secure hub.
          </motion.p>

          {/* Bold Core Tagline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-5 text-base sm:text-lg font-bold text-[#0E4D45] tracking-wide uppercase font-mono bg-white/40 border border-[#C99A2E]/10 py-2.5 px-6 rounded-2xl inline-block shadow-sm"
          >
            One Family. One Financial Brain.
          </motion.div>

          {/* Hero CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none"
          >
            <button 
              onClick={() => onNavigate('signup')}
              className="w-full sm:w-auto bg-[#0E4D45] text-white hover:bg-[#0C2A27] font-semibold px-8 py-3.5 rounded-xl border border-[#C99A2E]/40 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group text-sm cursor-pointer"
              id="hero-getstarted"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-[#C99A2E] group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => setShowConsultModal(true)}
              className="w-full sm:w-auto bg-white text-[#0E4D45] hover:bg-[#FAF8F4] font-semibold px-8 py-3.5 rounded-xl border border-[#C99A2E]/30 shadow-sm transition-all text-sm cursor-pointer"
              id="hero-bookconsult"
            >
              Book a Free Consultation
            </button>
          </motion.div>

          {/* ILLUSTRATIVE MOCK OF THE DASHBOARD */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-14 max-w-5xl mx-auto rounded-2xl bg-white border border-[#C99A2E]/20 p-4 sm:p-6 shadow-2xl relative"
          >
            <div className="absolute -top-3 left-6 bg-[#C99A2E] text-[#FAF8F4] text-[9px] font-mono uppercase tracking-widest px-3 py-1 rounded-full font-bold shadow-sm">
              Live OS Interface Mock
            </div>
            
            {/* Mock Header Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pb-4 mb-4 border-b border-[#C99A2E]/10 gap-3 text-left">
              <div>
                <span className="text-[10px] text-gray-400 font-mono uppercase">Agarwal Family HUF</span>
                <h3 className="font-serif-header text-lg font-bold text-[#0E4D45]">Consolidated Net Wealth OS</h3>
              </div>
              <div className="flex items-center gap-2 sm:self-center">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">98.7% Sovereign Match</span>
              </div>
            </div>

            {/* Mock Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
              
              {/* Scorecard 1 */}
              <div className="col-span-12 md:col-span-4 p-4 rounded-xl bg-[#FAF8F4] border border-[#C99A2E]/10 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider">Joint Wealth Score</span>
                  <div className="text-3xl font-serif font-bold text-[#0E4D45] mt-1">89 / 100</div>
                  <p className="text-[10px] text-gray-500 mt-1">Excellent tier across 143 verified tax deeds</p>
                </div>
                <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full inline-block mt-3 w-fit">
                  +2.4% savings this term
                </span>
              </div>

              {/* Scorecard 2 (Net Worth Highlight) */}
              <div className="col-span-12 md:col-span-8 p-4 rounded-xl bg-[#0E4D45] text-[#FAF8F4] flex flex-col justify-between border-b-4 border-[#C99A2E]">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-mono text-emerald-300 uppercase tracking-wider">Aggregated Family Assets</span>
                    <div className="text-3xl sm:text-4xl font-serif font-bold mt-1">₹7.25 Crore</div>
                  </div>
                  <span className="text-[9px] bg-white/10 border border-[#C99A2E]/25 text-[#C99A2E] font-bold uppercase px-2 py-0.5 rounded">Active Vault</span>
                </div>
                <div className="flex gap-4 pt-3 mt-3 border-t border-white/10 text-[10px]">
                  <span>Total Capital: <strong className="text-white">₹10.60 Cr</strong></span>
                  <span className="opacity-40">|</span>
                  <span>Debt/Liabilities: <strong className="text-red-200">₹3.35 Cr</strong></span>
                </div>
              </div>

              {/* Scorecard 3 */}
              <div className="col-span-12 md:col-span-6 p-4 rounded-xl bg-white border border-[#C99A2E]/10 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">Monthly Net Savings</span>
                  <span className="text-xl font-bold font-serif-header text-[#0E4D45]">₹4.6 Lakhs</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg">36% savings rate</span>
                </div>
              </div>

              {/* Scorecard 4 (Vanshara AI insight snippet) */}
              <div className="col-span-12 md:col-span-6 p-4 rounded-xl bg-[#FAF2E8] border border-amber-200/50 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-amber-600 shrink-0 shadow-sm border border-amber-150">
                  <Sparkles className="w-4 h-4 text-[#C99A2E]" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-amber-900 uppercase font-bold">Vansh AI Smart Alert</span>
                  <p className="text-[11px] text-amber-950 font-medium leading-relaxed">
                    "Consolidate Ramesh's active housing loan at 8.5% to the HUF partner rates of 7.9%. Saves ₹22 Lakhs in total interest payouts."
                  </p>
                </div>
              </div>

            </div>

            {/* Quick social stats row */}
            <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap justify-center sm:justify-between items-center gap-4 text-[11px] text-gray-400 font-mono">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#C99A2E]" />
                <span>Bank-grade 256-Bit SHA Encryption</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-[#C99A2E]" />
                <span>Trusted by 1,200+ HNW Indian Families</span>
              </div>
              <button 
                onClick={onInstantLogin}
                className="text-[#0E4D45] hover:text-[#C99A2E] font-bold flex items-center gap-0.5 cursor-pointer underline"
              >
                <span>Click here to launch the live demo interactive app</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* THE PROBLEM SECTION */}
      <section id="problem" className="py-20 bg-white border-t border-b border-[#0E4D45]/10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-3">The Fragmented State</span>
            <h2 className="font-serif-header text-3xl md:text-4xl font-extrabold text-[#0E4D45] leading-tight">
              Families Build Wealth Together… <br className="hidden sm:inline" />
              But Manage It Separately.
            </h2>
            <div className="w-20 h-[1.5px] bg-[#C99A2E] mx-auto my-4" />
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Managing a family's financial future on custom spreadsheets and disconnected mobile apps is a recipe for missed opportunities, excessive taxation, and legacy confusion.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Problem left: Fragmented Items Grid (7 cols) */}
            <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#0E4D45]/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-serif-header text-xl font-bold text-[#0E4D45] mb-5">
                  The Multi-Silo Trap
                </h3>
                <p className="text-xs text-gray-400 font-mono mb-6 uppercase">Typical family financial documents scattered in different corners:</p>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { title: "Multiple Banks", desc: "4+ savings accounts" },
                    { title: "Investments", desc: "Demat & Mutual Funds" },
                    { title: "Insurance Policies", desc: "Life, health & vehicle" },
                    { title: "Active Loans", desc: "Housing & business debt" },
                    { title: "Business Assets", desc: "Partnership stocks" },
                    { title: "Property Deeds", desc: "Land & residential registries" },
                    { title: "Retirement", desc: "EPF, PPF & NPS logs" },
                    { title: "Tax Returns", desc: "PANs & Form 16s" },
                    { title: "Legal & Will Docs", desc: "Estate nominees" }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 bg-white border border-[#C99A2E]/15 rounded-xl text-left hover:border-[#0E4D45]/30 transition-all shadow-sm">
                      <span className="block font-bold text-xs text-[#0E4D45]">{item.title}</span>
                      <span className="block text-[10px] text-gray-400 mt-0.5">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-gray-200/50 text-[11px] text-[#C99A2E] italic font-semibold">
                *Studies show the average Indian family wastes over ₹1.4 Lakhs yearly due to uncoordinated financial leakage.
              </div>
            </div>

            {/* Problem right: Concrete Pain Points (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {[
                {
                  title: "Poor Consolidated Visibility",
                  desc: "No single dashboard shows real-time aggregated net worth across husbands, wives, parents, children, and business pools."
                },
                {
                  title: "Uncoordinated Tax Planning",
                  desc: "Individual filing misses powerful joint opportunities like HUF tax splits, co-borrowed home loan benefits, or family health insurance adjustments."
                },
                {
                  title: "Delayed Milestones & Goal Creep",
                  desc: "Education, retirement, and estate purchases are calculated individually, failing to leverage the group capital efficiency of the family vault."
                },
                {
                  title: "Unoptimized Mutual Funds & Demats",
                  desc: "Redundant investment schemes, duplicate stock picks, and excessive capital gains taxes due to isolated trading decisions."
                },
                {
                  title: "Nominee & Succession Challenges",
                  desc: "Wills are rarely synchronized. Properties lack correct coparcener nominations, creating heavy court delays during generational transfers."
                }
              ].map((pt, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-red-100 flex gap-3.5 shadow-sm hover:border-red-200 transition-all">
                  <div className="w-5 h-5 rounded-full bg-red-50 border border-red-200 text-red-600 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    !
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-800">{pt.title}</h4>
                    <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* SOLUTION SECTION */}
      <section id="solution" className="py-20 bg-[#FAF8F4] px-4 sm:px-6 relative">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-[#0E4D45]/3 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center">
          
          <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-3">Our Sovereign Promise</span>
          <h2 className="font-serif-header text-3xl md:text-5xl font-extrabold text-[#0E4D45] leading-tight">
            Meet Vanshara — Your AI-Powered <br className="hidden sm:inline" />
            <span className="text-[#C99A2E] italic">Family Chief Financial Officer</span>
          </h2>
          <div className="w-24 h-[1.5px] bg-[#C99A2E] mx-auto my-4" />
          
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mt-6">
            Vanshara connects every family member, asset, investment, loan, insurance policy, physical property, and legal document into one coordinated, state-of-the-art wealth ecosystem. Guided by Vansh AI, we transform scattered finances into dynamic family heritage.
          </p>

          {/* Quick interactive bullet showcase */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14 max-w-4xl mx-auto">
            {[
              { icon: Users, label: "Every Member", desc: "Secure role-based access for parents, spouses, and kids." },
              { icon: Coins, label: "Every Asset", desc: "Aggregated demats, FDs, gold, real estate, and PPF." },
              { icon: Layers, label: "Every Goal", desc: "Collaboratively model education funds and legacy inheritance." },
              { icon: FolderLock, label: "Every Deed", desc: "Encrypted repository for wills, PANs, and land registries." }
            ].map((sol, idx) => {
              const Icon = sol.icon;
              return (
                <div key={idx} className="p-5 bg-white border border-[#C99A2E]/15 rounded-2xl shadow-sm text-center hover:border-[#0E4D45]/30 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-[#0E4D45]/5 text-[#C99A2E] flex items-center justify-center mx-auto mb-4 border border-[#C99A2E]/10">
                    <Icon className="w-5 h-5 text-[#C99A2E]" />
                  </div>
                  <h4 className="font-serif-header font-bold text-sm text-[#0E4D45]">{sol.label}</h4>
                  <p className="text-[10px] text-gray-400 mt-1.5 leading-normal">{sol.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-20 bg-[#0E4D45] text-white px-4 sm:px-6 relative overflow-hidden">
        {/* Subtle decorative grid watermark */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0C3E37] via-[#0E4D45] to-[#0A2220] -z-10" />
        
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-3">Sovereign Protocol</span>
            <h2 className="font-serif-header text-3xl md:text-4xl font-extrabold leading-tight text-[#FAF8F4]">
              Simplicity Meets Generational Science
            </h2>
            <div className="w-20 h-[1px] bg-[#C99A2E] mx-auto my-4" />
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              We guide you from scattered silos to unified, family-centric AI management in four structured phases.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Steps Left (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {[
                {
                  step: "01",
                  title: "Build Your Family Network",
                  desc: "Create secure profile layers for parents, spouses, siblings, children, and business partners. Establish custom permission walls so each member shares only what they prefer, keeping sovereign boundary integrity intact."
                },
                {
                  step: "02",
                  title: "Connect Financial Information",
                  desc: "Safely sync mutual funds, bank accounts, home loans, PPF registers, real estate registries, and physical gold catalogs using read-only, fully consented AA (Account Aggregator) protocols."
                },
                {
                  step: "03",
                  title: "Set Financial Goals",
                  desc: "Define family targets collaboratively. Plan for Ankit's medical residency, Ramesh's retirement timeline, agricultural land acquisitions, and ancestral estate transitions as a team."
                },
                {
                  step: "04",
                  title: "Let AI Do the Planning",
                  desc: "Vansh AI parses the consolidated data stack against the latest Income Tax rules, trust regulations, and succession laws to supply active, continuous recommendations."
                }
              ].map((st, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white/5 border border-white/10 flex gap-4 hover:bg-white/10 transition-all">
                  <span className="text-xl font-mono font-bold text-[#C99A2E] shrink-0">{st.step}</span>
                  <div>
                    <h4 className="font-bold text-sm text-white">{st.title}</h4>
                    <p className="text-xs text-gray-300 mt-1 leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Questions Right (5 cols) */}
            <div className="lg:col-span-5 bg-[#0A2220] border border-[#C99A2E]/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#C99A2E] uppercase font-bold tracking-widest block mb-1">Interactive Sandbox</span>
                <h3 className="font-serif-header text-lg font-bold text-white mb-4">
                  Ask Vansh AI Anything About Family Wealth
                </h3>
                <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                  Click on one of the common family dilemmas below to see how the Vanshara AI brain generates answers based on consolidated family data:
                </p>

                {/* Question Tabs */}
                <div className="flex flex-col gap-2.5">
                  {aiAnswers.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveQuestion(idx)}
                      className={`w-full p-3 rounded-xl text-left text-xs font-semibold flex items-center justify-between border transition-all cursor-pointer ${activeQuestion === idx ? 'bg-[#0E4D45] text-[#C99A2E] border-[#C99A2E]/50 shadow-md' : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'}`}
                    >
                      <span>"{item.q}"</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#C99A2E]" />
                    </button>
                  ))}
                </div>

                {/* Live Answer Box */}
                <div className="mt-6 p-4 bg-[#0E4D45]/40 border border-[#C99A2E]/25 rounded-xl text-left relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-5">
                    <Sparkles className="w-16 h-16 text-[#C99A2E]" />
                  </div>
                  <span className="text-[9px] font-mono text-[#C99A2E] font-bold uppercase tracking-wider block mb-1">Vansh AI Response</span>
                  <p className="text-[11px] text-gray-200 leading-relaxed italic font-medium">
                    {aiAnswers[activeQuestion].a}
                  </p>
                </div>
              </div>

              <button
                onClick={onInstantLogin}
                className="w-full mt-6 py-2.5 bg-[#C99A2E] text-[#0E4D45] hover:bg-white hover:text-[#0E4D45] transition-all font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Ask Your Own Dilemma (Try Demo)</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0E4D45]" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* KEY FEATURES GRID */}
      <section id="features" className="py-20 bg-white border-b border-[#0E4D45]/10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-3">Architectural Pillars</span>
            <h2 className="font-serif-header text-3xl md:text-4xl font-extrabold text-[#0E4D45] leading-tight">
              A Complete Financial Operating Suite
            </h2>
            <div className="w-20 h-[1.5px] bg-[#C99A2E] mx-auto my-4" />
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Every tool and view is crafted explicitly to support the unique legal, tax, and social realities of high-net-worth Indian families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "AI Family CFO",
                desc: "Active Vansh AI analyzing interest leakage, PPF maturities, capital gains splits, and mutual fund duplication continuously.",
                icon: Sparkles
              },
              {
                title: "Family Wealth Dashboard",
                desc: "Live unified view of net worth, liabilities, cash flows, and individual vs. common HUF asset proportions.",
                icon: Users
              },
              {
                title: "Investment Intelligence",
                desc: "Integrated demat monitoring to flag overlapping equity portfolios, redundant index funds, and excessive broker commissions.",
                icon: Coins
              },
              {
                title: "Goal Planning",
                desc: "Multi-member collaborative calculators to model education milestones, property purchases, and long-term legacy trust capital.",
                icon: Layers
              },
              {
                title: "Estate Planning",
                desc: "Tools to map family succession, audit nomination completeness, prepare private trust structures, and organize family wills.",
                icon: FolderLock
              },
              {
                title: "Document Vault",
                desc: "Secure AES-256 encrypted storage for land registry deeds, HUF declarations, tax returns, and PAN cards with automated renewal warnings.",
                icon: Lock
              },
              {
                title: "Financial Reports",
                desc: "Generate clean consolidated PDF reports for family board meetings, bank audits, or HUF charter reviews with a single click.",
                icon: FileText
              }
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#C99A2E]/10 hover:border-[#0E4D45]/30 transition-all hover:shadow-md group relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[#0E4D45]/3 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#0E4D45] flex items-center justify-center text-[#C99A2E] mb-5 shadow-sm border border-[#C99A2E]/20">
                      <Icon className="w-5 h-5 text-[#C99A2E]" />
                    </div>
                    <h3 className="font-serif-header text-lg font-bold text-[#0E4D45] mb-2">{feat.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed mb-4">{feat.desc}</p>
                  </div>
                  <button 
                    onClick={() => onNavigate('signup')}
                    className="text-xs font-semibold text-[#C99A2E] hover:text-[#0E4D45] flex items-center gap-1 mt-2 w-fit cursor-pointer"
                  >
                    <span>Learn more</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* "Built for Every Modern Family" Chips Section */}
          <div className="mt-16 p-8 bg-[#FAF8F4] border border-[#C99A2E]/15 rounded-3xl text-center">
            <span className="text-[#C99A2E] font-mono text-[10px] uppercase font-bold tracking-widest block mb-4">Versatile Framework</span>
            <h3 className="font-serif-header text-xl font-bold text-[#0E4D45] mb-6">Built for Every Modern Family Structure</h3>
            
            <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
              {[
                "Joint Families",
                "Nuclear Families",
                "Business Families (HUF)",
                "Working Professionals",
                "Entrepreneurs",
                "Doctors & Surgeons",
                "Chartered Accountants",
                "NRIs (Non-Resident Indians)",
                "Multi-Generational Estates"
              ].map((chip, idx) => (
                <span key={idx} className="bg-white border border-[#C99A2E]/15 hover:border-[#0E4D45]/40 text-[#0E4D45] font-semibold text-xs py-2 px-4 rounded-full shadow-sm hover:shadow transition-all cursor-default select-none">
                  {chip}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* COMPARISON TABLE: Why Vanshara is Different */}
      <section id="why-different" className="py-20 bg-[#FAF8F4] px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-14">
            <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-3">Philosophical Divide</span>
            <h2 className="font-serif-header text-3xl md:text-4xl font-extrabold text-[#0E4D45]">
              Why Vanshara is Different
            </h2>
            <div className="w-20 h-[1.5px] bg-[#C99A2E] mx-auto my-4" />
          </div>

          <div className="bg-white border border-[#C99A2E]/15 rounded-3xl overflow-hidden shadow-lg">
            
            {/* Table Header */}
            <div className="grid grid-cols-2 bg-[#0E4D45] text-[#FAF8F4] py-4 px-6 text-xs sm:text-sm font-bold border-b border-[#C99A2E]/20 text-center">
              <div className="border-r border-white/10">Traditional Financial Apps</div>
              <div className="text-[#C99A2E] font-serif-header font-bold text-sm sm:text-base">Vanshara Financial OS</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-gray-100">
              {[
                { left: "Individual Focus", right: "Family-Centric Planning" },
                { left: "Separate Disconnected Products", right: "Unified Sovereign Ecosystem" },
                { left: "Static Month-End Reports", right: "Continuous Real-Time AI Monitoring" },
                { left: "Manual Worksheet Budgeting", right: "Intelligent Vansh AI Recommendations" },
                { left: "Reactive Post-Tax Decisions", right: "Predictive Proactive Tax Planning" },
                { left: "Fragmented Physical Services", right: "One Integrated Generational Platform" }
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-2 text-xs sm:text-sm text-center">
                  <div className="py-4.5 px-6 text-gray-500 border-r border-gray-100 bg-gray-50/50">
                    {row.left}
                  </div>
                  <div className="py-4.5 px-6 text-[#0E4D45] font-bold bg-white flex items-center justify-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{row.right}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ESTATE & LEGACY PLANNING */}
      <section id="estate" className="py-20 bg-white border-t border-b border-[#0E4D45]/10 px-4 sm:px-6 relative">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#C99A2E]/4 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-3">Generational Wealth Transfer</span>
            <h2 className="font-serif-header text-3xl md:text-4xl font-extrabold text-[#0E4D45] leading-tight">
              Estate & Legacy Planning
            </h2>
            <div className="w-20 h-[1.5px] bg-[#C99A2E] mx-auto my-4" />
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Ensure what took lifetimes to accumulate transitions seamlessly to the next generation without structural, familial, or legal leakage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Estate Readiness Audit",
                desc: "Assess succession risk, verify legal titles across multi-city holdings, and check nominee registrations on active Demats."
              },
              {
                title: "Private Trust Formation",
                desc: "Model dynamic private family trust mechanisms to insulate wealth and control generational payout frequencies safely."
              },
              {
                title: "Nominee Status Checker",
                desc: "Scan all unified bank accounts and investment assets to flag missing or outdated nominee references in seconds."
              },
              {
                title: "Will Preparation Assist",
                desc: "Gather property rosters, formulate clear distribution percentages, and draft legally pristine family wills."
              },
              {
                title: "Coparcener Asset Mapping",
                desc: "Separate ancestral joint assets cleanly from self-acquired wealth pools of individual coparcenary members."
              },
              {
                title: "Succession Timeline",
                desc: "Visual transition calendar charting asset splits, tax adjustments, and nominee handovers step-by-step."
              }
            ].map((est, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#C99A2E]/15 flex gap-4 hover:border-[#0E4D45]/30 transition-all shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#0E4D45] text-[#C99A2E] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 shadow-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-serif-header font-bold text-sm text-[#0E4D45]">{est.title}</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{est.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECURITY ROW */}
      <section className="py-12 bg-[#0C2A27] text-white px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="text-left max-w-xl">
            <div className="flex items-center gap-2 text-[#C99A2E] font-mono text-xs uppercase font-bold mb-1.5">
              <Shield className="w-4 h-4 text-[#C99A2E]" />
              <span>Sovereign Security Protocol</span>
            </div>
            <h3 className="font-serif-header text-xl sm:text-2xl font-bold">Uncompromising Bank-Grade Cryptography</h3>
            <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
              Your trust is our absolute foundation. We employ strict client-side read-only consent sandboxes meaning your active capital remains insulated under your control.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 w-full lg:w-auto">
            {[
              { title: "E2E Encryption", desc: "AES-256 protocols" },
              { title: "Role-Based Walls", desc: "Strict member permissions" },
              { title: "2-Factor Auth", desc: "Sovereign OTP keys" },
              { title: "Consent Sharing", desc: "Revokable AA access" },
              { title: "Cloud Backup", desc: "Redundant encrypted servers" },
              { title: "Encrypted Vault", desc: "Protected land deeds" }
            ].map((sec, idx) => (
              <div key={idx} className="p-3.5 bg-white/5 border border-[#C99A2E]/20 rounded-xl text-left">
                <span className="block font-bold text-xs text-[#C99A2E]">{sec.title}</span>
                <span className="block text-[10px] text-gray-400 mt-0.5">{sec.desc}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* HUF TAX SAVINGS CALCULATOR (Repositioned as a secondary feature) */}
      <section id="huf-calculator" className="py-20 px-4 sm:px-6 bg-[#FAF8F4] relative">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl border border-[#0E4D45]/15 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
            
            {/* Calculator Inputs (5 cols) */}
            <div className="p-8 md:p-12 md:col-span-7 border-r border-[#0E4D45]/10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#C99A2E]/10 text-[#C99A2E] text-xs font-mono font-bold px-3 py-1 rounded-full mb-4 uppercase">
                  <Coins className="w-3 h-3" />
                  <span>Legit Tax Arbitrage Tool</span>
                </div>
                <h3 className="font-serif-header text-2xl md:text-3xl font-bold text-[#0E4D45] leading-tight">
                  Calculate Your Family's HUF Tax Savings
                </h3>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  In India, a Hindu Undivided Family (HUF) can hold assets, make investments, and file tax returns as a separate corporate individual. Find your estimated yearly cash flow release.
                </p>

                {/* Range inputs */}
                <div className="mt-8 space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-semibold text-gray-700">Combined Annual Family Income</label>
                      <span className="text-[#0E4D45] font-mono font-bold text-base bg-[#0E4D45]/5 px-2.5 py-0.5 rounded">
                        {formattedCurrency(totalJointIncome)}
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="1500000" 
                      max="15000000" 
                      step="500000"
                      value={totalJointIncome} 
                      onChange={(e) => setTotalJointIncome(Number(e.target.value))}
                      className="w-full accent-[#0E4D45] h-1.5 bg-gray-200 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1">
                      <span>₹15 Lakhs</span>
                      <span>₹75 Lakhs</span>
                      <span>₹1.5 Crores</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-semibold text-gray-700">Earning Members in Joint Family</label>
                      <span className="text-[#0E4D45] font-mono font-bold text-base bg-[#0E4D45]/5 px-2.5 py-0.5 rounded">
                        {individualMembers} Coparceners
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="2" 
                      max="8" 
                      step="1"
                      value={individualMembers} 
                      onChange={(e) => setIndividualMembers(Number(e.target.value))}
                      className="w-full accent-[#0E4D45] h-1.5 bg-gray-200 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1">
                      <span>2 Members</span>
                      <span>5 Members</span>
                      <span>8 Members</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-3 text-xs text-gray-500">
                <CheckCircle className="w-4 h-4 text-[#C99A2E]" />
                <span>Computed under Income Tax Act Section 2(31) & slab split metrics.</span>
              </div>
            </div>

            {/* Calculator Results (5 cols) */}
            <div className="p-8 md:p-12 md:col-span-5 bg-[#0E4D45] text-[#FAF8F4] flex flex-col justify-between relative overflow-hidden">
              {/* Subtle heritage background watermark */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.02] rounded-full pointer-events-none -z-10" />

              <div>
                <span className="text-[#C99A2E] text-xs font-mono tracking-widest block uppercase font-bold">Estimated Benefit</span>
                <span className="text-3xl md:text-5xl font-serif-header font-bold text-[#FAF8F4] block mt-2">
                  {formattedCurrency(savings)}
                </span>
                <span className="text-xs text-[#FAF8F4]/70 block mt-1">In Annual Tax Savings Realized</span>

                <div className="w-full h-[1px] bg-[#C99A2E]/30 my-6" />

                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-1.5 shrink-0" />
                    <span>Adds <strong>1 completely separate standard deduction</strong> threshold of ₹7,00,000 p.a.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-1.5 shrink-0" />
                    <span>Claim an additional <strong>₹1.5 Lakhs under Section 80C</strong> directly in the HUF ledger.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-1.5 shrink-0" />
                    <span>Ability to pay coparcener salaries to split family business profits out of high brackets.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6">
                <button 
                  onClick={() => onNavigate('signup')}
                  className="w-full bg-[#C99A2E] hover:bg-[#B28724] text-[#0E4D45] font-bold text-sm py-3.5 px-6 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                  id="calc-save-cta"
                >
                  <span>Model this inside Vanshara</span>
                  <ArrowRight className="w-4 h-4 text-[#0E4D45] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 bg-white px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-3">Clear & Secure</span>
            <h2 className="font-serif-header text-3xl md:text-4xl font-extrabold text-[#0E4D45] leading-tight">
              Honest Generational Subscriptions
            </h2>
            <div className="w-20 h-[1.5px] bg-[#C99A2E] mx-auto my-4" />
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              No hidden broker kickbacks. No financial product sales pitches. We sell secure, world-class software to co-manage joint family wealth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            
            {/* Card 1: Family Starter */}
            <div className="p-8 rounded-3xl bg-[#FAF8F4] border border-[#C99A2E]/15 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-all">
              <div>
                <span className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider block mb-2">Ideal for Nuclear Units</span>
                <h3 className="font-serif-header text-xl font-bold text-[#0E4D45]">Family Starter</h3>
                <div className="mt-4 flex items-baseline text-[#0E4D45]">
                  <span className="text-3xl font-bold font-serif-header">₹999</span>
                  <span className="text-xs text-gray-400 font-medium ml-1">/ month</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">Perfect for single HUFs modeling foundational tax splitting options.</p>
                
                <div className="w-full h-[1px] bg-gray-200 my-6" />
                
                <ul className="space-y-3 text-xs text-gray-600">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Up to 4 connected family members</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Basic tax splitting optimizer tools</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Aggregated standard goal tracking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Secure Document storage (up to 50 deeds)</span>
                  </li>
                </ul>
              </div>

              <button 
                onClick={() => onNavigate('signup')}
                className="w-full mt-8 py-3 bg-[#0E4D45] hover:bg-[#0C2A27] text-white font-semibold text-xs rounded-xl border border-[#C99A2E]/30 transition-all cursor-pointer"
              >
                Get Started
              </button>
            </div>

            {/* Card 2: Family Plus (Most Popular) */}
            <div className="p-8 rounded-3xl bg-white border-2 border-[#C99A2E] flex flex-col justify-between relative shadow-xl transform lg:scale-105">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#C99A2E] text-[#0E4D45] font-mono text-[9px] uppercase tracking-widest px-3.5 py-1 rounded-full font-extrabold shadow-sm">
                Most Popular
              </div>
              
              <div>
                <span className="text-xs font-bold text-[#C99A2E] font-mono uppercase tracking-wider block mb-2">Ideal for Joint Wealth Structures</span>
                <h3 className="font-serif-header text-xl font-bold text-[#0E4D45]">Family Plus</h3>
                <div className="mt-4 flex items-baseline text-[#0E4D45]">
                  <span className="text-4xl font-bold font-serif-header">₹2,999</span>
                  <span className="text-xs text-gray-400 font-medium ml-1">/ month</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">Comprehensive multi-member tracking, active alert routing, and custom portfolios.</p>
                
                <div className="w-full h-[1px] bg-gray-200 my-6" />
                
                <ul className="space-y-3 text-xs text-gray-600">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C99A2E] shrink-0" />
                    <span>Up to 8 connected family profiles</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C99A2E] shrink-0" />
                    <span>Multi-member Demat and MF aggregation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C99A2E] shrink-0" />
                    <span className="font-semibold text-[#0E4D45]">Active Vansh AI Tax Optimizer Alerts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C99A2E] shrink-0" />
                    <span>Advanced collaborative goal modeling</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C99A2E] shrink-0" />
                    <span>Vault storage up to 200 documents</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C99A2E] shrink-0" />
                    <span>Priority email & WhatsApp support</span>
                  </li>
                </ul>
              </div>

              <button 
                onClick={() => onNavigate('signup')}
                className="w-full mt-8 py-3.5 bg-[#C99A2E] hover:bg-[#B28724] text-[#0E4D45] font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                Sign Up for Family Plus
              </button>
            </div>

            {/* Card 3: Family Legacy */}
            <div className="p-8 rounded-3xl bg-[#FAF8F4] border border-[#C99A2E]/15 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-all">
              <div>
                <span className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider block mb-2">Generational Legacy</span>
                <h3 className="font-serif-header text-xl font-bold text-[#0E4D45]">Family Legacy</h3>
                <div className="mt-4 flex items-baseline text-[#0E4D45]">
                  <span className="text-3xl font-bold font-serif-header">₹7,999</span>
                  <span className="text-xs text-gray-400 font-medium ml-1">/ month</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">For high-net-worth families with complex multi-generational estate needs.</p>
                
                <div className="w-full h-[1px] bg-gray-200 my-6" />
                
                <ul className="space-y-3 text-xs text-gray-600">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-semibold text-[#0E4D45]">Unlimited connected members</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Generational private trust planning</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Succession mapping & title tracking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Custom Will draft preparation assistance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Unlimited Document Vault storage</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-semibold text-[#0E4D45]">Dedicated Legacy CFO Consultant</span>
                  </li>
                </ul>
              </div>

              <button 
                onClick={() => onNavigate('signup')}
                className="w-full mt-8 py-3 bg-[#0E4D45] hover:bg-[#0C2A27] text-white font-semibold text-xs rounded-xl border border-[#C99A2E]/30 transition-all cursor-pointer"
              >
                Contact Legacy Team
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 px-4 sm:px-6 bg-[#FAF8F4] border-t border-gray-200/50">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-3">Intellectual Clarity</span>
            <h2 className="font-serif-header text-3xl md:text-4xl font-extrabold text-[#0E4D45]">Frequently Answered Inquiries</h2>
            <div className="w-20 h-[1.5px] bg-[#C99A2E] mx-auto my-4" />
          </div>

          <div className="space-y-5">
            {[
              {
                q: "What is a Hindu Undivided Family (HUF) and how does it save taxes?",
                a: "An HUF is a distinct tax entity recognized under Section 2(31) of the Indian Income Tax Act. It can be formed by any Hindu joint family (including Jains, Sikhs, and Buddhists). The HUF operates with its own separate PAN card and files separate tax returns. This structure permits families to declare parental gifts, ancestral property rent, or dividends into the HUF separate tax bracket, legally claiming an additional basic tax-free threshold and additional Section 80C deductions (saving lakhs in consolidated family taxes)."
              },
              {
                q: "How secure is the data aggregation process on Vanshara?",
                a: "Vanshara accesses active bank balances and mutual fund schemes through licensed Account Aggregator protocols, utilizing strict read-only, consent-based frameworks. We support secure read-only integrations, meaning no money can ever be moved or transacted from Vanshara. Your personal trust deeds, property registries, and draft wills are encrypted client-side using military-grade AES-256 protocols before being backed up securely."
              },
              {
                q: "How does Vansh AI work? Do you expose our financials to open models?",
                a: "No. Your data is strictly segmented and anonymized before parsing. Vansh AI runs in private, isolated environment sandboxes on Google Cloud. The AI brain incorporates native, up-to-date knowledge of Indian succession guidelines, private trust rules, and direct tax codes to guide you securely, without external data leakage."
              },
              {
                q: "What is the role of a Karta vs. Coparcener in the app?",
                a: "The Karta (typically the senior family leader) holds administrative rights to invite members, authorize joint tax suggestions, and oversee private document folders. Coparceners (spouse, children, relatives) are granted custom view levels, letting them sync their individual demats privately while keeping ancestral asset tracking collaborative."
              }
            ].map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-[#C99A2E]/10 shadow-sm">
                <h4 className="font-serif-header text-base font-bold text-[#0E4D45] mb-2">{faq.q}</h4>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-20 bg-[#0E4D45] text-white text-center px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C99A2E]/5 rounded-full blur-3xl pointer-events-none -z-1" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          
          <span className="text-[#C99A2E] font-mono tracking-widest text-xs uppercase block font-bold mb-4">The Sovereign Leap</span>
          <h2 className="font-serif-header text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FAF8F4] leading-tight">
            Your Family Deserves More Than <br className="hidden sm:inline" /> Separate Financial Apps
          </h2>
          
          <div className="w-24 h-[1.5px] bg-[#C99A2E] mx-auto my-6" />
          
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Unite your multi-generational assets, protect your legal heritage, and build generational trust.
          </p>

          <p className="text-lg sm:text-xl font-bold text-[#C99A2E] font-mono tracking-wider uppercase mt-6">
            One AI. One Family. One Legacy.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
            <button 
              onClick={() => onNavigate('signup')}
              className="w-full sm:w-auto bg-[#C99A2E] hover:bg-[#B28724] text-[#0E4D45] font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
              id="cta-bottom-signup"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-5 h-5 text-[#0E4D45]" />
            </button>
            <button 
              onClick={() => setShowConsultModal(true)}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white border border-[#C99A2E]/30 font-semibold px-8 py-4 rounded-xl shadow-sm transition-all text-base cursor-pointer"
            >
              Book a Free Consultation
            </button>
          </div>

          {/* Prompt 12 Instant demo anchor */}
          <div className="mt-8">
            <button 
              onClick={onInstantLogin}
              className="text-xs text-emerald-200/70 hover:text-emerald-200 font-mono underline hover:no-underline transition-all cursor-pointer"
            >
              Or bypass setup: Explore preloaded Agarwal Family Dashboard (Instant Demo)
            </button>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0C2A27] text-[#FAF8F4] border-t border-[#C99A2E]/20 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#0E4D45] rounded-xl flex items-center justify-center border border-[#C99A2E]/40">
                <span className="font-serif-header text-[#C99A2E] text-lg font-bold">V</span>
              </div>
              <span className="font-serif-header text-xl font-bold tracking-tight text-white">Vanshara</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Vanshara is India's premier generational wealth operating system tailored for traditional, high-net-worth, and HUF business families. We fuse legal succession expertise with bank-grade software.
            </p>
          </div>

          <div>
            <h5 className="font-mono text-xs text-[#C99A2E] uppercase tracking-wider mb-4 font-bold">The Platform</h5>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li><a href="#hero" className="hover:text-white transition-colors">Home Dashboard</a></li>
              <li><a href="#problem" className="hover:text-white transition-colors">The Problem Matrix</a></li>
              <li><a href="#solution" className="hover:text-white transition-colors">AI Family CFO</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features Grid</a></li>
              <li><a href="#huf-calculator" className="hover:text-white transition-colors">HUF Tax Tool</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-mono text-xs text-[#C99A2E] uppercase tracking-wider mb-4 font-bold">Sovereignty & Legal</h5>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li><a href="#estate" className="hover:text-white transition-colors">Succession Planning</a></li>
              <li><a href="#estate" className="hover:text-white transition-colors">Trust Formations</a></li>
              <li><a href="#estate" className="hover:text-white transition-colors">Nominee Checks</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Structure</a></li>
              <li><a href="#why-different" className="hover:text-white transition-colors">Why We Differ</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-mono text-xs text-[#C99A2E] uppercase tracking-wider mb-4 font-bold">Try Sandbox Console</h5>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              Instantly test drive our 8-member family demo profile with loaded portfolios.
            </p>
            <button 
              onClick={onInstantLogin}
              className="w-full bg-[#C99A2E] text-[#0E4D45] hover:bg-[#FAF8F4] hover:text-[#0E4D45] transition-all font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer"
              id="footer-demo-cta"
            >
              <span>Explore Demo Family</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-[#FAF8F4]/10 mt-12 pt-8 text-center text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Vanshara Financial Operating Systems. Tailored for Indian Coparcenary systems. ISO 27001 Certified Vault.</p>
          <p className="mt-1.5 text-[10px] text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Sovereign estate modeling is for instructional guidance only and does not substitute professional legal solicitors or chartered tax counsel.
          </p>
        </div>
      </footer>

      {/* CONSULTATION BOOKING MODAL */}
      <AnimatePresence>
        {showConsultModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Modal Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConsultModal(false)}
              className="absolute inset-0 bg-[#0C2A27]/75 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#FAF8F4] border border-[#C99A2E]/30 rounded-3xl w-full max-w-md p-6 sm:p-8 relative z-10 shadow-2xl overflow-hidden"
            >
              {/* Subtle top decoration */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-[#C99A2E]" />

              <button 
                onClick={() => setShowConsultModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-10 h-10 bg-[#0E4D45]/10 rounded-xl flex items-center justify-center text-[#C99A2E] mx-auto mb-3 border border-[#C99A2E]/25">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="font-serif-header text-xl font-bold text-[#0E4D45]">Legacy Consultation</h3>
                <p className="text-xs text-gray-500 mt-1">Book a private, secure briefing with a Vanshara estate engineer.</p>
              </div>

              {consultSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-sm text-[#0E4D45]">Booking Request Submitted!</h4>
                  <p className="text-xs text-gray-500 max-w-xs mx-auto">We've received your inquiry. A certified family legacy advisor will contact your primary coordinates within 2 business hours.</p>
                </div>
              ) : (
                <form onSubmit={handleConsultSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Full Name</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                        <User className="w-3.5 h-3.5" />
                      </span>
                      <input 
                        type="text" 
                        required
                        value={consultName}
                        onChange={(e) => setConsultName(e.target.value)}
                        placeholder="e.g. Ramesh Agarwal"
                        className="w-full bg-white border border-gray-200 focus:border-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Phone Number</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                        <Coins className="w-3.5 h-3.5 text-gray-400" />
                      </span>
                      <input 
                        type="tel" 
                        required
                        value={consultPhone}
                        onChange={(e) => setConsultPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full bg-white border border-gray-200 focus:border-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Primary Email</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                      </span>
                      <input 
                        type="email" 
                        required
                        value={consultEmail}
                        onChange={(e) => setConsultEmail(e.target.value)}
                        placeholder="e.g. ramesh@agarwal.in"
                        className="w-full bg-white border border-gray-200 focus:border-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#0E4D45] text-white hover:bg-[#0C2A27] font-semibold py-3 px-4 rounded-xl border border-[#C99A2E]/30 transition-all text-xs cursor-pointer shadow-md mt-2"
                  >
                    Confirm Consultation Request
                  </button>

                  <p className="text-[9px] text-gray-400 text-center leading-normal mt-3">
                    By submitting, you agree to secure confidential communication under Indian HUF private data policies. Non-disclosure agreements apply.
                  </p>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
