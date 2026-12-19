
import React, { useState } from 'react';
import { LevelData, AppSettings } from '../types';
import DifficultyFace from './DifficultyFace';

interface TheMapViewProps {
  levels: LevelData[];
  settings: AppSettings;
  onSelectLevel: (l: LevelData) => void;
  onBack: () => void;
  onOpenVault?: () => void;
}

const WORLDS = [
  { id: 1, name: "EMERGENCE", sub: "World 1", color: "text-emerald-400", accent: "emerald", startIdx: 0, endIdx: 5 },
  { id: 2, name: "OVERDRIVE", sub: "World 2", color: "text-amber-400", accent: "amber", startIdx: 5, endIdx: 10 },
  { id: 3, name: "ABYSS", sub: "World 3", color: "text-indigo-400", accent: "indigo", startIdx: 10, endIdx: 15 },
  { id: 4, name: "ZENITH", sub: "World 4", color: "text-red-500", accent: "red", startIdx: 15, endIdx: 20 }
];

const TheMapView: React.FC<TheMapViewProps> = ({ levels, settings, onSelectLevel, onBack, onOpenVault }) => {
  const [activeWorldIdx, setActiveWorldIdx] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
  const currentWorld = WORLDS[activeWorldIdx];
  const worldLevels = levels.filter(l => !l.isPlatformer).slice(currentWorld.startIdx, currentWorld.endIdx);

  const switchWorld = (dir: number) => {
    setActiveWorldIdx(prev => Math.max(0, Math.min(WORLDS.length - 1, prev + dir)));
  };

  const bgStyles: Record<number, string> = {
    0: 'bg-[#050510]', // Emerald/Cyan
    1: 'bg-[#101005]', // Amber/Gold
    2: 'bg-[#0a0510]', // Indigo/Purple
    3: 'bg-[#100505]', // Red/Crimson
  };

  return (
    <div className={`w-full h-full ${bgStyles[activeWorldIdx]} flex flex-col relative overflow-hidden transition-colors duration-1000`}>
      {/* Background World Atmosphere */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className={`absolute inset-0 bg-gradient-to-tr from-${currentWorld.accent}-950/40 via-transparent to-black`} />
        <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />
        
        {/* Animated Particles */}
        <div className={`absolute top-[20%] right-[10%] w-64 h-32 bg-${currentWorld.accent}-900/10 blur-3xl rounded-full animate-pulse`} />
        <div className={`absolute bottom-[20%] left-[10%] w-64 h-32 bg-${currentWorld.accent}-900/10 blur-3xl rounded-full animate-pulse`} />
      </div>

      {/* Map Header */}
      <div className="z-20 p-8 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-4 bg-zinc-900/60 backdrop-blur-md hover:bg-zinc-800 border-2 border-white/10 rounded-2xl transition-all hover:scale-110 active:scale-95 text-white"
          >
            <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
          </button>
          
          <button onClick={() => setShowInfo(true)} className={`p-4 bg-${currentWorld.accent}-500/10 hover:bg-${currentWorld.accent}-500/20 rounded-2xl border border-${currentWorld.accent}-500/30 text-${currentWorld.accent}-400 transition-all active:scale-90`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
          </button>

          {/* Map Vault Trigger */}
          <button 
            onClick={onOpenVault}
            className="w-12 h-12 bg-black/40 border-2 border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400 transition-all hover:bg-emerald-500/10 hover:border-emerald-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] active:scale-90 group"
            title="Access The Cartographer's Sanctum"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:animate-pulse">
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/><rect x="3" y="11" width="18" height="11" rx="2"/>
              <circle cx="12" cy="16" r="1" fill="currentColor"/>
            </svg>
          </button>
        </div>
        
        <div className="flex items-center gap-8">
            <button 
                onClick={() => switchWorld(-1)} 
                disabled={activeWorldIdx === 0} 
                className="p-3 bg-zinc-900/40 border border-white/10 rounded-xl text-white opacity-40 hover:opacity-100 disabled:invisible transition-all"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m15 18-6-6 6-6"/></svg>
            </button>

            <div className="text-center min-w-[200px]">
                <h2 className={`text-5xl font-black italic tracking-tighter text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]`}>THE <span className={currentWorld.color}>MAP</span></h2>
                <p className={`text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] mt-1`}>{currentWorld.sub}: {currentWorld.name}</p>
            </div>

            <button 
                onClick={() => switchWorld(1)} 
                disabled={activeWorldIdx === WORLDS.length - 1} 
                className="p-3 bg-zinc-900/40 border border-white/10 rounded-xl text-white opacity-40 hover:opacity-100 disabled:invisible transition-all"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6"/></svg>
            </button>
        </div>

        <div className="flex items-center gap-3 bg-black/40 px-6 py-2 rounded-full border border-white/10 shadow-xl">
           <span className={`${currentWorld.color} font-black text-lg`}>🌍 {currentWorld.id}/{WORLDS.length}</span>
        </div>
      </div>

      {/* Interactive Map Layout */}
      <div className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing">
         <div className="absolute inset-0 flex items-center justify-center animate-in fade-in duration-700">
            {/* Connection Paths */}
            <svg className="absolute w-full h-full pointer-events-none opacity-20" viewBox="0 0 1000 600">
               <path d="M200,300 L400,200 L600,400 L800,200 L900,350" fill="none" stroke="white" strokeWidth="4" strokeDasharray="10,10" className="animate-dash" />
            </svg>

            {/* Level Nodes */}
            <div className="relative w-full h-full max-w-4xl max-h-[600px] pointer-events-none">
                {worldLevels.map((lvl, idx) => {
                    const positions = [
                        { left: '15%', top: '45%' },
                        { left: '35%', top: '25%' },
                        { left: '55%', top: '60%' },
                        { left: '75%', top: '25%' },
                        { left: '90%', top: '50%' }
                    ];
                    const pos = positions[idx] || { left: '50%', top: '50%' };
                    const progress = settings.personalBests[lvl.id] || 0;
                    // Unlock logic: First level of first world always unlocked, or previous level completed, or bypass enabled
                    const globalIdx = currentWorld.startIdx + idx;
                    const prevLvlId = globalIdx > 0 ? levels.filter(l => !l.isPlatformer)[globalIdx - 1]?.id : null;
                    const isUnlocked = settings.theMapBypass || (activeWorldIdx === 0 && idx === 0) || (prevLvlId && (settings.personalBests[prevLvlId] || 0) >= 100);

                    return (
                        <div 
                            key={lvl.id} 
                            style={{ left: pos.left, top: pos.top }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                        >
                            <button
                                onClick={() => onSelectLevel(lvl)}
                                disabled={!isUnlocked}
                                className={`group relative w-24 h-24 rounded-3xl flex items-center justify-center border-4 transition-all duration-500 ${isUnlocked ? `bg-zinc-900 border-${currentWorld.accent}-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:scale-110 hover:border-white` : 'bg-zinc-950 border-zinc-800 opacity-50 cursor-not-allowed grayscale'}`}
                            >
                                <DifficultyFace difficulty={lvl.difficulty} size={48} className={`transition-all ${isUnlocked ? 'group-hover:rotate-12' : ''}`} />
                                
                                <div className="absolute -bottom-12 whitespace-nowrap bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest">{lvl.name}</span>
                                </div>

                                {isUnlocked && (
                                    <div className="absolute -inset-2 pointer-events-none">
                                        <svg className="w-full h-full rotate-[-90deg]">
                                            <circle 
                                                cx="52" cy="52" r="50" 
                                                fill="none" 
                                                stroke="rgba(255,255,255,0.05)" 
                                                strokeWidth="4"
                                            />
                                            <circle 
                                                cx="52" cy="52" r="50" 
                                                fill="none" 
                                                stroke={progress >= 100 ? '#fbbf24' : currentWorld.id === 1 ? "#10b981" : currentWorld.id === 2 ? "#f59e0b" : currentWorld.id === 3 ? "#6366f1" : "#ef4444"} 
                                                strokeWidth="4"
                                                strokeDasharray={`${(progress / 100) * 314}, 314`}
                                                className="transition-all duration-1000"
                                            />
                                        </svg>
                                    </div>
                                )}

                                {!isUnlocked && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-zinc-600"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                                    </div>
                                )}
                            </button>
                            
                            {isUnlocked && progress < 100 && (
                                <div className={`absolute -top-4 -right-4 bg-yellow-400 text-black w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shadow-lg border-2 border-zinc-900 animate-bounce`}>
                                    {lvl.stars || 1}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
         </div>
      </div>

      {/* Footer Progression */}
      <div className="z-20 p-8 shrink-0 flex justify-center">
         <div className="bg-zinc-900/80 backdrop-blur-xl border-2 border-white/5 rounded-3xl px-12 py-6 flex items-center gap-12 shadow-2xl">
            <div className="text-center">
               <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Stars Progress</div>
               <div className="text-2xl font-black text-yellow-400">{settings.user.stars} / 250</div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <button 
                onClick={() => switchWorld(1)}
                disabled={activeWorldIdx === WORLDS.length - 1}
                className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-20 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-white transition-all shadow-lg active:scale-95"
            >
                Next World ➡️
            </button>
         </div>
      </div>

      {/* Info Modal */}
      {showInfo && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className={`bg-zinc-900 w-full max-w-2xl border-2 border-${currentWorld.accent}-500/30 rounded-[3rem] p-10 flex flex-col shadow-2xl relative`}>
              <button onClick={() => setShowInfo(false)} className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
              <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter mb-8">World <span className={currentWorld.color}>Atlas</span></h2>
              <div className="space-y-6 text-zinc-400">
                 <div className="space-y-2">
                    <h4 className="text-white font-black uppercase text-xs tracking-widest">Global Discovery</h4>
                    <p className="text-[10px] leading-relaxed">The Map represents the main canonical path through the dash universe. Complete one level to unlock the path to the next node. Completing entire worlds unlocks new mechanics and skins.</p>
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-white font-black uppercase text-xs tracking-widest">Celestial Rewards</h4>
                    <p className="text-[10px] leading-relaxed">Every node cleared contributes to your world star count. Reaching the Zenith requires mastering every single obstacle placed by the Cartographer.</p>
                 </div>
              </div>
              <button onClick={() => setShowInfo(false)} className={`mt-10 w-full py-4 bg-${currentWorld.accent}-500 text-black font-black rounded-xl uppercase text-xs tracking-widest hover:scale-[1.02] active:scale-95 transition-all`}>Charting Onward</button>
           </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes dash { to { stroke-dashoffset: -20; } }
        .animate-dash { animation: dash 1s linear infinite; }
      `}} />
    </div>
  );
};

export default TheMapView;
