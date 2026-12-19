import React, { useState, useMemo } from 'react';
import { AppSettings, Rank, UserProfile } from '../types';

interface GlobalLeaderboardViewProps {
  settings: AppSettings;
  onBack: () => void;
  onViewProfile: (username: string) => void;
}

type LBTab = 'STARS' | 'DIAMONDS' | 'CREATOR' | 'DEMON';

const GlobalLeaderboardView: React.FC<GlobalLeaderboardViewProps> = ({ settings, onBack, onViewProfile }) => {
  const [activeTab, setActiveTab] = useState<LBTab>('STARS');
  const [search, setSearch] = useState('');

  const leaderboardData = useMemo(() => {
    const players = [
      { username: '[BOT] ROBTOP', stars: 999999, diamonds: 150000, cp: 9999, listPoints: 25000, verified: true, role: 'SYSTEM' },
      { username: '[BOT] VIPRIN', stars: 125000, diamonds: 42000, cp: 145, listPoints: 12000, verified: true, role: 'ELITE' },
      { username: '[BOT] GUITAR', stars: 85000, diamonds: 31000, cp: 12, listPoints: 8500, verified: true, role: 'ELITE' },
      { username: '[BOT] RIOT', stars: 45000, diamonds: 22000, cp: 5, listPoints: 15000, verified: true, role: 'LEGEND' },
      { username: '[BOT] TRUSTA', stars: 32000, diamonds: 18000, cp: 8, listPoints: 14200, verified: true, role: 'PRO' },
      { username: '[BOT] DOGGIE', stars: 55000, diamonds: 25000, cp: 15, listPoints: 18500, verified: true, role: 'PRO' },
      { username: '[BOT] EVW', stars: 42000, diamonds: 15000, cp: 1, listPoints: 4200, verified: true, role: 'CREATOR' },
      { 
        username: settings.user.username, 
        stars: settings.user.stars, 
        diamonds: settings.user.diamonds, 
        cp: settings.user.creatorPoints, 
        listPoints: settings.user.listPoints, 
        verified: settings.user.isVerified,
        role: 'PLAYER' 
      }
    ];

    let sorted = [...players];
    switch(activeTab) {
        case 'DIAMONDS': sorted.sort((a,b) => b.diamonds - a.diamonds); break;
        case 'CREATOR': sorted.sort((a,b) => b.cp - a.cp); break;
        case 'DEMON': sorted.sort((a,b) => b.listPoints - a.listPoints); break;
        default: sorted.sort((a,b) => b.stars - a.stars); break;
    }

    if (search.trim()) {
      sorted = sorted.filter(p => p.username.toLowerCase().includes(search.toLowerCase()));
    }

    return sorted;
  }, [activeTab, settings.user, search]);

  const getMetric = (p: any) => {
    if (activeTab === 'DIAMONDS') return { val: p.diamonds, icon: '💠' };
    if (activeTab === 'CREATOR') return { val: p.cp, icon: '🛠️' };
    if (activeTab === 'DEMON') return { val: p.listPoints, icon: '🥇' };
    return { val: p.stars, icon: '⭐' };
  };

  return (
    <div className="w-full h-full bg-[#050505] flex flex-col p-3 sm:p-6 lg:p-10 overflow-hidden relative font-['Orbitron']">
      <div className="w-full max-w-6xl mx-auto flex flex-col h-full animate-in fade-in duration-500">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 shrink-0 gap-4 sm:gap-6">
          <div className="flex items-center gap-4 sm:gap-6 self-start sm:self-center w-full sm:w-auto">
            <button onClick={onBack} className="p-3 sm:p-4 bg-zinc-900 border border-white/10 rounded-2xl text-white hover:bg-zinc-800 transition-all active:scale-95">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <h2 className="text-xl sm:text-4xl lg:text-5xl font-black italic uppercase tracking-tighter text-white">GLOBAL <span className="text-amber-500 text-glow-amber">RANKINGS</span></h2>
          </div>
          <div className="flex items-center gap-4 bg-zinc-900/60 p-2 rounded-2xl border border-white/10 w-full sm:max-w-xs">
             <input value={search} onChange={e => setSearch(e.target.value)} placeholder="SEARCH PLAYER..." className="bg-transparent border-none outline-none text-white text-[10px] font-black uppercase tracking-widest w-full px-3" />
             <div className="p-2 bg-amber-500 rounded-xl text-black shrink-0"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-zinc-900/50 p-1 rounded-2xl border border-white/5 mb-6 shrink-0 overflow-x-auto no-scrollbar">
           {(['STARS', 'DIAMONDS', 'CREATOR', 'DEMON'] as LBTab[]).map(tab => (
             <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 px-4 sm:px-8 py-3 rounded-xl text-[8px] sm:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}>{tab === 'DEMON' ? 'LIST POINTS' : tab}</button>
           ))}
        </div>

        {/* Content - Desktop Table / Mobile List */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
           <div className="bg-zinc-900/40 rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl relative">
              
              {/* Desktop Header */}
              <div className="hidden lg:grid grid-cols-[120px_1fr_200px] border-b border-white/10 bg-black/40">
                 <div className="px-10 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Rank</div>
                 <div className="px-10 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Identity</div>
                 <div className="px-10 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-right">Metric Value</div>
              </div>

              {/* Player Entries */}
              <div className="flex flex-col">
                {leaderboardData.map((player, idx) => {
                   const metric = getMetric(player);
                   const isMe = player.username === settings.user.username;
                   return (
                      <div 
                        key={player.username} 
                        onClick={() => onViewProfile(player.username)} 
                        className={`group flex flex-col lg:grid lg:grid-cols-[120px_1fr_200px] border-b border-white/5 hover:bg-white/5 transition-all cursor-pointer p-4 sm:p-6 lg:p-0 ${isMe ? 'bg-amber-500/10' : ''}`}
                      >
                         {/* Mobile Info / Desktop Column 1 */}
                         <div className="flex lg:px-10 lg:py-8 items-center justify-between lg:justify-start mb-3 lg:mb-0">
                            <div className={`text-3xl lg:text-4xl font-black italic tracking-tighter transition-transform group-hover:scale-110 ${idx < 3 ? (idx === 0 ? 'text-yellow-400' : idx === 1 ? 'text-zinc-300' : 'text-orange-400') : 'text-zinc-600'}`}>
                              #{idx + 1}
                            </div>
                            <div className="lg:hidden flex items-center gap-2">
                               <span className="text-lg font-black text-white italic">{metric.val.toLocaleString()}</span>
                               <span className="text-base">{metric.icon}</span>
                            </div>
                         </div>

                         {/* Identity Info */}
                         <div className="lg:px-10 lg:py-8">
                            <div className="flex items-center gap-4 sm:gap-6">
                               <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-2xl relative shrink-0 ${isMe ? 'bg-amber-500 text-black' : player.username.includes('[BOT]') ? 'bg-red-500/20 text-red-500' : 'bg-zinc-800 text-zinc-500'}`}>
                                  {player.username.includes('[BOT]') ? '🤖' : isMe ? '⭐' : '👤'}
                                  {player.verified && <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cyan-500 flex items-center justify-center border-2 border-zinc-900 shadow-lg"><svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4"><path d="M20 6L9 17l-5-5"/></svg></div>}
                               </div>
                               <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                     <span className={`font-black uppercase tracking-tight text-base sm:text-xl truncate ${isMe ? 'text-amber-400' : player.username.includes('[BOT]') ? 'text-red-400' : 'text-white'}`}>{player.username}</span>
                                  </div>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className={`text-[6px] sm:text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest border ${isMe ? 'border-amber-500/30 text-amber-500' : player.username.includes('[BOT]') ? 'border-red-900/40 text-red-600' : 'border-zinc-800 text-zinc-500'}`}>
                                      {player.role}
                                    </span>
                                  </div>
                               </div>
                            </div>
                         </div>

                         {/* Desktop Right Column */}
                         <div className="hidden lg:flex px-10 py-8 text-right flex-col items-end justify-center">
                            <div className="flex items-center gap-2">
                               <span className="text-2xl lg:text-3xl font-black text-white italic drop-shadow-lg">{metric.val.toLocaleString()}</span>
                               <span className="text-xl">{metric.icon}</span>
                            </div>
                            <span className="text-[7px] font-bold text-zinc-600 uppercase tracking-[0.3em] mt-1">{player.username.includes('[BOT]') ? 'AUTOMATED NODE' : 'Verified Node Standings'}</span>
                         </div>
                      </div>
                   );
                })}
              </div>

              {leaderboardData.length === 0 && (
                <div className="py-24 text-center opacity-20">
                   <div className="text-5xl mb-4">🚫</div>
                   <p className="text-xl font-black uppercase tracking-widest">No Matches</p>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalLeaderboardView;