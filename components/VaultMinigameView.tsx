
import React, { useState, useEffect, useCallback } from 'react';

interface VaultMinigameViewProps {
  onSuccess: () => void;
  onFail: () => void;
}

const GLYPHS = ['Δ', 'Ω', 'Ξ', 'Ψ', 'Φ', 'Σ'];
const TOTAL_STAGES = 3;

const VaultMinigameView: React.FC<VaultMinigameViewProps> = ({ onSuccess, onFail }) => {
  const [currentStage, setCurrentStage] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [userInput, setUserInput] = useState<number[]>([]);
  const [gameState, setGameState] = useState<'IDLE' | 'SHOWING' | 'INPUT' | 'STAGE_CLEAR' | 'SUCCESS' | 'FAIL'>('IDLE');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const startStage = useCallback((stageNum: number) => {
    // Stage 1: 3 glyphs, Stage 2: 4 glyphs, Stage 3: 5 glyphs
    const length = 2 + stageNum;
    const newSeq = Array.from({ length }, () => Math.floor(Math.random() * GLYPHS.length));
    setSequence(newSeq);
    setUserInput([]);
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
      // Speed up as stages progress
      const showDuration = Math.max(400, 800 - (currentStage * 100));
      const intervalDuration = Math.max(600, 1000 - (currentStage * 100));

      const interval = setInterval(() => {
        if (i < sequence.length) {
          setActiveIndex(sequence[i]);
          setTimeout(() => setActiveIndex(null), showDuration);
          i++;
        } else {
          clearInterval(interval);
          setGameState('INPUT');
        }
      }, intervalDuration);
      return () => clearInterval(interval);
    }
  }, [gameState, sequence, currentStage]);

  const handleGlyphClick = (index: number) => {
    if (gameState !== 'INPUT') return;
    
    const nextInput = [...userInput, index];
    setUserInput(nextInput);

    if (index !== sequence[userInput.length]) {
      setGameState('FAIL');
      setTimeout(onFail, 1500);
      return;
    }

    if (nextInput.length === sequence.length) {
      if (currentStage < TOTAL_STAGES) {
        setGameState('STAGE_CLEAR');
        setTimeout(() => {
            setCurrentStage(prev => prev + 1);
            setGameState('IDLE');
        }, 1200);
      } else {
        setGameState('SUCCESS');
        setTimeout(onSuccess, 1500);
      }
    }
  };

  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center p-8 relative overflow-hidden font-mono">
      {/* Background Matrix-like effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 to-transparent" />
        <div className="grid grid-cols-12 gap-4 h-full text-amber-500/20 text-[10px] overflow-hidden leading-none uppercase">
            {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}>
                    {Array.from({ length: 100 }).map((_, j) => (
                        <div key={j}>{Math.random() > 0.5 ? '1' : '0'}</div>
                    ))}
                </div>
            ))}
        </div>
      </div>

      <div className="z-10 w-full max-w-md bg-zinc-900/90 backdrop-blur-xl border-4 border-amber-900/50 rounded-[3rem] p-10 flex flex-col items-center shadow-2xl relative">
        <div className="absolute -top-6 bg-amber-600 text-black px-6 py-1 rounded-full font-black text-xs uppercase tracking-[0.3em] flex items-center gap-2">
            <span>Override Protocol</span>
            <span className="bg-black text-amber-500 px-2 py-0.5 rounded text-[8px]">{currentStage}/{TOTAL_STAGES}</span>
        </div>

        <h2 className="text-2xl font-black text-amber-500 italic uppercase tracking-tighter mb-8 text-center min-h-[2rem]">
            {gameState === 'SHOWING' && "OBSERVE SEQUENCE..."}
            {gameState === 'INPUT' && "REPLICATE RUNES..."}
            {gameState === 'STAGE_CLEAR' && `LEVEL ${currentStage} BYPASSED`}
            {gameState === 'SUCCESS' && "ACCESS GRANTED"}
            {gameState === 'FAIL' && "ALARM TRIGGERED"}
            {gameState === 'IDLE' && "STABILIZING..."}
        </h2>

        <div className="grid grid-cols-3 gap-4 mb-12">
            {GLYPHS.map((glyph, idx) => (
                <button
                    key={idx}
                    disabled={gameState !== 'INPUT'}
                    onClick={() => handleGlyphClick(idx)}
                    className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center text-3xl transition-all duration-300 ${
                        activeIndex === idx || (gameState === 'INPUT' && userInput.includes(idx) && sequence[userInput.indexOf(idx)] === idx)
                        ? 'bg-amber-500 border-white text-black shadow-[0_0_20px_amber]' 
                        : 'bg-black border-amber-900/30 text-amber-900 hover:border-amber-500/50 hover:text-amber-500'
                    } ${gameState === 'FAIL' ? 'animate-ping border-red-600 text-red-600' : ''}`}
                >
                    {glyph}
                </button>
            ))}
        </div>

        <div className="w-full space-y-4">
            <div className="flex justify-between text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                <span>Encryption Strength</span>
                <span>{gameState === 'SUCCESS' ? '0%' : `${100 - ((currentStage - 1) * 33)}%`}</span>
            </div>
            <div className="h-1.5 w-full bg-black rounded-full overflow-hidden border border-white/5">
                <div 
                    className={`h-full transition-all duration-500 ${gameState === 'FAIL' ? 'bg-red-600' : 'bg-amber-500'}`} 
                    style={{ width: gameState === 'SUCCESS' ? '100%' : `${(userInput.length / sequence.length) * 100}%` }} 
                />
            </div>
        </div>

        <div className="flex gap-2 mt-8">
            {Array.from({ length: TOTAL_STAGES }).map((_, i) => (
                <div 
                    key={i} 
                    className={`w-3 h-3 rounded-full border border-amber-500/30 transition-all duration-500 ${i + 1 < currentStage ? 'bg-amber-500 shadow-[0_0_8px_amber]' : i + 1 === currentStage ? 'bg-amber-500/20 animate-pulse' : 'bg-transparent'}`} 
                />
            ))}
        </div>

        {gameState === 'FAIL' && (
            <div className="mt-8 text-red-500 font-black uppercase text-[10px] animate-pulse tracking-widest">
                Disconnecting...
            </div>
        )}
      </div>

      <div className="mt-12 text-zinc-800 text-[8px] uppercase tracking-[1em] animate-pulse text-center">
        Encrypted Chamber Entry Point<br/>
        <span className="text-[6px] tracking-widest mt-2 block">Multistage Verification Active</span>
      </div>
    </div>
  );
};

export default VaultMinigameView;
