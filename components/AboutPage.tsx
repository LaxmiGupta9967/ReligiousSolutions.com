import React from 'react';
import { translations } from '../translations';

const AboutPage: React.FC = () => {
  const t = translations.en;

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
        <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-purple-500/20 dark:from-amber-400/10 dark:to-purple-500/10 rounded-3xl blur-3xl -z-10 transform rotate-1"></div>
            <div className="glass-panel p-8 md:p-12 rounded-3xl shadow-2xl transition-colors duration-300">
                <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-200 dark:to-orange-300 mb-10 tracking-tight">
                    {t.aboutTitle}
                </h1>
                
                <div className="space-y-8 text-lg md:text-xl text-slate-700 dark:text-gray-300 leading-relaxed font-light">
                    <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-amber-600 dark:first-letter:text-amber-400 first-letter:mr-3 first-letter:float-left">
                        {t.aboutP1}
                    </p>
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-white/10 to-transparent w-1/2 mx-auto"></div>
                    <p>{t.aboutP2}</p>
                    <p>{t.aboutP3}</p>
                    <div className="bg-amber-100/50 dark:bg-amber-500/10 p-6 rounded-xl border border-amber-200 dark:border-amber-500/20 mt-8">
                        <p className="font-medium text-amber-800 dark:text-amber-200 text-center italic">
                            "{t.aboutP4}"
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default AboutPage;