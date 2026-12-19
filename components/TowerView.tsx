
import React from 'react';
import { LevelData, AppSettings } from '../types';
import DifficultyFace from './DifficultyFace';

interface TowerViewProps {
  towerId: number;
  levels: LevelData[];
  settings: AppSettings;
  onSelect: (l: LevelData) => void;
  onBack: () => void;
}

const TowerView: React.FC<TowerViewProps> = ({ towerId, levels, settings, onSelect, onBack }) => {
  const isTower2 = towerId === 2;
  const towerName = isTower2 ? "THE DEPTHS" : "THE SEWERS";
  const accentColor = isTower2 ? "text-cyan-400" : "text-orange-500";
  const borderAccent = isTower2 ? "border-cyan-500" : "border-orange-500";
  const subTitle = isTower2 ? "Submerged into the Abyss" : "Descending into Shadows";

  return (
    <div className={`w-full h-full ${isTower2 ? 'bg-[#000510]' : 'bg-[#0a0a10]'} flex flex-col relative overflow-hidden transition-colors duration-1000`}>
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className={`absolute inset-0 ${isTower2 ? 'bg-[radial-gradient(circle_at_50%_50%,rgba(10,30,80,1)_0%,rgba(0,0,5,1)_100%)]' : 'bg-[radial-gradient(circle_at_50%_50%,rgba(20,20,40,1)_0%,rgba(5,5,10,1)_100%)]'}`} />
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />
        
        {/* Mysterious Glowing Eyes */}
        <div className={`absolute top-[20%] left-[10%] w-2 h-1 ${isTower2 ? 'bg-cyan-500 shadow-[0_0_10px_cyan]' : 'bg-red-500 shadow-[0_0_10px_red]'} rounded-full blur-[1px] animate-pulse`} />
        <div className={`absolute top-[20%] left-[12%] w-2 h-1 ${isTower2 ? 'bg-cyan-500 shadow-[0_0_10px_cyan]' : 'bg-red-500 shadow-[0_0_10px_red]'} rounded-full blur-[1px] animate-pulse`} />
        
        <div className={`absolute top-[60%] right-[15%] w-2 h-1 ${isTower2 ? 'bg-blue-400 shadow-[0_0_10px_blue]' : 'bg-cyan-500 shadow-[0_0_10px_cyan]'} rounded-full blur-[1px] animate-pulse`} style={{ animationDelay: '1s' }} />
        <div className={`absolute top-[60%] right-[17%] w-2 h-1 ${isTower2 ? 'bg-blue-400 shadow-[0_0_10px_blue]' : 'bg-cyan-500 shadow-[0_0_10px_cyan]'} rounded-full blur-[1px] animate-pulse`} style={{ animationDelay: '1s' }} />
      </div>

      {/* Header Overlay */}
      <div className="z-20 p-8 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <button 
          onClick={onBack}
          className="p-4 bg-zinc-900/60 backdrop-blur-md hover:bg-zinc-800 border-2 border-white/10 rounded-2xl transition-all hover:scale-110 active:scale-95"
        >
          <svg width="24" height="24" viewBox="0 0 16 16" fill="white"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
        </button>
        <div className="text-center">
            <h2 className="text-5xl font-black italic tracking-tighter text-white drop-shadow-[0_4px_0_rgba(0,0,0,1)]">TOWER <span className={accentColor}>{towerId}</span></h2>
            <div className="flex items-center justify-center gap-2 mt-1">
                <div className={`h-1 w-12 bg-gradient-to-r from-transparent to-${isTower2 ? 'cyan-500' : 'orange-500'}`} />
                <span className={`text-[10px] font-black ${isTower2 ? 'text-cyan-400' : 'text-orange-400'} uppercase tracking-[0.3em]`}>{towerName}</span>
                <div className={`h-1 w-12 bg-gradient-to-l from-transparent to-${isTower2 ? 'cyan-500' : 'orange-500'}`} />
            </div>
        </div>
        <div className="w-16" />
      </div>

      {/* Main Scrolling Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide z-10 px-8 pb-32 pt-12">
        <div className="max-w-xl mx-auto flex flex-col items-center gap-24">
          
          {levels.map((lvl, idx) => {
            const progress = settings.personalBests[lvl.id] || 0;
            const isUnlocked = settings.theTowerBypass || idx === 0 || (settings.personalBests[levels[idx-1].id] || 0) >= 100;

            return (
              <div key={lvl.id} className="w-full relative group">
                {/* Floor Connection Line */}
                {idx < levels.length - 1 && (
                  <div className={`absolute top-full left-1/2 -translate-x-1/2 w-2 h-24 bg-gradient-to-b from-${isTower2 ? 'cyan-900' : 'zinc-800'} to-transparent opacity-20`} />
                )}

                {/* Torch Decoration */}
                <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="w-4 h-12 bg-zinc-800 rounded-b-full border border-white/5" />
                    <div className={`w-6 h-6 ${isTower2 ? 'bg-cyan-600 shadow-[0_0_15px_cyan]' : 'bg-orange-600 shadow-[0_0_15px_orange]'} rounded-full blur-md animate-pulse -mt-10`} />
                </div>
                <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="w-4 h-12 bg-zinc-800 rounded-b-full border border-white/5" />
                    <div className={`w-6 h-6 ${isTower2 ? 'bg-cyan-600 shadow-[0_0_15px_cyan]' : 'bg-orange-600 shadow-[0_0_15px_orange]'} rounded-full blur-md animate-pulse -mt-10`} />
                </div>

                <button
                  disabled={!isUnlocked}
                  onClick={() => onSelect(lvl)}
                  className={`w-full bg-zinc-900/40 backdrop-blur-md border-4 rounded-[2.5rem] p-8 flex flex-col gap-6 transition-all duration-500 text-left relative overflow-hidden ${isUnlocked ? `border-zinc-800 hover:${borderAccent} hover:bg-zinc-900/60 hover:scale-[1.02] shadow-[0_20px_50px_rgba(0,0,0,0.5)]` : 'border-zinc-950 opacity-40 grayscale pointer-events-none'}`}
                >
                  {/* Floor Label */}
                  <div className="absolute top-4 right-8 text-[8px] font-black text-zinc-700 uppercase tracking-[0.5em]">FLOOR {idx + 1 + (towerId - 1) * 4}</div>

                  <div className="flex items-center gap-8">
                    <div className="shrink-0 relative">
                        <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl" />
                        <DifficultyFace difficulty={lvl.difficulty} size={80} className="relative z-10" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-1 truncate">{lvl.name}</h3>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{lvl.difficulty}</span>
                        <div className="w-1 h-1 rounded-full bg-zinc-700" />
                        <span className={`${isTower2 ? 'text-cyan-400' : 'text-orange-500'} font-black text-xs flex items-center gap-1`}>★ {lvl.stars || 1}</span>
                      </div>
                    </div>

                    <div className={`shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 group-hover:${isTower2 ? 'border-cyan-500/50 bg-cyan-500/10' : 'border-orange-500/50 bg-orange-500/10'} transition-all`}>
                       <div className={`w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-white group-hover:border-l-${isTower2 ? 'cyan-400' : 'orange-400'} border-b-[10px] border-b-transparent ml-1`} />
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full space-y-2 mt-4">
                    <div className="flex justify-between items-end px-1">
                      <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Floor Progress</span>
                      <span className="text-lg font-black text-white">{progress}%</span>
                    </div>
                    <div className="h-4 bg-black/60 rounded-full border border-white/5 overflow-hidden p-1 shadow-inner">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${progress >= 100 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : isTower2 ? 'bg-gradient-to-r from-cyan-600 to-cyan-400' : 'bg-gradient-to-r from-orange-600 to-orange-400'}`} 
                        style={{ width: `${progress}%` }} 
                      />
                    </div>
                  </div>

                  {!isUnlocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                       <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-zinc-600"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TowerView;
