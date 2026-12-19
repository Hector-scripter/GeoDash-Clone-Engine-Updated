
import React, { useMemo } from 'react';
import { LevelData, AppSettings, LevelDifficulty } from '../types';
import DifficultyFace from './DifficultyFace';

interface SpecialLevelsViewProps {
  type: 'DAILY' | 'WEEKLY' | 'EVENTS';
  levels: LevelData[];
  settings: AppSettings;
  onUpdateSettings: (s: AppSettings) => void;
  onSelectLevel: (l: LevelData) => void;
  onBack: () => void;
}

const SpecialLevelsView: React.FC<SpecialLevelsViewProps> = ({ type, levels, settings, onUpdateSettings, onSelectLevel, onBack }) => {
  const activeLevel = useMemo(() => {
    if (levels.length === 0) return null;
    const date = new Date().toDateString();
    const seed = date.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    if (type === 'DAILY') {
        const normalLevels = levels.filter(l => !l.difficulty.includes('DEMON'));
        return normalLevels[seed % (normalLevels.length || 1)] || levels[0];
    } else if (type === 'WEEKLY') {
        const demonLevels = levels.filter(l => l.difficulty.includes('DEMON'));
        return demonLevels[seed % (demonLevels.length || 1)] || levels[0];
    } else {
        return levels[levels.length - 1]; // Latest level for events
    }
  }, [type, levels]);

  const config = {
    DAILY: { title: 'DAILY LEVEL', color: 'text-blue-400', bg: 'bg-blue-600/10', border: 'border-blue-500/20', icon: '🗓️', reward: '15 Diamonds' },
    WEEKLY: { title: 'WEEKLY DEMON', color: 'text-red-400', bg: 'bg-red-600/10', border: 'border-red-500/20', icon: '👹', reward: '50 Diamonds' },
    EVENTS: { title: 'ACTIVE EVENT', color: 'text-fuchsia-400', bg: 'bg-fuchsia-600/10', border: 'border-fuchsia-500/20', icon: '⚡', reward: '1000 Mana Orbs' }
  }[type];

  if (!activeLevel) return (
    <div className="w-full h-full bg-zinc-950 flex flex-col items-center justify-center p-6 text-white uppercase font-black italic">
        Loading Challenge Data...
    </div>
  );

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className={`w-full max-w-4xl p-12 rounded-[4rem] border-4 ${config.bg} ${config.border} shadow-2xl flex flex-col items-center text-center animate-in zoom-in duration-500 relative`}>
        
        <button onClick={onBack} className="absolute top-8 left-8 p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-white">
          <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
        </button>

        <div className="text-8xl mb-6 animate-bounce">{config.icon}</div>
        <h2 className={`text-6xl font-black italic uppercase tracking-tighter ${config.color} mb-2`}>{config.title}</h2>
        <p className="text-zinc-500 font-black tracking-widest text-xs uppercase mb-12">New challenge available - Complete for bonus rewards!</p>

        <div 
          onClick={() => onSelectLevel(activeLevel)}
          className="w-full max-w-2xl bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-[3rem] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-8 mb-12 shadow-2xl"
        >
          <DifficultyFace difficulty={activeLevel.difficulty} size={100} />
          <div className="flex-1 text-left min-w-0">
            <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter truncate">{activeLevel.name}</h3>
            <p className="text-cyan-400 font-bold uppercase tracking-widest text-xs mt-1">by {activeLevel.creatorName}</p>
            <div className="flex gap-6 mt-4">
              <span className="text-yellow-400 font-black flex items-center gap-1">★ {activeLevel.stars}</span>
              <span className="text-zinc-500 font-black flex items-center gap-1">⬇ {activeLevel.downloads}</span>
            </div>
          </div>
          <div className="shrink-0 w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
             <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-2" />
          </div>
        </div>

        <div className="flex gap-8 items-center bg-black/40 px-10 py-5 rounded-[2rem] border border-white/5 shadow-inner">
           <div className="text-center">
              <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">Bonus Reward</div>
              <div className="text-2xl font-black text-white">{config.reward}</div>
           </div>
           <div className="h-10 w-px bg-white/10" />
           <div className="text-center">
              <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">Reset In</div>
              <div className="text-2xl font-black text-white italic">21h 42m</div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialLevelsView;
