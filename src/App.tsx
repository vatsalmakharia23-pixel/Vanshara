import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';

export default function App() {
  const [screen, setScreen] = useState<'landing' | 'login' | 'signup' | 'dashboard'>('landing');
  const [prefilledUsername, setPrefilledUsername] = useState('');

  // Callback to switch screens
  const handleNavigate = (targetScreen: 'landing' | 'login' | 'signup' | 'dashboard') => {
    if (targetScreen !== 'login') {
      setPrefilledUsername('');
    }
    setScreen(targetScreen);
  };

  // Callback for quick/instant demo access
  const handleInstantLogin = () => {
    setScreen('dashboard');
  };

  const handleSignUpSuccess = () => {
    setPrefilledUsername('user');
    setScreen('login');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] selection:bg-[#C99A2E] selection:text-white">
      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <motion.div
            key="landing-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage 
              onNavigate={handleNavigate} 
              onInstantLogin={handleInstantLogin} 
            />
          </motion.div>
        )}

        {(screen === 'login' || screen === 'signup') && (
          <motion.div
            key="auth-screen"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <AuthPage 
              initialMode={screen}
              prefilledUsername={prefilledUsername}
              onNavigate={handleNavigate} 
              onSignUpSuccess={handleSignUpSuccess}
              onLoginSuccess={() => handleNavigate('dashboard')} 
            />
          </motion.div>
        )}

        {screen === 'dashboard' && (
          <motion.div
            key="dashboard-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Dashboard 
              onLogout={() => handleNavigate('landing')} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

