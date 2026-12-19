
import React from 'react';
import { LevelData, AppSettings, MapPack } from '../types';

interface MapPacksViewProps {
  levels: LevelData[];
  settings: AppSettings;
  onUpdateSettings: (s: AppSettings) => void;
  onSelectLevel: (l: LevelData) => void;
  onBack: () => void;
}

const PACKS: MapPack[] = [
  { id: 'p1', name: 'Alpha Pack', levelIds: ['default-1', 'default-2', 'default-3'], starsReward: 5, color: 'from-blue-600 to-cyan-500' },
  { id: 'p2', name: 'Beginner Pack', levelIds: ['default-1', 'default-2'], starsReward: 3, color: 'from-emerald-600 to-teal-500' },
  { id: 'p3', name: 'Demon Pack 1', levelIds: ['default-3'], starsReward: 10, color: 'from-red-600 to-purple-600' }
];

const MapPacksView: React.FC<MapPacksViewProps> = ({ levels, settings, onUpdateSettings, onSelectLevel, onBack }) => {
  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col p-6 overflow-hidden">
      <div className="w-full max-w-4xl mx-auto flex flex-col h-full">
        <div className="flex items-center justify-between mb-12 shrink-0">
          <button onClick={onBack} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white">
            <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
          </button>
          <h2 className="text-4xl font-black italic tracking-tighter text-white">MAP <span className="text-orange-400">PACKS</span></h2>
          <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-full border border-white/10">
             <span className="text-yellow-400 text-xl font-black">🪙 {settings.user.secretCoins}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pr-2 scrollbar-hide pb-12">
          {PACKS.map(pack => {
            const isCompleted = settings.completedMapPacks.includes(pack.id);
            const levelsInPack = pack.levelIds.map(id => levels.find(l => l.id === id)).filter(Boolean) as LevelData[];
            const progress = levelsInPack.reduce((acc, l) => acc + (settings.personalBests[l.id] || 0), 0) / (levelsInPack.length || 1);

            return (
              <div 
                key={pack.id}
                className={`p-6 rounded-[2rem] bg-zinc-900 border-2 border-white/5 flex flex-col gap-6 transition-all hover:scale-[1.02] ${isCompleted ? 'ring-2 ring-yellow-400' : ''}`}
              >
                <div className={`h-24 w-full rounded-2xl bg-gradient-to-r ${pack.color} flex items-center justify-center text-white font-black text-2xl uppercase italic tracking-tighter shadow-lg`}>
                  {pack.name}
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-end px-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Progress</span>
                    <span className="text-sm font-black text-white">{Math.floor(progress)}%</span>
                  </div>
                  <div className="h-3 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/5">
                    <div className="h-full bg-cyan-400 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <div className="flex gap-4">
                  {levelsInPack.map((l, i) => (
                    <button 
                      key={i} 
                      onClick={() => onSelectLevel(l)}
                      className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase transition-all ${ (settings.personalBests[l.id] || 0) >= 100 ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-white hover:bg-zinc-700' }`}
                    >
                      Lvl {i+1}
                    </button>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-2 pt-4 border-t border-white/5">
                   <div className="flex gap-4">
                     <span className="text-yellow-400 font-black text-[10px] flex items-center gap-1">★ {pack.starsReward}</span>
                     <span className="text-amber-400 font-black text-[10px] flex items-center gap-1">🪙 +1</span>
                   </div>
                   {isCompleted && <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter">Collected</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MapPacksView;
