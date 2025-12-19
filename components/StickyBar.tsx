import React from 'react';
import { Page } from '../types';
import { translations } from '../translations';

interface StickyBarProps {
  setCurrentPage: (page: Page) => void;
}

const StickyBar: React.FC<StickyBarProps> = ({ setCurrentPage }) => {
  const t = translations.en;

  return (
    <div className="hidden md:block sticky bottom-0 z-40 bg-white/80 dark:bg-slate-900/60 backdrop-blur-lg border-t border-slate-200 dark:border-slate-700/50 transition-colors duration-300">
      <div className="container mx-auto px-4 py-4 flex justify-center items-center">
        <button
          onClick={() => setCurrentPage(Page.Home)}
          className="bg-transparent border border-amber-500 text-amber-600 dark:text-amber-400 font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl hover:bg-amber-500 hover:text-white dark:hover:text-slate-900 transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300 text-lg"
        >
          {t.stickyBarButton}
        </button>
      </div>
    </div>
  );
};

export default StickyBar;