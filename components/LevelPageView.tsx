import React, { useState } from 'react';
import { LevelData, AppSettings, LevelDifficulty } from '../types';
import DifficultyFace from './DifficultyFace';
import { COLORS, MUSIC_TRACKS } from '../constants';

interface LevelPageViewProps {
  level: LevelData;
  settings: AppSettings;
  onPlay: (mode: 'NORMAL' | 'PRACTICE') => void;
  onEdit: () => void;
  onAddComment: (levelId: string, text: string) => void;
  onRate: (levelId: string, delta: number) => void;
  onModRate: (levelId: string, difficulty: LevelDifficulty, stars: number, featureUpdates?: Partial<LevelData>) => void;
  onDeleteComment: (levelId: string, commentId: string) => void;
  onSendLevel: (levelId: string) => void;
  onBack: () => void;
  onViewProfile?: (username: string) => void;
  onDirectDownload?: () => void;
}

const PartnerBadgeSmall = () => (
    <div className="ml-2" title="Official Partner">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 12l10 10 10-10L12 2z" fill="url(#pgrad)" />
            <path d="M9 12l2 2 4-4" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
                <linearGradient id="pgrad" x1="2" y1="2" x2="22" y2="22">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
            </defs>
        </svg>
    </div>
);

const YoutubePartnerBadgeSmall = () => (
  <div className="ml-2" title="YouTube Partner">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#ef4444">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/>
      </svg>
  </div>
);

const LevelPageView: React.FC<LevelPageViewProps> = ({ 
  level, settings, onPlay, onEdit, onAddComment, onRate, onModRate, onDeleteComment, onSendLevel, onBack, onViewProfile, onDirectDownload
}) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [hasRated, setHasRated] = useState<'LIKE' | 'DISLIKE' | null>(null);
  const [modDiff, setModDiff] = useState<LevelDifficulty>(level.difficulty);
  const [modStars, setModStars] = useState(level.stars || 0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(!!level.musicTrackId && !level.customSongId);
  
  const bestProgress = settings.personalBests[level.id] || 0;
  const isCreator = level.creatorName === settings.user.username;
  const isMod = settings.user.role !== 'USER';
  const creatorIsPartner = ["ROBTOP", "VIPRIN"].includes(level.creatorName || "");
  const creatorIsYoutubePartner = ["EVW", "JUNIPER"].includes(level.creatorName || "");

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => { setIsDownloading(false); setIsDownloaded(true); }, 1500);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) { onAddComment(level.id, newComment); setNewComment(""); }
  };

  const handleRating = (type: 'LIKE' | 'DISLIKE') => {
    if (hasRated === type) {
      onRate(level.id, type === 'LIKE' ? -1 : 1);
      setHasRated(null);
    } else {
      const delta = type === 'LIKE' ? (hasRated === 'DISLIKE' ? 2 : 1) : (hasRated === 'LIKE' ? -2 : -1);
      onRate(level.id, delta);
      setHasRated(type);
    }
  };

  const currentTrackName = level.customSongId ? `Newgrounds #${level.customSongId}` : level.customSongUrl ? "External URL Audio" : (MUSIC_TRACKS.find(t => t.id === level.musicTrackId)?.name || "Stereo Madness");

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20" />
        <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 0)', backgroundSize: '100px 100px' }} />
      </div>

      <div className="w-full max-w-4xl z-10 flex flex-col items-center animate-in zoom-in duration-300 overflow-y-auto py-12 scrollbar-hide">
        <div className="w-full flex justify-between items-start mb-8 shrink-0">
          <button onClick={onBack} className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-white transition-all active:scale-95">
            <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
          </button>
          <div className="text-right">
             <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Creator</div>
             <div className="flex items-center justify-end">
                <button onClick={() => onViewProfile?.(level.creatorName || "ROBTOP")} className="text-xl font-black text-cyan-400 uppercase tracking-tight hover:text-cyan-300">
                    {level.creatorName || "ROBTOP"}
                </button>
                {creatorIsPartner && <PartnerBadgeSmall />}
                {creatorIsYoutubePartner && <YoutubePartnerBadgeSmall />}
             </div>
          </div>
        </div>

        <div className="flex flex-col items-center mb-8 shrink-0">
          <div className="relative mb-6">
            <div className={`absolute -inset-8 blur-3xl rounded-full ${level.isMythic ? 'bg-white/30' : level.isLegendary ? 'bg-purple-500/20' : 'bg-cyan-500/20'}`} />
            <DifficultyFace difficulty={level.difficulty} size={140} className="relative z-10" />
            {level.isModerated && <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-4 border-zinc-950 z-20 ${level.isMythic ? 'bg-white text-black' : 'bg-emerald-500 text-black'}`}>{level.isMythic ? 'Mythic' : 'Rated'}</div>}
          </div>
          <h2 className="text-6xl font-black italic text-white tracking-tighter uppercase drop-shadow-[0_4px_0_rgba(0,0,0,0.5)] text-center">{level.name}</h2>
          <div className="flex items-center gap-4 mt-4">
             <span className="text-xs font-black px-3 py-1 rounded bg-black/50 border border-white/10 uppercase tracking-widest text-zinc-400">{level.difficulty}</span>
             <div className="h-4 w-px bg-white/10" />
             <span className="text-xs font-black text-yellow-400 flex items-center gap-1.5 uppercase"><span className="text-lg">★</span> {level.stars || 0} Stars</span>
          </div>
        </div>

        {isMod && (
          <div className="w-full max-w-xl mb-12 bg-emerald-500/5 border border-emerald-500/20 p-8 rounded-[2.5rem] shrink-0">
             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3"><div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-black font-black text-xl">M</div><div><h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest">Moderator Console</h3></div></div>
                <button onClick={() => onSendLevel(level.id)} className="px-4 py-2 bg-fuchsia-600 text-white rounded-xl text-[8px] font-black uppercase">Send to RobTop</button>
             </div>
             <button onClick={() => onModRate(level.id, modDiff, modStars)} className="w-full py-4 bg-emerald-500 text-black font-black rounded-xl uppercase text-xs tracking-widest">Update Rating</button>
          </div>
        )}

        <div className="flex gap-4 mb-12 shrink-0">
            <button onClick={() => handleRating('LIKE')} className={`flex items-center gap-2 px-6 py-3 rounded-2xl border-2 transition-all ${hasRated === 'LIKE' ? 'bg-emerald-500 border-emerald-400 text-black' : 'bg-zinc-900 border-white/10 text-emerald-500'}`}><span className="font-black text-[10px] uppercase">Like ({level.likes})</span></button>
            <button onClick={() => handleRating('DISLIKE')} className={`flex items-center gap-2 px-6 py-3 rounded-2xl border-2 transition-all ${hasRated === 'DISLIKE' ? 'bg-red-500 border-red-400 text-black' : 'bg-zinc-900 border-white/10 text-red-500'}`}><span className="font-black text-[10px] uppercase tracking-widest">Dislike</span></button>
        </div>

        <div className="flex items-center gap-6 shrink-0 mb-12">
           <button onClick={onEdit} className={`w-20 h-20 rounded-3xl bg-zinc-800 border-4 border-zinc-700 flex items-center justify-center transition-all ${!isCreator ? 'opacity-40 grayscale cursor-not-allowed' : 'hover:border-cyan-500'}`}><svg width="32" height="32" viewBox="0 0 16 16" fill="currentColor"><path d="M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708l-3-3zm.646 6.061L9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207l6.5-6.5zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.499.499 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11l.178-.178z"/></svg></button>
           
           <div className="flex flex-col items-center gap-3">
              <button onClick={() => onPlay('NORMAL')} className="w-44 h-44 bg-white rounded-full flex items-center justify-center hover:scale-105 active:scale-90 transition-all shadow-2xl group border-4 border-white/20"><div className="w-0 h-0 border-t-[30px] border-t-transparent border-l-[50px] border-l-black group-hover:border-l-cyan-600 border-bottom-[30px] border-bottom-transparent ml-4" /></button>
              <span className="text-[10px] font-black text-white uppercase tracking-[0.4em] opacity-40">Initiate Sequence</span>
           </div>

           <div className="flex flex-col gap-2">
              <button onClick={() => setShowComments(true)} className="w-16 h-16 rounded-2xl bg-zinc-800 border-4 border-zinc-700 flex items-center justify-center text-cyan-400 hover:border-cyan-500 shadow-xl"><svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M2.678 11.894a1 1 0 0 1 .287.801 10.97 10.97 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8.06 8.06 0 0 0 8 14c3.996 0 7-2.807 7-6 0-3.192-3.004-6-7-6S1 4.808 1 8c0 1.468.617 2.83 1.678 3.894zm-.493 3.905a21.682 21.682 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a9.68 9.68 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9.06 9.06 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105z"/></svg></button>
              
              {/* DD BUTTON (Data Deployment) */}
              <button 
                onClick={onDirectDownload}
                className="w-16 h-16 rounded-2xl bg-cyan-950/40 border-4 border-cyan-500/30 flex items-center justify-center text-cyan-400 hover:border-cyan-400 hover:bg-cyan-900 shadow-xl group transition-all" 
                title="Direct Data Deployment"
              >
                 <div className="relative">
                    <span className="text-xs font-black italic group-hover:scale-110 transition-transform block">DD</span>
                    <div className="absolute -bottom-1 left-0 w-full h-[1px] bg-cyan-400/40 animate-pulse" />
                 </div>
              </button>
           </div>
        </div>

        <div className="w-full max-w-2xl bg-black/40 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-cyan-400 ${isDownloaded ? 'animate-spin-slow' : ''}`}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div>
                <div><div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Audio Track</div><div className="text-lg font-black text-white uppercase tracking-tight truncate max-w-[200px]">{currentTrackName}</div></div>
            </div>
            {!isDownloaded ? <button onClick={handleDownload} disabled={isDownloading} className="px-6 py-3 bg-cyan-600 text-black font-black rounded-xl text-[10px] uppercase">DOWNLOAD</button> : <div className="flex items-center gap-3 pr-2"><span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">READY TO DASH</span></div>}
        </div>
      </div>
    </div>
  );
};

export default LevelPageView;