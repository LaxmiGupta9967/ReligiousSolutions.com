import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Page, GuidanceResult, GuidanceItem, HistoryEntry } from './types';
import Header from './components/Header';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import LearnPage from './components/LearnPage';
import HistoryPage from './components/HistoryPage';
import { getDivineGuidance } from './services/geminiService';
import ResultsPage from './components/ResultsPage';
import Loader from './components/Loader';
import { translations } from './translations';
import StickyBar from './components/StickyBar';
import FooterNav from './components/FooterNav';
import ContactPage from './components/ContactPage';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './lib/supabaseClient';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [results, setResults] = useState<GuidanceResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [showWelcomeMessage, setShowWelcomeMessage] = useState<boolean>(false);
  
  // Theme Management
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem('theme') as 'light' | 'dark' || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };
  
  // Lazily initialize history state from localStorage on the first render.
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const savedHistory = localStorage.getItem('divineGuidanceHistory');
      return savedHistory ? JSON.parse(savedHistory) : [];
    } catch (e) {
      console.error("Failed to load history from localStorage", e);
      return [];
    }
  });

  const handleSuccessfulAuth = () => {
    setShowWelcomeMessage(true);
    setTimeout(() => {
        setShowWelcomeMessage(false);
        setCurrentPage(Page.Home);
    }, 2500);
  };

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    }).finally(() => {
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      
      if (_event === 'SIGNED_OUT') {
        setCurrentPage(Page.Home);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Effect to persist history to localStorage whenever it changes.
  useEffect(() => {
    try {
      localStorage.setItem('divineGuidanceHistory', JSON.stringify(history));
    } catch (e) {
      console.error("Failed to save history to localStorage", e);
    }
  }, [history]);

  const handleGetGuidance = useCallback(async (problem: string, scripture: string) => {
    if (!problem.trim()) {
      setError("Please describe your problem before seeking guidance.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setResults([]);
    setCurrentPage(Page.Results);

    try {
      const guidance = await getDivineGuidance(problem, scripture);
      setResults(guidance);
      if (guidance.length > 0) {
        const newHistoryEntry: HistoryEntry = {
            id: new Date().toISOString(),
            problem,
            scripture,
            results: guidance,
            timestamp: Date.now(),
        };
        // Update the history state; the useEffect hook will handle saving it.
        setHistory(prevHistory => [newHistoryEntry, ...prevHistory].slice(20));
      }
    } catch (err) {
      console.error(err);
      setError("Sorry, an error occurred while seeking guidance. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [history]);
  
  const handleViewHistoryItem = (item: HistoryEntry) => {
    setResults(item.results);
    setCurrentPage(Page.Results);
  };

  const handleAuthNavigation = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setCurrentPage(Page.Contact);
  };

  const WelcomeBack: React.FC<{ session: Session | null }> = ({ session }) => {
    const t = translations.en;
    
    const getUserName = () => {
        if (session?.user?.user_metadata?.full_name) {
            return session.user.user_metadata.full_name;
        }
        if (session?.user?.email) {
            return session.user.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '');
        }
        return t.authWelcomeUser;
    };
    
    const userName = getUserName();

    return (
        <div className="flex flex-col items-center justify-center text-center py-20 h-[60vh] animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 dark:from-amber-300 dark:via-orange-400 dark:to-amber-300 mb-4 tracking-tight filter drop-shadow-lg">
                {t.authWelcomeBack}, {userName}!
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-gray-300 mt-4">{t.authRedirecting}</p>
            <div className="mt-8">
                <div className="w-16 h-16 border-4 border-t-4 border-slate-200 dark:border-slate-700 border-t-amber-500 rounded-full animate-spin shadow-amber-500/20 shadow-lg"></div>
            </div>
        </div>
    );
  };

  const renderPage = () => {
    if (showWelcomeMessage) {
      return <WelcomeBack session={session} />;
    }

    switch (currentPage) {
      case Page.Home:
        return <HomePage onGetGuidance={handleGetGuidance} />;
      case Page.Results:
        if (isLoading) return <Loader />;
        return <ResultsPage results={results} error={error} />;
      case Page.About:
        return <AboutPage />;
      case Page.Learn:
        return <LearnPage />;
      case Page.History:
        return <HistoryPage history={history} onViewItem={handleViewHistoryItem} />;
      case Page.Contact:
        if (session) {
          setCurrentPage(Page.Home);
          return <HomePage onGetGuidance={handleGetGuidance} />;
        }
        return <ContactPage initialMode={authMode} onSuccessfulAuth={handleSuccessfulAuth} />;
      default:
        return <HomePage onGetGuidance={handleGetGuidance} />;
    }
  };

  const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.024C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
  
  const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.149-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" />
    </svg>
  );

  if (authLoading) {
    return (
      <div className="min-h-screen bg-orange-50 dark:bg-slate-950 flex items-center justify-center transition-colors duration-300">
        <Loader />
      </div>
    );
  }

  const t = translations.en;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-orange-50 dark:from-slate-900 dark:via-[#0f172a] dark:to-slate-900 text-slate-800 dark:text-gray-200 font-sans relative overflow-x-hidden transition-colors duration-500">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Central Divine Light for Dark Mode */}
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-amber-500/10 dark:bg-amber-400/5 rounded-full blur-[100px] opacity-0 dark:opacity-100 transition-opacity duration-700"></div>
        
        {/* Animated Blobs - Increased opacity for dark mode */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/20 dark:bg-amber-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-30 dark:opacity-40 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/20 dark:bg-purple-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-30 dark:opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-blue-500/20 dark:bg-blue-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-30 dark:opacity-40 animate-blob animation-delay-4000"></div>
        
        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-15 mix-blend-soft-light"></div>
      </div>

      <Header 
        session={session} 
        setCurrentPage={setCurrentPage} 
        handleAuthNavigation={handleAuthNavigation}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main className="container mx-auto px-4 py-8 md:py-12 pb-24 md:pb-12 relative z-10">
        {renderPage()}
      </main>
      
      {currentPage !== Page.Home && !isLoading && !showWelcomeMessage && (
        <StickyBar setCurrentPage={setCurrentPage} />
      )}

      <footer className="py-8 text-slate-500 dark:text-gray-500 text-sm hidden md:block relative z-10 border-t border-slate-200 dark:border-white/5 mt-auto bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <img src="https://i.postimg.cc/kGv2mcW2/Chat-GPT-Image-Oct-30-2025-01-28-37-PM.png" alt="Spiritual Compass Logo" className="h-10 w-auto opacity-80 dark:opacity-70 hover:opacity-100 transition-opacity duration-300 mix-blend-multiply dark:mix-blend-normal" />
                <p className="hover:text-slate-700 dark:hover:text-gray-300 transition-colors">{t.footerText}</p>
            </div>
            <div className="flex items-center space-x-6">
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="text-slate-400 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors duration-300 transform hover:scale-110">
                    <FacebookIcon className="h-6 w-6" />
                </a>
                <a href="https://www.instagram.com/solve_mylifeproblem?igsh=cmdnMTJ4cmF6ZG14" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="text-slate-400 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors duration-300 transform hover:scale-110">
                    <InstagramIcon className="h-6 w-6" />
                </a>
            </div>
        </div>
      </footer>

      <FooterNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default App;