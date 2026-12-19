
import React, { useState, useRef, useEffect } from 'react';
import { AppSettings, UserProfile, PlayerMode, Rank, SocialLinks, ProfilePost, PostReply, PresenceType, ShardType } from '../types';
import PlayerIcon from './PlayerIcon';
import { CHAT_EMOJIS, SHARD_METADATA } from '../constants';

export const BANNERS = [
  { id: 0, name: "Neon Void", class: "from-zinc-900 to-black" },
  { id: 1, name: "Emerald Pulse", class: "from-emerald-900 via-zinc-950 to-emerald-950" },
  { id: 2, name: "Solar Flare", class: "from-orange-900 via-red-950 to-black" },
  { id: 3, name: "Cyber Sky", class: "from-cyan-900 via-blue-950 to-zinc-950" },
  { id: 4, name: "Matrix Grid", class: "bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-zinc-900" },
  { id: 5, name: "Lava Flow", class: "from-red-600 via-orange-900 to-black animate-pulse" },
  { id: 6, name: "Abyssal Depths", class: "from-indigo-900 via-purple-950 to-black" },
  // STREAK BANNERS
  { id: 100, name: "Inferno Streak", class: "from-orange-600 via-red-600 to-black shadow-[inset_0_0_50px_rgba(239,68,68,0.5)]", isStreak: true },
  { id: 101, name: "Cosmic Flow", class: "from-purple-900 via-indigo-950 to-black", isStreak: true },
  { id: 102, name: "Divine Persistence", class: "from-yellow-400 via-amber-200 to-white", isStreak: true },
];

export const BADGES: Record<string, { label: string, icon: string, color: string, streak: number }> = {
    '7_DAYS': { label: 'Bronze Flame', icon: '🥉🔥', color: 'text-orange-400', streak: 7 },
    '15_DAYS': { label: 'Silver Flare', icon: '🥈✨', color: 'text-zinc-300', streak: 15 },
    '30_DAYS': { label: 'Golden Ember', icon: '🥇👑', color: 'text-yellow-400', streak: 30 },
    '100_DAYS': { label: 'Godly Persistence', icon: '💎⚡', color: 'text-cyan-400', streak: 100 },
};

const PFP_FRAMES = [
  { id: 0, name: "None", border: "border-zinc-950" },
  { id: 1, name: "Cyan Glow", border: "border-cyan-500 shadow-[0_0_15px_cyan]" },
  { id: 2, name: "Golden Elite", border: "border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.5)]" },
  { id: 3, name: "Demon Horns", border: "border-red-600 shadow-[0_0_25px_rgba(220,38,38,0.6)]" },
  { id: 4, name: "Platinum Frost", border: "border-zinc-300 shadow-[0_0_15px_white]" },
];

export const PRESENCE_CONFIG: Record<PresenceType, { id: PresenceType, color: string, icon: string, label: string, glow?: string }> = {
    'ONLINE': { id: 'ONLINE', color: 'bg-emerald-500', icon: '🟢', label: 'Online' },
    'AWAY': { id: 'AWAY', color: 'bg-amber-500', icon: '🌙', label: 'Away' },
    'DND': { id: 'DND', color: 'bg-red-500', icon: '⛔', label: 'Do Not Disturb' },
    'OFFLINE': { id: 'OFFLINE', color: 'bg-zinc-600', icon: '🔘', label: 'Offline' },
    'PLAYING': { id: 'PLAYING', color: 'bg-blue-500', icon: '🎮', label: 'Playing', glow: 'animate-pulse shadow-[0_0_10px_#3b82f6]' },
    'EDITING': { id: 'EDITING', color: 'bg-fuchsia-500', icon: '🛠️', label: 'Editing', glow: 'animate-pulse shadow-[0_0_10px_#d946ef]' },
    'LOBBY': { id: 'LOBBY', color: 'bg-indigo-500', icon: '🌍', label: 'In Lobby', glow: 'shadow-[0_0_8px_#6366f1]' },
    'STREAMING': { id: 'STREAMING', color: 'bg-rose-500', icon: '🔴', label: 'Streaming', glow: 'animate-ping' },
    'INVISIBLE': { id: 'INVISIBLE', color: 'bg-black border border-white/20', icon: '👻', label: 'Invisible' }
} as any;

interface ProfileViewProps {
  settings: AppSettings;
  viewingUser: UserProfile;
  onUpdate: (settings: AppSettings) => void;
  onBack: () => void;
  onCreatePost?: (content: string) => void;
  onDeletePost?: (postId: string) => void;
  onOpenPartner?: () => void;
  onAddFriend?: (username: string) => void;
  onToggleFollow?: (username: string) => void;
  onSendMessage?: (username: string) => void;
  onUnlockAchievement?: (id: string) => void;
  onViewProfile?: (username: string) => void;
  onOpenArchive?: () => void;
  onViewShards?: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ settings, viewingUser, onUpdate, onBack, onCreatePost, onDeletePost, onOpenPartner, onAddFriend, onToggleFollow, onSendMessage, onUnlockAchievement, onViewProfile, onOpenArchive, onViewShards }) => {
  const isMe = viewingUser.username === settings.user.username;
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'POSTS' | 'KIT' | 'PARTNER'>('OVERVIEW');
  const [garageMode, setGarageMode] = useState<PlayerMode>('CUBE');
  const [isEditing, setIsEditing] = useState(false);
  const [tempBio, setTempBio] = useState(viewingUser.bio);
  const [tempName, setTempName] = useState(viewingUser.username);
  const [tempStatus, setTempStatus] = useState(viewingUser.customStatus || "");
  const [tempPresence, setTempPresence] = useState<PresenceType>(viewingUser.presence || "ONLINE");
  
  const [postInput, setPostInput] = useState("");

  const pfpInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    onUpdate({ 
      ...settings, 
      user: { 
        ...settings.user, 
        username: tempName.toUpperCase(), 
        bio: tempBio,
        customStatus: tempStatus,
        presence: tempPresence
      } 
    });
    setIsEditing(false);
  };

  const handlePublishPost = () => {
      if (!postInput.trim()) return;
      let content = postInput.trim();
      CHAT_EMOJIS.forEach(emoji => {
          content = content.split(emoji.key).join(emoji.val);
      });
      onCreatePost?.(content);
      setPostInput("");
  };

  const handleSetBadge = (id: string | null) => {
      onUpdate({ ...settings, user: { ...settings.user, activeStreakBadge: id ?? undefined } });
  };

  const handleSetBanner = (id: number) => {
      onUpdate({ ...settings, user: { ...settings.user, bannerId: id } });
  };

  const handleSetIcon = (mode: PlayerMode, id: number) => {
      const key = (mode.toLowerCase() + 'Id') as keyof AppSettings;
      onUpdate({ ...settings, [key]: id });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'PFP' | 'BANNER') => {
    if (!isMe) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (type === 'PFP') onUpdate({ ...settings, user: { ...settings.user, customPfpUrl: dataUrl } });
      else onUpdate({ ...settings, user: { ...settings.user, customBannerUrl: dataUrl, bannerId: -1 } });
    };
    reader.readAsDataURL(file);
  };

  const currentFrame = PFP_FRAMES[viewingUser.pfpFrameId || 0];
  const presenceData = PRESENCE_CONFIG[viewingUser.presence] || PRESENCE_CONFIG.ONLINE;
  const activeBadge = viewingUser.activeStreakBadge ? BADGES[viewingUser.activeStreakBadge] : null;

  const availableIcons = Array.from({ length: 16 }, (_, i) => i);

  return (
    <div className="w-full h-full bg-zinc-950 p-4 sm:p-8 flex flex-col items-center overflow-y-auto no-scrollbar font-['Orbitron']">
      <input type="file" ref={pfpInputRef} className="hidden" accept="image/png, image/jpeg" onChange={(e) => handleFileUpload(e, 'PFP')} />
      <input type="file" ref={bannerInputRef} className="hidden" accept="image/png, image/jpeg" onChange={(e) => handleFileUpload(e, 'BANNER')} />

      <div className="w-full max-w-5xl space-y-6 sm:space-y-8 animate-in fade-in duration-500">
        {/* Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <button onClick={onBack} className="p-4 bg-zinc-900 rounded-2xl border border-white/10 text-white transition-all active:scale-95 group">
            <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
          </button>
          
          <div className="flex gap-1 bg-zinc-900 p-1 rounded-2xl border border-white/5 overflow-x-auto no-scrollbar w-full sm:w-auto">
             {(['OVERVIEW', 'POSTS', 'KIT', 'PARTNER'] as const).map(tab => (
               <button 
                 key={tab} onClick={() => setActiveTab(tab)} 
                 className={`flex-1 px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-cyan-500 text-black' : 'text-zinc-500 hover:text-zinc-300'}`}
               >
                 {tab === 'PARTNER' ? '🏆 PARTNER' : tab}
               </button>
             ))}
          </div>

          <button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)} 
            className={`px-8 py-3 font-black rounded-2xl text-[10px] uppercase transition-all shadow-lg active:scale-95 ${isEditing ? 'bg-emerald-500 text-white shadow-emerald-500/20' : 'bg-white text-black'}`}
          >
            {isEditing ? 'Save Changes' : 'Edit Info'}
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-zinc-900/50 backdrop-blur-xl rounded-[2.5rem] sm:rounded-[4rem] border border-white/10 overflow-hidden shadow-2xl relative">
          <div className="h-48 sm:h-64 relative overflow-hidden group">
             {viewingUser.customBannerUrl ? (
                <img src={viewingUser.customBannerUrl} className="w-full h-full object-cover opacity-60" alt="Banner" />
             ) : (
                <div className={`w-full h-full bg-gradient-to-br ${BANNERS.find(b => b.id === viewingUser.bannerId)?.class || 'bg-zinc-900'} opacity-60`} />
             )}
             
             {isMe && isEditing && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-sm cursor-pointer" onClick={() => bannerInputRef.current?.click()}>
                    <span className="bg-white/10 px-6 py-2 rounded-full border border-white/20 text-[10px] font-black uppercase text-white">Click to Upload Banner</span>
                </div>
             )}

             <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-zinc-900 to-transparent pointer-events-none" />
             <div className="absolute -bottom-10 left-6 sm:left-12 flex items-end gap-4 sm:gap-8">
                <div className={`w-32 h-32 sm:w-48 sm:h-48 bg-zinc-900 rounded-[2rem] sm:rounded-[3.5rem] border-4 sm:border-8 ${currentFrame.border} flex items-center justify-center shadow-2xl overflow-hidden relative`}>
                   {viewingUser.customPfpUrl ? (
                      <img src={viewingUser.customPfpUrl} className="w-full h-full object-cover" alt="Profile" />
                   ) : (
                      <PlayerIcon mode="CUBE" id={isMe ? settings.iconId : 0} primaryColor={isMe ? settings.playerColor : "#00ffff"} secondaryColor={isMe ? settings.playerColorSecondary : "#ffffff"} size={80} />
                   )}
                   
                   <div className={`absolute bottom-4 right-4 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-4 border-zinc-900 ${presenceData.color} z-10`} />

                   {isMe && isEditing && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 cursor-pointer" onClick={() => pfpInputRef.current?.click()}>
                         <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                      </div>
                   )}
                </div>
                <div className="mb-14">
                   <div className="flex items-center gap-3">
                      <h3 className="text-2xl sm:text-6xl font-black text-white italic uppercase tracking-tighter drop-shadow-2xl">
                        {isMe && isEditing ? <input value={tempName} onChange={e => setTempName(e.target.value)} className="bg-black/20 border-b border-white/20 outline-none w-48" /> : viewingUser.username}
                      </h3>
                      {activeBadge && <span className="text-xl sm:text-3xl">{activeBadge.icon}</span>}
                   </div>
                   {isMe && isEditing ? (
                      <input value={tempStatus} onChange={e => setTempStatus(e.target.value)} placeholder="Enter Status..." className="mt-2 bg-transparent text-cyan-400 font-bold text-xs uppercase outline-none border-b border-cyan-500/30" />
                   ) : (
                      <p className="text-cyan-400 font-bold uppercase tracking-widest text-[10px] mt-1">{viewingUser.customStatus || 'Veteran Dasher'}</p>
                   )}
                </div>
             </div>
          </div>

          <div className="pt-20 sm:pt-24 px-6 sm:px-12 pb-12">
            {activeTab === 'OVERVIEW' && (
              <div className="space-y-12">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'STARS', value: viewingUser.stars, color: 'text-yellow-400' },
                      { label: 'DIAMONDS', value: viewingUser.diamonds, color: 'text-cyan-400' },
                      { label: 'KEYS', value: viewingUser.keys, color: 'text-amber-400' },
                      { label: 'MAX STREAK', value: viewingUser.peakStreak, color: 'text-orange-500' }
                    ].map(s => (
                      <div key={s.label} className="bg-zinc-800/30 p-6 rounded-[1.5rem] border border-white/5 text-center">
                         <div className={`text-xl sm:text-2xl font-black ${s.color}`}>{(s.value ?? 0).toLocaleString()}</div>
                         <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mt-1">{s.label}</div>
                      </div>
                    ))}
                </div>

                {/* Shards of Power Section */}
                <div className="space-y-6">
                   <div className="flex items-center gap-4 border-b border-white/5 pb-2">
                      <h4 className="text-xl font-black text-white italic uppercase tracking-tighter">SHARDS <span className="text-cyan-400">OF POWER</span></h4>
                      <div className="h-px flex-1 bg-white/5" />
                      <button 
                        onClick={onViewShards}
                        className="px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-[8px] font-black text-cyan-400 uppercase tracking-widest hover:bg-cyan-500 hover:text-black transition-all"
                      >
                        Enter Shard Chamber
                      </button>
                   </div>
                   <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {(Object.keys(SHARD_METADATA) as ShardType[]).map(shard => {
                         const count = viewingUser.shards[shard] || 0;
                         const meta = SHARD_METADATA[shard];
                         return (
                            <div key={shard} className="bg-black/40 border border-white/5 p-4 rounded-3xl flex flex-col items-center gap-2 group hover:border-white/20 transition-all">
                               <div className="text-3xl filter drop-shadow-lg group-hover:scale-110 transition-transform">{meta.icon}</div>
                               <div className="text-center">
                                  <div className="text-[12px] font-black text-white" style={{ color: meta.color }}>{count}</div>
                                  <div className="text-[7px] font-bold text-zinc-600 uppercase tracking-widest">{meta.name}</div>
                               </div>
                               {count >= 10 && (
                                  <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_cyan] animate-pulse" />
                               )}
                            </div>
                         );
                      })}
                   </div>
                </div>

                {isMe && (
                    <div className="bg-gradient-to-r from-yellow-500/10 to-transparent border-2 border-yellow-500/20 p-8 rounded-[3rem] flex flex-col sm:flex-row items-center justify-between gap-8">
                        <div>
                            <h4 className="text-2xl font-black text-yellow-400 italic uppercase tracking-tighter">Partner Program</h4>
                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-1">Status: {viewingUser.isPartner ? 'Active Entity' : 'Candidate'}</p>
                        </div>
                        <button 
                            onClick={onOpenPartner}
                            className="px-10 py-4 bg-yellow-500 text-black font-black rounded-2xl text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-yellow-500/20 hover:scale-105 active:scale-95 transition-all"
                        >
                            Open Dashboard
                        </button>
                    </div>
                )}
              </div>
            )}
            
            {activeTab === 'POSTS' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    {isMe && (
                        <div className="bg-zinc-900/60 p-6 rounded-[2.5rem] border border-white/5 space-y-4">
                            <textarea 
                                value={postInput}
                                onChange={e => setPostInput(e.target.value)}
                                placeholder="What's on your mind? (Use :gg: :fire: :rip: for emojis)"
                                className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white text-xs lg:text-sm font-bold resize-none h-24 outline-none focus:border-cyan-500/50"
                            />
                            <div className="flex justify-between items-center">
                                <div className="flex gap-2">
                                    {CHAT_EMOJIS.slice(0, 5).map(e => (
                                        <button key={e.key} onClick={() => setPostInput(p => p + ' ' + e.key)} className="p-2 bg-white/5 rounded-lg text-lg hover:bg-white/10">{e.val}</button>
                                    ))}
                                </div>
                                <button 
                                    onClick={handlePublishPost}
                                    disabled={!postInput.trim()}
                                    className="px-8 py-3 bg-cyan-500 text-black font-black rounded-xl text-[10px] uppercase tracking-widest disabled:opacity-30"
                                >
                                    Publish
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="space-y-6">
                        {(viewingUser.posts || []).length === 0 ? (
                            <div className="py-20 text-center opacity-20">
                                <p className="text-xl font-black uppercase tracking-widest italic italic">No posts found on this relay</p>
                            </div>
                        ) : (
                            viewingUser.posts.map(post => (
                                <div key={post.id} className="bg-zinc-900/40 border border-white/5 p-6 rounded-[2rem] space-y-4 group">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-xl">👤</div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-white font-black uppercase text-sm">{viewingUser.username}</span>
                                                    {activeBadge && <span className="text-sm">{activeBadge.icon}</span>}
                                                </div>
                                                <span className="text-[7px] text-zinc-600 font-bold uppercase tracking-widest">{new Date(post.timestamp).toLocaleString()}</span>
                                            </div>
                                        </div>
                                        {isMe && (
                                            <button onClick={() => onDeletePost?.(post.id)} className="p-2 text-zinc-700 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                            </button>
                                        )}
                                    </div>
                                    <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">{post.content}</p>
                                    
                                    <div className="flex gap-4 pt-2 border-t border-white/5">
                                        <button className="text-[8px] font-black text-zinc-600 uppercase hover:text-cyan-400">Like ({post.likes})</button>
                                        <button className="text-[8px] font-black text-zinc-600 uppercase hover:text-red-400">Reply</button>
                                    </div>

                                    {/* Replies Rendering */}
                                    {post.replies && post.replies.length > 0 && (
                                        <div className="mt-4 space-y-3 pl-8 border-l-2 border-white/5">
                                            {post.replies.map((reply: any) => (
                                                <div key={reply.id} className="bg-black/20 p-4 rounded-2xl border border-white/5">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <span className="text-[10px] font-black text-cyan-500 uppercase tracking-tight">{reply.username}</span>
                                                        <span className="text-[6px] text-zinc-600 font-bold uppercase">{new Date(reply.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                    </div>
                                                    <p className="text-xs text-zinc-400 leading-tight">{reply.content}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
            
            {activeTab === 'KIT' && isMe && (
                <div className="space-y-12 animate-in fade-in duration-500">
                    {/* GARAGE SECTION */}
                    <div className="space-y-6">
                        <div className="flex justify-between items-end border-b border-white/5 pb-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Icon Garage</label>
                            <div className="flex gap-2">
                                {(['CUBE', 'SHIP', 'BALL', 'UFO', 'WAVE', 'ROBOT', 'SPIDER', 'SWING', 'HELICOPTER'] as PlayerMode[]).map(mode => (
                                    <button 
                                        key={mode} 
                                        onClick={() => setGarageMode(mode)}
                                        className={`px-3 py-1 rounded-lg text-[7px] font-black transition-all ${garageMode === mode ? 'bg-cyan-500 text-black shadow-[0_0_10px_cyan]' : 'bg-white/5 text-zinc-500 hover:text-white'}`}
                                    >
                                        {mode}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 bg-black/40 p-6 rounded-[2.5rem] border border-white/5">
                            {availableIcons.map(id => {
                                const activeId = garageMode === 'CUBE' ? settings.iconId : (settings as any)[garageMode.toLowerCase() + 'Id'];
                                const isActive = activeId === id;
                                return (
                                    <button 
                                        key={id} 
                                        onClick={() => handleSetIcon(garageMode, id)}
                                        className={`aspect-square rounded-2xl border-2 flex items-center justify-center transition-all ${isActive ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] scale-110' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                                    >
                                        <PlayerIcon mode={garageMode} id={id} primaryColor={settings.playerColor} secondaryColor={settings.playerColorSecondary} size={40} />
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* COLOR PICKERS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Icon Theme</label>
                            <div className="flex gap-4">
                                <div className="flex-1 bg-zinc-900/60 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                                    <span className="text-[8px] font-black text-zinc-500 uppercase">Primary</span>
                                    <input type="color" value={settings.playerColor} onChange={e => onUpdate({...settings, playerColor: e.target.value})} className="w-10 h-10 rounded-lg bg-transparent border-none cursor-pointer" />
                                </div>
                                <div className="flex-1 bg-zinc-900/60 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                                    <span className="text-[8px] font-black text-zinc-500 uppercase">Secondary</span>
                                    <input type="color" value={settings.playerColorSecondary} onChange={e => onUpdate({...settings, playerColorSecondary: e.target.value})} className="w-10 h-10 rounded-lg bg-transparent border-none cursor-pointer" />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Streak Badge</label>
                            <div className="flex gap-2">
                                {Object.entries(BADGES).map(([id, b]) => {
                                    const unlocked = viewingUser.unlockedStreakBadges?.includes(id);
                                    return (
                                        <button 
                                            key={id} 
                                            disabled={!unlocked}
                                            onClick={() => handleSetBadge(id)}
                                            className={`flex-1 p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${!unlocked ? 'opacity-20 grayscale border-transparent' : viewingUser.activeStreakBadge === id ? 'bg-orange-500/20 border-orange-500 shadow-lg' : 'bg-zinc-900 border-white/5 hover:border-white/20'}`}
                                        >
                                            <span className="text-xl">{b.icon}</span>
                                            <span className="text-[6px] font-black text-white uppercase">{b.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* BANNERS */}
                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Available Banners</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {BANNERS.map(b => {
                                const isLockedStreak = b.isStreak && !viewingUser.unlockedStreakBanners?.includes(b.id);
                                if (isLockedStreak) return null;
                                return (
                                    <button 
                                        key={b.id} 
                                        onClick={() => handleSetBanner(b.id)}
                                        className={`group h-20 rounded-2xl border-2 overflow-hidden transition-all relative ${viewingUser.bannerId === b.id ? 'border-cyan-500 shadow-lg' : 'border-white/10 hover:border-white/30'}`}
                                    >
                                        <div className={`w-full h-full bg-gradient-to-br ${b.class} opacity-80`} />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-[8px] font-black text-white uppercase tracking-widest drop-shadow-lg">{b.name}</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'PARTNER' && (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-zinc-900/40 rounded-[3rem] border-2 border-yellow-500/20 animate-in zoom-in duration-500">
                    <div className="w-24 h-24 bg-yellow-500/20 rounded-[2.5rem] border-4 border-yellow-500/40 flex items-center justify-center text-4xl mb-8 shadow-[0_0_50px_rgba(234,179,8,0.2)]">🏆</div>
                    <h3 className="text-4xl font-black italic text-white uppercase tracking-tighter mb-4">Partner <span className="text-yellow-400">Node</span></h3>
                    <p className="text-zinc-500 max-w-md uppercase text-[10px] font-black leading-relaxed tracking-widest mb-10">Elite status for top-tier creators. Gain direct rating authority, custom global broadcasts, and exclusive partner skins.</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md text-left">
                        <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                            <span className="text-[8px] font-black text-zinc-500 uppercase">Requirement: 500 Stars</span>
                            <div className={`w-2 h-2 rounded-full ${viewingUser.stars >= 500 ? 'bg-emerald-500' : 'bg-zinc-800'}`} />
                        </div>
                        <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                            <span className="text-[8px] font-black text-zinc-500 uppercase">Requirement: 10 CP</span>
                            <div className={`w-2 h-2 rounded-full ${viewingUser.creatorPoints >= 10 ? 'bg-emerald-500' : 'bg-zinc-800'}`} />
                        </div>
                    </div>

                    <button 
                        onClick={onOpenPartner}
                        className="mt-12 px-12 py-5 bg-yellow-500 text-black font-black rounded-2xl uppercase text-xs tracking-[0.2em] shadow-lg shadow-yellow-500/20 hover:scale-105 transition-all"
                    >
                        Access Partner Dashboard
                    </button>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
