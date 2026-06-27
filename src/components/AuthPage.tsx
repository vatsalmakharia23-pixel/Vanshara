import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  User, 
  Mail, 
  Users, 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Phone,
  Check,
  Building,
  ShieldAlert,
  ChevronDown
} from 'lucide-react';

interface AuthPageProps {
  initialMode: 'login' | 'signup';
  prefilledUsername?: string;
  onNavigate: (screen: 'landing' | 'login' | 'signup' | 'dashboard') => void;
  onSignUpSuccess: () => void;
  onLoginSuccess: () => void;
}

export default function AuthPage({ 
  initialMode, 
  prefilledUsername, 
  onNavigate, 
  onSignUpSuccess, 
  onLoginSuccess 
}: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  
  // Sync internal mode with prop updates from navigation
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  // Login form state
  const [loginUsername, setLoginUsername] = useState(prefilledUsername || '');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Sync prefilled username if it changes
  useEffect(() => {
    if (prefilledUsername) {
      setLoginUsername(prefilledUsername);
    }
  }, [prefilledUsername]);

  // Sign up form state
  const [fullName, setFullName] = useState('');
  const [familyName, setFamilyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('Family Starter');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [signupError, setSignupError] = useState('');

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (loginUsername.trim() === 'user' && loginPassword === 'user') {
      onLoginSuccess();
    } else {
      setLoginError('Invalid credentials. Use user / user for the demo.');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError('');

    if (!fullName || !familyName || !email || !phone || !signupPassword || !confirmPassword) {
      setSignupError('Please fill in all the required fields.');
      return;
    }

    if (signupPassword !== confirmPassword) {
      setSignupError('Passwords do not match.');
      return;
    }

    if (!acceptTerms) {
      setSignupError('You must accept the terms and conditions.');
      return;
    }

    // Simulate success: show a toast, then call callback
    setToastMessage('Account created!');
    setTimeout(() => {
      setToastMessage(null);
      // Reset signup form fields
      setFullName('');
      setFamilyName('');
      setEmail('');
      setPhone('');
      setSignupPassword('');
      setConfirmPassword('');
      setSelectedPlan('Family Starter');
      setAcceptTerms(false);
      
      onSignUpSuccess(); // triggers the parent App component to go to 'login' with prefill 'user'
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-between text-[#1A1A1A] font-sans relative overflow-x-hidden">
      {/* Background ambient lighting */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#0E4D45]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#C99A2E]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="px-6 py-4 border-b border-gray-200/50 flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
          <div className="w-8 h-8 bg-[#0E4D45] rounded-xl flex items-center justify-center border border-[#C99A2E]/40">
            <span className="font-serif-header text-[#C99A2E] text-lg font-bold">V</span>
          </div>
          <span className="font-serif-header text-lg font-bold tracking-tight text-[#0E4D45]">Vanshara</span>
        </div>

        <button 
          onClick={() => onNavigate('landing')}
          className="text-xs font-semibold text-[#0E4D45] hover:text-[#C99A2E] flex items-center gap-1.5 transition-colors cursor-pointer"
          id="btn-auth-back"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </header>

      {/* Toast Notification Container */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-[#0E4D45] border border-[#C99A2E]/50 text-[#FAF8F4] font-medium px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 z-50 text-sm"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400">
              <Check className="w-3 h-3" />
            </div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Card Wrapper */}
      <main className="flex-1 flex items-center justify-center py-10 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg bg-white border border-[#C99A2E]/10 shadow-xl rounded-3xl p-6 sm:p-10 relative overflow-hidden"
        >
          {/* Top Brand Tag */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2.5 mb-2.5">
              <div className="w-9 h-9 bg-[#0E4D45] rounded-xl flex items-center justify-center border border-[#C99A2E]/40 shadow-sm">
                <span className="font-serif-header text-[#C99A2E] text-xl font-bold">V</span>
              </div>
              <span className="font-serif-header text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E4D45]">Vanshara</span>
            </div>
            <p className="text-[#C99A2E] font-serif-header italic text-xs sm:text-sm font-semibold tracking-wide">
              "Kal ki fikr, aaj ka faisla"
            </p>
          </div>

          {/* Form switcher tabs */}
          <div className="flex border-b border-gray-100 pb-4 mb-6">
            <button 
              onClick={() => { setMode('login'); setLoginError(''); setSignupError(''); }}
              className={`flex-1 text-center font-serif-header pb-2 text-sm sm:text-base font-bold border-b-2 transition-all cursor-pointer ${mode === 'login' ? 'border-[#0E4D45] text-[#0E4D45]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              id="tab-signin"
            >
              Master Login
            </button>
            <button 
              onClick={() => { setMode('signup'); setLoginError(''); setSignupError(''); }}
              className={`flex-1 text-center font-serif-header pb-2 text-sm sm:text-base font-bold border-b-2 transition-all cursor-pointer ${mode === 'signup' ? 'border-[#0E4D45] text-[#0E4D45]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              id="tab-signup"
            >
              Sign Up (Establish HUF)
            </button>
          </div>

          {/* Error Banner */}
          {mode === 'login' && loginError && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-5 p-3.5 bg-red-50 border border-red-150 rounded-xl text-xs text-red-700 flex items-start gap-2.5"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </motion.div>
          )}

          {mode === 'signup' && signupError && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-5 p-3.5 bg-red-50 border border-red-150 rounded-xl text-xs text-red-700 flex items-start gap-2.5"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{signupError}</span>
            </motion.div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Username</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input 
                    type="text"
                    required
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all"
                    placeholder="Enter your username"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input 
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all"
                    placeholder="Enter password"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-gray-500 select-none">
                  <input 
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-[#0E4D45] rounded"
                  />
                  <span>Remember me</span>
                </label>
                <a href="#" className="text-[#C99A2E] hover:underline font-semibold" onClick={(e) => e.preventDefault()}>
                  Forgot password?
                </a>
              </div>

              <div className="pt-3">
                <button 
                  type="submit"
                  className="w-full bg-[#0E4D45] text-white hover:bg-[#0C2A27] font-semibold py-3.5 px-6 rounded-xl border border-[#C99A2E]/30 shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="btn-login-submit"
                >
                  <span>Verify and Login</span>
                  <ArrowRight className="w-4 h-4 text-[#C99A2E]" />
                </button>
              </div>

              {/* Demo Assist hint */}
              <div className="bg-[#FAF2E8] border border-amber-200/50 p-3 rounded-xl flex items-start gap-2 mt-4">
                <Sparkles className="w-4 h-4 text-[#C99A2E] shrink-0 mt-0.5" />
                <p className="text-[11px] text-amber-900 leading-relaxed font-mono">
                  Demo login — Username: <span className="font-bold text-[#0E4D45] bg-white px-1 rounded border border-[#C99A2E]/20">user</span> · Password: <span className="font-bold text-[#0E4D45] bg-white px-1 rounded border border-[#C99A2E]/20">user</span>
                </p>
              </div>

              {/* Toggle link */}
              <div className="text-center pt-4 border-t border-gray-100 text-xs text-gray-500">
                New family?{' '}
                <button 
                  type="button" 
                  onClick={() => setMode('signup')}
                  className="text-[#0E4D45] hover:text-[#C99A2E] font-bold cursor-pointer hover:underline"
                >
                  Create an account
                </button>
              </div>
            </form>
          )}

          {/* SIGN UP FORM */}
          {mode === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <User className="w-3.5 h-3.5" />
                    </span>
                    <input 
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      placeholder="e.g. Ramesh Agarwal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Family Joint Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <Users className="w-3.5 h-3.5" />
                    </span>
                    <input 
                      type="text"
                      required
                      value={familyName}
                      onChange={(e) => setFamilyName(e.target.value)}
                      className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      placeholder="e.g. Agarwal Family HUF"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <input 
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      placeholder="e.g. ramesh@agarwal.in"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Phone Number</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <input 
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      placeholder="e.g. +91 98765 43210"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                    <input 
                      type="password"
                      required
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      placeholder="Choose password"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Confirm Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                    <input 
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl pl-9 pr-3 py-2.5 text-xs focus:outline-none transition-all"
                      placeholder="Retype password"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-mono">Select Plan</label>
                <div className="relative">
                  <select 
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className="w-full bg-[#FAF8F4]/50 border border-gray-200 focus:border-[#0E4D45] focus:ring-1 focus:ring-[#0E4D45] rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="Family Starter">Family Starter (Ideal for basic tax splitting)</option>
                    <option value="Family Plus">Family Plus (Multi-member demat aggregation)</option>
                    <option value="Family Legacy">Family Legacy (Generational estate & trust planning)</option>
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <input 
                  type="checkbox"
                  id="signup-terms"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-1 accent-[#0E4D45] rounded shrink-0"
                />
                <label htmlFor="signup-terms" className="text-[10px] text-gray-500 leading-normal cursor-pointer select-none">
                  I consent to Vanshara's terms of service and declare that we intent to co-manage our multi-generational Hindu Undivided Family (HUF) pool with absolute sovereign harmony.
                </label>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-[#0E4D45] text-white hover:bg-[#0C2A27] font-semibold py-3.5 px-6 rounded-xl border border-[#C99A2E]/30 shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="btn-signup-submit"
                >
                  <span>Establish HUF Account</span>
                  <Sparkles className="w-4 h-4 text-[#C99A2E]" />
                </button>
              </div>

              {/* Toggle link */}
              <div className="text-center pt-4 border-t border-gray-100 text-xs text-gray-500">
                Already have a family ledger?{' '}
                <button 
                  type="button" 
                  onClick={() => setMode('login')}
                  className="text-[#0E4D45] hover:text-[#C99A2E] font-bold cursor-pointer hover:underline"
                >
                  Login
                </button>
              </div>
            </form>
          )}

        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-[10px] sm:text-xs text-gray-400 border-t border-gray-200/50 bg-white/50 backdrop-blur-sm">
        <p>© {new Date().getFullYear()} Vanshara Financial OS. Tailored for Indian Coparcenary systems. ISO 27001 Certified Vault.</p>
      </footer>
    </div>
  );
}
