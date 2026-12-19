
import React, { useState, useMemo } from 'react';
import { AppSettings, ShardType, NotificationType } from '../types';
import { SHARD_METADATA, SFX_URLS } from '../constants';

interface ShardsViewProps {
  settings: AppSettings;
  onUpdate: (s: AppSettings) => void;
  onBack: () => void;
  onNotify: (type: NotificationType, title: string, message?: string) => void;
  onGetMoreKeys?: () => void;
}

const PATH_ORDER: ShardType[] = [
  'FIRE', 'ICE', 'POISON', 'SHADOW', 'LAVA', 
  'EARTH', 'BLOOD', 'METAL', 'LIGHT', 'SOUL'
];

const ShardsView: React.FC<ShardsViewProps> = ({ settings, onUpdate, onBack, onNotify, onGetMoreKeys }) => {
  const [selectedShard, setSelectedShard] = useState<ShardType | null>(null);
  const user = settings.user;

  const playSound = (url: string, vol = 0.5) => {
    const audio = new Audio(url);
    audio.volume = (settings.sfxVolume / 100) * vol;
    audio.play().catch(() => {});
  };

  const handleSlotClick = (shard: ShardType) => {
    playSound(SFX_URLS.ORB, 0.4);
    setSelectedShard(shard === selectedShard ? null : shard);
  };

  const getSlotDecoration = (type: ShardType) => {
    switch (type) {
      case 'FIRE': return <div className="absolute -top-4 w-10 h-10 bg-orange-600/40 blur-lg rounded-full animate-pulse" />;
      case 'ICE': return <div className="absolute -top-2 flex gap-1"><div className="w-1 h-4 bg-cyan-200/40 rounded-full rotate-12" /><div className="w-1 h-3 bg-cyan-100/40 rounded-full -rotate-12" /></div>;
      case 'POISON': return <div className="absolute -bottom-3 flex gap-1"><div className="w-1.5 h-4 bg-emerald-500/40 rounded-full animate-bounce" /><div className="w-1.5 h-3 bg-emerald-400/40 rounded-full animate-bounce delay-75" /></div>;
      case 'LAVA': return <div className="absolute inset-0 bg-red-600/10 blur-sm rounded-lg" />;
      case 'SHADOW': return <div className="absolute -inset-2 border-2 border-purple-500/20 rounded-full animate-spin-slow" />;
      case 'LIGHT': return <div className="absolute -top-3 w-8 h-8 bg-yellow-200/20 blur-md rounded-full" />;
      default: return null;
    }
  };

  return (
    <div className="w-full h-full bg-[#1a1a1a] flex flex-col items-center justify-center p-4 relative overflow-hidden font-['Orbitron'] select-none">
      {/* Darkened background overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center animate-in fade-in zoom-in duration-500">
        
        {/* Back Button (Matches Yellow X in Image) */}
        <button 
          onClick={onBack}
          className="absolute -top-20 -left-10 lg:-left-20 w-16 h-16 bg-[#e9d11a] border-4 border-black rounded-xl flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,0.5)] group hover:scale-110 active:scale-95 transition-all"
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* The Paths of Power Wheel */}
        <div className="relative w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] flex items-center justify-center">
          
          {/* Central Stone Disc */}
          <div className="absolute w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#5a6a7a] border-8 border-[#3a4a5a] shadow-[inset_0_0_50px_rgba(0,0,0,0.5),8px_8px_0px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center text-center overflow-hidden">
             {/* Stone texture effect */}
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] rotate-45" />
             <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
             
             {/* Center Text */}
             <div className="relative z-10 space-y-2 sm:space-y-4">
                <h2 className="text-3xl sm:text-5xl font-black italic tracking-tighter text-[#ffff00] drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] leading-none">
                  PATHS
                </h2>
                <div className="text-xl sm:text-3xl font-black text-[#ffff00] drop-shadow-[3px_3px_0px_rgba(0,0,0,1)] opacity-80">
                  OF
                </div>
                <h2 className="text-3xl sm:text-5xl font-black italic tracking-tighter text-[#ffff00] drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] leading-none">
                  POWER
                </h2>
             </div>
          </div>

          {/* Shard Slots arranged in a circle */}
          {PATH_ORDER.map((shard, idx) => {
            const angle = (idx * 36) - 90; // Start at top
            const radius = window.innerWidth < 640 ? 145 : 220;
            const x = Math.cos(angle * Math.PI / 180) * radius;
            const y = Math.sin(angle * Math.PI / 180) * radius;
            const count = user.shards[shard] || 0;
            const meta = SHARD_METADATA[shard];
            const isSelected = selectedShard === shard;

            return (
              <div 
                key={shard}
                className="absolute transition-transform duration-500"
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                <button
                  onClick={() => handleSlotClick(shard)}
                  className={`group relative w-16 h-16 sm:w-20 sm:h-20 bg-[#333] border-4 border-black flex items-center justify-center transition-all ${isSelected ? 'scale-125 z-50 border-[#ffff00]' : 'hover:scale-110'}`}
                  style={{ 
                    clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                    backgroundColor: count > 0 ? meta.color + '40' : '#4d4d4d'
                  }}
                >
                  {/* Slot Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/20" />
                  
                  {/* Icon */}
                  <div className="relative z-10 flex flex-col items-center">
                    {count > 0 ? (
                      <span className="text-2xl sm:text-3xl drop-shadow-md">{meta.icon}</span>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" className="opacity-40">
                        <rect x="3" y="11" width="18" height="11" rx="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    )}
                  </div>

                  {/* Quantity Badge if collected */}
                  {count > 0 && !isSelected && (
                    <div className="absolute bottom-1 right-2 bg-black/60 text-[8px] font-black text-white px-1 rounded">
                      {count}
                    </div>
                  )}

                  {/* Elemental Decorations */}
                  {getSlotDecoration(shard)}
                </button>
                
                {/* Selection Highlight */}
                {isSelected && (
                    <div className="absolute -inset-4 border-4 border-[#ffff00] animate-pulse pointer-events-none" style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Utility Buttons */}
        <div className="mt-12 flex gap-8">
           <button 
             className="w-16 h-16 sm:w-20 sm:h-20 bg-[#6b4e31] border-4 border-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
             title="Path History"
           >
              <div className="text-2xl">📜</div>
           </button>
           <button 
             className="w-16 h-16 sm:w-20 sm:h-20 bg-[#3a4a5a] border-4 border-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
             title="Shard Forging"
           >
              <div className="text-2xl">💎</div>
           </button>
        </div>

        {/* Detail Panel (Appears when a shard is selected) */}
        {selectedShard && (
           <div className="mt-12 w-full max-w-lg bg-black/80 border-4 border-[#ffff00]/30 p-8 rounded-[2rem] text-center animate-in slide-in-from-bottom-4 duration-300">
              <div className="flex items-center justify-center gap-4 mb-4">
                 <span className="text-5xl">{SHARD_METADATA[selectedShard].icon}</span>
                 <div>
                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter" style={{ color: SHARD_METADATA[selectedShard].color }}>
                        {selectedShard} SHARD
                    </h3>
                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Mastery: {user.shards[selectedShard] || 0} Collected</p>
                 </div>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-bold uppercase mb-6 tracking-wide">
                Channeling the essence of {selectedShard.toLowerCase()} increases your dash resonance. 
                Complete world levels to harvest more power.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedShard(null)}
                  className="flex-1 py-3 bg-zinc-800 text-white font-black rounded-xl text-[10px] uppercase tracking-widest border border-white/10"
                >
                  Close Data
                </button>
                <button 
                  onClick={onGetMoreKeys}
                  className="flex-1 py-3 bg-[#ffff00] text-black font-black rounded-xl text-[10px] uppercase tracking-widest border-2 border-black"
                >
                  Buy Energy
                </button>
              </div>
           </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
      `}} />
    </div>
  );
};

export default ShardsView;
