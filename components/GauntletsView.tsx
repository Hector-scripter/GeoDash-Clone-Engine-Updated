
import React, { useState } from 'react';
import { LevelData, AppSettings, Gauntlet } from '../types';
import DifficultyFace from './DifficultyFace';

interface GauntletsViewProps {
  levels: LevelData[];
  settings: AppSettings;
  onSelectLevel: (l: LevelData) => void;
  onBack: () => void;
}

const GAUNTLETS: Gauntlet[] = [
  { id: 'g-fire', name: 'Fire Gauntlet', levelIds: ['main-1', 'main-2', 'world1-1', 'world1-1', 'world1-1'], color: 'bg-orange-600', accent: 'text-orange-400', glow: 'shadow-[0_0_30px_rgba(234,88,12,0.4)]' },
  { id: 'g-ice', name: 'Ice Gauntlet', levelIds: ['main-2', 'main-1', 'world1-1', 'world1-1', 'world1-1'], color: 'bg-cyan-600', accent: 'text-cyan-400', glow: 'shadow-[0_0_30px_rgba(8,145,178,0.4)]' },
  { id: 'g-poison', name: 'Poison Gauntlet', levelIds: ['main-1', 'main-2', 'world1-1', 'world1-1', 'world1-1'], color: 'bg-emerald-600', accent: 'text-emerald-400', glow: 'shadow-[0_0_30px_rgba(5,150,105,0.4)]' },
  { id: 'g-shadow', name: 'Shadow Gauntlet', levelIds: ['main-14', 'main-14', 'main-14', 'main-14', 'main-14'], color: 'bg-purple-800', accent: 'text-purple-400', glow: 'shadow-[0_0_30px_rgba(107,33,168,0.4)]' },
  { id: 'g-lava', name: 'Lava Gauntlet', levelIds: ['main-2', 'main-1', 'world1-1', 'world1-1', 'world1-1'], color: 'bg-red-700', accent: 'text-red-400', glow: 'shadow-[0_0_30px_rgba(185,28,28,0.4)]' },
  { id: 'g-chaos', name: 'Chaos Gauntlet', levelIds: ['main-1', 'main-2', 'main-14', 'world1-1', 'world1-1'], color: 'bg-zinc-800', accent: 'text-white', glow: 'shadow-[0_0_30px_rgba(255,255,255,0.1)]' },
];

const GauntletsView: React.FC<GauntletsViewProps> = ({ levels, settings, onSelectLevel, onBack }) => {
  const [selectedGauntlet, setSelectedGauntlet] = useState<Gauntlet | null>(null);

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col p-6 overflow-hidden relative font-['Orbitron']">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1)_0%,transparent_70%)]" />
        <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <div className="w-full max-w-6xl mx-auto flex flex-col h-full z-10">
        <div className="flex items-center justify-between mb-12 shrink-0">
          <button 
            onClick={selectedGauntlet ? () => setSelectedGauntlet(null) : onBack} 
            className="p-4 bg-zinc-900 rounded-2xl border border-white/10 text-white hover:bg-zinc-800 transition-all active:scale-95"
          >
            <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
          </button>
          
          <h2 className="text-4xl font-black italic tracking-tighter text-white uppercase">THE <span className="text-cyan-400">GAUNTLETS</span></h2>
          
          <div className="flex items-center gap-3 bg-black/40 px-6 py-2 rounded-full border border-white/10">
             <span className="text-yellow-400 font-black">⭐ {settings.user.stars}</span>
          </div>
        </div>

        {!selectedGauntlet ? (
          <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {GAUNTLETS.map(g => (
                <button 
                  key={g.id}
                  onClick={() => setSelectedGauntlet(g)}
                  className={`group relative h-48 rounded-[2.5rem] border-4 border-white/5 overflow-hidden transition-all hover:scale-[1.03] active:scale-95 ${g.glow}`}
                >
                  <div className={`absolute inset-0 ${g.color} opacity-40 group-hover:opacity-60 transition-opacity`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">⚔️</div>
                    <h3 className="text-2xl font-black text-white italic uppercase tracking-tight">{g.name}</h3>
                    <div className="mt-4 px-4 py-1 bg-black/40 rounded-full border border-white/10 text-[8px] font-black uppercase tracking-widest text-zinc-400">
                       Click to challenge
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center animate-in zoom-in duration-300">
             <div className="mb-12 text-center">
                <h3 className={`text-5xl font-black italic uppercase tracking-tighter ${selectedGauntlet.accent} mb-2`}>{selectedGauntlet.name}</h3>
                <p className="text-zinc-500 font-black uppercase text-[10px] tracking-[0.4em]">Complete all levels to unlock the grand reward</p>
             </div>

             <div className="w-full max-w-2xl space-y-4 pb-20">
                {selectedGauntlet.levelIds.map((id, idx) => {
                  const lvl = levels.find(l => l.id === id) || levels[0];
                  const pb = settings.personalBests[lvl.id] || 0;
                  const isUnlocked = idx === 0 || (settings.personalBests[selectedGauntlet.levelIds[idx-1]] || 0) >= 100;
                  
                  return (
                    <button
                      key={`${selectedGauntlet.id}-${idx}`}
                      disabled={!isUnlocked}
                      onClick={() => onSelectLevel(lvl)}
                      className={`w-full group bg-zinc-900/40 backdrop-blur-md border-2 p-6 rounded-[2rem] flex items-center gap-6 transition-all ${isUnlocked ? 'border-white/5 hover:border-white/20 hover:bg-zinc-900' : 'border-zinc-950 opacity-40 grayscale'}`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-black/40 flex items-center justify-center font-black text-white italic">
                         {idx + 1}
                      </div>
                      <DifficultyFace difficulty={lvl.difficulty} size={48} />
                      <div className="flex-1 text-left min-w-0">
                         <h4 className="text-xl font-black text-white uppercase italic tracking-tight truncate">{lvl.name}</h4>
                         <div className="h-1 w-full bg-black rounded-full mt-2 overflow-hidden border border-white/5">
                            <div 
                               className={`h-full transition-all duration-1000 ${pb >= 100 ? 'bg-yellow-400' : selectedGauntlet.color}`} 
                               style={{ width: `${pb}%` }} 
                            />
                         </div>
                      </div>
                      <div className="text-right">
                         <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Progress</div>
                         <div className={`text-lg font-black italic ${pb >= 100 ? 'text-yellow-400' : 'text-white'}`}>{pb}%</div>
                      </div>
                      {!isUnlocked && (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-700"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      )}
                    </button>
                  );
                })}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GauntletsView;
