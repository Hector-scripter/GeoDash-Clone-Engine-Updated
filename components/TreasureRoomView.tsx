
import React, { useState, useMemo } from 'react';
import { AppSettings, NotificationType, ShardType } from '../types';
import { SFX_URLS, SHARD_METADATA } from '../constants';
import PlayerIcon from './PlayerIcon';

interface TreasureRoomViewProps {
  settings: AppSettings;
  onUpdate: (s: AppSettings) => void;
  onBack: () => void;
  onNotify: (type: NotificationType, title: string, message?: string) => void;
  onViewShards?: () => void;
}

interface ChestReward {
  orbs: number;
  diamonds: number;
  iconId?: number;
  shard?: ShardType;
}

interface ChestType {
  id: 'iron' | 'gold' | 'diamond';
  cost: number;
  total: number;
  bodyColor: string;
  hornColor: string;
  eyeColor: string;
}

const CHEST_TYPES: ChestType[] = [
  { id: 'iron', cost: 1, total: 400, bodyColor: '#4d4d4d', hornColor: '#cccccc', eyeColor: '#ffffff' },
  { id: 'gold', cost: 5, total: 100, bodyColor: '#4b1d5e', hornColor: '#ffcc00', eyeColor: '#ff9900' },
  { id: 'diamond', cost: 10, total: 60, bodyColor: '#8a0a0a', hornColor: '#ffcc00', eyeColor: '#00ffff' },
];

const TIER_PAGES = [
  { name: 'TIER 1', theme: 'bg-[#3c0c4d]' },
  { name: 'TIER 2', theme: 'bg-[#1a0522]' },
  { name: 'TIER 3', theme: 'bg-[#0a0508]' },
  { name: 'TIER 4', theme: 'bg-[#2b0a0a]' },
  { name: 'TIER 5', theme: 'bg-[#0a202b]' },
];

const DemonChestSprite = ({ type, isOpening }: { type: ChestType, isOpening: boolean }) => {
  return (
    <div className={`relative w-40 h-40 flex items-center justify-center transition-transform duration-300 ${isOpening ? 'scale-110' : 'group-hover:scale-105'}`}>
      {/* Horns */}
      <div className="absolute -top-2 w-full flex justify-between px-6 z-0">
         <div className="w-8 h-10 -rotate-12 rounded-t-full border-4 border-black" style={{ backgroundColor: type.hornColor }} />
         <div className="w-8 h-10 rotate-12 rounded-t-full border-4 border-black" style={{ backgroundColor: type.hornColor }} />
      </div>

      {/* Main Body */}
      <div className="relative w-32 h-28 rounded-2xl border-4 border-black shadow-2xl z-10 overflow-hidden" style={{ backgroundColor: type.bodyColor }}>
        <div className="mt-4 flex flex-col items-center gap-2">
            <div className="flex gap-10">
                <div className="w-5 h-5 rounded-full border-4 border-black animate-pulse" style={{ backgroundColor: type.eyeColor, boxShadow: `0 0 15px ${type.eyeColor}` }} />
                <div className="w-5 h-5 rounded-full border-4 border-black animate-pulse" style={{ backgroundColor: type.eyeColor, boxShadow: `0 0 15px ${type.eyeColor}` }} />
            </div>
            <div className="mt-2 w-20 h-8 bg-black rounded-b-xl flex items-start justify-center gap-1 px-2 pt-0.5">
                <div className="w-2 h-3 bg-white clip-tooth" />
                <div className="w-2 h-4 bg-white clip-tooth" />
                <div className="w-2 h-4 bg-white clip-tooth" />
                <div className="w-2 h-3 bg-white clip-tooth" />
            </div>
        </div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-12 bg-black/30 border-r-2 border-black" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-12 bg-black/30 border-l-2 border-black" />
      </div>
      <style dangerouslySetInnerHTML={{ __html: `.clip-tooth { clip-path: polygon(0% 0%, 100% 0%, 50% 100%); }` }} />
    </div>
  );
};

const TreasureRoomView: React.FC<TreasureRoomViewProps> = ({ settings, onUpdate, onBack, onNotify, onViewShards }) => {
  const [activeReward, setActiveReward] = useState<ChestReward | null>(null);
  const [openingTypeId, setOpeningTypeId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  
  const [vaultData, setVaultData] = useState<Record<string, { count: number, lastReward?: ChestReward }>>({});

  const playSound = (url: string, vol = 0.5) => {
    const audio = new Audio(url);
    audio.volume = (settings.sfxVolume / 100) * vol;
    audio.play().catch(() => {});
  };

  const handleOpenChest = async (type: ChestType) => {
    if (openingTypeId) return;

    if (settings.user.keys < type.cost) {
      onNotify('ERROR', 'NOT ENOUGH KEYS!', `Collect more Demon Keys to open this cache.`);
      playSound(SFX_URLS.DEATH, 0.3);
      return;
    }

    setOpeningTypeId(type.id);
    playSound(SFX_URLS.PAD, 0.4);

    await new Promise(r => setTimeout(r, 800));
    
    let orbs = 0, diamonds = 0, iconId: number | undefined, shard: ShardType | undefined;
    
    const shardList: ShardType[] = Object.keys(SHARD_METADATA) as ShardType[];
    
    if (type.id === 'iron') {
        orbs = Math.floor(Math.random() * 150) + 50;
        diamonds = Math.floor(Math.random() * 10) + 5;
        if (Math.random() > 0.7) shard = shardList[Math.floor(Math.random() * shardList.length)];
    } else if (type.id === 'gold') {
        orbs = Math.floor(Math.random() * 600) + 300;
        diamonds = Math.floor(Math.random() * 40) + 20;
        if (Math.random() > 0.7) iconId = 80 + Math.floor(Math.random() * 5);
        if (Math.random() > 0.4) shard = shardList[Math.floor(Math.random() * shardList.length)];
    } else {
        orbs = Math.floor(Math.random() * 2500) + 1000;
        diamonds = Math.floor(Math.random() * 200) + 100;
        if (Math.random() > 0.4) iconId = 85 + Math.floor(Math.random() * 5);
        shard = shardList[Math.floor(Math.random() * shardList.length)]; // Guaranteed shard
    }

    const newReward: ChestReward = { orbs, diamonds, iconId, shard };
    const dataKey = `${currentPage}-${type.id}`;
    
    setVaultData(prev => ({
        ...prev,
        [dataKey]: {
            count: (prev[dataKey]?.count || 0) + 1,
            lastReward: newReward
        }
    }));
    
    setActiveReward(newReward);
    setOpeningTypeId(null);
    playSound(SFX_URLS.FINISH, 0.6);

    const newSettings = { ...settings, user: { ...settings.user } };
    newSettings.user.keys -= type.cost;
    newSettings.manaOrbs += orbs;
    newSettings.user.diamonds += diamonds;
    if (iconId && !newSettings.unlockedCubes.includes(iconId)) {
        newSettings.unlockedCubes = [...newSettings.unlockedCubes, iconId];
    }
    if (shard) {
        newSettings.user.shards = { 
            ...newSettings.user.shards, 
            [shard]: (newSettings.user.shards[shard] || 0) + 1 
        };
    }
    onUpdate(newSettings);
  };

  const closeReward = (e?: React.PointerEvent | React.MouseEvent) => {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    setActiveReward(null);
  };

  const changePage = (dir: number) => {
    const next = currentPage + dir;
    if (next >= 0 && next < TIER_PAGES.length) {
        playSound(SFX_URLS.PORTAL, 0.3);
        setCurrentPage(next);
    }
  };

  return (
    <div className={`w-full h-full flex flex-col items-center justify-between p-6 relative overflow-hidden font-['Orbitron'] select-none transition-colors duration-700 ${TIER_PAGES[currentPage].theme}`}>
      
      {/* Decorative Cobwebs */}
      <div className="absolute top-0 left-0 w-48 h-48 opacity-10 pointer-events-none">
         <svg viewBox="0 0 100 100" className="fill-white"><path d="M0,0 L100,0 L0,100 Z"/><path d="M10,0 L0,10 M20,0 L0,20 M30,0 L0,30" stroke="white" strokeWidth="1"/></svg>
      </div>
      <div className="absolute top-0 right-0 w-48 h-48 opacity-10 pointer-events-none rotate-90">
         <svg viewBox="0 0 100 100" className="fill-white"><path d="M0,0 L100,0 L0,100 Z"/><path d="M10,0 L0,10 M20,0 L0,20 M30,0 L0,30" stroke="white" strokeWidth="1"/></svg>
      </div>

      {/* Header Area */}
      <div className="w-full flex justify-between items-start z-10 px-4">
        <button onClick={onBack} className="group transition-transform hover:scale-110 active:scale-90">
           <div className="w-16 h-16 bg-[#e056fd] border-4 border-white rounded-xl flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,0.5)]">
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-r-[20px] border-r-white border-b-[12px] border-b-transparent mr-1" />
           </div>
        </button>

        <div className="flex flex-col items-center">
            <h2 className="text-4xl lg:text-6xl font-black italic uppercase text-center tracking-tight text-[#ffff00] drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] stroke-text-black">
                THE TREASURE ROOM
            </h2>
            <div className="text-2xl font-black text-[#ffcc00] mt-2 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] animate-pulse">
                {TIER_PAGES[currentPage].name}
            </div>
        </div>

        <div className="flex flex-col items-end gap-2">
            <button 
                onClick={onViewShards}
                className="group flex items-center gap-2 bg-black/40 hover:bg-cyan-500/20 px-4 py-2 rounded-xl border border-white/10 transition-all hover:border-cyan-400 shadow-xl"
            >
                <span className="text-[10px] font-black text-white uppercase tracking-widest group-hover:text-cyan-400">Shards</span>
                <div className="w-8 h-8 bg-black/60 rounded-lg flex items-center justify-center text-xl shadow-lg border border-white/5 group-hover:scale-110 transition-transform">🔮</div>
            </button>
            <div className="flex items-center gap-2">
                <span className="text-3xl font-black text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">{settings.user.keys}</span>
                <div className="w-10 h-10 bg-white rounded-lg border-4 border-black flex items-center justify-center text-xl">🔑</div>
            </div>
        </div>
      </div>

      {/* Main Chest Display with Arrows */}
      <div className="flex-1 w-full flex items-center justify-center gap-8 lg:gap-20 relative z-10">
        
        <button 
            onClick={() => changePage(-1)} 
            disabled={currentPage === 0}
            className={`absolute left-4 p-4 transition-all ${currentPage === 0 ? 'opacity-0 scale-50 pointer-events-none' : 'opacity-60 hover:opacity-100 hover:scale-110'}`}
        >
           <div className="w-0 h-0 border-t-[30px] border-t-transparent border-r-[45px] border-r-[#00ff44] border-b-[30px] border-b-transparent drop-shadow-[4px_4px_0px_rgba(0,0,0,0.5)]" />
        </button>

        <button 
            onClick={() => changePage(1)} 
            disabled={currentPage === TIER_PAGES.length - 1}
            className={`absolute right-4 p-4 transition-all ${currentPage === TIER_PAGES.length - 1 ? 'opacity-0 scale-50 pointer-events-none' : 'opacity-60 hover:opacity-100 hover:scale-110'}`}
        >
           <div className="w-0 h-0 border-t-[30px] border-t-transparent border-l-[45px] border-l-[#00ff44] border-b-[30px] border-b-transparent drop-shadow-[4px_4px_0px_rgba(0,0,0,0.5)]" />
        </button>

        <div className="flex items-center justify-center gap-12 lg:gap-24 animate-in slide-in-from-right-8 duration-500">
            {CHEST_TYPES.map(type => {
              const dataKey = `${currentPage}-${type.id}`;
              const data = vaultData[dataKey] || { count: 0 };
              const isOpening = openingTypeId === type.id;

              return (
                <div key={type.id} className="flex flex-col items-center gap-4">
                  <button
                    disabled={openingTypeId !== null}
                    onClick={() => handleOpenChest(type)}
                    className={`group relative flex flex-col items-center transition-all ${isOpening ? 'animate-chest-bounce' : 'hover:translate-y-[-8px]'}`}
                  >
                    <div className="absolute -bottom-2 w-32 h-6 bg-black/40 rounded-full blur-[2px] opacity-50" />
                    <div className="w-40 h-6 bg-zinc-900 border-t-4 border-white/10 rounded-xl shadow-2xl relative">
                        <div className="absolute inset-x-4 top-1 h-1 bg-white/5 rounded-full" />
                    </div>

                    <div className="mb-2">
                       <DemonChestSprite type={type} isOpening={isOpening} />
                    </div>

                    <div className="bg-[#ff9900] border-4 border-black rounded-lg px-6 py-1 flex items-center gap-2 shadow-lg -mt-2">
                       <span className="text-2xl font-black text-black">{type.cost} x</span>
                       <div className="w-9 h-9 bg-white border-2 border-black rounded flex items-center justify-center">
                          <span className="text-xl">🔑</span>
                       </div>
                    </div>
                  </button>
                  
                  <div className="flex flex-col items-center gap-1">
                    <div className="text-3xl font-black text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                       {data.count} / {type.total}
                    </div>
                    {data.lastReward && (
                        <button 
                            onClick={(e) => { e.stopPropagation(); setActiveReward(data.lastReward!); }}
                            className="text-[10px] font-black text-[#00ff44] hover:text-white uppercase tracking-widest transition-all underline decoration-2 underline-offset-4"
                        >
                            View Last Reward
                        </button>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      <div className="w-full flex flex-col items-center shrink-0 z-10 pb-4">
         <div className="flex gap-4 mb-6">
            {TIER_PAGES.map((_, i) => (
                <button 
                    key={i} 
                    onClick={() => setCurrentPage(i)}
                    className={`w-5 h-5 rounded-full border-4 border-black shadow-md transition-all ${i === currentPage ? 'bg-white scale-125' : 'bg-black/40 hover:bg-black/60'}`} 
                />
            ))}
         </div>
         
         <div className="w-full h-20 bg-black/40 border-t-8 border-black relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(90deg, #fff 2px, transparent 2px), linear-gradient(0deg, #fff 2px, transparent 2px)', backgroundSize: '100px 100px' }} />
         </div>
      </div>

      {/* REWARD POPUP */}
      {activeReward && (
        <div 
          className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 animate-in zoom-in duration-200 pointer-events-auto"
          onPointerDown={(e) => closeReward(e)}
        >
           <div 
             className="w-full max-w-lg bg-[#4b1d5e] border-8 border-black rounded-[4rem] p-10 flex flex-col items-center shadow-[0_0_150px_rgba(0,0,0,1)] relative overflow-hidden"
             onPointerDown={(e) => e.stopPropagation()}
           >
              <div className="absolute inset-0 bg-white/5 pointer-events-none" />
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 blur-[80px] rounded-full" />
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-yellow-400/10 blur-[80px] rounded-full" />
              
              <div className="text-9xl mb-6 animate-bounce">🎁</div>
              <h2 className="text-4xl lg:text-5xl font-black italic uppercase text-[#ffff00] tracking-tighter mb-10 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] stroke-text-black text-center">
                LOOT RECOVERED!
              </h2>
              
              <div className="w-full space-y-3 mb-10">
                 <div className="bg-black/40 border-4 border-black p-4 rounded-[2rem] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl border-2 border-black flex items-center justify-center text-3xl shadow-lg">💠</div>
                        <span className="text-lg font-black text-white uppercase tracking-widest">Mana Orbs</span>
                    </div>
                    <span className="text-4xl font-black text-[#00ffff] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">+{activeReward.orbs}</span>
                 </div>
                 
                 <div className="bg-black/40 border-4 border-black p-4 rounded-[2rem] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl border-2 border-black flex items-center justify-center text-3xl shadow-lg">💎</div>
                        <span className="text-lg font-black text-white uppercase tracking-widest">Diamonds</span>
                    </div>
                    <span className="text-4xl font-black text-[#00ccff] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">+{activeReward.diamonds}</span>
                 </div>

                 {activeReward.shard && (
                    <div className="bg-black/40 border-4 border-black p-4 rounded-[2rem] flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-black/60 rounded-xl border-2 border-white/20 flex items-center justify-center text-3xl shadow-lg" style={{ color: SHARD_METADATA[activeReward.shard].color }}>
                                {SHARD_METADATA[activeReward.shard].icon}
                            </div>
                            <span className="text-lg font-black text-white uppercase tracking-widest">{SHARD_METADATA[activeReward.shard].name}</span>
                        </div>
                        <span className="text-4xl font-black text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" style={{ color: SHARD_METADATA[activeReward.shard].color }}>+1</span>
                    </div>
                 )}

                 {activeReward.iconId !== undefined && (
                    <div className="bg-[#00ff44]/10 border-4 border-[#00ff44]/40 p-4 rounded-[2.5rem] flex items-center justify-between animate-in slide-in-from-top-4 duration-700">
                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 bg-black/60 rounded-2xl flex items-center justify-center border-4 border-black shadow-xl">
                                <PlayerIcon mode="CUBE" id={activeReward.iconId} primaryColor={settings.playerColor} secondaryColor={settings.playerColorSecondary} size={48} />
                            </div>
                            <div>
                                <span className="text-xl font-black text-[#00ff44] uppercase tracking-widest block">Unlocked!</span>
                                <span className="text-[9px] font-bold text-[#00ff44]/60 uppercase tracking-widest">Added to Icon Kit</span>
                            </div>
                        </div>
                    </div>
                 )}
              </div>

              <button 
                onClick={(e) => closeReward(e)}
                className="group w-full py-6 bg-[#ff9900] border-4 border-black rounded-[2.5rem] transition-all hover:scale-105 active:scale-95 shadow-2xl relative"
              >
                <span className="relative z-10 text-4xl font-black text-black uppercase tracking-[0.2em] drop-shadow-sm">CLOSE</span>
              </button>
           </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .stroke-text-black { -webkit-text-stroke: 4px black; }
        @keyframes chest-bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1) translateY(-10px); }
        }
        .animate-chest-bounce { animation: chest-bounce 0.15s ease-in-out infinite; }
      `}} />
    </div>
  );
};

export default TreasureRoomView;
