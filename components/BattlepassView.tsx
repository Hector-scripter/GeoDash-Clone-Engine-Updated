
import React, { useState } from 'react';
import { AppSettings, NotificationType, PlayerMode } from '../types';
import PlayerIcon from './PlayerIcon';

interface BattlepassViewProps {
  settings: AppSettings;
  onUpdate: (s: AppSettings) => void;
  onBack: () => void;
  onNotify: (type: NotificationType, title: string, message?: string) => void;
}

interface TierReward {
  tier: number;
  freeReward: { type: 'ORBS' | 'DIAMONDS' | 'ICON' | 'KEYS', amount?: number, id?: number };
  premiumReward: { type: 'ORBS' | 'DIAMONDS' | 'ICON' | 'KEYS', amount?: number, id?: number };
}

interface SafeItem {
  id: string;
  name: string;
  price: number;
  type: 'ICON' | 'EFFECT';
  iconId: number;
  mode: PlayerMode;
  rarity?: 'LEGENDARY' | 'MYTHIC' | 'ELITE' | 'ABYSSAL';
}

const BATTLEPASS_TIERS: TierReward[] = Array.from({ length: 50 }, (_, i) => ({
    tier: i + 1,
    freeReward: (i + 1) % 10 === 0 ? { type: 'KEYS', amount: 1 } : i % 2 === 0 ? { type: 'ORBS', amount: 150 } : { type: 'DIAMONDS', amount: 8 },
    premiumReward: (i + 1) % 5 === 0 ? { type: 'KEYS', amount: 3 } : i % 5 === 4 ? { type: 'ICON', id: 40 + i } : { type: 'DIAMONDS', amount: 25 }
}));

const SAFE_ITEMS: SafeItem[] = [
    { id: 's1', name: 'Void Cube', price: 1, type: 'ICON', iconId: 70, mode: 'CUBE' },
    { id: 's2', name: 'Dread Ship', price: 3, type: 'ICON', iconId: 71, mode: 'SHIP' },
    { id: 's3', name: 'Abyss Wave', price: 5, type: 'ICON', iconId: 72, mode: 'WAVE' },
    { id: 's4', name: 'Shadow Ball', price: 2, type: 'ICON', iconId: 73, mode: 'BALL' },
    { id: 's5', name: 'Dark Robot', price: 10, type: 'ICON', iconId: 74, mode: 'ROBOT' },
    { id: 's6', name: 'Void UFO', price: 4, type: 'ICON', iconId: 75, mode: 'UFO' },
];

const PRO_SAFE_ITEMS: SafeItem[] = [
    { id: 'ps1', name: 'The Void Eye', price: 6000, type: 'ICON', iconId: 90, mode: 'CUBE', rarity: 'ABYSSAL' },
    { id: 'ps2', name: 'Obsidian Reaper', price: 8500, type: 'ICON', iconId: 91, mode: 'SHIP', rarity: 'MYTHIC' },
    { id: 'ps3', name: 'Calamity Wave', price: 12000, type: 'ICON', iconId: 92, mode: 'WAVE', rarity: 'ABYSSAL' },
    { id: 'ps4', name: 'Event Horizon', price: 5500, type: 'ICON', iconId: 93, mode: 'SWING', rarity: 'ELITE' },
    { id: 'ps5', name: 'Soul Weaver', price: 9000, type: 'ICON', iconId: 94, mode: 'SPIDER', rarity: 'MYTHIC' },
    { id: 'ps6', name: 'Crimson Rotor', price: 7000, type: 'ICON', iconId: 95, mode: 'HELICOPTER', rarity: 'LEGENDARY' },
];

const BattlepassView: React.FC<BattlepassViewProps> = ({ settings, onUpdate, onBack, onNotify }) => {
  const [activeSubTab, setActiveSubTab] = useState<'TIERS' | 'QUESTS' | 'SAFE' | 'PRO_SAFE'>('TIERS');
  const user = settings.user;
  const currentTier = user.battlepassTier || 1;
  const xp = user.battlepassXP || 0;

  const handleClaim = (tier: number, isPremium: boolean) => {
    if (tier > currentTier) return;
    const tierValue = tier * (isPremium ? 1000 : 1);
    if ((user.unlockedBattlepassTiers || []).includes(tierValue)) return;

    const reward = isPremium ? BATTLEPASS_TIERS[tier-1].premiumReward : BATTLEPASS_TIERS[tier-1].freeReward;
    
    let newSettings = { ...settings, user: { ...settings.user } };
    if (reward.type === 'ORBS') newSettings.manaOrbs += reward.amount || 0;
    if (reward.type === 'DIAMONDS') newSettings.user.diamonds += reward.amount || 0;
    if (reward.type === 'KEYS') newSettings.user.keys += reward.amount || 0;
    if (reward.type === 'ICON') newSettings.unlockedCubes = [...newSettings.unlockedCubes, reward.id || 0];
    
    newSettings.user.unlockedBattlepassTiers = [...(user.unlockedBattlepassTiers || []), tierValue];
    
    onNotify('SUCCESS', 'SEASON 2 CLAIM', `Received ${reward.type}`);
    onUpdate(newSettings);
  };

  const handleBuySafeItem = (item: SafeItem, isPro: boolean) => {
    const currency = isPro ? user.diamonds : user.keys;
    const currencyName = isPro ? 'Diamonds' : 'Keys';
    
    if (currency < item.price) {
        onNotify('ERROR', `INSUFFICIENT ${currencyName.toUpperCase()}`, `You need ${item.price - currency} more ${currencyName.toLowerCase()}.`);
        return;
    }

    let newSettings = { ...settings, user: { ...settings.user } };
    if (isPro) {
        newSettings.user.diamonds -= item.price;
    } else {
        newSettings.user.keys -= item.price;
    }
    
    const modeKey = `unlocked${item.mode.charAt(0) + item.mode.slice(1).toLowerCase()}s` as keyof AppSettings;
    const currentUnlocked = (newSettings as any)[modeKey] as number[];
    (newSettings as any)[modeKey] = [...currentUnlocked, item.iconId];

    onNotify('SUCCESS', isPro ? 'PRO UNLOCK' : 'ABYSS OPENED', `Unlocked ${item.name}`);
    onUpdate(newSettings);
  };

  const handleUpgradePremium = () => {
    if (settings.manaOrbs < 150) {
      onNotify('ERROR', 'INSUFFICIENT ORBS', 'Season 2 Premium requires 150 Mana Orbs.');
      return;
    }

    onUpdate({
        ...settings,
        manaOrbs: settings.manaOrbs - 150,
        user: { ...settings.user, isPremiumBattlepass: true }
    });
    onNotify('SUCCESS', 'SEASON 2 ACTIVATED', 'You are now on the Abyssal track!');
  };

  const isProTab = activeSubTab === 'PRO_SAFE';

  return (
    <div className={`w-full h-full flex flex-col p-4 sm:p-6 lg:p-10 overflow-hidden relative font-['Orbitron'] transition-all duration-1000 ${isProTab ? 'bg-[#0a0000]' : 'bg-[#020205]'}`}>
      
      {/* ATMOSPHERIC SEASON 2 LAYERS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
         <div className={`absolute inset-0 transition-all duration-1000 ${isProTab ? 'bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.25)_0%,transparent_70%)]' : 'bg-[radial-gradient(circle_at_50%_50%,rgba(185,28,28,0.15)_0%,transparent_80%)]'}`} />
         
         {/* Void Particles */}
         {Array.from({ length: 15 }).map((_, i) => (
           <div 
             key={i} 
             className="absolute bg-red-600/10 rounded-full blur-xl animate-float-slow"
             style={{
               width: Math.random() * 150 + 50,
               height: Math.random() * 150 + 50,
               left: Math.random() * 100 + '%',
               top: Math.random() * 100 + '%',
               animationDuration: Math.random() * 20 + 10 + 's'
             }}
           />
         ))}
      </div>

      <div className="w-full max-w-7xl mx-auto flex flex-col h-full z-10 animate-in fade-in duration-700">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 shrink-0 gap-4">
          <div className="flex items-center gap-4 sm:gap-6 self-start sm:self-center">
            <button onClick={onBack} className="p-3 sm:p-4 bg-zinc-900 border border-white/10 rounded-2xl text-white hover:bg-zinc-800 active:scale-95 transition-all">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div>
              <div className="flex items-center gap-2">
                 <span className="bg-red-600 text-white text-[8px] font-black px-2 py-0.5 rounded-sm uppercase tracking-widest animate-pulse">NEW SEASON</span>
                 <h2 className="text-3xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">COSMIC <span className="text-red-600">PASS</span></h2>
              </div>
              <p className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-red-900/60 mt-1">Season 2: Abyssal Awakening</p>
            </div>
          </div>
          
          <div className="flex gap-1 bg-black/40 p-1 rounded-2xl border border-white/5 overflow-x-auto no-scrollbar">
            <button onClick={() => setActiveSubTab('TIERS')} className={`flex-1 sm:px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeSubTab === 'TIERS' ? 'bg-red-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>Rewards</button>
            <button onClick={() => setActiveSubTab('QUESTS')} className={`flex-1 sm:px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeSubTab === 'QUESTS' ? 'bg-red-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>Quests</button>
            <button onClick={() => setActiveSubTab('SAFE')} className={`flex-1 sm:px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeSubTab === 'SAFE' ? 'bg-amber-500 text-black shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>The Abyss</button>
            <button onClick={() => setActiveSubTab('PRO_SAFE')} className={`flex-1 sm:px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all flex items-center justify-center gap-2 ${activeSubTab === 'PRO_SAFE' ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)]' : 'bg-red-950/40 text-red-600 hover:text-red-400'}`}>
              <span className="text-xs">👹</span> PRO SAFE
            </button>
          </div>
        </div>

        <div className={`backdrop-blur-2xl border p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] mb-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-12 shrink-0 transition-all duration-500 ${isProTab ? 'bg-red-950/20 border-red-600/40 shadow-[0_0_50px_rgba(220,38,38,0.2)]' : 'bg-zinc-900/60 border-white/10'}`}>
           <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-[1.5rem] sm:rounded-[2rem] flex items-center justify-center text-3xl sm:text-4xl font-black text-white shadow-2xl relative transition-all duration-500 ${isProTab ? 'bg-red-700 shadow-red-600/40 scale-110' : 'bg-red-600 shadow-red-600/40'}`}>
              {currentTier}
              {user.isPremiumBattlepass && <div className="absolute -top-2 -right-2 text-xl animate-bounce">🔥</div>}
           </div>
           <div className="flex-1 w-full space-y-4">
              <div className="flex justify-between items-end">
                 <span className={`text-[10px] sm:text-xs font-black uppercase tracking-widest ${isProTab ? 'text-red-500' : 'text-red-600'}`}>Abyssal XP Progress</span>
                 <span className="text-[10px] sm:text-sm font-bold text-zinc-500 uppercase">{xp} / 100 XP</span>
              </div>
              <div className="h-4 w-full bg-black rounded-full overflow-hidden border border-white/5 p-1 shadow-inner">
                 <div className={`h-full rounded-full transition-all duration-1000 shadow-[0_0_15px_red] bg-gradient-to-r from-red-900 via-red-500 to-white`} style={{ width: `${xp}%` }} />
              </div>
           </div>
           <div className="flex flex-col gap-2 w-full sm:w-auto">
                <div className="flex items-center gap-4 mb-2">
                    <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-xl flex items-center gap-2">
                        <span className="text-xl">🔑</span>
                        <span className="text-xl font-black text-white">{user.keys || 0}</span>
                    </div>
                    <div className="bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-xl flex items-center gap-2">
                        <span className="text-xl">💠</span>
                        <span className="text-xl font-black text-white">{user.diamonds || 0}</span>
                    </div>
                </div>
                <button 
                    disabled={user.isPremiumBattlepass}
                    onClick={() => handleUpgradePremium()} 
                    className={`px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] sm:text-xs transition-all flex flex-col items-center justify-center leading-tight ${user.isPremiumBattlepass ? 'bg-red-900/40 text-red-500 border border-red-600/30' : 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg hover:scale-105 active:scale-95'}`}
                >
                    <span>{user.isPremiumBattlepass ? 'ABYSSAL PASS ACTIVE' : 'UPGRADE TO PREMIUM'}</span>
                    {!user.isPremiumBattlepass && <span className="text-[9px] opacity-70 mt-1">COST: 150 💠 MANA ORBS</span>}
                </button>
           </div>
        </div>

        {activeSubTab === 'TIERS' ? (
          <div className="flex-1 overflow-x-auto pb-12 no-scrollbar">
            <div className="flex gap-4 min-w-max h-full px-4">
                {BATTLEPASS_TIERS.map(item => {
                  const unlocked = item.tier <= currentTier;
                  const tierValFree = item.tier;
                  const tierValPrem = item.tier * 1000;
                  const claimedFree = (user.unlockedBattlepassTiers || []).includes(tierValFree);
                  const claimedPremium = (user.unlockedBattlepassTiers || []).includes(tierValPrem);
                  
                  return (
                    <div key={item.tier} className={`w-56 sm:w-64 flex flex-col gap-4 transition-all duration-500 ${unlocked ? 'opacity-100' : 'opacity-20 scale-95'}`}>
                      <div className="text-center font-black text-red-950 text-[10px] uppercase tracking-[0.3em]">Tier {item.tier}</div>
                      
                      <div className={`flex-1 rounded-[2rem] sm:rounded-[2.5rem] border-4 p-5 sm:p-6 flex flex-col items-center justify-center text-center relative group transition-all ${user.isPremiumBattlepass ? 'bg-red-600/5 border-red-600/30 shadow-[0_0_20px_rgba(220,38,38,0.05)]' : 'bg-zinc-800/20 border-white/5'}`}>
                          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white font-black text-[7px] px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg">Premium</div>
                          <div className="text-3xl sm:text-4xl mb-3">{item.premiumReward.type === 'ICON' ? '👺' : item.premiumReward.type === 'ORBS' ? '💠' : item.premiumReward.type === 'KEYS' ? '🔑' : '💎'}</div>
                          <button 
                            onClick={() => handleClaim(item.tier, true)}
                            disabled={!unlocked || !user.isPremiumBattlepass || claimedPremium}
                            className={`w-full py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${claimedPremium ? 'bg-zinc-800 text-zinc-500' : (unlocked && user.isPremiumBattlepass) ? 'bg-red-600 text-white hover:scale-105 active:scale-95 shadow-lg shadow-red-600/40' : 'bg-black/40 text-zinc-700'}`}
                          >
                             {claimedPremium ? 'CLAIMED' : 'CLAIM'}
                          </button>
                      </div>

                      <div className={`flex-1 rounded-[2rem] sm:rounded-[2.5rem] border-2 p-5 sm:p-6 flex flex-col items-center justify-center text-center relative transition-all bg-zinc-900/60 border-white/5`}>
                          <div className="text-2xl sm:text-3xl mb-3 opacity-80">{item.freeReward.type === 'ORBS' ? '💠' : item.freeReward.type === 'KEYS' ? '🔑' : '💎'}</div>
                          <button 
                            onClick={() => handleClaim(item.tier, false)}
                            disabled={!unlocked || claimedFree}
                            className={`w-full py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${claimedFree ? 'bg-zinc-800 text-zinc-500' : unlocked ? 'bg-white text-black hover:scale-105 active:scale-95 shadow-lg shadow-white/20' : 'bg-black/40 text-zinc-700'}`}
                          >
                             {claimedFree ? 'CLAIMED' : 'CLAIM'}
                          </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        ) : activeSubTab === 'SAFE' ? (
            <div className="flex-1 overflow-y-auto pr-4 scrollbar-hide pb-12 animate-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SAFE_ITEMS.map(item => {
                        return (
                            <div key={item.id} className="bg-zinc-900/80 border-4 border-red-900/30 p-8 rounded-[3rem] flex flex-col items-center text-center gap-6 group hover:border-red-600 transition-all shadow-2xl">
                                <div className="w-32 h-32 bg-black rounded-[2rem] border-2 border-white/5 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                    <PlayerIcon mode={item.mode} id={item.iconId} primaryColor={settings.playerColor} secondaryColor={settings.playerColorSecondary} size={80} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-black text-white uppercase italic tracking-tighter">{item.name}</h4>
                                    <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mt-1">Season 2 Exclusive</p>
                                </div>
                                <button 
                                    onClick={() => handleBuySafeItem(item, false)}
                                    className="w-full py-4 bg-amber-500 text-black font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-amber-400 active:scale-95 transition-all shadow-lg shadow-amber-500/20"
                                >
                                    <span className="text-lg">🔑</span>
                                    <span className="text-lg uppercase">{item.price} Keys</span>
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>
        ) : activeSubTab === 'PRO_SAFE' ? (
            <div className="flex-1 overflow-y-auto pr-4 scrollbar-hide pb-12 animate-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PRO_SAFE_ITEMS.map(item => {
                        const isLocked = currentTier < 20;
                        return (
                            <div key={item.id} className={`p-8 rounded-[3rem] flex flex-col items-center text-center gap-6 group transition-all shadow-2xl relative overflow-hidden ${isLocked ? 'bg-black border-4 border-zinc-900 opacity-60' : 'bg-black border-4 border-red-600/30 hover:border-red-500'}`}>
                                {isLocked && (
                                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" className="mb-4"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                                        <span className="text-red-500 font-black text-[10px] uppercase tracking-[0.2em]">Unlock at Tier 20</span>
                                    </div>
                                )}
                                
                                <div className={`w-32 h-32 rounded-[2rem] flex items-center justify-center transition-transform duration-700 ${item.rarity === 'ABYSSAL' ? 'bg-red-600/20 shadow-[0_0_40px_rgba(220,38,38,0.5)] scale-110' : 'bg-zinc-950'} group-hover:scale-110`}>
                                    <PlayerIcon mode={item.mode} id={item.iconId} primaryColor={settings.playerColor} secondaryColor={settings.playerColorSecondary} size={85} />
                                </div>

                                <div className="space-y-1">
                                    <div className="flex items-center justify-center gap-2">
                                        <h4 className="text-xl font-black text-white uppercase italic tracking-tighter">{item.name}</h4>
                                    </div>
                                    <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${item.rarity === 'ABYSSAL' ? 'bg-red-600 text-white animate-pulse shadow-[0_0_10px_red]' : item.rarity === 'MYTHIC' ? 'bg-zinc-100 text-black' : 'bg-purple-600 text-white'}`}>
                                        {item.rarity}
                                    </span>
                                </div>

                                <button 
                                    disabled={isLocked}
                                    onClick={() => handleBuySafeItem(item, true)}
                                    className="w-full py-5 bg-gradient-to-r from-red-600 to-black text-white border border-red-500/40 font-black rounded-2xl flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-red-600/20"
                                >
                                    <span className="text-xl">💠</span>
                                    <span className="text-lg uppercase">{item.price.toLocaleString()} Diamonds</span>
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 overflow-y-auto pr-4 scrollbar-hide pb-12">
            {settings.quests.map(q => {
              const progress = (q.current / q.target) * 100;
              const complete = q.current >= q.target;
              const isLocked = q.isPremium && !user.isPremiumBattlepass;
              
              return (
                <div 
                    key={q.id} 
                    onClick={() => isLocked && handleUpgradePremium()}
                    className={`bg-zinc-900/40 border-2 p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] flex flex-col gap-6 transition-all relative overflow-hidden ${
                        isLocked ? 'grayscale opacity-60 cursor-pointer border-red-900/20' : 
                        complete ? 'border-red-500/50 bg-red-500/5' : 
                        q.isPremium ? 'border-red-600/40 bg-red-950/10' : 'border-white/5 hover:border-white/10'
                    }`}
                >
                   {isLocked && (
                       <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
                           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" className="mb-2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                           <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">Requires Season 2 Pass</span>
                           <span className="text-[8px] font-black text-red-900 uppercase tracking-[0.2em] mt-1">(Cost: 150 💠 Orbs)</span>
                       </div>
                   )}

                   <div className="flex justify-between items-start relative z-10">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tighter">{q.title}</h4>
                            {q.isPremium && (
                                <span className="bg-red-600 text-white font-black text-[7px] px-2 py-0.5 rounded-full uppercase tracking-widest shadow-[0_0_10px_red]">SEASON 2</span>
                            )}
                        </div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{q.description}</p>
                      </div>
                      <div className="text-right">
                         <div className={`text-[8px] font-black uppercase tracking-widest ${q.isPremium ? 'text-red-500' : 'text-red-800'}`}>XP Reward</div>
                         <div className={`text-lg sm:text-xl font-black ${q.isPremium ? 'text-red-600' : 'text-zinc-400'}`}>+{q.xpReward} XP</div>
                      </div>
                   </div>

                   <div className="space-y-2 relative z-10">
                      <div className="flex justify-between text-[10px] font-black text-red-950 uppercase tracking-widest">
                         <span>Link Stability</span>
                         <span>{isLocked ? '???' : q.current} / {isLocked ? '???' : q.target}</span>
                      </div>
                      <div className="h-3 w-full bg-black rounded-full overflow-hidden border border-white/5 p-0.5 shadow-inner">
                         <div 
                            className={`h-full rounded-full transition-all duration-700 ${complete ? 'bg-red-500 shadow-[0_0_10px_red]' : q.isPremium ? 'bg-red-600 shadow-[0_0_8px_rgba(185,28,28,0.5)]' : 'bg-zinc-800'}`} 
                            style={{ width: `${isLocked ? 0 : progress}%` }} 
                         />
                      </div>
                   </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.1; }
          50% { transform: translateY(-40px) scale(1.1); opacity: 0.15; }
        }
        .animate-float-slow { animation: float-slow linear infinite; }
      `}} />
    </div>
  );
};

export default BattlepassView;
