import React, { useState, useMemo, useEffect } from 'react';
import { LevelData, AppSettings, LevelDifficulty, NotificationType } from '../types';
import DifficultyFace from './DifficultyFace';

interface Room {
  id: string;
  name: string;
  level: LevelData;
  players: number;
  maxPlayers: number;
  status: 'WAITING' | 'PLAYING' | 'FULL' | 'BUILDING' | 'STARTING';
  creator: string;
  type: 'RACE' | 'COLLAB' | 'TOURNAMENT' | 'MINIGAME' | 'HACKER';
  subType?: string;
  reward?: string;
  timeLeft?: string;
  tags?: string[];
}

interface MultiplayerLobbyViewProps {
  levels: LevelData[];
  settings: AppSettings;
  onBack: () => void;
  onJoinRoom: (level: LevelData) => void;
  onJoinCollab: (level?: LevelData) => void;
  onNotify: (type: NotificationType, title: string, message?: string, reward?: number) => void;
}

const HUB_SUBTITLES = [
  "Live Global Connectivity",
  "Real-time Synchronization",
  "Syncing Parallel Realities",
  "Peer-to-Peer Protocol Active",
  "Cross-World Communication",
  "Low Latency Dimension",
  "Universal Relay Online",
  "Multi-User Environment",
  "Distributed Logic Active",
  "Collaborative Dashing",
  "Zero Lag Dreamscape",
  "Quantum Packet Routing"
];

const MultiplayerLobbyView: React.FC<MultiplayerLobbyViewProps> = ({ levels, settings, onBack, onJoinRoom, onJoinCollab, onNotify }) => {
  const [activeTab, setActiveTab] = useState<'PUBLIC' | 'FRIENDS' | 'COLLABS' | 'TOURNAMENTS' | 'MINIGAMES' | 'HACKER' | 'HISTORY' | 'CREATE'>('PUBLIC');
  const [creationStep, setCreationStep] = useState<'FORM' | 'LEVEL_SELECT'>('FORM');
  const [showInfo, setShowInfo] = useState(false);
  const [glitchIntensity, setGlitchIntensity] = useState(0);
  
  const [newLobbyName, setNewLobbyName] = useState(`${settings.user.username}'S ROOM`);
  const [newMaxPlayers, setNewMaxPlayers] = useState(8);
  const [newLobbyLevel, setNewLobbyLevel] = useState<LevelData | null>(null);
  const [newLobbyType, setNewLobbyType] = useState<'RACE' | 'COLLAB' | 'MINIGAME' | 'HACKER'>('RACE');
  const [newLobbyTags, setNewLobbyTags] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [rooms, setRooms] = useState<Room[]>([
    { id: 'r1', name: "KOSMIC'S CHILL ROOM", level: levels.find(l => l.id === 'main-1') || levels[0], players: 3, maxPlayers: 8, status: 'WAITING', creator: "[BOT] KOSMIC", type: 'RACE', tags: ["CHILL", "NO OBSTACLES"] },
    { id: 'r2', name: "DEMON GRINDERS", level: levels.find(l => l.id === 'main-14') || levels[0], players: 6, maxPlayers: 10, status: 'PLAYING', creator: "[BOT] VIPRIN", type: 'RACE', tags: ["EXTREME", "PRO ONLY"] },
    { id: 'c1', name: "MEGA COLLAB 2.3", level: levels.find(l => l.id === 'main-1') || levels[0], players: 4, maxPlayers: 20, status: 'BUILDING', creator: "[BOT] ROBTOP", type: 'COLLAB', tags: ["LAYOUT", "DECO"] },
    { id: 'c2', name: "DECORATION TEST", level: levels.find(l => l.id === 'main-2') || levels[0], players: 2, maxPlayers: 5, status: 'BUILDING', creator: "[BOT] TRUSTA", type: 'COLLAB', tags: ["EXPERIMENTAL"] },
    { id: 't1', name: "SEASONAL CUP #12", level: levels.find(l => l.id === 'main-14') || levels[0], players: 42, maxPlayers: 100, status: 'STARTING', creator: "[SYSTEM NODE]", type: 'TOURNAMENT', reward: '5000 RP', timeLeft: '14:20', tags: ["OFFICIAL", "BIG PRIZE"] },
    { id: 'm1', name: "SURVIVAL: SPIKE PIT", level: levels.find(l => l.id === 'main-1') || levels[0], players: 18, maxPlayers: 30, status: 'WAITING', creator: "[BOT] DOGGIE", type: 'MINIGAME', subType: 'LAST MAN STANDING', tags: ["PARTY"] },
    { id: 'm2', name: "CHAOS: RANDOM GRAVITY", level: levels.find(l => l.id === 'main-2') || levels[0], players: 5, maxPlayers: 12, status: 'PLAYING', creator: "[BOT] EVW", type: 'MINIGAME', subType: 'MODIFIER MADNESS', tags: ["FUN", "RANDOM"] },
  ]);

  const [history] = useState([
    { id: 'h1', name: "NPESTA'S SPEEDRUN", date: "2 hours ago", result: "3rd Place" },
    { id: 'h2', name: "LAYOUT COLLAB", date: "Yesterday", result: "Editor Session" },
    { id: 'h3', name: "GLOBAL RACE #41", date: "2 days ago", result: "1st Place" },
  ]);

  useEffect(() => {
    if (activeTab === 'HACKER') {
      const interval = setInterval(() => {
        setGlitchIntensity(Math.random() > 0.9 ? Math.random() * 50 : 0);
      }, 100);
      return () => clearInterval(interval);
    } else {
      setGlitchIntensity(0);
    }
  }, [activeTab]);

  const handleCreateLobby = () => {
    if (!newLobbyLevel) {
      onNotify('ERROR', 'MAP REQUIRED', 'Select a level before starting the server.');
      return;
    }
    
    onNotify('INFO', 'INITIALIZING SERVER', `Allocating resources for ${newLobbyName}...`);

    setTimeout(() => {
        const tagsArray = newLobbyTags.split(',').map(t => t.trim().toUpperCase()).filter(t => t.length > 0);
        
        const newRoom: Room = {
          id: 'custom-' + Date.now(),
          name: newLobbyName.toUpperCase(),
          level: newLobbyLevel,
          players: 1,
          maxPlayers: newMaxPlayers,
          status: (newLobbyType === 'COLLAB' || newLobbyType === 'HACKER') ? 'BUILDING' : 'WAITING',
          creator: settings.user.username,
          type: newLobbyType as any,
          tags: tagsArray
        };

        setRooms([newRoom, ...rooms]);
        setActiveTab(newLobbyType === 'COLLAB' ? 'COLLABS' : newLobbyType === 'HACKER' ? 'HACKER' : 'PUBLIC');
        setCreationStep('FORM');
        setNewLobbyLevel(null);
        setNewLobbyTags("");
        onNotify('SUCCESS', 'LOBBY CREATED', 'Your online session is now live!');
    }, 1200);
  };

  const displayRooms = useMemo(() => {
    let list = [...rooms];
    
    if (activeTab === 'FRIENDS') {
      const friendUsernames = settings.friends.map(f => f.username.toUpperCase());
      list = list.filter(r => friendUsernames.includes(r.creator.toUpperCase()));
    } else if (activeTab === 'COLLABS') {
      list = list.filter(r => r.type === 'COLLAB');
    } else if (activeTab === 'PUBLIC') {
      list = list.filter(r => r.type === 'RACE');
    } else if (activeTab === 'TOURNAMENTS') {
      list = list.filter(r => r.type === 'TOURNAMENT');
    } else if (activeTab === 'MINIGAMES') {
      list = list.filter(r => r.type === 'MINIGAME');
    } else if (activeTab === 'HACKER') {
      list = list.filter(r => r.type === 'HACKER');
    }

    if (searchQuery.trim() && !['CREATE', 'HISTORY'].includes(activeTab)) {
      const q = searchQuery.toLowerCase();
      list = list.filter(r => 
        r.name.toLowerCase().includes(q) || 
        r.creator.toLowerCase().includes(q) || 
        r.level.name.toLowerCase().includes(q) ||
        r.tags?.some(t => t.toLowerCase().includes(q))
      );
    }

    return list;
  }, [rooms, activeTab, settings.friends, searchQuery]);

  const handleRandomJoin = () => {
    if (displayRooms.length === 0) {
      onNotify('ERROR', 'NO ROOMS FOUND', 'No lobbies available in this category.');
      return;
    }
    const randomIndex = Math.floor(Math.random() * displayRooms.length);
    const room = displayRooms[randomIndex];
    onNotify('SUCCESS', 'RANDOM MATCH', `Connecting to: ${room.name}`);
    
    if (room.type === 'COLLAB') {
      onJoinCollab(room.level);
    } else {
      onJoinRoom(room.level);
    }
  };

  const getTabStyles = (tab: typeof activeTab) => {
    if (activeTab !== tab) return 'bg-zinc-900/40 border-transparent text-zinc-500 hover:bg-zinc-800';
    switch (tab) {
        case 'COLLABS': return 'bg-cyan-500 border-cyan-400 text-black shadow-lg shadow-cyan-500/20';
        case 'TOURNAMENTS': return 'bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/20';
        case 'MINIGAMES': return 'bg-fuchsia-600 border-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/20';
        case 'HACKER': return 'bg-red-600 border-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)] animate-pulse';
        case 'HISTORY': return 'bg-zinc-500 border-zinc-400 text-black shadow-lg shadow-zinc-500/20';
        default: return 'bg-emerald-500 border-emerald-400 text-black shadow-lg shadow-emerald-500/20';
    }
  };

  const randomSubtitle = useMemo(() => {
    return HUB_SUBTITLES[Math.floor(Math.random() * HUB_SUBTITLES.length)];
  }, []);

  return (
    <div className={`w-full h-full ${activeTab === 'HACKER' ? 'bg-[#080000]' : 'bg-zinc-950'} flex flex-col p-4 sm:p-6 overflow-hidden transition-colors duration-700 relative font-['Orbitron']`}>
      {/* Visual FX Layers */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-gradient-to-br from-emerald-950/20 to-black" />
      
      {activeTab === 'HACKER' && (
        <>
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="absolute inset-0 overflow-hidden opacity-30">
               <div className="w-full h-[2px] bg-red-600/20 absolute animate-scanline" />
            </div>
          </div>
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes scanline { 0% { top: -10%; } 100% { top: 110%; } }
            .animate-scanline { animation: scanline 3s linear infinite; }
            .glitch-text { text-shadow: 2px 0 0 #ff0000, -2px 0 0 #00ffff; }
          `}} />
        </>
      )}

      <div className="w-full max-w-6xl mx-auto flex flex-col h-full z-10 relative" style={{ transform: activeTab === 'HACKER' ? `translate(${glitchIntensity ? (Math.random() - 0.5) * 4 : 0}px, 0)` : 'none' }}>
        
        <div className="flex items-center justify-between mb-6 shrink-0">
          <div className="flex gap-4 items-center">
            <button onClick={onBack} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white transition-transform active:scale-90">
              <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
            </button>
            <button onClick={() => setShowInfo(true)} className={`p-3 rounded-xl border transition-all active:scale-90 ${activeTab === 'HACKER' ? 'bg-red-500/10 border-red-500/30 text-red-500' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            </button>
          </div>
          <div className="text-center">
            <h2 className={`text-2xl sm:text-4xl font-black italic tracking-tighter uppercase ${activeTab === 'HACKER' ? 'text-white glitch-text' : 'text-white'}`}>
              MULTIPLAYER <span className={activeTab === 'HACKER' ? 'text-red-600' : 'text-emerald-400'}>Hub</span>
            </h2>
            <p className={`text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em] mt-1 ${activeTab === 'HACKER' ? 'text-red-500/50' : 'text-emerald-500/50'}`}>
              {activeTab === 'HACKER' ? "Unauthorized Entry Point Detected" : randomSubtitle}
            </p>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${activeTab === 'HACKER' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'}`}>
             <div className={`w-2 h-2 rounded-full ${activeTab === 'HACKER' ? 'bg-red-500' : 'bg-emerald-400'} animate-pulse`} />
             <span className="text-xs font-black uppercase tracking-widest">{activeTab === 'HACKER' ? 'UNSTABLE' : 'STABLE'}</span>
          </div>
        </div>

        <div className="flex gap-1 bg-zinc-900/50 p-1 rounded-2xl border border-white/5 mb-6 shrink-0 overflow-x-auto no-scrollbar">
          {(['PUBLIC', 'FRIENDS', 'COLLABS', 'TOURNAMENTS', 'MINIGAMES', 'HACKER', 'HISTORY', 'CREATE'] as const).map(tab => (
            <button 
              key={tab}
              onClick={() => { setActiveTab(tab); setCreationStep('FORM'); setSearchQuery(""); }}
              className={`px-6 py-3 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-widest transition-all border whitespace-nowrap ${getTabStyles(tab)}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {!['CREATE', 'HISTORY'].includes(activeTab) && (
           <div className="mb-6 shrink-0 flex gap-4">
              <div className="relative flex-1">
                 <svg className={`absolute left-4 top-1/2 -translate-y-1/2 ${activeTab === 'HACKER' ? 'text-red-900' : 'text-zinc-500'}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                 <input 
                   value={searchQuery}
                   onChange={e => setSearchQuery(e.target.value)}
                   placeholder={`Search ${activeTab === 'HACKER' ? 'terminal logs' : 'lobbies'}...`}
                   className={`w-full border rounded-2xl pl-12 pr-6 py-3 text-xs font-black uppercase tracking-widest outline-none transition-all ${activeTab === 'HACKER' ? 'bg-black/80 border-red-900/40 text-red-500 focus:border-red-600 placeholder:text-red-900' : 'bg-black/40 border-white/5 text-white focus:border-emerald-500/50 placeholder:text-zinc-700'}`}
                 />
              </div>
              <button 
                onClick={handleRandomJoin}
                className={`px-6 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border flex items-center gap-2 active:scale-95 ${activeTab === 'HACKER' ? 'bg-red-600 border-red-500 text-white shadow-red-500/20' : 'bg-zinc-800 border-white/10 text-white hover:bg-zinc-700'}`}
              >
                 <span className="text-sm">🎲</span>
                 <span className="hidden sm:inline">Random Join</span>
              </button>
           </div>
        )}

        <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
          {activeTab === 'HISTORY' ? (
            <div className="space-y-3 pb-12 animate-in fade-in slide-in-from-right-4 duration-500">
               {history.map(item => (
                 <div key={item.id} className="bg-zinc-900/40 border border-white/5 p-6 rounded-3xl flex items-center justify-between group hover:bg-zinc-900/60 transition-all">
                    <div className="flex items-center gap-6">
                       <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-zinc-500">🕒</div>
                       <div>
                          <h4 className="text-white font-black uppercase text-sm">{item.name}</h4>
                          <p className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest">{item.date}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <span className="text-[10px] font-black text-zinc-400 uppercase tracking-tighter">{item.result}</span>
                    </div>
                 </div>
               ))}
            </div>
          ) : activeTab === 'CREATE' ? (
            <div className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
               {creationStep === 'FORM' ? (
                 <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 space-y-8 shadow-2xl">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-2xl border border-emerald-500/30">🛠️</div>
                       <div>
                          <h3 className="text-xl font-black text-white uppercase italic tracking-tight">Create Session</h3>
                          <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest">Host a public match or private collab</p>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-6">
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Session Type</label>
                             <div className="flex flex-wrap gap-2 p-1 bg-black/40 rounded-xl">
                                {(['RACE', 'COLLAB', 'MINIGAME', 'HACKER'] as const).map(t => (
                                  <button 
                                    key={t}
                                    onClick={() => setNewLobbyType(t)} 
                                    className={`flex-1 min-w-[80px] py-3 rounded-lg text-[9px] font-black uppercase transition-all ${newLobbyType === t ? (t === 'HACKER' ? 'bg-red-600 text-white' : 'bg-emerald-500 text-black') : 'text-zinc-500 hover:text-zinc-300'}`}
                                  >
                                    {t}
                                  </button>
                                ))}
                             </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Lobby Name</label>
                            <input value={newLobbyName} onChange={e => setNewLobbyName(e.target.value)} maxLength={25} className="w-full bg-black/40 border-2 border-white/5 rounded-2xl px-6 py-4 text-white font-black uppercase tracking-widest focus:border-emerald-500/50 outline-none" />
                          </div>
                       </div>

                       <div className="space-y-6">
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Target Map</label>
                             <button onClick={() => setCreationStep('LEVEL_SELECT')} className={`w-full py-4 px-6 rounded-2xl border-2 transition-all flex items-center justify-between group ${newLobbyLevel ? 'bg-emerald-500/10 border-emerald-500/40 text-white' : 'bg-black/40 border-white/5 text-zinc-600 hover:border-white/10'}`}>
                                <span className="font-black uppercase tracking-tight truncate pr-4">{newLobbyLevel ? newLobbyLevel.name : "Select a Map..."}</span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="shrink-0 group-hover:translate-x-1 transition-transform"><path d="m9 18 6-6-6-6"/></svg>
                             </button>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Capacity ({newMaxPlayers})</label>
                            <input type="range" min="2" max="20" value={newMaxPlayers} onChange={e => setNewMaxPlayers(parseInt(e.target.value))} className="w-full h-2 bg-black/40 rounded-lg appearance-none cursor-pointer accent-emerald-500" />
                          </div>
                       </div>
                    </div>

                    <button onClick={handleCreateLobby} className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-lg ${newLobbyType === 'HACKER' ? 'bg-red-600 text-white shadow-red-500/20' : 'bg-emerald-500 text-black shadow-emerald-500/20'}`}>
                      {newLobbyType === 'HACKER' ? 'OVERRIDE SYSTEM' : 'INITIALIZE SERVER'}
                    </button>
                 </div>
               ) : (
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pb-12">
                    <button onClick={() => setCreationStep('FORM')} className="col-span-full mb-4 flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m15 18-6-6 6-6"/></svg> Back to Form</button>
                    {levels.map(lvl => (
                      <button key={lvl.id} onClick={() => { setNewLobbyLevel(lvl); setCreationStep('FORM'); }} className="bg-zinc-900/60 border-2 border-white/5 p-4 rounded-2xl flex items-center gap-4 hover:border-emerald-500/40 transition-all text-left">
                        <DifficultyFace difficulty={lvl.difficulty} size={40} />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-white font-black uppercase text-sm truncate">{lvl.name}</h4>
                          <p className="text-[8px] font-black text-zinc-500 uppercase mt-0.5">Objs: {lvl.objects.length}</p>
                        </div>
                      </button>
                    ))}
                 </div>
               )}
            </div>
          ) : (
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 pb-12 animate-in fade-in duration-300 ${activeTab === 'HACKER' ? 'bg-red-950/5 p-4 rounded-[3rem]' : ''}`}>
              {displayRooms.map(room => (
                <div 
                  key={room.id}
                  onClick={() => room.type === 'COLLAB' ? onJoinCollab(room.level) : onJoinRoom(room.level)}
                  className={`group relative border p-5 sm:p-6 rounded-[2.5rem] flex flex-col gap-6 transition-all duration-300 cursor-pointer ${
                    activeTab === 'HACKER' 
                    ? 'bg-black/90 border-red-900/50 hover:border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.1)]' 
                    : 'bg-zinc-900/50 border-white/10 hover:bg-zinc-900 hover:border-emerald-500/50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                         <span className={`w-2 h-2 rounded-full ${
                           room.type === 'COLLAB' ? 'bg-cyan-400' : 
                           room.type === 'TOURNAMENT' ? 'bg-amber-400' : 
                           room.type === 'MINIGAME' ? 'bg-fuchsia-500' : 
                           room.type === 'HACKER' ? 'bg-red-600' : 
                           'bg-emerald-500'
                         } animate-pulse`} />
                         <h3 className={`text-base sm:text-lg font-black uppercase truncate tracking-tight ${activeTab === 'HACKER' ? 'text-red-500 font-mono italic' : 'text-white'}`}>{room.name}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`text-[8px] sm:text-[10px] font-black uppercase tracking-widest truncate ${
                          room.type === 'COLLAB' ? 'text-cyan-400' : 
                          room.type === 'TOURNAMENT' ? 'text-amber-400' : 
                          room.type === 'MINIGAME' ? 'text-fuchsia-400' : 
                          room.type === 'HACKER' ? 'text-red-600 font-mono' :
                          'text-emerald-400'
                        }`}>{room.type}: {room.level.name}</div>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full border text-center shrink-0 ${activeTab === 'HACKER' ? 'bg-red-950/20 border-red-900/40' : 'bg-black/40 border-white/5'}`}>
                       <div className={`text-xs font-black ${activeTab === 'HACKER' ? 'text-red-600' : 'text-white'}`}>{room.players}</div>
                       <div className={`text-[6px] font-bold uppercase tracking-widest ${activeTab === 'HACKER' ? 'text-red-900' : 'text-zinc-500'}`}>Active</div>
                    </div>
                  </div>

                  <div className={`flex items-center gap-4 p-3 sm:p-4 rounded-3xl border ${activeTab === 'HACKER' ? 'bg-red-950/10 border-red-900/20' : 'bg-black/20 border-white/5'}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${activeTab === 'HACKER' ? 'bg-red-900/20' : 'bg-zinc-800'}`}>
                       {room.type === 'COLLAB' ? (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-cyan-400"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                       ) : room.type === 'TOURNAMENT' ? (
                          <span className="text-xl">🏆</span>
                       ) : room.type === 'MINIGAME' ? (
                          <span className="text-xl">🎲</span>
                       ) : room.type === 'HACKER' ? (
                          <span className="text-xl font-mono text-red-600">⚠</span>
                       ) : (
                          <DifficultyFace difficulty={room.level.difficulty} size={32} />
                       )}
                    </div>
                    <div className="flex-1">
                       <div className={`text-[8px] font-black uppercase mb-0.5 ${activeTab === 'HACKER' ? 'text-red-900' : 'text-zinc-500'}`}>
                          {room.type === 'TOURNAMENT' ? `Prize: ${room.reward}` : room.type === 'MINIGAME' ? room.subType : activeTab === 'HACKER' ? 'VOID STATUS' : 'Status'}
                       </div>
                       <div className={`text-[10px] sm:text-xs font-black uppercase tracking-widest ${
                         room.type === 'COLLAB' ? 'text-cyan-400' : 
                         room.type === 'TOURNAMENT' ? 'text-amber-400' : 
                         room.type === 'MINIGAME' ? 'text-fuchsia-400' : 
                         room.type === 'HACKER' ? 'text-red-600 animate-pulse' :
                         'text-emerald-400'
                       }`}>
                         {room.status} by {room.creator}
                       </div>
                    </div>
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg ${
                      room.type === 'COLLAB' ? 'bg-cyan-500' : 
                      room.type === 'TOURNAMENT' ? 'bg-amber-500' : 
                      room.type === 'MINIGAME' ? 'bg-fuchsia-600' : 
                      room.type === 'HACKER' ? 'bg-red-600' :
                      'bg-emerald-500'
                    }`}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill={room.type === 'MINIGAME' || room.type === 'HACKER' ? 'white' : 'black'} stroke={room.type === 'MINIGAME' || room.type === 'HACKER' ? 'white' : 'black'} strokeWidth="1.5"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Info Modal */}
      {showInfo && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className={`w-full max-w-2xl border-2 rounded-[3rem] p-10 flex flex-col shadow-2xl relative ${activeTab === 'HACKER' ? 'bg-black border-red-600/50 shadow-red-500/20' : 'bg-zinc-900 border-white/10 shadow-black'}`}>
              <button onClick={() => setShowInfo(false)} className={`absolute top-8 right-8 transition-colors ${activeTab === 'HACKER' ? 'text-red-900 hover:text-red-500' : 'text-zinc-500 hover:text-white'}`}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
              <h2 className={`text-3xl font-black italic uppercase tracking-tighter mb-8 ${activeTab === 'HACKER' ? 'text-red-600 glitch-text' : 'text-white'}`}>
                Hub <span className={activeTab === 'HACKER' ? 'text-white' : 'text-emerald-500'}>Guide</span>
              </h2>
              <div className="space-y-6 text-zinc-400">
                 <div className="space-y-2">
                    <h4 className={`font-black uppercase text-xs tracking-widest ${activeTab === 'HACKER' ? 'text-red-700' : 'text-white'}`}>Global Hub</h4>
                    <p className="text-[10px] leading-relaxed">The Multiplayer Hub is now the central relay for all player interaction. Access community races and collaborative editing rooms build levels together.</p>
                 </div>
              </div>
              <button onClick={() => setShowInfo(false)} className={`mt-10 w-full py-4 font-black rounded-xl uppercase text-xs tracking-widest hover:scale-[1.02] active:scale-95 transition-all ${activeTab === 'HACKER' ? 'bg-red-600 text-white shadow-lg shadow-red-500/20' : 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'}`}>
                Acknowledge
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default MultiplayerLobbyView;