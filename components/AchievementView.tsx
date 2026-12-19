
import React, { useState, useMemo } from 'react';
import { AppSettings } from '../types';
import { ACHIEVEMENTS } from '../constants';

interface AchievementViewProps {
  settings: AppSettings;
  onUpdate: (s: AppSettings) => void;
  onBack: () => void;
}

const TIER_COLORS: Record<string, string> = {
  BRONZE: 'text-[#cd7f32] border-[#cd7f32]',
  SILVER: 'text-[#c0c0c0] border-[#c0c0c0]',
  GOLD: 'text-[#ffd700] border-[#ffd700]',
  PLATINUM: 'text-[#e5e4e2] border-[#e5e4e2]',
  DIAMOND: 'text-[#b9f2ff] border-[#b9f2ff]',
  MASTER: 'text-[#ff00ff] border-[#ff00ff]',
  GRANDMASTER: 'text-[#ff4444] border-[#ff4444]',
};

const SUBTITLES = [
  "Global Mastery Tracking",
  "The Grind Never Stops",
  "Striving for Perfection",
  "Your Journey, Quantified",
  "Proof of Your Greatness",
  "The Hall of Elites",
  "Ascension in Progress",
  "Legacy of the Dash",
  "Beyond the 100%",
  "Apex Performance Stats",
  "Rhythm and Reflexes",
  "Mastering the Impossible",
  "Elite Ranking Protocols",
  "The Path of the Pro"
];

const AchievementView: React.FC<AchievementViewProps> = ({ settings, onUpdate, onBack }) => {
  const [filter, setFilter] = useState<'ALL' | 'REAL' | 'COMPLETED' | 'LOCKED' | 'SECRET' | 'EXPERIMENTAL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showInfo, setShowInfo] = useState(false);

  const stats = settings.stats;
  
  const randomSubtitle = useMemo(() => {
    return SUBTITLES[Math.floor(Math.random() * SUBTITLES.length)];
  }, [filter]);

  const unlockedIds = useMemo(() => {
    if (settings.achievementsBypass) {
        return ACHIEVEMENTS.map(a => a.id);
    }
    return settings.unlockedAchievements;
  }, [settings.unlockedAchievements, settings.achievementsBypass]);

  const totalXP = useMemo(() => {
    return ACHIEVEMENTS.reduce((acc, ach) => unlockedIds.includes(ach.id) ? acc + (ach.xp || 0) : acc, 0);
  }, [unlockedIds]);

  const achievementLevel = Math.floor(totalXP / 100) + 1;
  const levelProgress = totalXP % 100;

  const getProgress = (id: string) => {
    if (unlockedIds.includes(id) || settings.achievementsBypass) return 1;
    switch (id) {
      case 'ach-1': return Math.min(1, stats.levelsCompleted / 1);
      case 'ach-2': return Math.min(1, stats.totalJumps / 100);
      case 'ach-3': return Math.min(1, stats.totalDeaths / 50);
      // New attempt-based progress calculation
      case 'ach-att-100': return Math.min(1, stats.totalDeaths / 100);
      case 'ach-att-500': return Math.min(1, stats.totalDeaths / 500);
      case 'ach-att-1000': return Math.min(1, stats.totalDeaths / 1000);
      case 'ach-att-5000': return Math.min(1, stats.totalDeaths / 5000);
      case 'ach-att-10000': return Math.min(1, stats.totalDeaths / 10000);
      
      case 'ach-5': return Math.min(1, stats.orbsSpent / 1000);
      case 'ach-6': return Math.min(1, stats.levelsCompleted / 10);
      case 'ach-secret-2': return Math.min(1, (stats.logoClicks || 0) / 10);
      case 'ach-secret-logo-22': return Math.min(1, (stats.logoClicks || 0) / 22);
      case 'ach-secret-logo-1000': return Math.min(1, (stats.logoClicks || 0) / 1000);
      case 'ach-secret-7': return stats.totalDeaths >= 69 ? 1 : stats.totalDeaths / 69;
      case 'ach-secret-tuff-67': return stats.totalDeaths >= 67 ? 1 : stats.totalDeaths / 67;
      case 'ach-secret-money': return Math.min(1, settings.manaOrbs / 999999);
      case 'ach-real-rated': return settings.user.creatorPoints > 0 ? 1 : 0;
      case 'ach-real-cp10': return Math.min(1, settings.user.creatorPoints / 10);
      case 'ach-real-social': return Math.min(1, (settings.user.followerCount || 0) / 100);
      case 'ach-real-top100': return settings.user.rankedPoints > 15000 ? 1 : Math.min(1, settings.user.rankedPoints / 15000);
      case 'ach-real-tourney': return 0; 
      case 'ach-real-extreme': return 0;
      case 'ach-real-epic': return settings.user.creatorPoints >= 3 ? 1 : 0;
      default: return unlockedIds.includes(id) ? 1 : 0;
    }
  };

  const filteredAchievements = useMemo(() => {
    return ACHIEVEMENTS.filter(ach => {
      const isUnlocked = unlockedIds.includes(ach.id);
      
      // Category filter logic
      let matchesCategory = true;
      if (filter === 'REAL') matchesCategory = ach.category === 'REAL';
      else if (filter === 'COMPLETED') matchesCategory = isUnlocked && !ach.isSecret;
      else if (filter === 'LOCKED') matchesCategory = !isUnlocked && !ach.isSecret;
      else if (filter === 'SECRET') matchesCategory = ach.isSecret && ach.category !== 'EXPERIMENTAL';
      else if (filter === 'EXPERIMENTAL') matchesCategory = ach.category === 'EXPERIMENTAL';
      else matchesCategory = !ach.isSecret || isUnlocked;

      if (!matchesCategory) return false;

      // Search filter logic
      if (searchQuery.trim() === '') return true;
      const q = searchQuery.toLowerCase();
      if (ach.isSecret && !isUnlocked) return false;
      
      return ach.title.toLowerCase().includes(q) || ach.description.toLowerCase().includes(q);
    });
  }, [filter, unlockedIds, searchQuery]);

  const isExperimentalView = filter === 'EXPERIMENTAL';
  const isRealView = filter === 'REAL';

  const getHeaderPrefix = () => {
    if (isExperimentalView) return "HACKER'S";
    if (isRealView) return "REAL";
    if (settings.fameOfHallActive) return "FAME OF";
    return "HALL OF";
  };

  const getHeaderSpan = () => {
    if (isExperimentalView) return "DEN";
    if (isRealView) return "ACHIEVEMENTS";
    if (settings.fameOfHallActive) return "HALL";
    return "FAME";
  };

  return (
    <div className={`w-full h-full bg-zinc-950 flex flex-col items-center p-6 sm:p-10 overflow-y-auto transition-colors duration-500 relative ${isExperimentalView ? 'bg-[#080000]' : isRealView ? 'bg-[#000805]' : 'bg-zinc-950'}`}>
      
      {isExperimentalView && (
        <>
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes glitch-skew { 0% { transform: skew(0deg); } 20% { transform: skew(-15deg); } 21% { transform: skew(15deg); } 25% { transform: skew(0deg); } 100% { transform: skew(0deg); } }
            @keyframes scanline { 0% { top: -100%; } 100% { top: 100%; } }
            @keyframes rgb-split { 0% { text-shadow: 3px 0 0 #ff0000, -3px 0 0 #00ffff; } 25% { text-shadow: -3px 0 0 #ff0000, 3px 0 0 #00ffff; } 50% { text-shadow: 3px 0 0 #ff0000, -3px 0 0 #00ffff; } 100% { text-shadow: -3px 0 0 #ff0000, 3px 0 0 #00ffff; } }
            @keyframes jitter { 0% { transform: translate(0,0); } 10% { transform: translate(-3px, 1px); } 20% { transform: translate(3px, -1px); } 30% { transform: translate(-1px, 3px); } 100% { transform: translate(0,0); } }
            @keyframes flicker-red { 0% { border-color: rgba(220, 38, 38, 0.4); } 5% { border-color: rgba(255, 255, 255, 0.8); } 10% { border-color: rgba(220, 38, 38, 0.4); } }
            .hacker-bg { background-image: repeating-linear-gradient(0deg, rgba(0,0,0,0.2) 0px, rgba(0,0,0,0.2) 1px, transparent 1px, transparent 2px); background-size: 100% 3px; }
          `}} />
          <div className="absolute inset-0 pointer-events-none z-[100] overflow-hidden opacity-40">
            <div className="absolute inset-0 hacker-bg" />
          </div>
        </>
      )}

      <div className="w-full max-w-5xl space-y-8 animate-in fade-in duration-500 relative z-10">
        
        {/* Top Navigation & Level */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-6">
              <div className="flex gap-4">
                <button onClick={onBack} className={`p-4 bg-zinc-900 rounded-[1.5rem] border border-white/10 text-white transition-all active:scale-95 group ${isExperimentalView ? 'hover:bg-red-950 hover:border-red-500/50 animate-[glitch-skew_2.5s_infinite]' : isRealView ? 'hover:bg-emerald-950 hover:border-emerald-500/50' : 'hover:bg-zinc-800'}`}>
                  <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor" className="group-hover:-translate-x-1 transition-transform"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
                </button>
                <button onClick={() => setShowInfo(true)} className={`p-4 bg-purple-500/10 hover:bg-purple-500/20 rounded-[1.5rem] border border-purple-500/30 text-purple-400 transition-all active:scale-90 ${isExperimentalView ? 'hover:bg-red-900/20 border-red-900/40 text-red-500' : ''}`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                </button>
              </div>
              <div>
                <h2 className={`text-4xl font-black italic uppercase tracking-tighter ${isExperimentalView ? 'text-white animate-[rgb-split_0.15s_infinite]' : 'text-white'}`}>
                   {getHeaderPrefix()} <span className={isExperimentalView ? 'text-red-600' : isRealView ? 'text-emerald-500' : 'text-purple-500'}>{getHeaderSpan()}</span>
                </h2>
                <p className={`text-[10px] font-black uppercase tracking-[0.3em] ${isExperimentalView ? 'text-red-500 animate-pulse' : isRealView ? 'text-emerald-500' : 'text-zinc-500'}`}>{randomSubtitle}</p>
              </div>
           </div>

           <div className={`bg-zinc-900/60 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 flex items-center gap-6 min-w-[300px] shadow-2xl relative overflow-hidden group transition-all ${isExperimentalView ? 'border-red-500/20' : isRealView ? 'border-emerald-500/20' : ''}`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white relative z-10 transition-colors ${isExperimentalView ? 'bg-red-600' : isRealView ? 'bg-emerald-600' : 'bg-purple-600'}`}>
                 {achievementLevel}
              </div>
              <div className="flex-1 space-y-2 relative z-10">
                 <div className="flex justify-between items-end">
                    <span className={`text-[9px] font-black uppercase tracking-widest ${isExperimentalView ? 'text-red-400' : isRealView ? 'text-emerald-400' : 'text-purple-400'}`}>Level {achievementLevel}</span>
                    <span className="text-[8px] font-bold text-zinc-600 uppercase">{totalXP} XP</span>
                 </div>
                 <div className="h-2 bg-black rounded-full overflow-hidden border border-white/5">
                    <div className={`h-full transition-all duration-500 ${isExperimentalView ? 'bg-red-600' : isRealView ? 'bg-emerald-500' : 'bg-gradient-to-r from-purple-600 to-fuchsia-400'}`} style={{ width: `${levelProgress}%` }} />
                 </div>
              </div>
           </div>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4">
           <div className={`flex flex-col sm:flex-row gap-4 w-full p-2 rounded-[2rem] border transition-all ${isExperimentalView ? 'bg-red-950/20 border-red-500/20' : isRealView ? 'bg-emerald-950/20 border-emerald-500/20' : 'bg-zinc-900/60 border-white/5'}`}>
              <div className="relative flex-1">
                 <svg className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                 <input 
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search achievements..."
                    className={`w-full bg-black/40 border border-white/5 rounded-2xl pl-14 pr-6 py-4 text-xs font-black text-white uppercase tracking-widest outline-none transition-all placeholder:text-zinc-700 ${isRealView ? 'focus:border-emerald-500/50' : 'focus:border-purple-500/50'}`}
                 />
              </div>
              <div className="flex gap-1 overflow-x-auto no-scrollbar">
                 {(['ALL', 'REAL', 'COMPLETED', 'LOCKED', 'SECRET', 'EXPERIMENTAL'] as const).map(f => (
                  <button 
                    key={f} 
                    onClick={() => setFilter(f)} 
                    className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === f ? (f === 'EXPERIMENTAL' ? 'bg-red-600 text-white' : f === 'REAL' ? 'bg-emerald-600 text-white' : 'bg-purple-600 text-white shadow-lg') : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    {f === 'REAL' ? 'REAL ACHIEVEMENTS' : f}
                  </button>
                 ))}
              </div>
           </div>
        </div>

        {/* Achievement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
           {filteredAchievements.length > 0 ? filteredAchievements.map(ach => {
              const unlocked = unlockedIds.includes(ach.id);
              const progress = getProgress(ach.id);
              const tierClass = TIER_COLORS[ach.tier as string] || '';
              const isCheat = ach.category === 'EXPERIMENTAL';
              const isReal = ach.category === 'REAL';

              return (
                <div 
                  key={ach.id}
                  className={`group relative border-2 p-6 rounded-[2.5rem] flex items-center gap-6 transition-all duration-500 overflow-hidden ${unlocked ? (isExperimentalView ? `bg-red-950/20 border-red-500/40` : isReal ? `bg-emerald-950/20 border-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.1)]` : 'bg-zinc-900/40 border-purple-500/30') : 'bg-zinc-900/40 border-white/5 opacity-60 grayscale'}`}
                >
                   <div className={`w-20 h-20 rounded-3xl border-4 flex items-center justify-center shrink-0 transition-transform duration-700 ${unlocked ? 'bg-zinc-800 scale-110 shadow-lg' : 'bg-black border-zinc-900'} ${tierClass.split(' ')[1]}`}>
                      {ach.isSecret && !unlocked ? (
                         <span className={`text-2xl font-black ${isExperimentalView ? 'text-red-900' : isRealView ? 'text-emerald-900' : 'text-zinc-800'}`}>?</span>
                      ) : (
                         <div className="text-3xl">{isCheat ? '💾' : isReal ? '💎' : '🏅'}</div>
                      )}
                   </div>

                   <div className="flex-1 min-w-0 space-y-3">
                      <div className="flex justify-between items-start">
                         <div className="min-w-0">
                            <h4 className={`text-xl font-black uppercase truncate tracking-tight ${unlocked ? 'text-white' : 'text-zinc-500'}`}>
                               {ach.isSecret && !unlocked ? 'HIDDEN ARCHIVE' : ach.title}
                            </h4>
                            <p className={`text-[10px] font-bold uppercase tracking-tight ${unlocked ? (isExperimentalView ? 'text-red-400/80' : isReal ? 'text-emerald-400/80' : 'text-zinc-600') : 'text-zinc-700'}`}>
                               {ach.isSecret && !unlocked ? 'Keep playing to discover this secret...' : ach.description}
                            </p>
                         </div>
                      </div>

                      <div className="space-y-1">
                         <div className={`flex justify-between text-[7px] font-black uppercase tracking-widest ${isExperimentalView ? 'text-red-900' : isReal ? 'text-emerald-900' : 'text-zinc-700'}`}>
                            <span className={tierClass.split(' ')[0]}>{ach.tier} TIER</span>
                            <span>{Math.floor(progress * 100)}%</span>
                         </div>
                         <div className={`h-1.5 bg-black rounded-full overflow-hidden border ${isExperimentalView ? 'border-red-500/20' : isReal ? 'border-emerald-500/20' : 'border-white/5'}`}>
                            <div 
                              className={`h-full transition-all duration-1000 ${unlocked ? (isExperimentalView ? `bg-red-600` : isReal ? `bg-emerald-500` : `bg-purple-500`) : `bg-zinc-800`}`} 
                              style={{ width: `${progress * 100}%` }} 
                            />
                         </div>
                      </div>
                   </div>

                   <div className={`shrink-0 text-center space-y-1 min-w-[70px] ${isExperimentalView ? 'animate-[glitch-skew_4s_infinite]' : ''}`}>
                      <div className="text-[8px] font-black text-zinc-500 uppercase tracking-tighter">Reward</div>
                      <div className={`text-lg font-black italic tracking-tighter ${unlocked ? (isExperimentalView ? 'text-red-400' : isReal ? 'text-emerald-400' : 'text-cyan-400') : 'text-zinc-700'}`}>+{ach.reward}</div>
                   </div>
                </div>
              );
           }) : (
             <div className="col-span-full py-20 flex flex-col items-center justify-center opacity-20 text-center">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-6"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/></svg>
                <p className="text-xl font-black uppercase tracking-[0.2em]">No trophies found</p>
                <p className="text-[10px] font-bold uppercase mt-2">Try clearing your search query</p>
             </div>
           )}
        </div>

      </div>

      {/* Info Modal */}
      {showInfo && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className={`bg-zinc-900 w-full max-w-2xl border-2 border-white/10 rounded-[3rem] p-10 flex flex-col shadow-2xl relative`}>
              <button onClick={() => setShowInfo(false)} className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
              <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter mb-8">Mastery <span className="text-purple-500">Guide</span></h2>
              <div className="space-y-6 text-zinc-400">
                 <div className="space-y-2">
                    <h4 className="text-white font-black uppercase text-xs tracking-widest">Experience Points (XP)</h4>
                    <p className="text-[10px] leading-relaxed">Unlock achievements to gain XP. Every 100 XP increases your Global Mastery Level. Higher levels grant access to restricted vaults and exclusive shop icons.</p>
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-white font-black uppercase text-xs tracking-widest">Achievement Tiers</h4>
                    <p className="text-[10px] leading-relaxed">Trophies range from Bronze to Grandmaster. Secret trophies are hidden until discovered through specific in-game actions or social interactions.</p>
                 </div>
              </div>
              <button onClick={() => setShowInfo(false)} className="mt-10 w-full py-4 bg-purple-600 text-white font-black rounded-xl uppercase text-xs tracking-widest hover:scale-[1.02] active:scale-95 transition-all">Keep Dashing</button>
           </div>
        </div>
      )}
    </div>
  );
};

export default AchievementView;
