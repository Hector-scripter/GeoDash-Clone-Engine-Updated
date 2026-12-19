
import React, { useState, useEffect, useCallback, useRef } from 'react';

interface MapVaultMinigameViewProps {
  onSuccess: () => void;
  onFail: () => void;
}

const GRID_SIZE = 5;
const INITIAL_PATH_LENGTH = 3;
const TOTAL_STAGES = 3;

const MapVaultMinigameView: React.FC<MapVaultMinigameViewProps> = ({ onSuccess, onFail }) => {
  const [currentStage, setCurrentStage] = useState(1);
  const [path, setPath] = useState<number[]>([]);
  const [userInput, setUserInput] = useState<number[]>([]);
  const [gameState, setGameState] = useState<'IDLE' | 'SHOWING' | 'INPUT' | 'STAGE_CLEAR' | 'SUCCESS' | 'FAIL'>('IDLE');
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(100);
  const [glitchActive, setGlitchActive] = useState(false);
  
  const timerRef = useRef<number | null>(null);

  const startStage = useCallback((stageNum: number) => {
    const length = INITIAL_PATH_LENGTH + stageNum;
    const newPath: number[] = [];
    let currentPos = Math.floor(Math.random() * (GRID_SIZE * GRID_SIZE));
    newPath.push(currentPos);

    for (let i = 1; i < length; i++) {
        const row = Math.floor(currentPos / GRID_SIZE);
        const col = currentPos % GRID_SIZE;
        const neighbors: number[] = [];
        
        if (row > 0) neighbors.push(currentPos - GRID_SIZE);
        if (row < GRID_SIZE - 1) neighbors.push(currentPos + GRID_SIZE);
        if (col > 0) neighbors.push(currentPos - 1);
        if (col < GRID_SIZE - 1) neighbors.push(currentPos + 1);
        
        // Filter out the immediate previous position to avoid back-and-forth loops if possible
        const filteredNeighbors = neighbors.filter(n => n !== newPath[i-2]);
        const next = (filteredNeighbors.length > 0 ? filteredNeighbors : neighbors)[Math.floor(Math.random() * (filteredNeighbors.length || neighbors.length))];
        
        newPath.push(next);
        currentPos = next;
    }

    setPath(newPath);
    setUserInput([]);
    setTimeLeft(100);
    setGameState('SHOWING');
  }, []);

  useEffect(() => {
    if (gameState === 'IDLE') {
        const timer = setTimeout(() => startStage(currentStage), 1000);
        return () => clearTimeout(timer);
    }
  }, [gameState, currentStage, startStage]);

  useEffect(() => {
    if (gameState === 'SHOWING') {
      let i = 0;
      const interval = setInterval(() => {
        if (i < path.length) {
          setActiveTile(path[i]);
          setTimeout(() => setActiveTile(null), 350);
          i++;
        } else {
          clearInterval(interval);
          setGameState('INPUT');
        }
      }, 600 - (currentStage * 50));
      return () => clearInterval(interval);
    }
  }, [gameState, path, currentStage]);

  useEffect(() => {
    if (gameState === 'INPUT') {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 0) {
            clearInterval(timerRef.current!);
            setGameState('FAIL');
            setTimeout(onFail, 1500);
            return 0;
          }
          return prev - (0.5 + currentStage * 0.2);
        });
      }, 50);
      return () => { if(timerRef.current) clearInterval(timerRef.current); };
    }
  }, [gameState, currentStage, onFail]);

  // Periodic visual glitch effect for higher stages
  useEffect(() => {
    if (currentStage > 1 && gameState === 'INPUT') {
      const glitchInterval = setInterval(() => {
        if (Math.random() > 0.7) {
          setGlitchActive(true);
          setTimeout(() => setGlitchActive(false), 150);
        }
      }, 2000);
      return () => clearInterval(glitchInterval);
    }
  }, [currentStage, gameState]);

  const handleTileClick = (index: number) => {
    if (gameState !== 'INPUT') return;
    
    const nextInput = [...userInput, index];
    setUserInput(nextInput);

    if (index !== path[userInput.length]) {
      if (timerRef.current) clearInterval(timerRef.current);
      setGameState('FAIL');
      setTimeout(onFail, 1500);
      return;
    }

    if (nextInput.length === path.length) {
      if (timerRef.current) clearInterval(timerRef.current);
      if (currentStage < TOTAL_STAGES) {
        setGameState('STAGE_CLEAR');
        setTimeout(() => {
            setCurrentStage(prev => prev + 1);
            setGameState('IDLE');
        }, 1000);
      } else {
        setGameState('SUCCESS');
        setTimeout(onSuccess, 1500);
      }
    }
  };

  return (
    <div className={`w-full h-full bg-[#000805] flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden font-['Orbitron'] transition-all duration-300 ${glitchActive ? 'invert' : ''}`}>
      {/* Visual FX Layers */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.15)_0%,transparent_70%)] animate-pulse" />
        <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        {/* Floating background squares typical of GD */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={i}
            className="absolute border border-emerald-500/10 rounded-lg animate-float"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDuration: Math.random() * 10 + 10 + 's',
              animationDelay: Math.random() * 5 + 's'
            }}
          />
        ))}
      </div>

      <div className={`z-10 w-full max-w-lg bg-zinc-900/80 backdrop-blur-3xl border-4 border-emerald-500/20 rounded-[3rem] sm:rounded-[4rem] p-8 sm:p-12 flex flex-col items-center shadow-[0_0_100px_rgba(0,0,0,0.8)] relative transition-transform duration-500 ${gameState === 'FAIL' ? 'animate-shake' : ''}`}>
        
        {/* Header Badge */}
        <div className="absolute -top-6 bg-emerald-500 text-black px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.4em] flex items-center gap-3 border-4 border-zinc-900 shadow-xl">
            <span className="animate-pulse">⚛️</span>
            <span>Sanctum Link</span>
            <span className="bg-black/20 px-2 py-0.5 rounded-md font-mono">{currentStage}/{TOTAL_STAGES}</span>
        </div>

        {/* Title Feedback */}
        <div className="h-16 flex flex-col items-center justify-center mb-8">
            <h2 className={`text-xl sm:text-2xl font-black italic uppercase tracking-widest text-center drop-shadow-[0_0_15px_rgba(52,211,153,0.5)] transition-all ${gameState === 'FAIL' ? 'text-red-500' : 'text-emerald-400'}`}>
                {gameState === 'SHOWING' && "MEMORIZE THE VORTEX"}
                {gameState === 'INPUT' && "RECOVER THE DATA"}
                {gameState === 'STAGE_CLEAR' && "ENCRYPTION BROKEN"}
                {gameState === 'SUCCESS' && "ACCESS AUTHORIZED"}
                {gameState === 'FAIL' && "LINK SEVERED"}
                {gameState === 'IDLE' && "STABILIZING..."}
            </h2>
            {gameState === 'INPUT' && (
              <div className="text-[8px] font-black text-emerald-600 uppercase tracking-[0.6em] animate-pulse mt-2">Time Critical Execution</div>
            )}
        </div>

        {/* Grid Container */}
        <div className={`grid grid-cols-5 gap-2 sm:gap-4 mb-10 transition-all duration-500 ${glitchActive ? 'skew-x-6' : ''}`}>
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
                const isSelected = userInput.includes(idx);
                const isShowing = activeTile === idx;
                
                return (
                    <button
                        key={idx}
                        disabled={gameState !== 'INPUT'}
                        onClick={() => handleTileClick(idx)}
                        className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl border-2 transition-all duration-200 relative group overflow-hidden ${
                            isShowing 
                            ? 'bg-white border-white shadow-[0_0_35px_#fff] scale-110 z-20' 
                            : isSelected
                            ? 'bg-emerald-500/20 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.3)]'
                            : 'bg-black/40 border-white/5 hover:border-emerald-500/30'
                        } ${gameState === 'FAIL' && isSelected ? 'bg-red-500/20 border-red-500 shadow-[0_0_20px_red]' : ''}`}
                    >
                        {/* Tile Detail */}
                        <div className={`absolute inset-1 border border-white/5 rounded-lg opacity-20 pointer-events-none`} />
                        
                        {/* Sparkle effect on click */}
                        {isSelected && gameState === 'INPUT' && (
                          <div className="absolute inset-0 bg-emerald-400/10 animate-ping rounded-xl" />
                        )}
                        
                        <div className={`w-full h-full flex items-center justify-center opacity-5 font-black text-[8px]`}>
                            {idx}
                        </div>
                    </button>
                );
            })}
        </div>

        {/* HUD Bars */}
        <div className="w-full space-y-6">
            {/* Stability (Timer) */}
            <div className="space-y-2">
                <div className="flex justify-between text-[8px] font-black text-zinc-500 uppercase tracking-[0.3em]">
                    <span>Terminal Stability</span>
                    <span className={timeLeft < 30 ? 'text-red-500 animate-pulse' : 'text-emerald-500'}>{Math.ceil(timeLeft)}%</span>
                </div>
                <div className="h-2 w-full bg-black rounded-full overflow-hidden border border-white/5 p-0.5 shadow-inner">
                    <div 
                        className={`h-full rounded-full transition-all duration-300 ${timeLeft < 30 ? 'bg-red-500' : 'bg-emerald-500 shadow-[0_0_10px_emerald]'}`} 
                        style={{ width: `${timeLeft}%` }} 
                    />
                </div>
            </div>

            {/* Stage Progress */}
            <div className="space-y-2">
                <div className="flex justify-between text-[8px] font-black text-zinc-500 uppercase tracking-[0.3em]">
                    <span>Sentinel Interference</span>
                    <span className={gameState === 'SUCCESS' ? 'text-emerald-400' : ''}>{gameState === 'SUCCESS' ? 'PURGED' : `${Math.floor((currentStage-1)/TOTAL_STAGES * 100)}%`}</span>
                </div>
                <div className="h-1.5 w-full bg-black rounded-full overflow-hidden border border-white/5 p-px">
                    <div 
                        className={`h-full bg-zinc-800 rounded-full transition-all duration-700`} 
                        style={{ width: `${(userInput.length / Math.max(1, path.length)) * 100}%` }} 
                    />
                </div>
            </div>
        </div>

        {/* Fail Message */}
        {gameState === 'FAIL' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md rounded-[3rem] sm:rounded-[4rem] z-50 animate-in fade-in duration-300">
                <div className="text-red-500 text-6xl mb-4 font-black">X</div>
                <div className="text-red-500 font-black uppercase text-xs tracking-[1em] animate-pulse">Unauthorized</div>
            </div>
        )}
      </div>

      {/* Narrative Footer */}
      <div className="mt-12 lg:mt-16 flex flex-col items-center gap-4 text-center">
        <div className="flex gap-4 items-center">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-emerald-900" />
            <div className="text-emerald-950 text-[10px] font-black uppercase tracking-[1em] animate-pulse">
                The Sentinel Awaits
            </div>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-emerald-900" />
        </div>
        <div className="text-zinc-800 text-[7px] uppercase tracking-[0.5em] max-w-xs leading-relaxed">
            MAPPING SANCTUM PROTOCOL REQUIRED<br/>
            BYPASS ENCRYPTION BEFORE LOGOUT
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(10px, -20px) rotate(5deg); }
          50% { transform: translate(-10px, -40px) rotate(-5deg); }
          75% { transform: translate(20px, -20px) rotate(3deg); }
        }
        @keyframes shake {
          0%, 100% { transform: translate(0, 0); }
          10%, 30%, 50%, 70%, 90% { transform: translate(-5px, 0); }
          20%, 40%, 60%, 80% { transform: translate(5px, 0); }
        }
        .animate-float { animation: float linear infinite; }
        .animate-shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
        .skew-x-6 { transform: skewX(6deg); }
        .invert { filter: invert(1); }
      `}} />
    </div>
  );
};

export default MapVaultMinigameView;
