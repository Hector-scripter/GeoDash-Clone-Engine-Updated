import React, { useState, useEffect } from 'react';
import { AppSettings } from '../types';
import { TRANSLATIONS } from '../constants';
import { PRESENCE_CONFIG } from './ProfileView';

interface MenuViewProps {
  settings: AppSettings;
  onPlay: () => void;
  onTower: () => void;
  onTower2: () => void;
  onSettings: () => void;
  onShop: () => void;
  onAchievements: () => void;
  onMultiplayer: () => void;
  onRanked: () => void;
  onProfile: () => void;
  onOnline: () => void;
  onSocial: () => void;
  onSkillTester: () => void;
  onAuth: () => void;
  onLogoClick?: () => void;
  onMods?: () => void;
  onEditor?: () => void;
  onOpenPartnerDashboard?: () => void;
  onRestart?: () => void;
}

const MenuView: React.FC<MenuViewProps> = ({ 
  settings, onPlay, onTower, onTower2, onSettings, onShop, 
  onAchievements, onMultiplayer, onRanked, onProfile, 
  onOnline, onSocial, onSkillTester, onAuth, onLogoClick, onMods, onEditor,
  onOpenPartnerDashboard, onRestart
}) => {
  const [showTowerSelect, setShowTowerSelect] = useState(false);
  const [vizHeights, setVizHeights] = useState<number[]>([]);
  const T = TRANSLATIONS[settings.language] || TRANSLATIONS.EN;

  useEffect(() => {
    const bars = 40;
    setVizHeights(Array(bars).fill(0).map(() => Math.random() * 100));
    const interval = setInterval(() => {
      setVizHeights(prev => prev.map(h => {
        const delta = (Math.random() - 0.5) * 25;
        return Math.max(5, Math.min(100, h + delta));
      }));
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const currentPresence = PRESENCE_CONFIG[settings.user.presence] || PRESENCE_CONFIG.ONLINE;
  const hasUnread = settings.messages.some(m => !m.isRead);
  const isLoggedIn = settings.user.isLoggedIn;

  return (
    <div className="relative w-full h-full bg-[#020205] overflow-hidden flex flex-col items-center justify-center font-['Orbitron']">
      
      {/* ICONIC GEOMETRY DASH BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute inset-0 bg-gradient-to-b from-[#1d4ed8] to-[#1e1b4b] animate-pulse-slow opacity-90" />
         <div 
           className="absolute inset-0 opacity-[0.12] animate-grid-fast"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h80v80H0z' fill='none'/%3E%3Cpath d='M0 0h40v40H0z' fill='white'/%3E%3Cpath d='M40 40h40v40H40z' fill='white'/%3E%3C/svg%3E")`,
             backgroundSize: '160px 160px'
           }}
         />
         {Array.from({ length: 25 }).map((_, i) => (
           <div 
             key={i}
             className="absolute border border-white/20 rounded-sm animate-float-spin"
             style={{
               width: Math.random() * 60 + 20,
               height: Math.random() * 60 + 20,
               left: Math.random() * 100 + '%',
               top: Math.random() * 100 + '%',
               animationDuration: Math.random() * 25 + 20 + 's',
               animationDelay: Math.random() * -30 + 's'
             }}
           />
         ))}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] z-10" />
         <div className="absolute bottom-0 left-0 w-full h-32 flex items-end justify-between px-2 gap-0.5 z-20 opacity-20">
            {vizHeights.map((h, i) => (
              <div key={i} className="flex-1 bg-white transition-all duration-100" style={{ height: `${h}%` }} />
            ))}
         </div>
      </div>

      {/* TOP COMMAND BAR */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-30 pointer-events-none">
        <div className="flex gap-2 pointer-events-auto bg-black/60 backdrop-blur-2xl p-2 rounded-md border border-white/10 shadow-2xl">
          <button onClick={onProfile} className="group relative w-12 h-12 bg-zinc-800 rounded-sm flex items-center justify-center transition-all hover:bg-cyan-600 active:scale-95 border border-white/5" title="User Profile">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-sm border-2 border-zinc-900 ${currentPresence.color} shadow-lg`} />
          </button>
          
          <div className="w-px h-8 bg-white/10 mx-1 self-center" />

          <button onClick={onOnline} className="group relative w-12 h-12 bg-zinc-800 rounded-sm flex items-center justify-center transition-all hover:bg-emerald-600 active:scale-95 border border-white/5" title="Online Browser">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10z"/></svg>
          </button>
          <button onClick={onMultiplayer} className="group relative w-12 h-12 bg-zinc-800 rounded-sm flex items-center justify-center transition-all hover:bg-cyan-500 active:scale-95 border border-white/5" title="Multiplayer Hub">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m14.5 17.5-2.5 2.5-2.5-2.5"/><path d="M12 20V4"/><path d="m9.5 6.5 2.5-2.5 2.5 2.5"/><path d="M3 12h18"/></svg>
          </button>
          <button onClick={onSocial} className="group relative w-12 h-12 bg-zinc-800 rounded-sm flex items-center justify-center transition-all hover:bg-purple-600 active:scale-95 border border-white/5" title="Social & Inbox">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            {hasUnread && <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-sm animate-pulse shadow-[0_0_8px_red]" />}
          </button>

          {/* RESTART ENGINE BUTTON */}
          <button onClick={onRestart} className="group relative w-12 h-12 bg-red-950/40 rounded-sm flex items-center justify-center transition-all hover:bg-red-600 active:scale-95 border border-red-500/20" title="Restart Simulator Node">
             <svg className="w-5 h-5 text-red-500 group-hover:text-white transition-all group-hover:rotate-180 duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>
             <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping opacity-40" />
          </button>
        </div>

        <div className="flex flex-col items-end gap-2">
            {!isLoggedIn && (
                <button 
                  onClick={onAuth}
                  className="pointer-events-auto px-6 py-2 bg-cyan-600 text-white font-black rounded-sm border border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:scale-105 active:scale-95 transition-all text-[9px] uppercase tracking-widest"
                >
                  Link Account
                </button>
            )}
            <div className="flex gap-2 pointer-events-auto bg-black/60 backdrop-blur-2xl p-2 rounded-md border border-white/10 shadow-2xl">
              <button onClick={onMods} className="w-12 h-12 bg-zinc-800 rounded-sm flex items-center justify-center transition-all hover:bg-emerald-600 border border-white/5 group" title="Modifications">
                 <svg className="w-5 h-5 text-emerald-400 group-hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 7h-9m10 5h-9m10 5h-9M4 7h.01M4 12h.01M4 17h.01"/></svg>
              </button>
              <button onClick={onSkillTester} className="w-12 h-12 bg-zinc-800 rounded-sm flex items-center justify-center transition-all hover:bg-fuchsia-600 border border-white/5 group" title="Skill Evaluation">
                <svg className="w-5 h-5 text-fuchsia-400 group-hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
              </button>
            </div>
        </div>
      </div>

      {/* LOGO SECTION */}
      <div className="z-20 text-center mb-12 animate-in fade-in slide-in-from-top-8 duration-1000">
        <div className="relative inline-block cursor-pointer active:scale-95 transition-transform" onClick={onLogoClick}>
          <div className="absolute -inset-10 blur-3xl bg-cyan-500/10 rounded-full animate-pulse" />
          <h1 className="relative text-7xl sm:text-9xl font-black italic tracking-tighter text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.8)]">GEO<span className="text-cyan-400">DASH</span></h1>
          <div className="flex items-center justify-center gap-3 mt-1">
             <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/20" />
             <span className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.6em]">Clone Engine Ver 2.3.0.3</span>
             <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/20" />
          </div>
        </div>
      </div>

      <div className="z-20 flex items-center gap-4 sm:gap-10 animate-in zoom-in fade-in duration-700 delay-300">
        <div className="flex flex-col gap-4">
          <button onClick={onShop} className="group relative w-16 h-16 sm:w-24 sm:h-24 bg-zinc-900 border-2 border-zinc-800 rounded-sm flex flex-col items-center justify-center transition-all hover:scale-110 hover:border-cyan-500 active:scale-90 shadow-2xl overflow-hidden">
            <svg width="28" height="28" viewBox="0 0 16 16" fill="white" className="group-hover:scale-110 transition-transform mb-1"><path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z"/></svg>
            <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Shop</span>
          </button>
          <button onClick={onRanked} className="group relative w-16 h-16 sm:w-24 sm:h-24 bg-zinc-900 border-2 border-amber-600/30 rounded-sm flex flex-col items-center justify-center transition-all hover:scale-110 hover:border-amber-400 active:scale-90 shadow-2xl overflow-hidden">
            <svg width="28" height="28" className="text-amber-400 group-hover:scale-110 transition-transform mb-1" fill="currentColor" viewBox="0 0 16 16"><path d="M2.5.5A.5.5 0 0 1 3 0h10a.5.5 0 0 1 .5.5c0 .538-.012 1.05-.034 1.536a3 3 0 1 1-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.377.135.537.255L13.315 15h.685a.5.5 0 0 1 0 1H2a.5.5 0 0 1 0-1h.685l1.815-1.24a1.502 1.502 0 0 0 .537-.255L6.463 13.14a.5.5 0 0 1-.463-.49V10.437c-.955-.234-2.043-1.146-2.833-3.011a3 3 0 1 1-1.132-5.89A33.776 33.776 0 0 1 2.5.5z"/></svg>
            <span className="text-[7px] font-black text-amber-600 uppercase tracking-widest">Ranked</span>
          </button>
          <button onClick={onAchievements} className="group relative w-16 h-16 sm:w-24 sm:h-24 bg-zinc-900 border-2 border-purple-600/30 rounded-sm flex flex-col items-center justify-center transition-all hover:scale-110 hover:border-purple-400 active:scale-90 shadow-2xl overflow-hidden" title="Trophy Room">
            <span className="text-2xl group-hover:scale-110 transition-transform mb-1">🏅</span>
            <span className="text-[7px] font-black text-purple-400 uppercase tracking-widest">Mastery</span>
          </button>
        </div>

        <button onClick={onPlay} className="group relative w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-sm flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-[0_20px_80px_rgba(0,0,0,0.6)] overflow-hidden border-[12px] border-white/10">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10 text-center">
            <div className="w-0 h-0 border-t-[40px] border-t-transparent border-l-[65px] border-l-black group-hover:border-l-white border-bottom-[40px] border-bottom-transparent ml-6 transition-colors mb-4" />
            <div className="text-[14px] font-black text-black group-hover:text-white uppercase tracking-[0.4em]">{T.play}</div>
          </div>
        </button>

        <div className="flex flex-col gap-4">
          <button onClick={onEditor} className="group relative w-16 h-16 sm:w-24 sm:h-24 bg-zinc-900 border-2 border-emerald-600/30 rounded-sm flex flex-col items-center justify-center transition-all hover:scale-110 hover:border-emerald-400 active:scale-90 shadow-2xl overflow-hidden">
             <svg width="28" height="28" className="text-emerald-400 group-hover:scale-110 transition-transform mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
             <span className="text-[7px] font-black text-emerald-500 uppercase tracking-widest">Editor</span>
          </button>
          <button onClick={() => setShowTowerSelect(true)} className="group relative w-16 h-16 sm:w-24 sm:h-24 bg-zinc-900 border-2 border-orange-600/30 rounded-sm flex flex-col items-center justify-center transition-all hover:scale-110 hover:border-orange-500 active:scale-90 shadow-2xl overflow-hidden">
            <svg width="28" height="28" className="text-orange-500 group-hover:scale-110 transition-transform mb-1" fill="currentColor" viewBox="0 0 16 16"><path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 2h1v1H4V2zM1 10h1v1H1v-1zm1-3h1v1H2V7zm5-4h1v1H7V3zM3 14h1v1H3v-1zm9-12h1v1h-1V2zM8 12h1v1H8v-1zM5 8h1v1H5V8zm1-3h1v1H6V5zm3-3h1v1H9V2z"/></svg>
            <span className="text-[7px] font-black text-orange-500 uppercase tracking-widest">Tower</span>
          </button>
          <button onClick={onSettings} className="group relative w-16 h-16 sm:w-24 sm:h-24 bg-zinc-900 border-2 border-zinc-700 rounded-sm flex flex-col items-center justify-center transition-all hover:scale-110 hover:border-white active:scale-90 shadow-2xl overflow-hidden" title="System Settings">
             <svg width="28" height="28" className="text-zinc-500 group-hover:text-white group-hover:rotate-90 transition-all duration-500 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2 2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
             <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Config</span>
          </button>
        </div>
      </div>

      {/* STATS DASHBOARD BAR */}
      <div className="absolute bottom-4 w-full px-6 z-30 pointer-events-none">
         <div className="flex gap-2 pointer-events-auto bg-black/80 backdrop-blur-3xl p-4 rounded-md border border-white/10 shadow-2xl overflow-x-auto no-scrollbar justify-center">
            <div className="flex gap-6 px-6 border-r border-white/10">
                <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-1">Stars</span>
                    <span className="text-2xl font-black text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.4)]">★ {settings.user.stars}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-1">Diamonds</span>
                    <span className="text-2xl font-black text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]">💠 {settings.user.diamonds}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-1">Keys</span>
                    <span className="text-2xl font-black text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.4)]">🔑 {settings.user.keys}</span>
                </div>
            </div>

            <div className="flex gap-6 px-6 border-r border-white/10">
                <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-1">Secret</span>
                    <span className="text-2xl font-black text-yellow-500 drop-shadow-[0_0_10px_gold]">🪙 {settings.user.secretCoins}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-1">User</span>
                    <span className="text-2xl font-black text-zinc-300 drop-shadow-[0_0_10px_white]">🔘 {settings.user.userCoins || 0}</span>
                </div>
            </div>

            <div className="flex gap-6 px-6">
                <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-1">Creator</span>
                    <span className={`text-2xl font-black ${settings.user.creatorPoints > 0 ? 'text-emerald-400 drop-shadow-[0_0_10px_#10b981]' : 'text-zinc-700'}`}>🛠️ {settings.user.creatorPoints}</span>
                </div>
                {settings.streakCount > 0 && (
                  <div className="flex flex-col items-center animate-pulse">
                      <span className="text-[8px] font-black text-orange-500 uppercase tracking-[0.2em] mb-1">Streak</span>
                      <span className="text-2xl font-black text-orange-500 drop-shadow-[0_0_10px_#f97316]">🔥 {settings.streakCount}</span>
                  </div>
                )}
            </div>
         </div>
      </div>

      {/* TOWER MODAL */}
      {showTowerSelect && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-6 animate-in zoom-in duration-300">
           <div className="bg-zinc-900 w-full max-w-lg border-2 border-white/10 rounded-md p-10 flex flex-col gap-8 shadow-2xl relative">
              <button onClick={() => setShowTowerSelect(false)} className="absolute top-6 right-6 p-2 text-zinc-500 hover:text-white transition-colors"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
              <div className="text-center">
                 <h2 className="text-4xl font-black italic uppercase text-white tracking-tighter">SELECT <span className="text-orange-500">TOWER</span></h2>
                 <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mt-1">Platformer Evaluation Nodes</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                 <button onClick={() => { onTower(); setShowTowerSelect(false); }} className="group h-24 bg-zinc-800 rounded-sm border-2 border-white/5 hover:border-orange-500 transition-all flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-orange-600 opacity-0 group-hover:opacity-5 transition-opacity" />
                    <span className="text-2xl font-black text-white italic uppercase z-10">Tower 1</span>
                    <span className="text-[9px] font-black text-orange-400 uppercase tracking-[0.4em] z-10">The Sewers</span>
                 </button>
                 <button onClick={() => { onTower2(); setShowTowerSelect(false); }} className="group h-24 bg-zinc-800 rounded-sm border-2 border-white/5 hover:border-cyan-500 transition-all flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-cyan-600 opacity-0 group-hover:opacity-5 transition-opacity" />
                    <span className="text-2xl font-black text-white italic uppercase z-10">Tower 2</span>
                    <span className="text-[9px] font-black text-cyan-400 uppercase tracking-[0.4em] z-10">The Depths</span>
                 </button>
              </div>
           </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes grid-fast {
          from { background-position: 0 0; }
          to { background-position: 500px 500px; }
        }
        @keyframes float-spin {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.05; }
          50% { transform: translateY(-40px) rotate(180deg); opacity: 0.15; }
          100% { transform: translateY(0) rotate(360deg); opacity: 0.05; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.02); }
        }
        .animate-grid-fast { animation: grid-fast 15s linear infinite; }
        .animate-float-spin { animation: float-spin linear infinite; }
        .animate-pulse-slow { animation: pulse-slow 10s ease-in-out infinite; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
};

export default MenuView;