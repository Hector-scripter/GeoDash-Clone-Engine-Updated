
import React, { useState, useMemo, useEffect } from 'react';
import { AppSettings, PlayerMode, NotificationType, ShopType } from '../types';
import PlayerIcon from './PlayerIcon';

interface ShopItem {
  id: number;
  type: 'cube' | 'ship' | 'ball' | 'ufo' | 'robot' | 'spider' | 'swing' | 'helicopter' | 'wave' | 'utility';
  mode?: PlayerMode;
  price: number;
  name: string;
  shop: ShopType;
  isSecret?: boolean;
  requiredAchievement?: string;
  utilityType?: 'SHARD_KEY';
}

const ITEMS: ShopItem[] = [
  // --- STANDARD SHOP ---
  { id: 1, type: 'cube', mode: 'CUBE', price: 100, name: 'Crosstown', shop: 'STANDARD' },
  { id: 2, type: 'cube', mode: 'CUBE', price: 250, name: 'Double Box', shop: 'STANDARD' },
  { id: 3, type: 'cube', mode: 'CUBE', price: 500, name: 'Dotty', shop: 'STANDARD' },
  { id: 4, type: 'cube', mode: 'CUBE', price: 1000, name: 'Vortex', shop: 'STANDARD' },
  { id: 1, type: 'ship', mode: 'SHIP', price: 150, name: 'Rocket', shop: 'STANDARD' },
  { id: 2, type: 'ship', mode: 'SHIP', price: 300, name: 'Cargo', shop: 'STANDARD' },
  { id: 1, type: 'ball', mode: 'BALL', price: 200, name: 'Sawblade', shop: 'STANDARD' },
  { id: 1, type: 'ufo', mode: 'UFO', price: 200, name: 'Spiky Disc', shop: 'STANDARD' },
  
  // --- COMMUNITY SHOP ---
  { id: 30, type: 'cube', mode: 'CUBE', price: 1500, name: 'Pixel Dash', shop: 'COMMUNITY' },
  { id: 31, type: 'cube', mode: 'CUBE', price: 2000, name: 'The Creator', shop: 'COMMUNITY' },
  { id: 32, type: 'cube', mode: 'CUBE', price: 2500, name: 'Logic Gate', shop: 'COMMUNITY' },
  { id: 30, type: 'ship', mode: 'SHIP', price: 1200, name: 'Steam Punk', shop: 'COMMUNITY' },
  { id: 30, type: 'ufo', mode: 'UFO', price: 1800, name: 'Deep Sea', shop: 'COMMUNITY' },
  { id: 30, type: 'wave', mode: 'WAVE', price: 3000, name: 'Digital Trail', shop: 'COMMUNITY' },

  // --- SECRET SHOP ---
  { id: 10, type: 'cube', mode: 'CUBE', price: 5000, name: 'Death Mask', shop: 'SECRET' },
  { id: 11, type: 'cube', mode: 'CUBE', price: 7500, name: 'The Reaper', shop: 'SECRET' },
  { id: 10, type: 'wave', mode: 'WAVE', price: 4000, name: 'Demon Dart', shop: 'SECRET' },
  { id: 10, type: 'robot', mode: 'ROBOT', price: 6000, name: 'Hell-Bot', shop: 'SECRET' },
  { id: 99, type: 'cube', mode: 'CUBE', price: 777, name: 'The Glitch', shop: 'SECRET', isSecret: true, requiredAchievement: 'ach-secret-thankgod' },

  // --- DIAMOND SHOP (Mechanic) ---
  { id: 20, type: 'cube', mode: 'CUBE', price: 200, name: 'Cyber Crystal', shop: 'DIAMOND' },
  { id: 21, type: 'cube', mode: 'CUBE', price: 500, name: 'Prism Gear', shop: 'DIAMOND' },
  { id: 20, type: 'ship', mode: 'SHIP', price: 450, name: 'Light Speed', shop: 'DIAMOND' },
  { id: 20, type: 'swing', mode: 'SWING', price: 350, name: 'Diamond Duo', shop: 'DIAMOND' },
  { id: 20, type: 'helicopter', mode: 'HELICOPTER', price: 600, name: 'Crystal Blades', shop: 'DIAMOND' },
  { id: 100, type: 'utility', price: 50, name: 'Shard Key', shop: 'DIAMOND', utilityType: 'SHARD_KEY' },

  // --- COLLECTOR SHOP ---
  { id: 40, type: 'cube', mode: 'CUBE', price: 12000, name: 'Ancient God', shop: 'COLLECTOR' },
  { id: 41, type: 'cube', mode: 'CUBE', price: 15000, name: 'Chronos', shop: 'COLLECTOR' },
  { id: 40, type: 'ship', mode: 'SHIP', price: 8000, name: 'Golden Galleon', shop: 'COLLECTOR' },
  { id: 40, type: 'spider', mode: 'SPIDER', price: 10000, name: 'Void Weaver', shop: 'COLLECTOR' },
  { id: 40, type: 'wave', mode: 'WAVE', price: 9000, name: 'Cosmic Ray', shop: 'COLLECTOR' },

  // --- ADDITIONAL POOL FOR DAILY SHOP ---
  { id: 50, type: 'cube', mode: 'CUBE', price: 300, name: 'Neon Box', shop: 'DAILY' },
  { id: 51, type: 'cube', mode: 'CUBE', price: 600, name: 'Skull Face', shop: 'DAILY' },
  { id: 52, type: 'cube', mode: 'CUBE', price: 900, name: 'Gradiant', shop: 'DAILY' },
  { id: 50, type: 'ship', mode: 'SHIP', price: 500, name: 'Jetstream', shop: 'DAILY' },
  { id: 51, type: 'ship', mode: 'SHIP', price: 1000, name: 'UFO Hunter', shop: 'DAILY' },
  { id: 50, type: 'ufo', mode: 'UFO', price: 400, name: 'Disc', shop: 'DAILY' },
  { id: 50, type: 'wave', mode: 'WAVE', price: 800, name: 'Pulse Line', shop: 'DAILY' },
  { id: 51, type: 'wave', mode: 'WAVE', price: 1500, name: 'Shadow Streak', shop: 'DAILY' },
  { id: 50, type: 'ball', mode: 'BALL', price: 600, name: 'Tech Core', shop: 'DAILY' },
  { id: 50, type: 'robot', mode: 'ROBOT', price: 1200, name: 'Mini-Me', shop: 'DAILY' },
  { id: 50, type: 'spider', mode: 'SPIDER', price: 1400, name: 'Widow', shop: 'DAILY' },
];

interface ShopViewProps {
  settings: AppSettings;
  shopType: ShopType;
  onUpdate: (settings: AppSettings) => void;
  onBack: () => void;
  onNotify: (type: NotificationType, title: string, message?: string, reward?: number) => void;
}

const ShopView: React.FC<ShopViewProps> = ({ settings, shopType, onUpdate, onBack, onNotify }) => {
  const [tab, setTab] = useState<'cube' | 'ship' | 'ball' | 'ufo' | 'robot' | 'spider' | 'swing' | 'helicopter' | 'wave' | 'utility'>('cube');
  const [timeLeftStr, setTimeLeftStr] = useState("00:00:00");

  useEffect(() => {
    if (shopType !== 'DAILY') return;
    const interval = setInterval(() => {
        const now = new Date();
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const diff = tomorrow.getTime() - now.getTime();
        const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
        const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
        const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
        setTimeLeftStr(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, [shopType]);

  const shopConfig = useMemo(() => {
    switch (shopType) {
      case 'SECRET': return { title: 'SECRET SHOP', color: 'text-red-500', accent: 'bg-red-500', border: 'border-red-500/20', currency: 'ORBS' };
      case 'DIAMOND': return { title: 'THE MECHANIC', color: 'text-blue-400', accent: 'bg-blue-400', border: 'border-blue-500/20', currency: 'DIAMONDS' };
      case 'COMMUNITY': return { title: 'COMMUNITY SHOP', color: 'text-emerald-400', accent: 'bg-emerald-400', border: 'border-emerald-500/20', currency: 'ORBS' };
      case 'COLLECTOR': return { title: 'THE COLLECTOR', color: 'text-purple-400', accent: 'bg-purple-400', border: 'border-purple-500/20', currency: 'ORBS' };
      case 'DAILY': return { title: 'DAILY DEALS', color: 'text-yellow-400', accent: 'bg-yellow-400', border: 'border-yellow-400/20', currency: 'ORBS' };
      default: return { title: 'THE SHOP', color: 'text-cyan-400', accent: 'bg-cyan-400', border: 'border-cyan-400/20', currency: 'ORBS' };
    }
  }, [shopType]);

  const currentBalance = shopConfig.currency === 'DIAMONDS' ? settings.user.diamonds : settings.manaOrbs;

  const dailySelection = useMemo(() => {
    if (shopType !== 'DAILY') return null;
    const dateStr = new Date().toDateString();
    const seed = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const pool = ITEMS.filter(i => i.shop === 'DAILY' || i.shop === 'STANDARD');
    const result: ShopItem[] = [];
    const usedIndices = new Set<number>();
    
    for (let i = 0; i < 12; i++) {
        let index = (seed + (i * 37)) % pool.length;
        while(usedIndices.has(index)) index = (index + 1) % pool.length;
        usedIndices.add(index);
        const item = pool[index];
        result.push({ ...item, price: Math.floor(item.price * 0.7) });
    }
    return result;
  }, [shopType]);

  const buyItem = (item: ShopItem) => {
    if (currentBalance < item.price) {
      onNotify('ERROR', 'INSUFFICIENT FUNDS', `You need ${item.price - currentBalance} more ${shopConfig.currency.toLowerCase()} to purchase ${item.name}`);
      return;
    }
    const newSettings = { ...settings, user: { ...settings.user } };
    
    if (shopConfig.currency === 'DIAMONDS') {
        newSettings.user.diamonds -= item.price;
    } else {
        newSettings.manaOrbs -= item.price;
        newSettings.stats.orbsSpent = (settings.stats.orbsSpent || 0) + item.price;
    }

    if (item.type === 'utility') {
        if (item.utilityType === 'SHARD_KEY') {
            newSettings.user.shardKeys += 1;
        }
    } else if (item.mode) {
        if (item.type === 'cube') newSettings.unlockedCubes = [...settings.unlockedCubes, item.id];
        if (item.type === 'ship') newSettings.unlockedShips = [...settings.unlockedShips, item.id];
        if (item.type === 'ball') newSettings.unlockedBalls = [...settings.unlockedBalls, item.id];
        if (item.type === 'ufo') newSettings.unlockedUfos = [...settings.unlockedUfos, item.id];
        if (item.type === 'robot') newSettings.unlockedRobots = [...settings.unlockedRobots, item.id];
        if (item.type === 'spider') newSettings.unlockedSpiders = [...settings.unlockedSpiders, item.id];
        if (item.type === 'swing') newSettings.unlockedSwings = [...settings.unlockedSwings, item.id];
        if (item.type === 'helicopter') newSettings.unlockedHelicopters = [...settings.unlockedHelicopters, item.id];
        if (item.type === 'wave') newSettings.unlockedWaves = [...settings.unlockedWaves, item.id];
    }
    
    onNotify('SUCCESS', 'PURCHASE COMPLETE', `Acquired: ${item.name}`);
    onUpdate(newSettings);
  };

  const isUnlocked = (item: ShopItem) => {
    if (item.type === 'utility') return false; // Utilities can be bought multiple times
    if (!item.mode) return false;
    if (item.type === 'cube') return settings.unlockedCubes.includes(item.id);
    if (item.type === 'ship') return settings.unlockedShips.includes(item.id);
    if (item.type === 'ball') return settings.unlockedBalls.includes(item.id);
    if (item.type === 'ufo') return settings.unlockedUfos.includes(item.id);
    if (item.type === 'robot') return settings.unlockedRobots.includes(item.id);
    if (item.type === 'spider') return settings.unlockedSpiders.includes(item.id);
    if (item.type === 'swing') return settings.unlockedSwings.includes(item.id);
    if (item.type === 'helicopter') return settings.unlockedHelicopters.includes(item.id);
    if (item.type === 'wave') return settings.unlockedWaves.includes(item.id);
    return false;
  };

  const tabs = useMemo(() => {
    const base = ['cube', 'ship', 'helicopter', 'wave', 'ball', 'swing', 'ufo', 'robot', 'spider'];
    if (shopType === 'DIAMOND') return [...base, 'utility'];
    return base;
  }, [shopType]);

  const filteredItems = useMemo(() => {
    const list = shopType === 'DAILY' ? (dailySelection || []) : ITEMS.filter(i => i.shop === shopType);
    return list.filter(i => {
        if (i.type !== tab) return false;
        if (i.requiredAchievement && !settings.unlockedAchievements.includes(i.requiredAchievement)) return false;
        return true;
    });
  }, [shopType, dailySelection, tab, settings.unlockedAchievements]);

  const isDaily = shopType === 'DAILY';

  return (
    <div className={`w-full h-full flex flex-col items-center p-4 sm:p-8 overflow-y-auto font-['Orbitron'] transition-colors duration-1000 ${isDaily ? 'bg-[#0a0800]' : 'bg-zinc-950'}`}>
      
      {isDaily && (
          <div className="absolute inset-0 pointer-events-none opacity-20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(250,204,21,0.2)_0%,transparent_70%)]" />
              <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-10" />
          </div>
      )}

      <div className={`w-full max-w-5xl border-4 rounded-[2.5rem] sm:rounded-[3.5rem] p-6 sm:p-10 shadow-2xl relative animate-in zoom-in duration-500 overflow-hidden flex flex-col ${isDaily ? 'bg-zinc-900/40 border-yellow-500/30 shadow-yellow-500/10' : 'bg-zinc-900 border-white/10'}`}>
        
        {isDaily && (
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400 blur-[80px] rounded-full opacity-20 animate-pulse" />
        )}

        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 relative z-10 shrink-0">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className={`text-4xl sm:text-6xl font-black italic ${shopConfig.color} drop-shadow-[0_0_15px_currentColor] tracking-tighter uppercase`}>
                {shopConfig.title}
            </h2>
            <div className="flex items-center gap-2 mt-2">
                <div className={`h-1 w-8 rounded-full ${shopConfig.accent}`} />
                <p className="text-zinc-500 font-black uppercase tracking-widest text-[9px]">
                    {isDaily ? 'Limited inventory • Midnight Rotation' : `Premium gear for ${shopConfig.currency}`}
                </p>
            </div>
          </div>
          
          {isDaily && (
              <div className="bg-black/60 border-2 border-yellow-500/40 px-6 py-4 rounded-3xl flex flex-col items-center justify-center shadow-xl animate-bounce-subtle">
                  <div className="text-[8px] font-black text-yellow-500 uppercase tracking-widest mb-1">Time Remaining</div>
                  <div className="text-3xl font-black text-white font-mono tracking-tighter">{timeLeftStr}</div>
              </div>
          )}

          <div className="flex gap-4">
            <div className={`flex items-center gap-3 bg-black/60 px-6 py-3 rounded-2xl border ${shopConfig.border} shadow-inner`}>
                <div className={`w-4 h-4 rounded-full ${shopConfig.accent} shadow-[0_0_10px_currentColor] animate-pulse`} />
                <span className="text-2xl font-black text-white">{currentBalance.toLocaleString()}</span>
            </div>
            <button onClick={onBack} className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all active:scale-95 group">
                <svg width="20" height="20" viewBox="0 0 16 16" fill="white" className="group-hover:-translate-x-1 transition-transform"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
            </button>
          </div>
        </div>

        <div className="flex gap-2 mb-10 overflow-x-auto pb-4 no-scrollbar shrink-0 relative z-10">
          {tabs.map(t => (
            <button 
                key={t} onClick={() => setTab(t as any)} 
                className={`px-6 py-3 rounded-xl font-black uppercase tracking-widest transition-all border shrink-0 text-[10px] ${tab === t ? `${shopConfig.accent} border-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-105` : 'bg-white/5 border-white/5 text-zinc-500 hover:border-white/20'}`}
            >
                {t}S
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto pr-2 pb-10 relative z-10 custom-shop-scroll">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map(item => {
                const unlocked = isUnlocked(item);
                const showSecret = !item.isSecret || unlocked || settings.manaOrbs === 777;
                
                return (
                  <div key={`${item.type}-${item.id}`} className={`group relative p-6 rounded-[2rem] border-4 flex flex-col items-center gap-6 transition-all duration-300 ${isDaily && !unlocked ? 'bg-gradient-to-br from-yellow-600/10 to-transparent border-yellow-500/20 hover:border-yellow-400 hover:bg-yellow-500/5' : unlocked ? 'bg-zinc-800/40 border-white/5 opacity-50 grayscale' : 'bg-zinc-800 border-zinc-700 hover:border-cyan-500/50'}`}>
                    
                    {isDaily && !unlocked && (
                        <div className="absolute top-4 right-4 bg-red-600 text-white text-[8px] font-black px-2 py-1 rounded-md shadow-lg animate-pulse z-20">FLASH DEAL</div>
                    )}

                    <div className={`w-28 h-28 bg-black/60 rounded-3xl flex items-center justify-center relative border-2 transition-transform duration-500 group-hover:scale-105 ${isDaily && !unlocked ? 'border-yellow-500/40 shadow-[0_0_20px_rgba(250,204,21,0.1)]' : 'border-white/5'}`}>
                      {item.type === 'utility' ? (
                          <div className="text-5xl">🗝️✨</div>
                      ) : showSecret ? (
                        <PlayerIcon 
                          mode={item.mode!} 
                          id={item.id} 
                          primaryColor={item.isSecret ? '#ffffff' : settings.playerColor} 
                          secondaryColor={item.isSecret ? '#ff00ff' : settings.playerColorSecondary} 
                          size={70}
                        />
                      ) : (
                        <span className="text-5xl font-black text-zinc-800">?</span>
                      )}
                      
                      {item.isSecret && (
                          <div className="absolute -top-3 -left-3 bg-purple-600 text-white text-[7px] font-black px-3 py-1 rounded-full shadow-xl border border-white/20">ARCHIVED</div>
                      )}
                    </div>

                    <div className="text-center space-y-1">
                      <h3 className={`text-xl font-black uppercase tracking-tighter ${item.isSecret && !unlocked ? 'text-purple-400' : 'text-white'} truncate max-w-[180px]`}>
                        {showSecret ? item.name : 'ENCRYPTED'}
                      </h3>
                      <div className="flex items-center justify-center gap-2">
                        {isDaily && !unlocked && (
                            <span className="text-zinc-600 line-through text-xs font-bold">{Math.floor(item.price / 0.7)}</span>
                        )}
                        <div className="flex items-center gap-1.5">
                          <div className={`w-2.5 h-2.5 rounded-full ${shopConfig.accent}`} />
                          <span className={`text-lg font-black ${isDaily ? 'text-yellow-400' : 'text-white'}`}>{item.price.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      disabled={unlocked} 
                      onClick={() => buyItem(item)} 
                      className={`w-full py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all overflow-hidden relative ${unlocked ? 'bg-zinc-700 text-zinc-500 cursor-default' : isDaily ? 'bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-[1.03] active:scale-95' : `${shopConfig.accent} hover:opacity-90 text-black shadow-lg hover:scale-105 active:scale-95`}`}
                    >
                      {isDaily && !unlocked && (
                          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-transparent animate-shimmer" />
                      )}
                      {unlocked ? 'COLLECTED' : isDaily ? 'ACQUIRE DEAL' : 'PURCHASE'}
                    </button>

                    {isDaily && !unlocked && (
                        <div className="absolute -bottom-3 bg-yellow-500 text-black text-[9px] font-black px-4 py-1 rounded-full shadow-xl border-2 border-zinc-900 group-hover:scale-110 transition-transform">SAVE 30%</div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-32 text-center opacity-20 relative z-10">
              <div className="text-7xl mb-4">📦</div>
              <p className="text-3xl font-black uppercase tracking-[0.2em] italic">Vault Depleted</p>
              <p className="text-xs font-bold mt-4 uppercase tracking-[0.4em] text-zinc-500">
                  {isDaily ? 'Resupplying assets from the world server...' : 'Check alternative categories for stock'}
              </p>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
        .animate-shimmer { animation: shimmer 2s infinite; }
        @keyframes bounce-subtle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        .animate-bounce-subtle { animation: bounce-subtle 3s ease-in-out infinite; }
        .text-glow-amber { text-shadow: 0 0 20px rgba(245,158,11,0.5); }
        .text-glow-purple { text-shadow: 0 0 20px rgba(139,92,246,0.5); }
        .custom-shop-scroll::-webkit-scrollbar { width: 4px; }
        .custom-shop-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.05); border-radius: 2px; }
      `}} />
    </div>
  );
};

export default ShopView;
