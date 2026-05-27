import React, { useEffect, useState } from 'react';
import { fetchTopScorers } from '../lib/firebase';
import { QuizScore } from '../types';
import { Trophy, Award, Clock, RefreshCw, Star, Shield, Database } from 'lucide-react';

interface LeaderboardProps {
  currentSubject?: string;
  onRefreshTriggered?: boolean;
}

export default function Leaderboard({ currentSubject = 'all', onRefreshTriggered }: LeaderboardProps) {
  const [scores, setScores] = useState<QuizScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [subjectFilter, setSubjectFilter] = useState<string>(currentSubject);
  const [activeTab, setActiveTab] = useState<'class_list' | 'all'>('all');

  // Trigger load when subject filter or refresh state is updated
  useEffect(() => {
    async function loadLeaderboard() {
      setLoading(true);
      try {
        const topTen = await fetchTopScorers(subjectFilter);
        setScores(topTen);
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
      } finally {
        setLoading(false);
      }
    }
    loadLeaderboard();
  }, [subjectFilter, onRefreshTriggered]);

  // Handle updates if parent updates subject
  useEffect(() => {
    setSubjectFilter(currentSubject);
  }, [currentSubject]);

  return (
    <div className="bg-white rounded-2xl border border-slate-150 p-4 shadow-sm w-full space-y-4">
      {/* Title block with live indicators */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-800 tracking-tight flex items-center gap-1.5">
              राज्य स्तरीय स्टैंडिंग्स <span className="text-[9px] bg-red-100 text-red-700 px-1.5 py-0.2 rounded font-mono font-bold uppercase animate-pulse">Top 10 Only</span>
            </h3>
            <p className="text-[9px] text-slate-400">Real-time toppers from Bihar Board Center</p>
          </div>
        </div>

        {/* Refresh button */}
        <button
          onClick={async () => {
            setLoading(true);
            const topTen = await fetchTopScorers(subjectFilter);
            setScores(topTen);
            setLoading(false);
          }}
          disabled={loading}
          className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 dark:hover:bg-slate-205 transition-colors cursor-pointer text-slate-505"
          title="Refresh Scores"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-blue-500' : 'text-slate-400'}`} />
        </button>
      </div>

      {/* Dynamic subject tab selectors */}
      <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-1 border-b border-slate-100 text-[10px]">
        {[
          { key: 'all', label: 'सभी विषय (All)' },
          { key: 'Science', label: 'विज्ञान (Sci)' },
          { key: 'Math', label: 'गणित (Math)' },
          { key: 'Chemistry', label: 'रसायन (Chem)' },
          { key: 'Social Science', label: 'S. Sci' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setSubjectFilter(tab.key)}
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-semibold cursor-pointer ${
              subjectFilter.toLowerCase() === tab.key.toLowerCase()
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Standings list container */}
      <div className="relative min-h-[220px]">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2 py-8 bg-white/70">
            <RefreshCw className="w-6 h-6 text-blue-600 animate-spin" />
            <p className="text-[10px] text-slate-450 font-bold tracking-widest uppercase">Fetching Firestore...</p>
          </div>
        ) : scores.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center text-slate-400 space-y-1 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <span className="text-2xl">📋</span>
            <p className="text-xs font-bold text-slate-500">कोई परीक्षण परिणाम नहीं है</p>
            <p className="text-[9px] text-slate-400">Be the first to finish this quiz and score!</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {scores.map((record, index) => {
              const isFirst = index === 0;
              const isSecond = index === 1;
              const isThird = index === 2;

              return (
                <div
                  key={record.id}
                  className={`p-2.5 rounded-xl border flex items-center justify-between transition-all duration-250 ${
                    isFirst 
                      ? 'bg-gradient-to-r from-amber-50 to-yellow-50/40 border-amber-200 shadow-xs' 
                      : isSecond 
                      ? 'bg-slate-50 border-slate-200/80'
                      : isThird
                      ? 'bg-orange-50/20 border-orange-150'
                      : 'bg-white border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Rank Badge Indicator */}
                    <div className="flex-shrink-0">
                      {isFirst ? (
                        <div className="w-6 h-6 rounded-full bg-amber-400 text-black flex items-center justify-center font-black text-[11px] shadow-sm animate-bounce" style={{ animationDuration: '3s' }}>
                          👑
                        </div>
                      ) : isSecond ? (
                        <div className="w-6 h-6 rounded-full bg-slate-300 text-slate-800 flex items-center justify-center font-black text-xs">
                          🥈
                        </div>
                      ) : isThird ? (
                        <div className="w-6 h-6 rounded-full bg-orange-400/35 text-amber-900 flex items-center justify-center font-black text-xs">
                          🥉
                        </div>
                      ) : (
                        <div className="w-6 h-6 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center font-bold text-[10px]">
                          {index + 1}
                        </div>
                      )}
                    </div>

                    {/* Student Identity details */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-extrabold text-slate-800 truncate max-w-[150px]">
                          {record.studentName}
                        </span>
                        {isFirst && (
                          <span className="text-[7px] bg-red-500 text-white font-black px-1 py-0.2 rounded uppercase tracking-wider scale-90">Topper</span>
                        )}
                        <span className="text-[7px] bg-blue-50 text-blue-700 px-1 py-0.2 rounded font-sans scale-90">
                          {record.subject}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5 text-[9px] text-slate-400 font-medium">
                        <span>📱 +91 {record.phone.slice(0, 3)}****{record.phone.slice(-3)}</span>
                        <span>•</span>
                        <span>{record.dateStr}</span>
                      </div>
                    </div>
                  </div>

                  {/* Performance metrics inside badge */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                      <div className="text-xs font-black text-purple-700 font-mono">
                        {record.score}/{record.totalQuestions}
                      </div>
                      <div className="text-[8px] text-slate-400 flex items-center gap-0.5 justify-end font-mono">
                        <Clock className="w-2.5 h-2.5 text-slate-400" />
                        <span>{record.timeSpentStr}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Database sync footer metadata */}
      <div className={`p-2 rounded-xl text-[9px] flex items-center justify-between border ${scores.length > 0 ? 'bg-slate-50 border-slate-100' : 'bg-transparent border-transparent'}`}>
        <div className="flex items-center gap-1.5 text-slate-450 font-semibold uppercase tracking-wider">
          <Database className="w-3.5 h-3.5 text-blue-600" />
          <span>Firestore Collection Schema</span>
        </div>
        <div className="text-slate-500 font-bold bg-white px-2 py-0.5 rounded border border-slate-100">
          /leaderboard ({scores.length} entries shown)
        </div>
      </div>
    </div>
  );
}
