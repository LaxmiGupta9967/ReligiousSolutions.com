import React from 'react';
import { translations } from '../translations';

const Loader: React.FC = () => {
  const t = translations.en;

  return (
    <div className="flex flex-col items-center justify-center text-center py-20">
      <div className="w-16 h-16 border-4 border-t-4 border-slate-200 dark:border-slate-700 border-t-amber-500 rounded-full animate-spin mb-4"></div>
      <h2 className="text-2xl font-semibold text-slate-800 dark:text-gray-200 animate-pulse-text">{t.loaderTitle}</h2>
      <p className="text-slate-500 dark:text-gray-400 mt-2 animate-pulse-text" style={{ animationDelay: '0.2s' }}>{t.loaderSubtitle}</p>
    </div>
  );
};

export default Loader;