import React, { useState, useEffect, useRef } from 'react';
import { SCRIPTURES, AllIcon } from '../constants';
import { translations } from '../translations';

interface SpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: (event: any) => void;
  onerror: (event: any) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionStatic {
  new(): SpeechRecognition;
}

declare global {
  interface Window {
    SpeechRecognition: SpeechRecognitionStatic;
    webkitSpeechRecognition: SpeechRecognitionStatic;
  }
}

interface HomePageProps {
  onGetGuidance: (problem: string, scripture: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onGetGuidance }) => {
  const [problem, setProblem] = useState('');
  const [scripture, setScripture] = useState('All');
  const [isRecording, setIsRecording] = useState(false);
  const [isScriptureModalOpen, setIsScriptureModalOpen] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const t = translations.en;

  useEffect(() => {
    // Load draft from localStorage on component mount
    const savedDraft = localStorage.getItem('problemDraft');
    if (savedDraft) {
      setProblem(savedDraft);
    }

    // Setup Speech Recognition
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setProblem(transcript);
        setIsRecording(false);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };
      
      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  // Save draft to localStorage whenever the problem text changes
  useEffect(() => {
    localStorage.setItem('problemDraft', problem);
  }, [problem]);

  const handleMicClick = () => {
    if (recognitionRef.current) {
      if (isRecording) {
        recognitionRef.current.stop();
        setIsRecording(false);
      } else {
        recognitionRef.current.start();
        setIsRecording(true);
      }
    } else {
      alert("Sorry, your browser doesn't support speech recognition.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGetGuidance(problem, scripture);
  };

  const handleSelectScripture = (name: string) => {
    setScripture(name);
    setIsScriptureModalOpen(false);
  };

  const getActiveIcon = () => {
    if (scripture === 'All') return AllIcon;
    const s = SCRIPTURES.find(item => item.name === scripture);
    return s ? s.icon : AllIcon;
  };

  const ActiveIcon = getActiveIcon();

  return (
    <div className="relative w-full max-w-5xl mx-auto animate-fade-in py-6 md:py-12 px-2 md:px-4">
      {/* Atmospheric Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[500px] bg-gradient-to-b from-amber-500/10 via-purple-500/5 to-transparent blur-3xl -z-10 pointer-events-none"></div>

      {/* Hero Section */}
      <div className="text-center mb-10 md:mb-16 relative z-10">
        <div className="inline-block relative animate-float">
            <div className="absolute -inset-8 bg-gradient-to-r from-amber-400/20 via-orange-500/20 to-purple-500/20 rounded-[3rem] blur-2xl opacity-0 hover:opacity-100 transition duration-1000"></div>
            <h1 className="relative text-3xl sm:text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-slate-800 via-amber-600 to-slate-900 dark:from-amber-100 dark:via-orange-200 dark:to-amber-50 mb-4 tracking-tight drop-shadow-sm px-2">
              {t.homeTitle}
            </h1>
             <div className="h-1.5 w-16 md:w-24 mx-auto bg-gradient-to-r from-amber-400 to-orange-600 rounded-full mt-4 opacity-80"></div>
        </div>
        <p className="mt-6 md:mt-8 text-base md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-light leading-relaxed px-4">
          {t.homeSubtitle}
        </p>
      </div>

      {/* Main Input Card */}
      <div className="relative group perspective-1000">
        {/* Animated Border/Glow Layer */}
        <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-purple-500 to-orange-500 rounded-[2rem] md:rounded-[2.5rem] blur-lg opacity-40 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
        
        <div className="relative bg-white/80 dark:bg-[#0B1121]/90 backdrop-blur-2xl rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 border border-white/60 dark:border-white/10 shadow-2xl transition-all duration-500">
          <form onSubmit={handleSubmit} className="space-y-8 md:space-y-10">
            
            {/* Problem Input Area */}
            <div className="space-y-4">
                <div className="flex justify-between items-center px-2">
                     <label className="text-xs md:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">What burdens your mind?</label>
                     {isRecording && (
                         <div className="flex items-center gap-2">
                             <span className="relative flex h-3 w-3">
                               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                               <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                             </span>
                             <span className="text-red-500 text-xs font-bold uppercase tracking-widest animate-pulse">Listening...</span>
                         </div>
                     )}
                </div>
                
                <div className="relative group/textarea">
                    {/* Inner Glow */}
                    <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent rounded-3xl pointer-events-none opacity-0 group-focus-within/textarea:opacity-100 transition-opacity duration-500"></div>
                    
                    <textarea
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder={t.problemPlaceholder}
                    className="w-full h-44 md:h-56 p-5 md:p-6 pr-20 text-lg md:text-2xl text-slate-800 dark:text-slate-100 bg-slate-50/50 dark:bg-slate-800/30 border-2 border-transparent dark:border-slate-700/30 rounded-3xl focus:ring-0 focus:outline-none focus:border-amber-500/30 focus:bg-white dark:focus:bg-slate-800/50 transition-all duration-300 resize-none placeholder-slate-400 dark:placeholder-slate-500/60 leading-relaxed shadow-inner hover:shadow-md dark:hover:bg-slate-800/40"
                    />
                    
                    {/* Floating Mic Button */}
                    <button
                    type="button"
                    onClick={handleMicClick}
                    className={`absolute bottom-4 right-4 md:bottom-6 md:right-6 p-3 md:p-4 rounded-2xl transition-all duration-300 transform shadow-lg border border-transparent ${
                        isRecording 
                        ? 'bg-red-500 text-white scale-110 shadow-red-500/30' 
                        : 'bg-white dark:bg-slate-700/80 text-slate-400 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:scale-110 hover:rotate-6 hover:bg-amber-50 dark:hover:bg-slate-600 hover:shadow-amber-500/20 hover:border-amber-200 dark:hover:border-slate-600'
                    }`}
                    title={t.speakYourProblem}
                    >
                       {isRecording ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                            </svg>
                       ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-14 0m7 10v1m0 0v1m0-1h.01M12 4a3 3 0 013 3v4a3 3 0 01-6 0V7a3 3 0 013-3z" />
                            </svg>
                       )}
                    </button>
                </div>
            </div>

            {/* Controls Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
               
               {/* Scripture Selector Button */}
               <div className="md:col-span-7 space-y-3">
                  <label className="block text-xs md:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] pl-2">Source of Wisdom</label>
                  
                  <button
                    type="button"
                    onClick={() => setIsScriptureModalOpen(true)}
                    className="w-full flex items-center justify-between px-5 py-4 md:px-6 md:py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700/50 text-left text-slate-700 dark:text-slate-200 hover:border-amber-500/50 dark:hover:border-amber-500/50 focus:outline-none focus:border-amber-500 dark:focus:border-amber-500 transition-all duration-300 shadow-sm hover:shadow-md group"
                  >
                    <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                      <div className="flex-shrink-0 bg-slate-100 dark:bg-slate-700 p-2 rounded-lg group-hover:bg-amber-100 dark:group-hover:bg-amber-900/30 transition-colors">
                        <ActiveIcon className="w-5 h-5 md:w-6 md:h-6 text-amber-500 dark:text-amber-400" />
                      </div>
                      <span className="font-medium text-base md:text-lg truncate">
                        {scripture === 'All' ? 'All Sacred Scriptures' : scripture}
                      </span>
                    </div>
                    <div className="flex-shrink-0 flex items-center text-slate-400 dark:text-slate-500 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
                        <span className="mr-2 text-xs md:text-sm font-medium hidden sm:inline">Change</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                  </button>
               </div>

               {/* Submit Button */}
               <div className="md:col-span-5 pt-2 md:pt-8">
                    <button
                    type="submit"
                    className="group relative w-full h-14 md:h-[3.75rem] overflow-hidden rounded-2xl shadow-lg shadow-amber-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-amber-500/40 active:scale-95"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-orange-600 to-amber-500 bg-size-200 animate-shimmer"></div>
                        <div className="relative h-full w-full flex items-center justify-center space-x-2 bg-transparent group-hover:bg-white/5 transition-colors">
                             <span className="text-lg font-bold text-white tracking-wide drop-shadow-sm">Seek Guidance</span>
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                             </svg>
                        </div>
                    </button>
               </div>

            </div>
          </form>
        </div>
      </div>

      {/* Scripture Selection Modal */}
      {isScriptureModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
                onClick={() => setIsScriptureModalOpen(false)}
            ></div>
            <div className="relative bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in border border-slate-200 dark:border-slate-700">
                <div className="p-5 md:p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-md z-10">
                    <h3 className="text-lg md:text-2xl font-bold text-slate-800 dark:text-slate-100">Select Wisdom Source</h3>
                    <button 
                        onClick={() => setIsScriptureModalOpen(false)}
                        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar bg-slate-50/50 dark:bg-slate-950/50">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                        {/* All Option */}
                        <button
                            type="button"
                            onClick={() => handleSelectScripture('All')}
                            className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 text-left group ${
                                scripture === 'All'
                                ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-500 shadow-lg shadow-amber-500/10'
                                : 'bg-white dark:bg-slate-800 border-transparent hover:border-amber-300 dark:hover:border-amber-700 shadow-sm hover:shadow-md'
                            }`}
                        >
                            <div className={`p-3 rounded-xl ${scripture === 'All' ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 group-hover:text-amber-600 dark:group-hover:text-amber-400'} transition-colors`}>
                                <AllIcon className="w-8 h-8" />
                            </div>
                            <div>
                                <span className={`block font-bold text-lg ${scripture === 'All' ? 'text-amber-700 dark:text-amber-400' : 'text-slate-700 dark:text-slate-200 group-hover:text-amber-700 dark:group-hover:text-amber-300'}`}>All Scriptures</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">Comprehensive Wisdom</span>
                            </div>
                        </button>

                        {/* Individual Scriptures */}
                        {SCRIPTURES.map((s) => {
                            const Icon = s.icon;
                            return (
                                <button
                                    key={s.name}
                                    type="button"
                                    onClick={() => handleSelectScripture(s.name)}
                                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 text-left group ${
                                        scripture === s.name
                                        ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-500 shadow-lg shadow-amber-500/10'
                                        : 'bg-white dark:bg-slate-800 border-transparent hover:border-amber-300 dark:hover:border-amber-700 shadow-sm hover:shadow-md'
                                    }`}
                                >
                                    <div className={`p-3 rounded-xl ${scripture === s.name ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 group-hover:text-amber-600 dark:group-hover:text-amber-400'} transition-colors`}>
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <span className={`block font-bold text-lg ${scripture === s.name ? 'text-amber-700 dark:text-amber-400' : 'text-slate-700 dark:text-slate-200 group-hover:text-amber-700 dark:group-hover:text-amber-300'}`}>{s.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Feature Footer Cards */}
      <div className="mt-12 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
         <div className="relative group rounded-3xl p-1 transition-all duration-300 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-b from-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 blur-md"></div>
            <div className="relative h-full flex flex-col items-center text-center p-6 md:p-8 rounded-3xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/5 shadow-sm group-hover:shadow-xl group-hover:bg-white/60 dark:group-hover:bg-slate-800/60 transition-all">
                <div className="w-14 h-14 mb-4 rounded-2xl bg-amber-100 dark:bg-amber-900/30 text-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-sm">🛡️</div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">Private & Secure</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Your journey is personal. All interactions are ephemeral and designed for your privacy.</p>
            </div>
         </div>
         
         <div className="relative group rounded-3xl p-1 transition-all duration-300 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 blur-md"></div>
            <div className="relative h-full flex flex-col items-center text-center p-6 md:p-8 rounded-3xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/5 shadow-sm group-hover:shadow-xl group-hover:bg-white/60 dark:group-hover:bg-slate-800/60 transition-all">
                <div className="w-14 h-14 mb-4 rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-sm">✨</div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">Divine Wisdom</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Powered by AI trained to understand and contextualize sacred scriptures for modern life.</p>
            </div>
         </div>

         <div className="relative group rounded-3xl p-1 transition-all duration-300 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 blur-md"></div>
            <div className="relative h-full flex flex-col items-center text-center p-6 md:p-8 rounded-3xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/5 shadow-sm group-hover:shadow-xl group-hover:bg-white/60 dark:group-hover:bg-slate-800/60 transition-all">
                <div className="w-14 h-14 mb-4 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-sm">🕊️</div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">Inner Peace</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Navigate life's complexities with clarity, compassion, and a renewed sense of purpose.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default HomePage;