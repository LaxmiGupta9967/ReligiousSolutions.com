import React, { useState } from 'react';
import { Page } from '../types';
import { translations } from '../translations';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabaseClient';

interface HeaderProps {
  session: Session | null;
  setCurrentPage: (page: Page) => void;
  handleAuthNavigation: (mode: 'login' | 'signup') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ session, setCurrentPage, handleAuthNavigation, theme, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<Page>(Page.Home);

  const t = translations.en;
  
  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setIsMenuOpen(false);
  };

  const desktopNavLinks = [
    { name: Page.Home, label: t.navHome },
    { name: Page.About, label: t.navAbout },
    { name: Page.Learn, label: t.navLearn },
  ];
  
  const mobileNavLinks = [
    { name: Page.Learn, label: t.navLearn },
  ]

  const handleNavClick = (page: Page) => {
      setCurrentPage(page);
      setActiveLink(page);
      setIsMenuOpen(false);
  }

  const handleMobileAuthNav = (mode: 'login' | 'signup') => {
    handleAuthNavigation(mode);
    setIsMenuOpen(false);
  }

  const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );

  const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );

  return (
    <header className="bg-white/50 dark:bg-slate-900/30 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 group">
            <button onClick={() => handleNavClick(Page.Home)} className="flex items-center focus:outline-none">
              <img 
                src="https://i.postimg.cc/kGv2mcW2/Chat-GPT-Image-Oct-30-2025-01-28-37-PM.png" 
                alt="ReligiousSolutions Logo" 
                className="h-10 md:h-14 w-auto group-hover:brightness-110 group-hover:scale-105 transition-all duration-300 ease-in-out mix-blend-multiply dark:mix-blend-normal" 
              />
              <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-200 dark:to-orange-300 hidden sm:block tracking-wide group-hover:from-amber-500 group-hover:to-orange-500 dark:group-hover:from-amber-100 dark:group-hover:to-orange-200 transition-all">
                ReligiousSolutions
              </span>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center space-x-8">
              {desktopNavLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.name)}
                  className="relative group text-lg font-medium transition-colors duration-300 focus:outline-none"
                >
                  <span className={`relative z-10 ${activeLink === link.name ? 'text-amber-600 dark:text-amber-400' : 'text-slate-600 hover:text-amber-500 dark:text-gray-300 dark:group-hover:text-amber-300'}`}>
                    {link.label}
                  </span>
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-amber-500 dark:bg-amber-400 transform origin-left transition-transform duration-300 ${activeLink === link.name ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                  <span className="absolute inset-0 bg-amber-500/10 dark:bg-amber-400/10 rounded-lg scale-0 group-hover:scale-125 opacity-0 group-hover:opacity-100 transition-all duration-300 -z-0 blur-md"></span>
                </button>
              ))}
               {session && (
                <button
                  onClick={handleLogout}
                  className="relative px-6 py-2 rounded-full overflow-hidden group bg-transparent border border-amber-500/50 dark:border-amber-400/50 text-amber-600 dark:text-amber-400 font-medium transition-all duration-300 hover:border-amber-500 hover:text-white dark:hover:text-slate-900 active:scale-95"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-500 to-orange-500 dark:from-amber-400 dark:to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  <span className="relative z-10">{t.authLogout}</span>
                </button>
              )}
            </nav>
            
            {/* Theme Toggle Button */}
            <button 
                onClick={toggleTheme} 
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700 hover:scale-110 active:scale-90"
                aria-label="Toggle Theme"
            >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-300 focus:outline-none p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 absolute w-full z-50 shadow-2xl animate-fade-in">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {mobileNavLinks.map((link) => (
               <button
                key={link.name}
                onClick={() => handleNavClick(link.name)}
                className={`w-full text-left block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${activeLink === link.name ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30' : 'text-slate-600 hover:bg-slate-50 hover:text-amber-600 dark:text-gray-300 dark:hover:bg-slate-800 dark:hover:text-amber-300'}`}
              >
                {link.label}
              </button>
            ))}
            {session && (
              <button
                onClick={handleLogout}
                className="w-full text-left text-red-500 hover:bg-red-50 hover:text-red-700 dark:text-red-300 dark:hover:bg-red-900/20 dark:hover:text-red-200 block px-4 py-3 rounded-xl text-base font-medium border border-transparent hover:border-red-500/30 transition-all"
              >
                {t.authLogout}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;