
import React, { useState, useEffect } from 'react';

interface VaultViewProps {
  onBack: () => void;
  onCode: (code: string) => string;
  guardianType?: 'SECRET' | 'CHAMBER' | 'ARCHIVE' | 'SENTINEL';
}

const VaultView: React.FC<VaultViewProps> = ({ onBack, onCode, guardianType = 'SECRET' }) => {
  const [input, setInput] = useState("");
  const isChamber = guardianType === 'CHAMBER';
  const isArchive = guardianType === 'ARCHIVE';
  const isSentinel = guardianType === 'SENTINEL';
  
  const getInitialDialogue = () => {
    if (isChamber) return "...It has been many cycles since someone found this place.";
    if (isArchive) return "SEARCHING DIRECTORY... UNAUTHORIZED ACCESS DETECTED.";
    if (isSentinel) return "The stars indicate a traveler has arrived. State your business.";
    return "...Who goes there?";
  };
    
  const [dialogue, setDialogue] = useState(getInitialDialogue());
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const response = onCode(input);
    setDialogue(response);
    setInput("");
    
    if (response.toLowerCase().includes("nothing happened") || 
        response.toLowerCase().includes("remain still") || 
        response.toLowerCase().includes("quiet") ||
        response.toLowerCase().includes("no matches") ||
        response.toLowerCase().includes("spins aimlessly")) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const getThemeData = () => {
    if (isChamber) return { color: 'amber', border: 'border-amber-500/20', focus: 'focus:border-amber-500', text: 'text-amber-400', shadow: 'rgba(245,158,11,0.2)', bg: 'bg-[#0a0500]' };
    if (isArchive) return { color: 'cyan', border: 'border-cyan-500/20', focus: 'focus:border-cyan-500', text: 'text-cyan-400', shadow: 'rgba(34,211,238,0.2)', bg: 'bg-[#000a0a]' };
    if (isSentinel) return { color: 'emerald', border: 'border-emerald-500/20', focus: 'focus:border-emerald-500', text: 'text-emerald-400', shadow: 'rgba(16,185,129,0.2)', bg: 'bg-[#000a05]' };
    return { color: 'purple', border: 'border-purple-500/20', focus: 'focus:border-purple-500', text: 'text-purple-400', shadow: 'rgba(168,85,247,0.2)', bg: 'bg-[#05000a]' };
  };

  const theme = getThemeData();

  return (
    <div className={`w-full h-full ${theme.bg} flex flex-col items-center justify-center p-8 overflow-hidden relative transition-colors duration-1000`}>
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 text-white transition-all z-50"
      >
        <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
      </button>

      {/* The Guardian */}
      <div className={`relative mb-12 transition-all duration-300 ${shake ? 'animate-bounce' : ''}`}>
        <div className={`w-64 h-64 bg-zinc-950 rounded-full border-4 ${isChamber ? 'border-amber-900/50 shadow-[0_0_100px_rgba(245,158,11,0.2)]' : isArchive ? 'border-cyan-900/50 shadow-[0_0_100px_rgba(34,211,238,0.2)]' : isSentinel ? 'border-emerald-900/50 shadow-[0_0_100px_rgba(16,185,129,0.2)]' : 'border-purple-900/50 shadow-[0_0_100px_rgba(16,185,129,0.2)]'} flex items-center justify-center relative overflow-hidden group`}>
           {/* Face */}
           <div className="flex gap-12 mb-12 relative z-10">
              <div className={`w-6 h-6 ${isChamber ? 'bg-amber-500 shadow-[0_0_15px_amber]' : isArchive ? 'bg-cyan-500 shadow-[0_0_15px_cyan]' : isSentinel ? 'bg-emerald-500 shadow-[0_0_15px_emerald]' : 'bg-purple-500 shadow-[0_0_15px_purple]'} rounded-full animate-pulse`} />
              <div className={`w-6 h-6 ${isChamber ? 'bg-amber-500 shadow-[0_0_15px_amber]' : isArchive ? 'bg-cyan-500 shadow-[0_0_15px_cyan]' : isSentinel ? 'bg-emerald-500 shadow-[0_0_15px_emerald]' : 'bg-purple-500 shadow-[0_0_15px_purple]'} rounded-full animate-pulse`} />
           </div>
           <div className={`absolute bottom-16 w-32 h-1 ${isChamber ? 'bg-amber-500/50' : isArchive ? 'bg-cyan-500/50' : isSentinel ? 'bg-emerald-500/50' : 'bg-purple-500/50'} rounded-full animate-pulse`} />
           <div className={`absolute inset-0 bg-gradient-to-t ${isChamber ? 'from-amber-950/20' : isArchive ? 'from-cyan-950/20' : isSentinel ? 'from-emerald-950/20' : 'from-purple-950/20'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
        </div>
      </div>

      {/* Dialogue Box */}
      <div className={`max-w-md w-full bg-black/60 backdrop-blur-md border-2 ${theme.border} ${theme.text} p-8 rounded-[2.5rem] mb-8 text-center shadow-2xl animate-in fade-in slide-in-from-bottom-4`}>
        <p className="font-black italic uppercase tracking-tighter text-lg leading-tight">
          {dialogue}
        </p>
      </div>

      {/* Input Field */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm relative">
        <input 
          autoFocus
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="ENTER SECRET CODE..."
          className={`w-full bg-zinc-950 border-4 ${theme.border} ${theme.focus} rounded-2xl px-8 py-5 text-white font-black text-center uppercase tracking-[0.2em] outline-none transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] placeholder:text-zinc-800`}
        />
        <button 
          type="submit"
          className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 ${isChamber ? 'text-amber-500 hover:text-amber-400' : isArchive ? 'text-cyan-500 hover:text-cyan-400' : isSentinel ? 'text-emerald-500 hover:text-emerald-400' : 'text-purple-500 hover:text-purple-400'} transition-colors`}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </form>

      <div className={`mt-12 text-[8px] font-black text-zinc-700 uppercase tracking-[0.5em] animate-pulse`}>
        {isChamber ? 'The Chamber of Time' : isArchive ? 'The Archive of Dissent' : isSentinel ? "The Cartographer's Sanctum" : 'The Vault of Secrets'}
      </div>
    </div>
  );
};

export default VaultView;
