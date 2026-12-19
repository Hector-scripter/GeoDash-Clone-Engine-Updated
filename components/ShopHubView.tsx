
import React from 'react';
import { AppSettings, ShopType } from '../types';

interface ShopHubViewProps {
  settings: AppSettings;
  onSelectShop: (type: ShopType) => void;
  onOpenTreasure: () => void;
  onOpenShards?: () => void;
  onBack: () => void;
}

const ShopHubView: React.FC<ShopHubViewProps> = ({ settings, onSelectShop, onOpenTreasure, onOpenShards, onBack }) => {
  const shopBypass = settings.shopBypass;

  const shops = [
    { 
      id: 'DAILY' as ShopType, 
      name: 'DAILY SHOP', 
      desc: 'Random selection at huge discounts!', 
      color: 'bg-gradient-to-br from-yellow-600 to-amber-800', 
      border: 'border-yellow-400',
      icon: '⏰',
      unlocked: true,
      special: 'Refreshes every 24h'
    },
    { 
      id: 'STANDARD' as ShopType, 
      name: 'THE SHOP', 
      desc: 'Standard icons for Mana Orbs', 
      color: 'bg-cyan-600', 
      border: 'border-cyan-400',
      icon: '🛒',
      unlocked: true 
    },
    { 
      id: 'COMMUNITY' as ShopType, 
      name: 'COMMUNITY', 
      desc: 'Icons designed by the creators', 
      color: 'bg-emerald-700', 
      border: 'border-emerald-400',
      icon: '👥',
      unlocked: shopBypass || settings.user.diamonds >= 200,
      req: 'Requires 200 Diamonds'
    },
    { 
      id: 'SECRET' as ShopType, 
      name: 'SECRET SHOP', 
      desc: 'Exclusive icons for seasoned players', 
      color: 'bg-red-900', 
      border: 'border-red-600',
      icon: '👺',
      unlocked: shopBypass || settings.stats.orbsSpent >= 2000 || settings.user.secretCoins >= 10,
      req: 'Requires 2000 Orbs Spent or 10 Secret Coins'
    },
    { 
      id: 'DIAMOND' as ShopType, 
      name: 'THE MECHANIC', 
      desc: 'Exotic technology for Diamonds', 
      color: 'bg-blue-900', 
      border: 'border-blue-400',
      icon: '🛠️',
      unlocked: shopBypass || settings.user.diamonds >= 500,
      req: 'Requires 500 Diamonds'
    },
    { 
      id: 'COLLECTOR' as ShopType, 
      name: 'THE COLLECTOR', 
      desc: 'Ancient artifacts and forbidden skins', 
      color: 'bg-purple-900', 
      border: 'border-purple-400',
      icon: '🏺',
      unlocked: shopBypass || settings.user.secretCoins >= 25 || settings.stats.orbsSpent >= 5000,
      req: 'Requires 25 Secret Coins or 5000 Orbs Spent'
    },
  ];

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col items-center p-4 sm:p-8 relative overflow-y-auto font-['Orbitron']">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] pointer-events-none" />
      
      <div className="w-full max-w-6xl z-10 animate-in fade-in duration-700 flex flex-col min-h-full">
        <div className="flex justify-between items-center mb-6 sm:mb-12 shrink-0 px-4">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-3 sm:p-4 bg-zinc-900 border border-white/10 rounded-2xl text-white hover:bg-zinc-800 transition-all active:scale-95 shadow-xl">
              <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
            </button>
            <button 
                onClick={onOpenTreasure}
                className="group p-3 sm:p-4 bg-amber-500 text-black border-2 border-amber-400 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/20 flex items-center gap-3"
            >
                <span className="text-xl">🔑</span>
                <span className="hidden sm:inline font-black text-xs uppercase tracking-widest">Treasure Room</span>
            </button>
            <button 
                onClick={onOpenShards}
                className="group p-3 sm:p-4 bg-zinc-800 text-cyan-400 border-2 border-cyan-500/30 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/10 flex items-center gap-3"
                title="Enter Shard Chamber"
            >
                <span className="text-xl">🔮</span>
                <span className="hidden sm:inline font-black text-xs uppercase tracking-widest">Shards</span>
            </button>
          </div>
          <h2 className="text-2xl sm:text-5xl font-black italic tracking-tighter text-white uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] text-center">SHOP <span className="text-cyan-400">HUB</span></h2>
          <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-2xl border border-white/10 shadow-xl">
              <span className="text-lg">🔑</span>
              <span className="text-xl font-black text-white">{settings.user.keys}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pb-10">
          {shops.map(shop => (
            <button
              key={shop.id}
              onClick={() => shop.unlocked && onSelectShop(shop.id)}
              className={`relative h-64 sm:h-72 group rounded-[2.5rem] border-4 p-6 flex flex-col items-center justify-center text-center transition-all duration-300 overflow-hidden shrink-0 touch-manipulation ${
                shop.unlocked 
                ? `${shop.color} ${shop.border} hover:scale-[1.03] active:scale-95 shadow-2xl active:brightness-110` 
                : 'bg-zinc-900 border-zinc-950 opacity-40 grayscale pointer-events-none'
              }`}
            >
              <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-0 transition-opacity" />
              
              <div className="text-5xl sm:text-6xl mb-3 group-hover:scale-110 transition-transform duration-500">{shop.icon}</div>
              <h3 className="text-xl sm:text-2xl font-black text-white italic uppercase tracking-tight mb-2">{shop.name}</h3>
              <p className="text-[8px] sm:text-[9px] font-bold text-white/60 uppercase tracking-widest leading-relaxed mb-4 px-4">
                {shop.desc}
              </p>

              {(shop as any).special && (
                 <div className="mb-4 px-3 py-1 bg-black/40 rounded-lg border border-white/5 text-[7px] font-black text-yellow-300 uppercase tracking-widest animate-pulse">
                    {(shop as any).special}
                 </div>
              )}

              {!shop.unlocked && (
                <div className="mt-auto px-3 py-1.5 bg-black/60 rounded-xl border border-white/10 text-[7px] sm:text-[8px] font-black text-red-500 uppercase tracking-widest">
                  {shop.req}
                </div>
              )}

              {shop.unlocked && (
                 <div className="mt-auto flex items-center gap-2 text-[8px] sm:text-[10px] font-black text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    ENTER <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="m9 18 6-6-6-6"/></svg>
                 </div>
              )}
              
              {shopBypass && !shop.unlocked && (
                 <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-purple-500 text-white font-black text-[6px] px-2 py-0.5 rounded-full uppercase tracking-tighter shadow-lg z-20">Bypassed</div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopHubView;
