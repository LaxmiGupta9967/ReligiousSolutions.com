
import React, { useState } from 'react';
import { SCRIPTURES } from '../constants';
import { translations } from '../translations';
import { getInspirationalThought } from '../services/geminiService';

const PDF_LINKS: Record<string, { lang: string; url: string }[]> = {
  'Bhagavad Gita': [
    { lang: 'English', url: 'https://ebooks.tirumala.org/downloads/The%20Bhagavad%20Gita.pdf' },
    { lang: 'Hindi', url: 'https://www.rupanugabhajanashram.com/wp-content/uploads/2022/11/Bhagavad-Gita-Hindi.pdf' },
    { lang: 'Marathi', url: 'https://www.scribd.com/document/698971174/BhagavadGita-Marathi' }
  ],
  'Bible': [
    { lang: 'English', url: 'https://csbible.com/wp-content/uploads/2018/03/CSB_Pew_Bible_2nd_Printing.pdf' },
    { lang: 'Hindi', url: 'https://dn790003.ca.archive.org/0/items/in.ernet.dli.2015.545623/2015.545623.Pavitra-Bible.pdf' },
    { lang: 'Marathi', url: 'https://www.scribd.com/doc/295744606/Marathi-Bible-pdf' }
  ],
  'Quran': [
    { lang: 'English', url: 'https://files.alislam.cloud/pdf/Holy-Quran-English.pdf' },
    { lang: 'Hindi', url: 'https://ia800102.us.archive.org/17/items/PavitrQuranHindi/Pavitr%20Quran%20Hindi.pdf' },
    { lang: 'Marathi', url: 'https://ia801705.us.archive.org/22/items/MarathiQuran_201703/Marathi%20Quran.pdf' }
  ],
  'Zend Avesta': [
    { lang: 'English', url: 'https://www.holybooks.com/wp-content/uploads/The-Zend-Avesta.pdf' },
    { lang: 'Hindi', url: 'https://ia601803.us.archive.org/6/items/sanskrit-hindi-sahitya_20210119/Avesta%20Haoma%20Yasta%20Evam%20Behistana%20Shilalekhiya%20Prachin%20Farsi%20-%20Sampurnananda%20Univ.pdf' }
  ],
  'Guru Granth Sahib': [
    { lang: 'English', url: 'https://www.sikhnet.com/files/ereader/Siri%20Guru%20Granth%20-%20English%20Translation%20(matching%20pages).pdf' },
    { lang: 'Hindi', url: 'https://www.gurbanifiles.net/devanagari/Guru%20Granth%20Darpan%20in%20Hindi%20(Uni).pdf' }
  ],
};

const DownloadIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v11.69l3.22-3.22a.75.75 0 111.06 1.06l-4.5 4.5a.75.75 0 01-1.06 0l-4.5-4.5a.75.75 0 111.06-1.06l3.22 3.22V3a.75.75 0 01.75-.75zm-9 13.5a.75.75 0 01.75.75v2.25a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5V16.5a.75.75 0 011.5 0v2.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V16.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
  </svg>
);

const LearnPage: React.FC = () => {
  const t = translations.en;
  const [thought, setThought] = useState<string>('');
  const [isLoadingThought, setIsLoadingThought] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const handleGetThought = async () => {
    if (isLoadingThought) return;

    setIsLoadingThought(true);
    setThought('');
    try {
      setIsError(false);
      const newThought = await getInspirationalThought();
      setThought(newThought);
    } catch (error) {
      console.error(error);
      setIsError(true);
      setThought(t.thoughtError);
    } finally {
      setIsLoadingThought(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in px-2 md:px-4 pb-20">
      <h1 className="text-3xl md:text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 dark:from-amber-200 dark:via-orange-300 dark:to-amber-200 mb-10 md:mb-16 tracking-tight drop-shadow-sm">
        {t.learnTitle}
      </h1>
      <div className="grid grid-cols-1 gap-6 md:gap-10">
        {SCRIPTURES.map((scripture) => {
          const IconComponent = scripture.icon;
          const pdfs = PDF_LINKS[scripture.name];
          
          return (
            <div key={scripture.name} className="group relative rounded-[2rem] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(245,158,11,0.2)] focus-within:-translate-y-2 focus-within:shadow-[0_20px_50px_rgba(245,158,11,0.2)]">
                {/* Animated Background Border Gradient */}
                <div className="absolute -inset-0.5 rounded-[2rem] bg-gradient-to-r from-amber-300 via-purple-300 to-orange-300 dark:from-amber-900/40 dark:via-purple-900/40 dark:to-orange-900/40 opacity-50 group-hover:opacity-100 group-focus-within:opacity-100 blur transition duration-500 group-hover:duration-200 animate-shimmer bg-size-200"></div>
                
                {/* Main Card Background */}
                <div className="relative h-full rounded-[2rem] bg-white/80 dark:bg-[#0f172a]/90 backdrop-blur-xl border border-white/60 dark:border-white/10 p-6 md:p-10 overflow-hidden flex flex-col group-hover:border-amber-500/30 group-focus-within:border-amber-500/30 dark:group-hover:border-amber-500/20 dark:group-focus-within:border-amber-500/20 transition-colors">
                     
                     {/* Decorative Floating Elements */}
                     <div className="absolute -right-20 -top-20 w-80 h-80 bg-gradient-to-br from-amber-400/10 to-purple-500/10 dark:from-amber-500/5 dark:to-purple-500/5 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-125 pointer-events-none"></div>
                     <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-gradient-to-tr from-blue-400/10 to-cyan-500/10 dark:from-blue-500/5 dark:to-cyan-500/5 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-125 pointer-events-none"></div>

                    {/* Content Container */}
                    <div className="relative z-10 flex flex-col h-full">
                        {scripture.name === 'Premanand Maharaj' ? (
                            <div className="flex flex-col items-center">
                                <div className="mb-4 md:mb-6 p-4 md:p-5 bg-white dark:bg-slate-800 rounded-full shadow-lg shadow-amber-500/10 border border-amber-100 dark:border-amber-500/20 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-amber-500/20">
                                    <IconComponent className="h-16 w-16 md:h-20 md:w-20 text-amber-500 dark:text-amber-400" />
                                </div>
                                <div className="text-center mb-6 md:mb-8">
                                    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2 md:mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">{scripture.name}</h2>
                                    <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">{t.scriptureDescriptions[scripture.name]}</p>
                                </div>
                                <button
                                    onClick={handleGetThought}
                                    disabled={isLoadingThought}
                                    aria-label="Receive a spark of wisdom from Premanand Maharaj"
                                    className="relative overflow-hidden bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full shadow-xl hover:shadow-2xl hover:shadow-amber-500/40 transform hover:-translate-y-1 active:scale-95 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed group/btn focus:outline-none focus:ring-4 focus:ring-amber-500/50 text-sm md:text-base"
                                >
                                    <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover/btn:animate-shimmer"></div>
                                    <span className="relative z-10 flex items-center gap-2">
                                        {isLoadingThought ? (
                                            <>
                                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                {t.thoughtLoading}
                                            </>
                                        ) : t.thoughtButton}
                                    </span>
                                </button>
                                {thought && (
                                    <div className="mt-8 md:mt-10 w-full animate-fade-in">
                                        {isError ? (
                                            <p className="text-red-500 dark:text-red-400 text-center bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-200 dark:border-red-500/30">{thought}</p>
                                        ) : (
                                            <div className="relative bg-amber-50/80 dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl border border-amber-100 dark:border-amber-500/20 shadow-inner group-hover:shadow-amber-500/5">
                                                <div className="absolute -top-4 -left-2 text-4xl md:text-6xl text-amber-200 dark:text-amber-900 opacity-50 font-serif">"</div>
                                                <blockquote className="italic text-slate-800 dark:text-amber-50 text-lg md:text-xl text-center font-serif leading-loose">
                                                    {thought}
                                                </blockquote>
                                                <div className="absolute -bottom-6 -right-2 md:-bottom-8 md:-right-2 text-4xl md:text-6xl text-amber-200 dark:text-amber-900 opacity-50 font-serif transform rotate-180">"</div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <div className="flex flex-col md:flex-row items-center md:items-center gap-4 md:gap-6 mb-6 md:mb-8 text-center md:text-left">
                                    <div className="flex-shrink-0 p-3 md:p-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm group-hover:shadow-md group-hover:shadow-amber-500/10 group-hover:scale-105 transition-all duration-300">
                                        <IconComponent className="h-12 w-12 md:h-16 md:w-16 text-amber-600 dark:text-amber-500" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{scripture.name}</h2>
                                        <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">{t.scriptureDescriptions[scripture.name]}</p>
                                    </div>
                                </div>
                                
                                {pdfs && pdfs.length > 0 && (
                                    <div className="mt-auto pt-6 md:pt-8 border-t border-slate-200 dark:border-slate-700/50">
                                        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 mb-4 uppercase tracking-widest flex items-center gap-3">
                                            <span>Read Sacred Texts</span>
                                            <span className="h-px flex-grow bg-gradient-to-r from-slate-200 to-transparent dark:from-slate-700"></span>
                                        </p>
                                        <div className="flex flex-wrap gap-2 md:gap-3 justify-center md:justify-start">
                                            {pdfs.map((pdf, idx) => (
                                                <a
                                                    key={idx}
                                                    href={pdf.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Read ${scripture.name} in ${pdf.lang}`}
                                                    className="group/link flex items-center space-x-2 pl-3 pr-4 py-2 md:pl-4 md:pr-5 md:py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 hover:border-amber-500 dark:hover:border-amber-500 rounded-xl transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-amber-500/10 hover:-translate-y-1 hover:bg-amber-50 dark:hover:bg-amber-900/20 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                                                >
                                                    <div className="p-1 md:p-1.5 bg-amber-100 dark:bg-amber-900/30 rounded-full group-hover/link:bg-amber-500 group-hover/link:text-white transition-colors" aria-hidden="true">
                                                        <DownloadIcon className="h-3 w-3 md:h-4 md:w-4 text-amber-600 dark:text-amber-500 group-hover/link:text-white" />
                                                    </div>
                                                    <span className="font-medium text-sm md:text-base text-slate-700 dark:text-slate-200 group-hover/link:text-amber-700 dark:group-hover/link:text-amber-300 transition-colors">
                                                        {pdf.lang}
                                                    </span>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LearnPage;