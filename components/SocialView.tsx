import React, { useState, useMemo, useEffect } from 'react';
import { AppSettings, UserProfile, PresenceType, Message } from '../types';
import { PRESENCE_CONFIG } from './ProfileView';
import { DISCORD_URL } from '../constants';

interface SocialViewProps {
  settings: AppSettings;
  onUpdate: (s: AppSettings) => void;
  onBack: () => void;
  onViewProfile: (username: string) => void;
  onSendMessage: (to: string, subject: string, body: string) => void;
}

const STREAK_LEVELS = [
    { day: 3, label: 'INITIATE', reward: '500 Orbs', color: 'text-orange-400', icon: '🥉', multiplier: '1.0x' },
    { day: 7, label: 'DASH ENTHUSIAST', reward: '1000 Orbs', color: 'text-zinc-300', icon: '🥈', multiplier: '1.1x' },
    { day: 15, label: 'RELIABLE ENGINE', reward: '50 Diamonds', color: 'text-yellow-400', icon: '🥇', multiplier: '1.2x' },
    { day: 30, label: 'PLATINUM PROTOCOL', reward: '2 Vault Keys', color: 'text-cyan-300', icon: '💎', multiplier: '1.5x' },
    { day: 100, label: 'MYTHIC PERSISTENCE', reward: '???', color: 'text-white animate-pulse', icon: '👑', multiplier: '2.0x' }
];

const SocialView: React.FC<SocialViewProps> = ({ settings, onUpdate, onBack, onViewProfile, onSendMessage }) => {
  const [activeTab, setActiveTab] = useState<'FRIENDS' | 'STREAK' | 'INBOX'>('FRIENDS');
  const [isOpeningChest, setIsOpeningChest] = useState(false);
  const [chestReward, setChestReward] = useState<{ label: string, icon: string } | null>(null);
  const [timeToNext, setTimeToNext] = useState("00:00:00");

  const unreadCount = useMemo(() => settings.messages.filter(m => !m.isRead).length, [settings.messages]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const diff = tomorrow.getTime() - now.getTime();
      const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
      const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
      const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
      setTimeLeftStr(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const [timeLeftStr, setTimeLeftStr] = useState("00:00:00");

  const isClaimable = useMemo(() => {
    const lastClaim = settings.lastClaimTimestamp || 0;
    const lastDate = new Date(lastClaim).toDateString();
    return lastDate !== new Date().toDateString();
  }, [settings.lastClaimTimestamp]);

  const handleClaimReward = () => {
    if (!isClaimable || isOpeningChest) return;
    setIsOpeningChest(true);
    setChestReward(null);
    
    setTimeout(() => {
        const rewards = [
            { label: '500 Mana Orbs', icon: '💠', apply: (s: AppSettings) => ({ ...s, manaOrbs: s.manaOrbs + 500 }) },
            { label: '25 Diamonds', icon: '💎', apply: (s: AppSettings) => ({ ...s, user: { ...s.user, diamonds: s.user.diamonds + 25 } }) },
            { label: '1 Vault Key', icon: '🔑', apply: (s: AppSettings) => ({ ...s, user: { ...s.user, keys: s.user.keys + 1 } }) },
        ];
        const roll = rewards[Math.floor(Math.random() * rewards.length)];
        const lastClaim = settings.lastClaimTimestamp || 0;
        const now = Date.now();
        const isConsecutive = now - lastClaim < (24 * 60 * 60 * 1000 * 2); 
        const newStreakCount = isConsecutive ? settings.streakCount + 1 : 1;
        
        setChestReward({ label: roll.label, icon: roll.icon });
        onUpdate({ ...roll.apply(settings), streakCount: newStreakCount, lastClaimTimestamp: now });
        setIsOpeningChest(false);
    }, 2000);
  };

  const markAsRead = (id: string) => {
    const updatedMessages = settings.messages.map(m => m.id === id ? { ...m, isRead: true } : m);
    onUpdate({ ...settings, messages: updatedMessages });
  };

  const nextMilestone = STREAK_LEVELS.find(l => l.day > settings.streakCount) || STREAK_LEVELS[STREAK_LEVELS.length - 1];
  const currentMilestone = [...STREAK_LEVELS].reverse().find(l => l.day <= settings.streakCount) || { multiplier: '1.0x', label: 'NEWBIE' };
  const streakProgress = Math.min(100, (settings.streakCount / nextMilestone.day) * 100);

  const openDiscord = () => {
    window.open(DISCORD_URL, '_blank');
  };

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col p-4 sm:p-10 overflow-hidden font-['Orbitron'] text-white">
      <div className="w-full max-w-5xl mx-auto flex flex-col h-full animate-in fade-in duration-500">
        
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 shrink-0 gap-4">
          <div className="flex items-center gap-6 self-start">
            <button onClick={onBack} className="p-4 bg-zinc-900 rounded-2xl border border-white/10 text-white hover:bg-zinc-800 transition-all active:scale-95 shadow-lg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div>
              <h2 className="text-3xl sm:text-4xl font-black italic uppercase tracking-tighter">SOCIAL <span className="text-purple-500">RELAY</span></h2>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Peer Protocol & Synchronicity</p>
            </div>
          </div>

          <div className="relative group w-full sm:w-auto">
              <button 
                onClick={openDiscord}
                className="flex items-center gap-3 px-8 py-3 bg-[#5865F2] hover:bg-[#4752C4] text-white font-black rounded-2xl transition-all shadow-[0_0_20px_rgba(88,101,242,0.4)] active:scale-95 w-full sm:w-auto justify-center"
              >
                <svg width="24" height="24" viewBox="0 0 127.14 96.36" fill="currentColor">
                  <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.71,32.65-1.82,56.6.24,80.13a105.73,105.73,0,0,0,32.17,16.23,81.39,81.39,0,0,0,6.78-11,68.6,68.6,0,0,1-10.87-5.2c.92-.66,1.8-1.34,2.63-2.06a74.12,74.12,0,0,0,65.42,0c.84.72,1.71,1.4,2.63,2.06a68.85,68.85,0,0,1-10.87,5.2,81.36,81.36,0,0,0,6.78,11,105.54,105.54,0,0,0,32.19-16.23c2.45-27.23-4.14-51.13-19.39-72.06ZM42.45,65.69c-6.22,0-11.38-5.71-11.38-12.73S36.13,40.23,42.45,40.23s11.38,5.71,11.38,12.73S48.77,65.69,42.45,65.69Zm42.24,0c-6.22,0-11.38-5.71-11.38-12.73s5.12-12.73,11.38-12.73,11.38,5.71,11.38,12.73S91,65.69,84.69,65.69Z"/>
                </svg>
                <span className="text-xs uppercase tracking-widest group-hover:tracking-[0.2em] transition-all">Join Discord</span>
              </button>
              
              <div className="absolute -top-2 -right-2 bg-emerald-500 text-black px-2 py-0.5 rounded-md text-[7px] font-black uppercase tracking-tighter border-2 border-zinc-950 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-bounce-subtle pointer-events-none whitespace-nowrap">
                3 MEMBERS + 17 BOTS + 0 BOOSTS
              </div>
          </div>
        </div>

        <div className="flex gap-2 bg-zinc-900 p-1 rounded-2xl border border-white/5 mb-8 w-fit shrink-0 overflow-x-auto no-scrollbar">
           {(['FRIENDS', 'STREAK', 'INBOX'] as const).map(tab => (
             <button key={tab} onClick={() => setActiveTab(tab)} className={`relative px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === tab ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}>
                {tab}
                {tab === 'INBOX' && unreadCount > 0 && <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-zinc-950 animate-pulse shadow-[0_0_10px_red]" />}
                {tab === 'STREAK' && isClaimable && <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-orange-500 rounded-full border-2 border-zinc-950 animate-bounce shadow-[0_0_10px_orange]" />}
             </button>
           ))}
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pb-12 pr-2">
          {activeTab === 'FRIENDS' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-right-4">
              {settings.friends.map(friend => {
                const config = PRESENCE_CONFIG[friend.status as PresenceType] || PRESENCE_CONFIG.ONLINE;
                const isBot = friend.username.includes('[BOT]');
                return (
                  <div key={friend.username} className={`bg-zinc-900/60 border p-6 rounded-[2.5rem] flex items-center justify-between group transition-all shadow-xl ${isBot ? 'border-red-950/40 hover:border-red-600/30' : 'border-white/5 hover:border-purple-500/30'}`}>
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-inner border ${isBot ? 'bg-red-950/20 border-red-900/20' : 'bg-zinc-800 border-white/5'}`}>
                            {isBot ? '🤖' : '👤'}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-zinc-900 ${config.color} ${config.glow}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                            <h4 className={`text-lg font-black uppercase tracking-tight ${isBot ? 'text-red-400' : 'text-white'}`}>{friend.username}</h4>
                            {isBot && <span className="bg-red-600 text-white text-[6px] font-black px-1.5 py-0.5 rounded-sm uppercase tracking-widest">AUTO</span>}
                        </div>
                        <p className={`text-[8px] font-black uppercase tracking-widest ${isBot ? 'text-red-900' : 'text-zinc-500'}`}>{friend.customStatus || config.label}</p>
                      </div>
                    </div>
                    <button onClick={() => onViewProfile(friend.username)} className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${isBot ? 'bg-red-600/10 text-red-500 hover:bg-red-600/20' : 'bg-white/5 text-white hover:bg-white/10'}`}>PROFILE</button>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'STREAK' && (
             <div className="flex flex-col items-center gap-8 py-4 animate-in slide-in-from-bottom-8">
                <div className="bg-zinc-900/40 p-12 sm:p-20 rounded-[4rem] border border-white/10 w-full max-w-3xl flex flex-col items-center gap-12 shadow-2xl relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent pointer-events-none" />
                   
                   <div className="relative flex flex-col items-center">
                      <div className="absolute inset-0 bg-orange-500 blur-[100px] rounded-full opacity-10 animate-pulse" />
                      <div className="text-9xl mb-4 transition-transform hover:scale-110 cursor-default select-none animate-bounce-slow">🔥</div>
                      <div className="bg-orange-500 text-black px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-lg animate-pulse">
                        {currentMilestone.multiplier} XP MULTIPLIER
                      </div>
                   </div>

                   <div className="text-center space-y-2">
                      <div className="text-8xl font-black italic tracking-tighter text-white drop-shadow-[0_5px_15px_rgba(255,255,255,0.2)]">{settings.streakCount}</div>
                      <div className="text-[10px] font-black text-orange-500 uppercase tracking-[0.5em]">Consecutive Active Days</div>
                   </div>

                   <div className="w-full max-w-md space-y-3">
                      <div className="flex justify-between text-[9px] font-black text-zinc-500 uppercase tracking-widest">
                         <span>Tier: {currentMilestone.label}</span>
                         <span>Day {settings.streakCount}/{nextMilestone.day}</span>
                      </div>
                      <div className="h-4 w-full bg-black/60 rounded-full border border-white/5 p-1 shadow-inner overflow-hidden">
                         <div className="h-full bg-gradient-to-r from-orange-600 via-yellow-400 to-white rounded-full transition-all duration-1000 shadow-[0_0_20px_rgba(249,115,22,0.6)]" style={{ width: `${streakProgress}%` }} />
                      </div>
                      <p className="text-[8px] text-zinc-600 font-bold uppercase text-center tracking-widest pt-2">Next Reward: {nextMilestone.reward}</p>
                   </div>

                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
                      <div className="bg-black/30 p-6 rounded-3xl border border-white/5 text-center flex flex-col justify-center">
                         <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">Link Stabilization</div>
                         <div className="text-3xl font-black text-white font-mono tracking-tighter">{isClaimable ? "READY" : timeLeftStr}</div>
                      </div>
                      <button 
                        disabled={!isClaimable || isOpeningChest}
                        onClick={handleClaimReward}
                        className={`p-6 rounded-3xl font-black uppercase text-sm tracking-[0.2em] transition-all ${isClaimable ? 'bg-orange-500 text-black shadow-xl hover:scale-105 active:scale-95' : 'bg-zinc-800 text-zinc-700 cursor-not-allowed opacity-50'}`}
                      >
                        {isOpeningChest ? 'SYNCING...' : isClaimable ? 'CLAIM DAILY' : 'IN COOLDOWN'}
                      </button>
                   </div>

                   {chestReward && (
                     <div className="absolute inset-0 bg-black/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center animate-in zoom-in duration-500">
                        <div className="text-9xl mb-6 animate-bounce shadow-orange-500/20">{chestReward.icon}</div>
                        <div className="text-4xl font-black text-white uppercase italic tracking-tighter mb-10 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">{chestReward.label}</div>
                        <button onClick={() => setChestReward(null)} className="px-16 py-5 bg-orange-500 text-black font-black rounded-2xl uppercase text-xs tracking-widest shadow-2xl hover:scale-105 transition-all">CONFIRM DATA</button>
                     </div>
                   )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                    {STREAK_LEVELS.slice(0, 3).map(level => (
                        <div key={level.day} className={`bg-zinc-900/40 border p-6 rounded-3xl flex flex-col items-center text-center ${settings.streakCount >= level.day ? 'border-orange-500/40 bg-orange-500/5' : 'border-white/5 opacity-40'}`}>
                            <div className="text-3xl mb-2">{level.icon}</div>
                            <h5 className="text-[10px] font-black text-white uppercase tracking-widest">{level.label}</h5>
                            <p className="text-[8px] text-zinc-500 font-bold uppercase mt-1">Unlock at Day {level.day}</p>
                        </div>
                    ))}
                </div>
             </div>
          )}

          {activeTab === 'INBOX' && (
            <div className="space-y-4 animate-in slide-in-from-right-4">
               {settings.messages.length === 0 ? (
                 <div className="py-32 text-center opacity-10 flex flex-col items-center">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    <p className="mt-8 text-2xl uppercase font-black tracking-[0.5em] italic">No Transmissions Found</p>
                 </div>
               ) : (
                 settings.messages.map(msg => (
                   <div key={msg.id} onClick={() => markAsRead(msg.id)} className={`group bg-zinc-900/60 border p-8 rounded-[3rem] transition-all hover:bg-zinc-900 cursor-pointer ${msg.isRead ? 'border-white/5 opacity-70' : 'border-purple-500/40 bg-purple-500/5 shadow-[0_0_30px_rgba(168,85,247,0.05)] scale-[1.02]'}`}>
                      <div className="flex justify-between items-start mb-6">
                         <div className="flex items-center gap-5">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all ${msg.isRead ? 'bg-zinc-800 text-zinc-600' : 'bg-purple-600 text-white shadow-lg animate-pulse'}`}>
                                {msg.from === 'SYSTEM' ? '📡' : '👤'}
                            </div>
                            <div>
                               <h4 className="font-black uppercase text-xl text-white group-hover:text-purple-400 transition-colors tracking-tight">{msg.subject}</h4>
                               <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-[0.2em] mt-1">Channel: @{msg.from} • {new Date(msg.timestamp).toLocaleString()}</p>
                            </div>
                         </div>
                         {!msg.isRead && (
                            <span className="bg-purple-600 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">NEW PACKET</span>
                         )}
                      </div>
                      <div className="bg-black/40 p-6 rounded-2xl border border-white/5">
                        <p className="text-sm text-zinc-400 leading-relaxed font-mono whitespace-pre-line border-l-2 border-purple-500/40 pl-6">{msg.body}</p>
                      </div>
                      <div className="mt-6 flex gap-6 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="text-[9px] font-black text-purple-400 uppercase tracking-[0.3em] hover:text-white transition-colors">Reply_Link</button>
                         <button className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.3em] hover:text-red-500 transition-colors">Archive_Log</button>
                      </div>
                   </div>
                 ))
               )}
            </div>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        @keyframes bounce-subtle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        .animate-bounce-subtle { animation: bounce-subtle 2s ease-in-out infinite; }
      `}} />
    </div>
  );
};

export default SocialView;