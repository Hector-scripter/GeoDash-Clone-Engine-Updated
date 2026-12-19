import React, { useState, useMemo } from 'react';
import { LevelData, LevelDifficulty, AppSettings } from '../types';
import DifficultyFace from './DifficultyFace';
import { COLORS, TRANSLATIONS } from '../constants';

interface OnlineMenuViewProps {
  publishedLevels: LevelData[];
  onSelect: (l: LevelData) => void;
  onBack: () => void;
  onDaily: () => void;
  onWeekly: () => void;
  onEvents: () => void;
  onMapPacks: () => void;
  onTheMap: () => void;
  onGauntlets: () => void;
  onDemonList: () => void;
  onTournaments: () => void;
  onOpenVault?: () => void;
  onOpenBattlepass?: () => void;
  onOpenLeaderboard?: () => void;
  onSocial: () => void;
  settings: AppSettings;
}

type TabType = 'FEATURED' | 'TRENDING' | 'AWARDED' | 'HALL OF FAME' | 'RECENT' | 'MAGIC' | 'FOLLOWING' | 'SEARCH' | 'MODERATOR';

const PartnerMiniBadge = () => (
    <div className="w-3 h-3 flex items-center justify-center" title="Elite Partner">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 12l10 10 10-10L12 2z" fill="#fbbf24" />
            <path d="M9 12l2 2 4-4" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

const YoutubePartnerMiniBadge = () => (
  <div className="w-3 h-3 flex items-center justify-center ml-1" title="YouTube Partner">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="#ef4444">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/>
      </svg>
  </div>
);

const CATEGORY_COLORS: Record<string, string> = {
  blue: '#3b82f6',
  red: '#ef4444',
  cyan: '#06b6d4',
  amber: '#f59e0b',
  emerald: '#10b981',
  fuchsia: '#d946ef',
  orange: '#f97316'
};

const OnlineMenuView: React.FC<OnlineMenuViewProps> = ({ 
  publishedLevels, onSelect, onBack, onDaily, onWeekly, onEvents, onMapPacks, onTheMap, onGauntlets, onDemonList, onTournaments, onOpenVault, onOpenBattlepass, onOpenLeaderboard, onSocial, settings 
}) => {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>('FEATURED');
  const [showInfo, setShowInfo] = useState(false);

  const T = TRANSLATIONS[settings.language] || TRANSLATIONS.EN;
  const isMod = settings.user.role !== 'USER';

  const handleShuffle = () => {
    if (publishedLevels.length === 0) return;
    const randomLevel = publishedLevels[Math.floor(Math.random() * publishedLevels.length)];
    onSelect(randomLevel);
  };

  const filteredLevels = useMemo(() => {
    let list = [...publishedLevels];
    switch (activeTab) {
      case 'MODERATOR': list = list.filter(l => !l.isModerated || l.isSent); break;
      case 'FEATURED': list = list.filter(l => l.isFeatured); break;
      case 'AWARDED': list = list.filter(l => l.isModerated); break;
      case 'HALL OF FAME': list = list.filter(l => l.isEpic || l.isLegendary || l.isMythic); break;
      case 'TRENDING': list = list.sort((a, b) => (b.downloads || 0) - (a.downloads || 0)).slice(0, 20); break;
      case 'FOLLOWING': list = list.filter(l => settings.following.includes(l.creatorName || "")); break;
      case 'MAGIC': list = list.filter(l => l.objects.length > 50).reverse(); break;
      case 'SEARCH':
        if (search.trim()) {
          list = list.filter(l => 
            l.name.toLowerCase().includes(search.toLowerCase()) || 
            l.creatorName?.toLowerCase().includes(search.toLowerCase())
          );
        } else { list = []; }
        break;
      case 'RECENT':
      default: list = list.reverse(); break;
    }
    return list;
  }, [publishedLevels, activeTab, search, settings.following]);

  const getTierIcon = (l: LevelData) => {
    if (l.isMythic) return <div className="absolute -top-1 -left-1 w-full h-full border-2 border-white animate-pulse rounded-2xl opacity-50" />;
    if (l.isLegendary) return <div className="absolute -top-1 -left-1 w-full h-full border-2 border-purple-500 rounded-2xl opacity-50 shadow-[0_0_10px_purple]" />;
    return null;
  };

  const tabs: TabType[] = [
    'FEATURED', 'TRENDING', 'AWARDED', 'HALL OF FAME', 'RECENT', 'MAGIC', 'FOLLOWING', 'SEARCH',
    ...(isMod ? ['MODERATOR'] as TabType[] : [])
  ];

  const categories = [
    { label: 'Daily', icon: '🗓️', color: 'blue', onClick: onDaily },
    { label: 'Weekly', icon: '👹', color: 'red', onClick: onWeekly },
    { label: 'Gauntlets', icon: '⚔️', color: 'cyan', onClick: onGauntlets },
    { label: 'Tourney', icon: '🏆', color: 'amber', onClick: onTournaments, live: true },
    { label: 'Map', icon: '🗺️', color: 'emerald', onClick: onTheMap },
    { label: 'List', icon: '🥇', color: 'red', onClick: onDemonList },
    { label: 'Events', icon: '⚡', color: 'fuchsia', onClick: onEvents },
    { label: 'Packs', icon: '📦', color: 'orange', onClick: onMapPacks }
  ];

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col p-4 sm:p-6 overflow-hidden relative font-['Orbitron']">
      <div className="w-full max-w-6xl mx-auto flex flex-col h-full">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 shrink-0 gap-4">
          <div className="flex gap-4 items-center self-start md:self-center">
            <button onClick={onBack} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-transform active:scale-90"><svg width="24" height="24" viewBox="0 0 16 16" fill="white"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg></button>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black italic tracking-tighter text-white uppercase">WORLD <span className="text-emerald-400">SERVER</span></h2>
          <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0">
            <button onClick={onSocial} className="flex items-center gap-2 px-6 py-3 bg-purple-600/20 hover:bg-purple-600 text-purple-400 hover:text-white border-2 border-purple-600/50 rounded-2xl transition-all shadow-lg active:scale-90 shrink-0">
               <span className="text-[10px] font-black uppercase tracking-widest">Social</span>
            </button>
            <button onClick={onOpenBattlepass} className="flex items-center gap-2 px-6 py-3 bg-fuchsia-600/20 hover:bg-fuchsia-600 text-fuchsia-400 hover:text-white border-2 border-fuchsia-600/50 rounded-2xl transition-all shadow-lg active:scale-90 shrink-0">
               <span className="text-[10px] font-black uppercase tracking-widest">Cosmic</span>
            </button>
            <button onClick={onOpenLeaderboard} className="flex items-center gap-2 px-6 py-3 bg-amber-500/20 hover:bg-amber-500 text-amber-500 hover:text-black border-2 border-amber-500/50 rounded-2xl transition-all shadow-lg active:scale-90 shrink-0">
               <span className="text-[10px] font-black uppercase tracking-widest">Global</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3 mb-8 shrink-0">
           {categories.map((cat, i) => {
             const hex = CATEGORY_COLORS[cat.color];
             return (
               <button 
                key={i} 
                onClick={cat.onClick} 
                style={{ 
                  backgroundColor: `${hex}20`,
                  borderColor: `${hex}40`
                }}
                className={`border-2 p-2 sm:p-4 rounded-2xl flex flex-col items-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,0,0,0.3)] relative group`}
               >
                  {cat.live && <div className="absolute top-1 right-1 flex items-center gap-1 scale-75"><div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /></div>}
                  <span className="text-xl sm:text-2xl mb-1 group-hover:scale-110 transition-transform">{cat.icon}</span>
                  <span style={{ color: hex }} className={`text-[7px] sm:text-[9px] font-black uppercase tracking-widest text-center`}>{cat.label}</span>
               </button>
             );
           })}
        </div>

        <div className="flex gap-2 mb-8 shrink-0 overflow-x-auto pb-4 no-scrollbar">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border shrink-0 whitespace-nowrap ${activeTab === tab ? 'bg-emerald-500 border-emerald-400 text-black shadow-lg' : 'bg-zinc-900 border-white/5 text-zinc-500 hover:bg-zinc-800'}`}>{tab}</button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto pr-2 no-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
              {filteredLevels.map(lvl => (
                  <div key={lvl.id} onClick={() => onSelect(lvl)} className={`group relative bg-zinc-900/50 border p-5 rounded-2xl hover:bg-zinc-900 transition-all cursor-pointer flex items-center gap-6 ${lvl.isMythic ? 'border-white animate-pulse' : lvl.isLegendary ? 'border-purple-500' : lvl.isEpic ? 'border-blue-500' : lvl.isFeatured ? 'border-yellow-500' : 'border-white/5 hover:border-emerald-500/50'}`}>
                    {getTierIcon(lvl)}
                    <DifficultyFace difficulty={lvl.difficulty} size={64} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-black text-white uppercase truncate tracking-tight">{lvl.name}</h3>
                        {lvl.isModerated && <span className="w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_5px_rgba(250,204,21,1)] shrink-0" />}
                      </div>
                      <div className="text-[10px] font-black text-cyan-400 truncate uppercase">by {lvl.creatorName || "Unknown"}</div>
                      <div className="flex gap-4 mt-3 items-center">
                         <span className="text-[10px] font-black text-yellow-400">★ {lvl.stars || 0}</span>
                         <span className="text-[10px] font-black text-zinc-500">⬇ {lvl.downloads || 0}</span>
                      </div>
                    </div>
                  </div>
              ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default OnlineMenuView;