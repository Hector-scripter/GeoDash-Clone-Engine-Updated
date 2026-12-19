import React, { useState, useEffect, useMemo } from 'react';

interface LoadingViewProps {
  onFinished: () => void;
}

const MESSAGES = [
  "DECRYPTING WORLD DATA...",
  "POLISHING SPIKES...",
  "SYNCHRONIZING GRAVITY...",
  "CALCULATING JUMP ARCS...",
  "NEGOTIATING WITH ROBTOP...",
  "REMOVING IMPOSSIBLE FRAME-PERFECTS...",
  "POLISHING THE FLOOR SEWERS...",
  "SYNCING PARALLEL REALITIES...",
  "BUFFERING THE RAGE...",
  "CHECKING FOR SPEEDHACKS...",
  "DOWNLOADING MORE RAM...",
  "STABILIZING THE VORTEX...",
  "DEPLOYING NEWGROUNDS LINK...",
  "IGNORING COLLISIONS...",
  "GENERATING TRIPLE SPIKES...",
  "STAGING BATTLEPASS REWARDS...",
  "CALIBRATING GLOBAL RANKINGS...",
  "DISTRIBUTING MANA ORBS..."
];

const PRO_TIPS = [
  "PRO TIP: Jumping helps you avoid spikes. Usually.",
  "PRO TIP: If you die, try not dying next time.",
  "PRO TIP: The editor is where dreams (and nightmares) are built.",
  "PRO TIP: Rhythm is key. If you can't hear the music, use your eyes.",
  "PRO TIP: Triple spikes are 3x more spike than single spikes.",
  "PRO TIP: Don't blink during wave sections.",
  "PRO TIP: Practice mode is for the weak. (Just kidding, use it).",
  "PRO TIP: Every level is possible if you try 10,000 times.",
  "PRO TIP: Check the shop for icons that make you feel faster.",
  "PRO TIP: Clicking the logo in the menu does... something?",
  "PRO TIP: Noclip is great for sightseeing, not for records.",
  "PRO TIP: The floor is reliable. Gravity is not.",
  "PRO TIP: The Dash Pass rewards you for persistence.",
  "PRO TIP: Check Global Rankings to see how you stack up."
];

const LoadingView: React.FC<LoadingViewProps> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [messageIdx, setMessageIdx] = useState(0);
  
  const randomTip = useMemo(() => {
    return PRO_TIPS[Math.floor(Math.random() * PRO_TIPS.length)];
  }, []);

  useEffect(() => {
    // Ensuring a polished loading sequence that doesn't finish instantly
    const startTime = Date.now();
    const minDuration = 4000; // 4 seconds minimum to appreciate the boot

    const interval = setInterval(() => {
      setProgress(prev => {
        const increment = Math.random() * 4 + 0.5; // Slower, steady increment
        const next = prev + increment;
        
        if (next >= 100) {
          clearInterval(interval);
          const elapsed = Date.now() - startTime;
          const remaining = Math.max(0, minDuration - elapsed);
          
          setTimeout(() => {
            onFinished();
          }, remaining);
          
          return 100;
        }
        return next;
      });
    }, 100);

    const msgInterval = setInterval(() => {
      setMessageIdx(prev => (prev + 1) % MESSAGES.length);
    }, 800);

    return () => {
      clearInterval(interval);
      clearInterval(msgInterval);
    };
  }, [onFinished]);

  return (
    <div className="fixed inset-0 z-[10000] bg-[#010103] flex flex-col items-center justify-center p-8 overflow-hidden font-['Orbitron'] select-none">
      
      {/* ATMOSPHERIC WARP DRIVE BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Core Radiance */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.2)_0%,transparent_80%)] animate-pulse" />
        
        {/* Rapid Perspective Grid */}
        <div 
          className="absolute inset-0 opacity-[0.2] animate-warp-move"
          style={{
            backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.5) 1px, transparent 1px)`,
            backgroundSize: '70px 70px',
            transform: 'perspective(400px) rotateX(75deg)'
          }}
        />

        {/* Binary Rain / Data Streams */}
        {Array.from({ length: 20 }).map((_, i) => (
           <div 
             key={i} 
             className="absolute bg-cyan-500/20 rounded-full blur-xl animate-data-stream"
             style={{
               width: `${Math.random() * 3 + 1}px`,
               height: `${Math.random() * 300 + 100}px`,
               left: `${Math.random() * 100}%`,
               top: '-400px',
               animationDelay: `${Math.random() * 3}s`,
               animationDuration: `${Math.random() * 1 + 0.8}s`
             }}
           />
        ))}
      </div>

      <div className="relative flex flex-col items-center w-full max-w-2xl animate-in fade-in zoom-in duration-1000 z-10">
        {/* High-Tech Logo Section */}
        <div className="relative mb-24">
          <div className="absolute -inset-16 bg-cyan-500/20 blur-[120px] rounded-full animate-pulse" />
          <h1 className="relative text-7xl sm:text-9xl font-black italic tracking-tighter text-white drop-shadow-[0_10px_40px_rgba(6,182,212,0.7)]">
            GEO<span className="text-cyan-400">DASH</span>
          </h1>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6">
             <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-cyan-500/40" />
             <span className="text-[11px] font-black text-cyan-500/60 uppercase tracking-[0.8em] whitespace-nowrap">Clone Engine Ver 2.3.0.3</span>
             <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-cyan-500/40" />
          </div>
        </div>

        {/* Loading Terminal UI */}
        <div className="w-full space-y-8 bg-black/60 backdrop-blur-3xl p-10 rounded-md border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)]">
          <div className="flex justify-between items-end">
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-2 mb-2">
                 <div className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                 <span className="text-cyan-500 font-black text-[10px] uppercase tracking-[0.4em]">
                   Synchronizing Sub-Systems
                 </span>
              </div>
              <span className="text-[11px] text-zinc-500 font-bold uppercase tracking-widest h-5 overflow-hidden">
                {MESSAGES[messageIdx]}
              </span>
            </div>
            <div className="text-right">
                <span className="text-5xl font-black text-white italic drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                  {Math.floor(progress)}%
                </span>
            </div>
          </div>

          <div className="h-4 w-full bg-zinc-950 rounded-sm border-2 border-white/5 p-0.5 relative overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-600 via-white to-cyan-400 rounded-sm transition-all duration-300 shadow-[0_0_30px_rgba(34,211,238,0.9)]"
              style={{ width: `${progress}%` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none opacity-30" />
          </div>
          
          <div className="text-center h-4 overflow-hidden">
             <p className="text-[10px] sm:text-[13px] font-bold text-cyan-300/40 uppercase italic tracking-widest animate-in slide-in-from-bottom-2 duration-700">
                {randomTip}
             </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 text-[10px] font-black text-zinc-800 uppercase tracking-[2em] animate-pulse">
        Secure Handshake Active
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes warp-move {
          from { background-position: 0 0; }
          to { background-position: 0 800px; }
        }
        @keyframes data-stream {
          from { transform: translateY(0); opacity: 0; }
          20% { opacity: 0.8; }
          80% { opacity: 0.8; }
          to { transform: translateY(140vh); opacity: 0; }
        }
        .animate-warp-move { animation: warp-move 6s linear infinite; }
        .animate-data-stream { animation: data-stream linear infinite; }
      `}} />
    </div>
  );
};

export default LoadingView;