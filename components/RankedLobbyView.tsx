
import React, { useState, useMemo } from 'react';
import { AppSettings, LevelData, Rank, LevelDifficulty } from '../types';
import DifficultyFace from './DifficultyFace';
import { COLORS } from '../constants';

interface RankedLobbyViewProps {
  settings: AppSettings;
  levels: LevelData[];
  onSelect: (l: LevelData) => void;
  onBack: () => void;
}

type LeaderboardType = 'RP' | 'STARS' | 'DIAMONDS' | 'CREATORS';

const RANK_DETAILS = {
  [Rank.BRONZE]: { name: 'Bronze', color: '#cd7f32', bg: 'from-orange-900/40', points: 0 },
  [Rank.SILVER]: { name: 'Silver', color: '#c0c0c0', bg: 'from-zinc-700/40', points: 500 },
  [Rank.GOLD]: { name: 'Gold', color: '#ffd700', bg: 'from-yellow-800/40', points: 1500 },
  [Rank.PLATINUM]: { name: 'Platinum', color: '#e5e4e2', bg: 'from-sky-800/40', points: 3000 },
  [Rank.DIAMOND]: { name: 'Diamond', color: '#b9f2ff', bg: 'from-cyan-800/40', points: 5000 },
  [Rank.MASTER]: { name: 'Master', color: '#ff00ff', bg: 'from-purple-800/40', points: 8000 },
  [Rank.GRANDMASTER]: { name: 'Grandmaster', color: '#ff4444', bg: 'from-red-800/40', points: 12000 },
};

const RankedLobbyView: React.FC<RankedLobbyViewProps> = ({ settings, levels, onSelect, onBack }) => {
  const [activeTab, setActiveTab] = useState<'LEVELS' | 'LEADERBOARD'>('LEVELS');
  const [lbType, setLbType] = useState<LeaderboardType>('RP');
  const [showInfo, setShowInfo] = useState(false);
  const userRank = settings.user.currentRank || Rank.BRONZE;
  const rankInfo = RANK_DETAILS[userRank];

  // Dummy leaderboard data generation for different categories
  const getLeaderboardData = useMemo(() => {
    const players = [
      { name: 'ROBTOP', rp: 25400, stars: 15000, diamonds: 5000, cp: 100, rank: Rank.GRANDMASTER },
      { name: 'VIPRIN', rp: 21200, stars: 12400, diamonds: 4200, cp: 85, rank: Rank.GRANDMASTER },
      { name: 'GUITAR', rp: 15400, stars: 11200, diamonds: 3800, cp: 12, rank: Rank.MASTER },
      { name: 'RIOT', rp: 14800, stars: 8500, diamonds: 2900, cp: 5, rank: Rank.MASTER },
      { name: 'TRUSTA', rp: 11000, stars: 9200, diamonds: 3100, cp: 8, rank: Rank.DIAMOND },
      { name: 'MICHIGUN', rp: 10500, stars: 18000, diamonds: 6000, cp: 0, rank: Rank.DIAMOND },
      { 
        name: settings.user.username, 
        rp: settings.user.rankedPoints, 
        stars: settings.user.stars, 
        diamonds: settings.user.diamonds, 
        cp: settings.user.creatorPoints, 
        rank: userRank, 
        me: true 
      },
    ];

    switch (lbType) {
      case 'STARS': return players.sort((a, b) => b.stars - a.stars).map(p => ({ ...p, value: p.stars }));
      case 'DIAMONDS': return players.sort((a, b) => b.diamonds - a.diamonds).map(p => ({ ...p, value: p.diamonds }));
      case 'CREATORS': return players.sort((a, b) => b.cp - a.cp).map(p => ({ ...p, value: p.cp }));
      default: return players.sort((a, b) => b.rp - a.rp).map(p => ({ ...p, value: p.rp }));
    }
  }, [lbType, settings.user, userRank]);

  const rankedLevels = levels.filter(l => 
    l.difficulty === LevelDifficulty.INSANE || 
    l.difficulty.includes('DEMON') ||
    l.difficulty === LevelDifficulty.HARDER
  );

  return (
    <div className={`w-full h-full bg-zinc-950 flex flex-col p-6 overflow-hidden bg-gradient-to-br ${rankInfo.bg} to-zinc-950`}>
      <div className="w-full max-w-6xl mx-auto flex flex-col h-full">
        
        {/* Top Header */}
        <div className="flex items-center justify-between mb-8 shrink-0">
          <div className="flex gap-4 items-center">
            <button onClick={onBack} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white transition-transform active:scale-90">
              <svg width="24" height="24" viewBox="0 0 16 16" fill="white"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
            </button>
            <button onClick={() => setShowInfo(true)} className="p-3 bg-amber-500/10 hover:bg-amber-500/20 rounded-xl border border-amber-500/30 text-amber-500 transition-all active:scale-90">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            </button>
          </div>
          
          <div className="flex flex-col items-center">
            <h2 className="text-4xl font-black italic tracking-tighter text-white">RANKED <span className="text-amber-500">LOBBY</span></h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Season 1 Active</span>
            </div>
          </div>

          <div className="w-10" />
        </div>

        {/* User Rank Card */}
        <div className="bg-zinc-900/60 backdrop-blur-xl border-2 border-white/5 rounded-[2.5rem] p-8 mb-8 flex flex-col sm:flex-row items-center gap-8 shadow-2xl shrink-0">
          <div className="w-32 h-32 rounded-3xl flex items-center justify-center relative shadow-2xl" style={{ backgroundColor: rankInfo.color + '20', border: `4px solid ${rankInfo.color}` }}>
             <svg width="64" height="64" viewBox="0 0 16 16" fill={rankInfo.color}><path d="M2.5.5A.5.5 0 0 1 3 0h10a.5.5 0 0 1 .5.5c0 .538-.012 1.05-.034 1.536a3 3 0 1 1-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.377.135.537.255L13.315 15h.685a.5.5 0 0 1 0 1H2a.5.5 0 0 1 0-1h.685l1.815-1.24a1.502 1.502 0 0 0 .537-.255L6.463 13.14a.5.5 0 0 1-.463-.49V10.437c-.955-.234-2.043-1.146-2.833-3.011a3 3 0 1 1-1.132-5.89A33.776 33.776 0 0 1 2.5.5z"/></svg>
             <div className="absolute -bottom-2 px-4 py-1 bg-zinc-900 rounded-full border border-white/10 text-[8px] font-black uppercase tracking-widest text-white shadow-lg">Ranked</div>
          </div>
          
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-1" style={{ color: rankInfo.color }}>{rankInfo.name}</h3>
            <div className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest mb-4">Current Points: {settings.user.rankedPoints} RP</div>
            <div className="w-full h-3 bg-black/40 rounded-full border border-white/5 overflow-hidden relative">
               <div className="h-full bg-amber-500 transition-all duration-1000" style={{ width: '35%', backgroundColor: rankInfo.color }} />
            </div>
            <div className="flex justify-between mt-2 text-[8px] font-black text-zinc-600 uppercase tracking-widest">
               <span>Next Rank</span>
               <span>35% Progress</span>
            </div>
          </div>

          <div className="shrink-0 flex gap-4">
             <div className="bg-black/20 px-6 py-4 rounded-2xl border border-white/5 text-center">
                <div className="text-2xl font-black text-white">#{Math.floor(Math.random() * 5000) + 1}</div>
                <div className="text-[8px] text-zinc-500 font-black uppercase tracking-widest">Global RP</div>
             </div>
             <div className="bg-black/20 px-6 py-4 rounded-2xl border border-white/5 text-center">
                <div className="text-2xl font-black text-white">{settings.user.stars}</div>
                <div className="text-[8px] text-zinc-500 font-black uppercase tracking-widest">Stars</div>
             </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-4 shrink-0 overflow-x-auto pb-2 scrollbar-hide">
          {['LEVELS', 'LEADERBOARD'].map(tab => {
            const disabled = tab === 'LEADERBOARD' && settings.disableRankedLeaderboard;
            return (
              <button 
                key={tab}
                disabled={disabled}
                onClick={() => setActiveTab(tab as any)}
                className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all border shrink-0 ${activeTab === tab ? 'bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/20' : (disabled ? 'bg-zinc-800 border-white/5 text-zinc-700 opacity-50 cursor-not-allowed' : 'bg-zinc-900 border-white/5 text-zinc-500 hover:bg-zinc-800')}`}
              >
                {tab} {disabled && "🔒"}
              </button>
            );
          })}
        </div>

        {/* Leaderboard Categories (Only when LEADERBOARD is active) */}
        {activeTab === 'LEADERBOARD' && !settings.disableRankedLeaderboard && (
          <div className="flex gap-4 mb-8 shrink-0 overflow-x-auto pb-2 scrollbar-hide border-b border-white/5">
             {[
               { id: 'RP', label: 'Ranked RP', icon: '🏆' },
               { id: 'STARS', label: 'Top Stars', icon: '⭐' },
               { id: 'DIAMONDS', label: 'Diamonds', icon: '💎' },
               { id: 'CREATORS', label: 'Creators', icon: '🛠️' }
             ].map(type => (
               <button 
                 key={type.id}
                 onClick={() => setLbType(type.id as LeaderboardType)}
                 className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${lbType === type.id ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
               >
                 <span>{type.icon}</span>
                 <span className={lbType === type.id ? 'underline decoration-2 underline-offset-4' : ''}>{type.label}</span>
               </button>
             ))}
          </div>
        )}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
          {activeTab === 'LEVELS' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
              {rankedLevels.map(lvl => (
                <div 
                  key={lvl.id}
                  onClick={() => onSelect(lvl)}
                  className="group relative bg-zinc-900/50 border border-white/5 p-5 rounded-2xl hover:bg-zinc-900 hover:border-amber-500/50 transition-all duration-300 cursor-pointer flex items-center gap-6"
                >
                  <div className="shrink-0 relative">
                    <DifficultyFace difficulty={lvl.difficulty} size={64} className="relative z-10 drop-shadow-lg" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-black text-white uppercase truncate tracking-tight group-hover:text-amber-400 transition-colors">{lvl.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-black text-zinc-500 truncate uppercase">{lvl.creatorName || "RobTop"}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-3">
                       <div className="flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded-full border border-white/5">
                          <span className="text-amber-500 text-[10px] font-black">+{Math.floor((lvl.stars || 1) * 15)} RP</span>
                       </div>
                       <span className="text-[9px] font-black px-2 py-0.5 rounded uppercase" style={{ backgroundColor: (COLORS.DIFFICULTY as any)[lvl.difficulty], color: '#000' }}>
                          {lvl.difficulty}
                       </span>
                    </div>
                  </div>

                  <div className="shrink-0 h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            settings.disableRankedLeaderboard ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-zinc-900/40 rounded-[2rem] border border-white/5 animate-in fade-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6 border border-red-500/20 text-4xl">🔒</div>
                    <h3 className="text-3xl font-black italic uppercase text-white tracking-tighter mb-4">Ranked Anonymized</h3>
                    <p className="text-zinc-500 max-w-md uppercase text-[10px] font-black leading-relaxed tracking-widest">Global leaderboards are disabled in your settings. Your rank will not be displayed to others and you cannot view global standings.</p>
                    <button onClick={() => setActiveTab('LEVELS')} className="mt-8 px-8 py-3 bg-zinc-800 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-zinc-700 transition-all">Back to Levels</button>
                </div>
            ) : (
                <div className="bg-zinc-900/40 rounded-[2rem] border border-white/5 overflow-hidden mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                   <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-white/5">
                           <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Rank</th>
                           <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Player</th>
                           <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-widest">League</th>
                           <th className="px-8 py-6 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-right">
                              {lbType === 'RP' ? 'Points' : lbType === 'STARS' ? 'Stars' : lbType === 'DIAMONDS' ? 'Diamonds' : 'CP'}
                           </th>
                        </tr>
                      </thead>
                      <tbody>
                        {getLeaderboardData.map((player, idx) => (
                          <tr key={player.name} className={`border-b border-white/5 last:border-0 ${player.me ? 'bg-amber-500/5' : ''}`}>
                             <td className="px-8 py-6 font-black text-2xl italic tracking-tighter text-zinc-600">#{idx + 1}</td>
                             <td className="px-8 py-6">
                                <div className="flex items-center gap-3">
                                   <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-xl">👤</div>
                                   <span className={`font-black uppercase tracking-tight text-lg ${player.me ? 'text-amber-400' : 'text-white'}`}>{player.name}</span>
                                </div>
                             </td>
                             <td className="px-8 py-6">
                                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest" style={{ backgroundColor: RANK_DETAILS[player.rank].color + '20', color: RANK_DETAILS[player.rank].color, border: `1px solid ${RANK_DETAILS[player.rank].color}40` }}>
                                   {RANK_DETAILS[player.rank].name}
                                </span>
                             </td>
                             <td className="px-8 py-6 text-right font-black text-white text-xl">
                                {player.value.toLocaleString()}
                                <span className="ml-2 text-[10px] text-zinc-500">
                                   {lbType === 'RP' ? 'RP' : lbType === 'STARS' ? '★' : lbType === 'DIAMONDS' ? '💎' : 'CP'}
                                </span>
                             </td>
                          </tr>
                        ))}
                      </tbody>
                   </table>
                </div>
            )
          )}
        </div>

      </div>

      {/* Info Modal */}
      {showInfo && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className="bg-zinc-900 w-full max-w-2xl border-2 border-white/10 rounded-[3rem] p-10 flex flex-col shadow-2xl relative">
              <button onClick={() => setShowInfo(false)} className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
              <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter mb-8">Ranked <span className="text-amber-500">Information</span></h2>
              <div className="space-y-6 text-zinc-400">
                 <div className="space-y-2">
                    <h4 className="text-white font-black uppercase text-xs tracking-widest">Ranked Points (RP)</h4>
                    <p className="text-[10px] leading-relaxed">Earn RP by completing high-difficulty levels. Completing Extreme Demons awards the highest amount. LP decays slowly if you are inactive for more than 30 days.</p>
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-white font-black uppercase text-xs tracking-widest">Leagues & Seasons</h4>
                    <p className="text-[10px] leading-relaxed">Climb from Bronze to Grandmaster. At the end of each Season, your rank is locked and you receive exclusive icons and colors based on your peak performance.</p>
                 </div>
              </div>
              <button onClick={() => setShowInfo(false)} className="mt-10 w-full py-4 bg-amber-500 text-black font-black rounded-xl uppercase text-xs tracking-widest hover:scale-[1.02] active:scale-95 transition-all">Acknowledge</button>
           </div>
        </div>
      )}
    </div>
  );
};

export default RankedLobbyView;
