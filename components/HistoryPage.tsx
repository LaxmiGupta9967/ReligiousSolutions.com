import React from 'react';
import { HistoryEntry } from '../types';
import { translations } from '../translations';

interface HistoryPageProps {
  history: HistoryEntry[];
  onViewItem: (item: HistoryEntry) => void;
}

const HistoryPage: React.FC<HistoryPageProps> = ({ history, onViewItem }) => {
  const t = translations.en;

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-300 dark:to-orange-400 mb-12 drop-shadow-sm">
        {t.historyTitle}
      </h1>
      
      {history.length === 0 ? (
        <div className="text-center text-slate-500 dark:text-gray-400 bg-white/60 dark:bg-slate-800/40 backdrop-blur-md p-12 rounded-3xl border border-slate-200 dark:border-white/5 shadow-xl transition-colors duration-300">
            <div className="mb-6 opacity-50">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto text-slate-400 dark:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
          <p className="text-xl">{t.historyEmptyState}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {history.map((item, index) => (
            <div 
                key={item.id} 
                className="group bg-white/70 dark:bg-slate-800/40 backdrop-blur-lg p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-white/5 hover:border-amber-500/50 hover:bg-white dark:hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-amber-500/20 dark:hover:shadow-amber-900/30 hover:ring-1 hover:ring-amber-500/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer"
                onClick={() => onViewItem(item)}
                style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                    <span className="px-3 py-1 text-xs font-bold bg-slate-100 dark:bg-slate-700/50 text-amber-600 dark:text-amber-400 rounded-full border border-slate-200 dark:border-white/5 uppercase tracking-wider group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 transition-colors">
                        {item.scripture}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-gray-500 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
                <p className="text-lg md:text-xl text-slate-800 dark:text-gray-200 font-medium truncate group-hover:text-amber-700 dark:group-hover:text-amber-200 transition-colors">
                    "{item.problem}"
                </p>
              </div>
              <div className="flex-shrink-0">
                  <button
                    onClick={(e) => { e.stopPropagation(); onViewItem(item); }}
                    className="bg-slate-100 dark:bg-slate-700/50 hover:bg-amber-500 hover:text-white dark:hover:text-slate-900 text-amber-600 dark:text-amber-400 font-semibold py-2 px-6 rounded-full transition-all duration-300 border border-slate-200 dark:border-white/5 hover:border-transparent hover:shadow-lg hover:shadow-amber-500/20 flex items-center space-x-2 group-hover:bg-amber-500/10 group-hover:text-amber-600 dark:group-hover:text-amber-400 group-hover:border-amber-500/30 active:scale-95"
                >
                    <span>{t.historyViewButton}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;