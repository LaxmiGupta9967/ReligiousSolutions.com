import React, { useState, useEffect, useMemo } from 'react';
import { GuidanceResult, GuidanceItem } from '../types';
import { SCRIPTURE_ICONS } from '../constants';
import { translations } from '../translations';
import { supabase } from '../lib/supabaseClient';

interface ResultsPageProps {
  results: GuidanceResult[];
  error: string | null;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ results, error }) => {
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down' | null>>({});
  const [playbackState, setPlaybackState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const t = translations.en;

  const fullTextToSpeak = useMemo(() => {
    if (!results || results.length === 0) return '';
    return results.map(result => 
        `${result.question}. ` + 
        result.guidance.map(item => 
            `${item.scripture}. ${item.verse}. ${item.text}. ${t.reflection}. ${item.explanation}`
        ).join(' ')
    ).join(' ');
  }, [results, t]);


  useEffect(() => {
    // Stop speaking when the component unmounts
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const handlePlay = () => {
    if (!('speechSynthesis' in window)) {
        alert("Sorry, your browser doesn't support text-to-speech.");
        return;
    }

    if (playbackState === 'paused') {
        window.speechSynthesis.resume();
        setPlaybackState('playing');
    } else if (playbackState === 'idle') {
        window.speechSynthesis.cancel(); // ensure clean state
        const utterance = new SpeechSynthesisUtterance(fullTextToSpeak);
        utterance.lang = 'en-US';

        utterance.onend = () => {
            setPlaybackState('idle');
        };
        utterance.onerror = (e) => {
            // The 'interrupted' error is expected when speech is cancelled manually.
            // We don't need to log it as a critical error.
            if (e.error !== 'interrupted') {
              console.error('Speech synthesis error:', e);
            }
            setPlaybackState('idle');
        };
        
        window.speechSynthesis.speak(utterance);
        setPlaybackState('playing');
    }
  };

  const handlePause = () => {
      if (playbackState === 'playing') {
          window.speechSynthesis.pause();
          setPlaybackState('paused');
      }
  };

  const handleStop = () => {
      window.speechSynthesis.cancel();
      setPlaybackState('idle');
  };
  
  const handleFeedback = async (
    result: GuidanceResult,
    item: GuidanceItem,
    resultIndex: number,
    itemIndex: number,
    vote: 'up' | 'down'
  ) => {
    const key = `${resultIndex}-${itemIndex}`;
    const currentVote = feedback[key];
    const newVote = currentVote === vote ? null : vote;

    setFeedback(prev => ({
        ...prev,
        [key]: newVote
    }));

    if (newVote) {
      if (!supabase) {
        console.warn("Supabase not configured, skipping feedback submission.");
        return;
      }
      try {
        const { error } = await supabase
          .from('guidance_feedback')
          .insert([{
            result_question: result.question,
            item_scripture: item.scripture,
            item_verse: item.verse,
            item_text: item.text,
            vote: newVote,
          }]);
        
        if (error) {
          console.error("Error saving feedback:", error);
          setFeedback(prev => ({ ...prev, [key]: currentVote })); // Revert on error
        }
      } catch (err) {
        console.error("Exception saving feedback:", err);
        setFeedback(prev => ({ ...prev, [key]: currentVote })); // Revert on error
      }
    }
  };


  if (error) {
    return (
      <div className="text-center text-red-600 dark:text-red-200 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-500/30 p-8 rounded-2xl animate-fade-in shadow-xl backdrop-blur-sm hover:shadow-red-500/10 transition-shadow">
        <h2 className="text-2xl font-bold mb-2 text-red-700 dark:text-red-400">{t.errorTitle}</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center text-slate-400 dark:text-gray-400 animate-fade-in mt-20">
        <h2 className="text-3xl font-bold mb-4 text-slate-300 dark:text-gray-300">{t.noGuidanceTitle}</h2>
        <p className="text-lg text-slate-500 dark:text-gray-500">{t.noGuidanceSubtitle}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in px-2 md:px-0">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 md:mb-10 space-y-4 md:space-y-0">
        <h1 className="text-2xl md:text-4xl font-bold text-center md:text-left text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-200 dark:to-orange-200 drop-shadow-sm">{t.resultsTitle}</h1>
        
        {results.length > 0 && (
            <div className="flex items-center space-x-3 bg-white/50 dark:bg-slate-800/40 backdrop-blur-md p-2 pr-4 rounded-full border border-slate-200 dark:border-white/5 shadow-lg hover:shadow-xl transition-all">
            {playbackState === 'playing' ? (
                <button onClick={handlePause} aria-label={t.pauseGuidance} className="p-3 rounded-full text-white bg-amber-500 hover:bg-amber-600 transition-all shadow-lg hover:shadow-amber-500/30 transform hover:scale-110 active:scale-95">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
                </svg>
                </button>
            ) : (
                <button onClick={handlePlay} aria-label={t.playGuidance} className="p-3 rounded-full text-white bg-green-600 hover:bg-green-700 transition-all shadow-lg hover:shadow-green-600/30 transform hover:scale-110 active:scale-95">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM10 16.5v-9l6 4.5-6-4.5z"/>
                </svg>
                </button>
            )}
             <span className="text-sm font-medium text-slate-600 dark:text-gray-300">{playbackState === 'playing' ? 'Playing...' : 'Listen'}</span>
            
            <button onClick={handleStop} disabled={playbackState === 'idle'} aria-label={t.stopGuidance} className="ml-2 p-2 text-slate-400 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-slate-700/50 rounded-full active:scale-95">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9 9h6v6H9V9z"/>
                </svg>
            </button>
            </div>
        )}
      </div>

      <div className="space-y-8 md:space-y-12">
        {results.map((result, index) => (
          <div key={index} className="relative group/result">
             <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent rounded-3xl -z-10 blur-xl group-hover/result:blur-2xl transition-all duration-500 opacity-50 group-hover/result:opacity-80"></div>
            <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-5 md:p-8 shadow-2xl transition-all duration-300 hover:shadow-amber-500/10 hover:border-amber-500/20">
              <h2 className="text-xl md:text-3xl font-bold text-amber-700 dark:text-amber-200 mb-6 md:mb-8 text-center leading-tight">{result.question}</h2>
              <div className="space-y-6 md:space-y-8">
                {result.guidance.map((item, itemIndex) => {
                    const IconComponent = SCRIPTURE_ICONS[item.scripture];
                    const feedbackKey = `${index}-${itemIndex}`;
                    
                    return (
                        <div key={itemIndex} className="group relative bg-slate-50/50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-white/5 p-5 md:p-8 transition-all duration-500 hover:bg-white dark:hover:bg-slate-800/80 hover:border-amber-500/30 hover:shadow-2xl hover:shadow-amber-900/10 dark:hover:shadow-amber-900/20 hover:-translate-y-1">
                             <div className="flex items-center mb-4 md:mb-6">
                                <div className="p-2 md:p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-white/10 shadow-inner group-hover:border-amber-500/50 group-hover:shadow-amber-500/20 transition-all duration-300 group-hover:scale-110 flex-shrink-0">
                                  {IconComponent && <IconComponent className="h-6 w-6 md:h-8 md:w-8 text-amber-600 dark:text-amber-400" />}
                                </div>
                                <div className="ml-3 md:ml-4">
                                    <h3 className="text-lg md:text-xl font-bold text-amber-700 dark:text-amber-400 tracking-wide group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">{item.scripture}</h3>
                                    <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-gray-400 tracking-wider uppercase group-hover:text-slate-700 dark:group-hover:text-gray-300 transition-colors">{item.verse}</p>
                                </div>
                            </div>
                            
                            <div className="relative pl-4 md:pl-6 mb-4 md:mb-6">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-500 to-transparent rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <blockquote className="italic text-lg md:text-xl text-slate-800 dark:text-gray-200 font-serif leading-relaxed">
                                    "{item.text}"
                                </blockquote>
                            </div>
                            
                            <div className="bg-amber-50 dark:bg-amber-500/5 rounded-xl p-4 md:p-6 border border-amber-100 dark:border-amber-500/10 group-hover:bg-amber-100/50 dark:group-hover:bg-amber-500/10 transition-colors">
                                <p className="text-slate-700 dark:text-gray-300 leading-relaxed text-base md:text-lg">
                                    <span className="font-bold text-amber-600 dark:text-amber-300 uppercase text-xs tracking-widest block mb-2">{t.reflection}</span>
                                    {item.explanation}
                                </p>
                            </div>

                            <div className="mt-4 md:mt-6 pt-4 border-t border-slate-200 dark:border-white/5 flex flex-wrap justify-between items-center opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                                <p className="text-xs text-slate-400 dark:text-gray-500 mr-2">{t.feedbackPrompt}</p>
                                <div className="flex items-center space-x-2">
                                    {feedback[feedbackKey] && (
                                        <span className="text-xs text-amber-600 dark:text-amber-400 font-medium animate-fade-in mr-2">{t.feedbackThanks}</span>
                                    )}
                                    <button
                                        onClick={() => handleFeedback(result, item, index, itemIndex, 'up')}
                                        className={`p-2 rounded-full transition-all duration-200 active:scale-90 ${feedback[feedbackKey] === 'up' ? 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 scale-125 shadow-md' : 'text-slate-400 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-green-600 dark:hover:text-green-400 hover:scale-125'}`}
                                        aria-label="Helpful"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => handleFeedback(result, item, index, itemIndex, 'down')}
                                        className={`p-2 rounded-full transition-all duration-200 active:scale-90 ${feedback[feedbackKey] === 'down' ? 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 scale-125 shadow-md' : 'text-slate-400 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-red-600 dark:hover:text-red-400 hover:scale-125'}`}
                                        aria-label="Not helpful"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79-.44-1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsPage;