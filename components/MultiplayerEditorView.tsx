
import React, { useState, useRef, useEffect } from 'react';
import { LevelData, GameObject, ObjectType, AppSettings } from '../types';
import { TILE_SIZE, COLORS, BACKGROUNDS, GROUNDS } from '../constants';

interface MultiplayerEditorViewProps {
  level: LevelData;
  settings: AppSettings;
  onSave: (level: LevelData) => void;
  onExit: () => void;
  onTest: () => void;
}

interface RemoteCursor {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
}

interface ChatMessage {
  id: string;
  sender: string;
  color: string;
  text: string;
  isMe?: boolean;
}

const CATEGORIES = {
  BLOCKS: [ObjectType.BLOCK, ObjectType.D_BLOCK, ObjectType.SLAB, ObjectType.SLOPE_UP, ObjectType.SLOPE_DOWN],
  HAZARDS: [ObjectType.SPIKE, ObjectType.SAW],
  PORTALS: [ObjectType.PORTAL_CUBE, ObjectType.PORTAL_SHIP, ObjectType.PORTAL_BALL],
  TRIGGERS: [ObjectType.TRIGGER_COLOR, ObjectType.TRIGGER_MOVE],
};

const MultiplayerEditorView: React.FC<MultiplayerEditorViewProps> = ({ level, settings, onSave, onExit, onTest }) => {
  const [objects, setObjects] = useState<GameObject[]>(level.objects);
  const [activeCategory, setActiveCategory] = useState<keyof typeof CATEGORIES>('BLOCKS');
  const [selectedType, setSelectedType] = useState<ObjectType>(ObjectType.BLOCK);
  const [cameraX, setCameraX] = useState(0);
  const [cameraY, setCameraY] = useState(0);
  const [tool, setTool] = useState<'BUILD' | 'DELETE'>('BUILD');
  const [latency, setLatency] = useState(24);
  const [logs, setLogs] = useState<{ id: string, msg: string }[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 'm1', sender: 'VIPRIN', color: '#ef4444', text: 'Starting the deco on the first section.' },
    { id: 'm2', sender: 'TRUSTA', color: '#3b82f6', text: 'Make sure the timings at 45% are fixed.' }
  ]);
  
  const [cursors, setCursors] = useState<RemoteCursor[]>([
    { id: 'c1', name: 'VIPRIN', color: '#ef4444', x: 15, y: 5 },
    { id: 'c2', name: 'TRUSTA', color: '#3b82f6', x: 25, y: 8 }
  ]);

  const containerRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Simulation logic for collaborative editing
  useEffect(() => {
    const interval = setInterval(() => {
      setCursors(prev => prev.map(c => ({
        ...c,
        x: Math.max(0, c.x + (Math.random() > 0.5 ? 1 : -1)),
        y: Math.max(2, Math.min(15, c.y + (Math.random() > 0.5 ? 1 : -1)))
      })));
      
      // Randomly simulate a placement from a "remote user"
      if (Math.random() > 0.95) {
        const fakeUser = cursors[Math.floor(Math.random() * cursors.length)];
        const newId = 'remote-' + Date.now();
        setObjects(curr => [...curr, { id: newId, type: ObjectType.BLOCK, x: fakeUser.x, y: fakeUser.y }]);
        setLogs(curr => [{ id: newId, msg: `${fakeUser.name} placed Block` }, ...curr].slice(0, 5));
      }

      // Randomly simulate an incoming chat message
      if (Math.random() > 0.98) {
        const fakeUser = cursors[Math.floor(Math.random() * cursors.length)];
        const responses = ["Looks good!", "Wait, let me fix this.", "Nice timing here.", "Should we add glow?"];
        const msg: ChatMessage = {
          id: 'remote-msg-' + Date.now(),
          sender: fakeUser.name,
          color: fakeUser.color,
          text: responses[Math.floor(Math.random() * responses.length)]
        };
        setChatMessages(prev => [...prev, msg]);
      }
      
      setLatency(20 + Math.floor(Math.random() * 15));
    }, 2000);
    return () => clearInterval(interval);
  }, [cursors]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left + cameraX) / TILE_SIZE);
    const y = Math.floor((e.clientY - rect.top + cameraY) / TILE_SIZE);

    if (tool === 'BUILD') {
      const newObj: GameObject = { id: Math.random().toString(36).substr(2, 9), type: selectedType, x, y };
      setObjects(prev => [...prev, newObj]);
    } else {
      setObjects(prev => prev.filter(o => o.x !== x || o.y !== y));
    }
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!messageInput.trim()) return;

    const newMessage: ChatMessage = {
      id: 'me-' + Date.now(),
      sender: settings.user.username,
      color: '#10b981', // Emerald for player
      text: messageInput.trim(),
      isMe: true
    };

    setChatMessages(prev => [...prev, newMessage]);
    setMessageInput("");
  };

  const activeBG = BACKGROUNDS[level.bgId || 0];
  const activeGround = GROUNDS[level.groundId || 0];

  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 text-white font-['Orbitron'] select-none">
      {/* Collaborative Header */}
      <div className="h-20 bg-zinc-900 border-b border-emerald-500/30 flex items-center justify-between px-6 z-50 shadow-[0_4px_20px_rgba(16,185,129,0.1)]">
        <div className="flex items-center gap-4">
          <button onClick={onExit} className="px-4 py-2 bg-zinc-800 rounded-xl text-[10px] font-black uppercase hover:bg-zinc-700">Exit</button>
          <div className="h-8 w-px bg-white/10" />
          <div className="flex -space-x-3">
            {cursors.map(c => (
              <div key={c.id} className="w-10 h-10 rounded-full border-2 border-zinc-900 flex items-center justify-center text-[10px] font-black shadow-lg" style={{ backgroundColor: c.color }}>
                {c.name[0]}
              </div>
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-emerald-500 flex items-center justify-center text-[10px] font-black text-black animate-pulse">+</div>
          </div>
          <div className="ml-4">
            <div className="flex items-center gap-2">
              <span className="text-emerald-500 font-black text-xs uppercase tracking-widest">Live Session</span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <span className="text-[8px] font-bold text-zinc-500 uppercase">{latency}ms Latency</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={() => setTool(tool === 'BUILD' ? 'DELETE' : 'BUILD')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${tool === 'DELETE' ? 'bg-red-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
            {tool === 'DELETE' ? 'Eraser ON' : 'Eraser OFF'}
          </button>
          <button onClick={onTest} className="px-8 py-2 bg-zinc-800 rounded-xl text-[10px] font-black uppercase hover:bg-zinc-700">Test</button>
          <button onClick={() => onSave({ ...level, objects })} className="px-8 py-2 bg-emerald-600 rounded-xl text-[10px] font-black uppercase hover:bg-emerald-500 shadow-lg shadow-emerald-500/20">Sync & Save</button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Editor Area */}
        <div ref={containerRef} className="flex-1 relative overflow-hidden" style={{ backgroundColor: activeBG.secondary }} onPointerDown={handlePointerDown}>
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `linear-gradient(${activeBG.primary} 1px, transparent 1px), linear-gradient(90deg, ${activeBG.primary} 1px, transparent 1px)`, backgroundSize: `${TILE_SIZE}px ${TILE_SIZE}px` }} />
          
          <div className="absolute bottom-0 left-0 w-full h-[300px] pointer-events-none" style={{ backgroundColor: activeGround.color, borderTop: `4px solid ${activeGround.line}` }} />

          {objects.map(obj => (
            <div key={obj.id} className="absolute" style={{ left: obj.x * TILE_SIZE - cameraX, top: obj.y * TILE_SIZE - cameraY, width: TILE_SIZE, height: TILE_SIZE, backgroundColor: (COLORS as any)[obj.type] || '#fff', border: '1px solid rgba(255,255,255,0.1)' }} />
          ))}

          {/* Remote Cursors */}
          {cursors.map(c => (
            <div key={c.id} className="absolute z-[100] transition-all duration-1000 pointer-events-none" style={{ left: c.x * TILE_SIZE - cameraX, top: c.y * TILE_SIZE - cameraY }}>
               <svg width="24" height="24" viewBox="0 0 24 24" fill={c.color} stroke="black" strokeWidth="2"><path d="M5 2l14 10-6 2 2 6-3 1-2-6-5 4V2z" /></svg>
               <div className="absolute top-6 left-2 px-2 py-0.5 rounded-full text-[8px] font-black text-black uppercase whitespace-nowrap shadow-xl" style={{ backgroundColor: c.color }}>{c.name}</div>
            </div>
          ))}

          {/* Activity Log */}
          <div className="absolute bottom-6 left-6 w-64 space-y-2 pointer-events-none">
            {logs.map(log => (
              <div key={log.id} className="bg-black/60 backdrop-blur-md border border-emerald-500/20 px-4 py-2 rounded-xl animate-in slide-in-from-left-4 fade-in duration-500">
                <span className="text-[9px] font-black text-emerald-400 uppercase tracking-tighter">{log.msg}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Chat Panel */}
        <div className="w-80 bg-zinc-900 border-l border-emerald-500/20 flex flex-col shadow-2xl relative z-20">
           <div className="p-5 border-b border-white/5 flex items-center justify-between">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Group Chat</h4>
              <span className="text-emerald-500 text-[8px] font-bold">Online: {cursors.length + 1}</span>
           </div>
           <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
              {chatMessages.map(msg => (
                <div key={msg.id} className={`p-3 rounded-2xl border ${msg.isMe ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-black/20 border-white/5'} animate-in slide-in-from-bottom-2 duration-300`}>
                  <span className="text-[8px] font-black uppercase" style={{ color: msg.color }}>{msg.sender}</span>
                  <p className="text-[10px] text-zinc-400 mt-1">{msg.text}</p>
                </div>
              ))}
              <div ref={chatEndRef} />
           </div>
           <div className="p-4 border-t border-white/5">
              <form onSubmit={handleSendMessage} className="relative">
                <input 
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-[10px] text-white outline-none focus:border-emerald-500 transition-all pr-12" 
                  placeholder="Type message..." 
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-emerald-500 hover:text-emerald-400 active:scale-90 transition-all"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                </button>
              </form>
           </div>
        </div>
      </div>

      {/* Editor Dock */}
      <div className="h-44 bg-zinc-900 border-t border-emerald-500/20 p-5 flex flex-col shrink-0">
        <div className="flex gap-1 mb-4 overflow-x-auto no-scrollbar">
          {(Object.keys(CATEGORIES) as Array<keyof typeof CATEGORIES>).map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-emerald-500 text-black shadow-lg' : 'bg-black/40 text-zinc-500 hover:text-zinc-300'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex-1 flex gap-3 overflow-x-auto no-scrollbar items-center px-2">
          {CATEGORIES[activeCategory].map(type => (
            <button key={type} onClick={() => setSelectedType(type)} className={`w-14 h-14 rounded-2xl border-2 shrink-0 flex items-center justify-center transition-all ${selectedType === type ? 'border-emerald-400 bg-emerald-500/10 scale-110' : 'border-white/5 bg-white/5 hover:border-white/20'}`}>
              <div style={{ width: 24, height: 24, backgroundColor: (COLORS as any)[type] || '#fff', borderRadius: '4px' }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MultiplayerEditorView;
