
import React from 'react';
import { AppSettings, NotificationType } from '../types';

interface PartnerDashboardViewProps {
  settings: AppSettings;
  onBack: () => void;
  onUpdateSettings: (s: AppSettings) => void;
  onNotify: (type: NotificationType, title: string, message?: string) => void;
}

const PartnerDashboardView: React.FC<PartnerDashboardViewProps> = ({ settings, onBack, onUpdateSettings, onNotify }) => {
  const user = settings.user;
  const accentColor = user.isYoutubePartner ? 'text-red-500' : 'text-yellow-400';
  const borderAccent = user.isYoutubePartner ? 'border-red-500/30' : 'border-yellow-500/30';

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col p-6 lg:p-10 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className={`absolute inset-0 bg-gradient-to-br ${user.isYoutubePartner ? 'from-red-950/40' : 'from-yellow-950/40'} to-transparent`} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col h-full z-10 animate-in fade-in duration-700">
        <div className="flex items-center justify-between mb-8 lg:mb-12">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-4 bg-zinc-900 border border-white/10 rounded-2xl text-white hover:bg-zinc-800 transition-all active:scale-95">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div>
              <h2 className={`text-3xl lg:text-5xl font-black italic uppercase tracking-tighter ${accentColor}`}>Partner Dashboard</h2>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Privileged Access Node: 2.3.P2</p>
            </div>
          </div>
          
          <div className={`hidden sm:flex items-center gap-3 px-6 py-3 bg-black/40 border-2 ${borderAccent} rounded-2xl`}>
             <div className={`w-2 h-2 rounded-full ${user.isYoutubePartner ? 'bg-red-500' : 'bg-yellow-400'} animate-pulse`} />
             <span className="text-xs font-black text-white uppercase tracking-widest">{user.isYoutubePartner ? 'YT Partner' : 'Elite Partner'}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 flex-1 overflow-y-auto no-scrollbar pb-12">
          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
             {[
               { label: 'Rating Velocity', val: '+12.4%', color: 'text-emerald-400' },
               { label: 'Map Reach', val: '1.2M', color: 'text-cyan-400' },
               { label: 'Follower Growth', val: '+450', color: 'text-purple-400' },
               { label: 'Partner Rank', val: `#${user.partnerRank || '??'}`, color: accentColor },
             ].map((stat, i) => (
               <div key={i} className="bg-zinc-900/60 backdrop-blur-xl border border-white/5 p-6 rounded-[2rem] shadow-xl">
                  <div className={`text-2xl font-black ${stat.color}`}>{stat.val}</div>
                  <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mt-1">{stat.label}</div>
               </div>
             ))}
             
             <div className="col-span-full bg-zinc-900/40 border border-white/5 p-8 rounded-[3rem] space-y-6">
                <div className="flex justify-between items-end">
                   <h4 className="text-xs font-black text-white uppercase tracking-[0.2em]">Creator Engagement (7 Days)</h4>
                   <span className="text-[8px] font-black text-emerald-500 uppercase">Real-time Data Active</span>
                </div>
                <div className="h-48 flex items-end justify-between gap-2">
                   {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                      <div key={i} className={`flex-1 ${user.isYoutubePartner ? 'bg-red-500/20 border-red-500/40' : 'bg-yellow-400/20 border-yellow-400/40'} border-t-2 rounded-t-lg transition-all duration-1000`} style={{ height: `${h}%` }} />
                   ))}
                </div>
             </div>

             <div className="col-span-full bg-black/20 border border-white/5 p-8 rounded-[3rem] space-y-4">
                <h4 className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Activity Log</h4>
                <div className="space-y-3">
                   {[
                     { msg: "Level 'NEON PULSE' was rated EPIC", time: "2h ago", icon: "✨" },
                     { msg: "Received +5,000 Diamonds from RobTop", time: "5h ago", icon: "💎" },
                     { msg: "Moderator VIPRIN commented on your profile", time: "12h ago", icon: "💬" }
                   ].map((log, i) => (
                     <div key={i} className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl">
                        <span className="text-xl">{log.icon}</span>
                        <div className="flex-1">
                           <p className="text-[10px] font-black text-white uppercase tracking-tight">{log.msg}</p>
                           <p className="text-[8px] text-zinc-600 font-bold uppercase mt-0.5">{log.time}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>

          <div className="space-y-6">
             <div className={`bg-gradient-to-b ${user.isYoutubePartner ? 'from-red-900/20 to-black' : 'from-yellow-900/20 to-black'} border-2 ${borderAccent} p-8 rounded-[3rem] text-center shadow-2xl`}>
                <div className={`w-24 h-24 mx-auto mb-6 bg-zinc-900 rounded-[2.5rem] border-4 ${borderAccent} flex items-center justify-center text-4xl shadow-xl`}>
                  {user.isYoutubePartner ? '🔴' : '🏆'}
                </div>
                <h3 className={`text-2xl font-black italic uppercase tracking-tighter text-white`}>{user.username}</h3>
                <p className={`text-[10px] font-black uppercase tracking-[0.2em] mt-1 ${accentColor}`}>Verified {user.isYoutubePartner ? 'Creator' : 'Elite partner'}</p>
                
                <div className="mt-8 space-y-2">
                   <button className="w-full py-4 bg-white text-black font-black rounded-2xl uppercase text-[10px] tracking-widest hover:scale-105 active:scale-95 transition-all">Export Identity Kit</button>
                   <button className="w-full py-4 bg-zinc-800 text-white font-black rounded-2xl uppercase text-[10px] tracking-widest border border-white/5 hover:bg-zinc-700 transition-all">Request Promotion</button>
                </div>
             </div>

             <div className="bg-zinc-900/60 border border-white/5 p-8 rounded-[3rem] space-y-6">
                <h4 className="text-xs font-black text-white uppercase tracking-widest">Partner Perks</h4>
                <div className="space-y-4">
                   {[
                     { label: "Early Access: Triggers", active: true },
                     { label: "Direct Mod-Rating", active: true },
                     { label: "Exclusive Holographic Skin", active: false },
                     { label: "Custom Global Broadcast", active: false }
                   ].map((perk, i) => (
                     <div key={i} className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-zinc-400 uppercase">{perk.label}</span>
                        <div className={`w-2 h-2 rounded-full ${perk.active ? 'bg-emerald-500' : 'bg-zinc-800'}`} />
                     </div>
                   ))}
                </div>
                <p className="text-[7px] text-zinc-600 font-black uppercase tracking-widest leading-relaxed mt-4">
                   Promotion to ELDER MODERATOR requires manual review of content impact and consistency.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerDashboardView;
