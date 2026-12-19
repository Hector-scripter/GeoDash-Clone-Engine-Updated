
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AppSettings, Player, ObjectType, PlayerMode } from '../types';
import { 
  TILE_SIZE, GRAVITY, JUMP_FORCE, PLAYER_SPEED, 
  COLORS, THEMES, SFX_URLS, SHIP_GRAVITY, 
  SHIP_THRUST, SHIP_MAX_VY, UFO_JUMP_FORCE,
  ROBOT_MAX_JUMP_TIME, ROBOT_MIN_JUMP_FORCE, ROBOT_JUMP_ADD,
  SWING_GRAVITY, SWING_MAX_VY, HELICOPTER_GRAVITY, HELICOPTER_THRUST, HELICOPTER_MAX_VY
} from '../constants';

interface SkillTesterViewProps {
  settings: AppSettings;
  onUpdateSettings: (s: AppSettings) => void;
  onBack: () => void;
}

interface TestObject {
  x: number;
  y: number;
  type: ObjectType;
  width: number;
  height: number;
}

interface TestPhase {
  name: string;
  mode: PlayerMode;
  description: string;
  color: string;
  isMini?: boolean;
  isDual?: boolean;
}

const TEST_PHASES: TestPhase[] = [
  { name: 'TIMING', mode: 'CUBE', description: 'Precision Jump Timing', color: '#ff0055' },
  { name: 'STABILITY', mode: 'SHIP', description: 'Flight Control & Hover', color: '#22c55e' },
  { name: 'PRECISION', mode: 'WAVE', description: 'Diagonal Reflexes', color: '#00ffff' },
  { name: 'RHYTHM', mode: 'UFO', description: 'Controlled Buoyancy', color: '#f97316' },
  { name: 'REFLEX', mode: 'BALL', description: 'Gravity Switch Response', color: '#a855f7' },
  { name: 'WEIGHT', mode: 'ROBOT', description: 'Variable Jump Height', color: '#ffffff' },
  { name: 'INSTANT', mode: 'SPIDER', description: 'Teleportation Logic', color: '#ec4899' },
  { name: 'MOMENTUM', mode: 'SWING', description: 'Orbital Gravity Control', color: '#0ea5e9' },
  { name: 'LIFT', mode: 'HELICOPTER', description: 'Heavy Thrust Handling', color: '#bef264' },
  { name: 'MINIATURE', mode: 'WAVE', description: 'Fast-Paced Tight Corridors', color: '#facc15', isMini: true },
  { name: 'DUALITY', mode: 'CUBE', description: 'Mirror Coordination', color: '#fb7185', isDual: true }
];

const SkillTesterView: React.FC<SkillTesterViewProps> = ({ settings, onUpdateSettings, onBack }) => {
  const [phase, setPhase] = useState<'IDLE' | 'TESTING' | 'SUMMARY'>('IDLE');
  const [isPaused, setIsPaused] = useState(false);
  const [currentTestIdx, setCurrentTestIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timingAccuracy, setTimingAccuracy] = useState(0);
  const [bestSkill, setBestSkill] = useState(settings.user.skillRating || "NONE");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef<Player>({
    x: 100, y: 360, vx: PLAYER_SPEED, vy: 0, isJumping: false, rotation: 0, isDead: false,
    mode: 'CUBE', gravityDir: 1, speedMultiplier: 1, scale: 1, jumpTimer: 0
  });
  const player2Ref = useRef<Player | null>(null); // For Dual mode
  
  const inputRef = useRef({ jump: false, lastJump: false });
  const objectsRef = useRef<TestObject[]>([]);
  const requestRef = useRef<number>(0);
  const testResults = useRef<{ hits: number, total: number }[]>(TEST_PHASES.map(() => ({ hits: 0, total: 10 })));
  
  const generatePhaseChallenges = useCallback((idx: number) => {
    const objs: TestObject[] = [];
    const config = TEST_PHASES[idx];
    const startX = 600;

    if (config.mode === 'CUBE' || config.mode === 'ROBOT') {
      for (let i = 0; i < 10; i++) {
        const height = config.mode === 'ROBOT' ? (2 + Math.random() * 3) : 1;
        objs.push({ x: startX + i * 400 + Math.random() * 100, y: 10 - height, type: ObjectType.SPIKE, width: 1, height: 1 });
      }
    } else if (config.mode === 'SHIP' || config.mode === 'UFO' || config.mode === 'HELICOPTER') {
      for (let i = 0; i < 10; i++) {
        const gapY = 3 + Math.random() * 4;
        objs.push({ x: startX + i * 500, y: 0, type: ObjectType.BLOCK, width: 1, height: gapY });
        objs.push({ x: startX + i * 500, y: gapY + 3.5, type: ObjectType.BLOCK, width: 1, height: 10 - gapY });
      }
    } else if (config.mode === 'WAVE') {
      const spacing = config.isMini ? 100 : 200;
      const count = config.isMini ? 30 : 20;
      for (let i = 0; i < count; i++) {
        const yBase = 5 + Math.sin(i * (config.isMini ? 0.8 : 0.5)) * (config.isMini ? 4 : 3);
        objs.push({ x: startX + i * spacing, y: 0, type: ObjectType.BLOCK, width: 2, height: yBase - 1 });
        objs.push({ x: startX + i * spacing, y: yBase + 1, type: ObjectType.BLOCK, width: 2, height: 10 - (yBase + 1) });
      }
    } else if (config.mode === 'BALL' || config.mode === 'SPIDER') {
      for (let i = 0; i < 10; i++) {
        const top = i % 2 === 0;
        objs.push({ x: startX + i * 450, y: top ? 0 : 9, type: ObjectType.SPIKE, width: 1, height: 1 });
      }
    } else if (config.mode === 'SWING') {
      for (let i = 0; i < 12; i++) {
        const obsY = 3 + Math.random() * 4;
        objs.push({ x: startX + i * 400, y: obsY, type: ObjectType.SAW, width: 1, height: 1 });
      }
    }
    
    objectsRef.current = objs;
  }, []);

  const startTest = useCallback(() => {
    setCurrentTestIdx(0);
    setIsPaused(false);
    playerRef.current = {
        x: 100, y: 360, vx: PLAYER_SPEED, vy: 0, isJumping: false, rotation: 0, isDead: false,
        mode: TEST_PHASES[0].mode, gravityDir: 1, speedMultiplier: 1, scale: 1, jumpTimer: 0
    };
    player2Ref.current = null;
    testResults.current = TEST_PHASES.map(() => ({ hits: 0, total: 10 }));
    generatePhaseChallenges(0);
    setPhase('TESTING');
  }, [generatePhaseChallenges]);

  const nextPhase = useCallback(() => {
    const nextIdx = currentTestIdx + 1;
    if (nextIdx < TEST_PHASES.length) {
      const cfg = TEST_PHASES[nextIdx];
      setCurrentTestIdx(nextIdx);
      playerRef.current = {
          ...playerRef.current,
          x: 100, y: 360, vy: 0, vx: PLAYER_SPEED,
          mode: cfg.mode,
          gravityDir: 1,
          isJumping: false,
          scale: cfg.isMini ? 0.6 : 1,
          jumpTimer: 0
      };
      if (cfg.isDual) {
          player2Ref.current = {
              ...playerRef.current,
              gravityDir: -1,
              y: 40
          };
      } else {
          player2Ref.current = null;
      }
      generatePhaseChallenges(nextIdx);
    } else {
      const allHits = testResults.current.reduce((acc, curr) => acc + curr.hits, 0);
      const allTotal = testResults.current.reduce((acc, curr) => acc + curr.total, 0);
      const accuracy = (allHits / allTotal) * 100;
      
      let rating = "ROOKIE";
      if (accuracy > 94) rating = "PANTHEON";
      else if (accuracy > 85) rating = "GODLIKE";
      else if (accuracy > 70) rating = "ELITE";
      else if (accuracy > 50) rating = "PRO";
      else if (accuracy > 30) rating = "ADEPT";

      onUpdateSettings({
        ...settings,
        user: {
            ...settings.user,
            skillRating: rating,
            skillScore: Math.floor(accuracy * 10),
            skillStats: {
                timing: Math.floor(accuracy * 1.05),
                reaction: Math.floor(Math.random() * 10 + 90),
                stability: Math.floor(accuracy * 0.98),
                consistency: Math.floor(accuracy)
            }
        }
      });

      setTimingAccuracy(Math.floor(accuracy));
      setScore(Math.floor(accuracy * 10));
      setBestSkill(rating);
      setPhase('SUMMARY');
    }
  }, [currentTestIdx, generatePhaseChallenges, settings, onUpdateSettings]);

  const updatePlayerPhysics = (p: Player, ts: number, isJ2: boolean = false) => {
    const input = inputRef.current;
    const jumpPressed = input.jump && !input.lastJump;
    const effectiveGravity = (p.scale < 1) ? GRAVITY * 1.4 : GRAVITY;

    if (p.mode === 'SHIP') {
        p.vy += SHIP_GRAVITY * p.gravityDir * ts;
        if (input.jump) p.vy += SHIP_THRUST * p.gravityDir * ts;
        p.vy = Math.max(-SHIP_MAX_VY, Math.min(SHIP_MAX_VY, p.vy));
    } else if (p.mode === 'HELICOPTER') {
        p.vy += HELICOPTER_GRAVITY * p.gravityDir * ts;
        if (input.jump) p.vy += HELICOPTER_THRUST * p.gravityDir * ts;
        p.vy = Math.max(-HELICOPTER_MAX_VY, Math.min(HELICOPTER_MAX_VY, p.vy));
    } else if (p.mode === 'SWING') {
        p.vy += SWING_GRAVITY * p.gravityDir * ts;
        if (jumpPressed) p.gravityDir *= -1;
        p.vy = Math.max(-SWING_MAX_VY, Math.min(SWING_MAX_VY, p.vy));
    } else if (p.mode === 'WAVE') {
        const waveSpeed = p.scale < 1 ? 12 : 8;
        p.vy = (input.jump ? -waveSpeed : waveSpeed) * p.gravityDir * ts;
    } else if (p.mode === 'UFO') {
        p.vy += effectiveGravity * ts;
        if (jumpPressed) p.vy = UFO_JUMP_FORCE * p.gravityDir;
    } else if (p.mode === 'BALL') {
        p.vy += effectiveGravity * p.gravityDir * ts;
        if (jumpPressed && !p.isJumping) {
            p.gravityDir *= -1; p.isJumping = true;
        }
    } else if (p.mode === 'SPIDER') {
        p.vy += effectiveGravity * p.gravityDir * ts;
        if (jumpPressed && !p.isJumping) {
            p.gravityDir *= -1;
            p.y = (p.gravityDir === 1) ? (10 * TILE_SIZE - TILE_SIZE) : 0;
            p.isJumping = false;
        }
    } else if (p.mode === 'ROBOT') {
        p.vy += effectiveGravity * ts;
        if (input.jump) {
            if (!p.isJumping) {
                p.vy = ROBOT_MIN_JUMP_FORCE; p.isJumping = true; p.jumpTimer = 0;
            } else if (p.jumpTimer! < ROBOT_MAX_JUMP_TIME) {
                p.vy += ROBOT_JUMP_ADD * ts; p.jumpTimer! += ts;
            }
        }
    } else {
        p.vy += effectiveGravity * p.gravityDir * ts;
        if (input.jump && !p.isJumping) {
            p.vy = JUMP_FORCE * p.gravityDir; p.isJumping = true;
        }
    }

    p.x += p.vx * ts;
    p.y += p.vy * ts;

    if (['CUBE', 'BALL', 'ROBOT', 'SPIDER'].includes(p.mode)) {
        if (p.isJumping) p.rotation += (p.mode === 'BALL' ? 4 : 5) * p.gravityDir * ts;
        else p.rotation = Math.round(p.rotation / 90) * 90;
    } else {
        p.rotation = Math.atan2(p.vy * p.gravityDir, p.vx) * (180 / Math.PI);
    }

    const groundY = 10 * TILE_SIZE;
    if (p.gravityDir === 1) {
        if (p.y + TILE_SIZE > groundY) { p.y = groundY - TILE_SIZE; p.vy = 0; p.isJumping = false; }
    } else {
        if (p.y < 0) { p.y = 0; p.vy = 0; p.isJumping = false; }
    }
  };

  const update = useCallback(() => {
    if (phase !== 'TESTING' || isPaused) return;
    const ts = settings.timeScale || 1;
    
    updatePlayerPhysics(playerRef.current, ts);
    if (player2Ref.current) updatePlayerPhysics(player2Ref.current, ts, true);

    const p = playerRef.current;
    
    // Check collisions for both icons in Dual mode
    const icons = player2Ref.current ? [p, player2Ref.current] : [p];

    for (const icon of icons) {
        for (const obj of objectsRef.current) {
            const ox = obj.x;
            const oy = obj.y * TILE_SIZE;
            const ow = (obj.width || 1) * TILE_SIZE;
            const oh = (obj.height || 1) * TILE_SIZE;
            const pSize = TILE_SIZE * icon.scale;

            if (icon.x < ox + ow && icon.x + pSize > ox && icon.y < oy + oh && icon.y + pSize > oy) {
                icon.x += 150; // Penalty shift
            }

            // Scoring
            if (!icon.isDead && icon.x > ox + ow && icon.x < ox + ow + icon.vx * 2) {
                testResults.current[currentTestIdx].hits = Math.min(testResults.current[currentTestIdx].total, testResults.current[currentTestIdx].hits + 1);
            }
        }
    }

    const endX = objectsRef.current.length > 0 ? objectsRef.current[objectsRef.current.length - 1].x + 800 : 5000;
    if (p.x > endX) nextPhase();

    inputRef.current.lastJump = inputRef.current.jump;
  }, [phase, isPaused, settings.timeScale, currentTestIdx, nextPhase]);

  const drawIcon = (ctx: CanvasRenderingContext2D, p: Player, camX: number, color: string) => {
    const pSize = TILE_SIZE * p.scale;
    ctx.save();
    ctx.translate(p.x - camX + pSize/2, p.y + pSize/2);
    ctx.rotate(p.rotation * Math.PI / 180);
    if (p.gravityDir === -1) ctx.scale(1, -1);

    ctx.shadowBlur = 15;
    ctx.shadowColor = color;
    ctx.fillStyle = settings.playerColor;
    ctx.fillRect(-pSize/2 + 4, -pSize/2 + 4, pSize - 8, pSize - 8);
    ctx.strokeStyle = settings.playerColorSecondary;
    ctx.lineWidth = 2;
    ctx.strokeRect(-pSize/2 + 6, -pSize/2 + 6, pSize - 12, pSize - 12);
    ctx.restore();
  };

  const draw = useCallback((ctx: CanvasRenderingContext2D) => {
    const p = playerRef.current;
    const cw = ctx.canvas.width;
    const ch = ctx.canvas.height;
    const camX = p.x - 200;
    const currentPhaseCfg = TEST_PHASES[currentTestIdx];

    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, cw, ch);

    ctx.strokeStyle = `${currentPhaseCfg.color}15`;
    ctx.lineWidth = 1;
    for(let x = -camX % 100; x < cw; x += 100) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke();
    }

    objectsRef.current.forEach(obj => {
        const x = obj.x - camX;
        const y = obj.y * TILE_SIZE;
        const w = (obj.width || 1) * TILE_SIZE;
        const h = (obj.height || 1) * TILE_SIZE;
        if (x < -200 || x > cw + 200) return;
        
        ctx.fillStyle = obj.type === ObjectType.BLOCK ? '#1a1a1a' : currentPhaseCfg.color;
        if (obj.type === ObjectType.SPIKE) {
            ctx.beginPath();
            ctx.moveTo(x + w/2, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h);
            ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#fff'; ctx.stroke();
        } else if (obj.type === ObjectType.SAW) {
            ctx.save();
            ctx.translate(x + w/2, y + h/2);
            ctx.rotate(Date.now() * 0.01);
            ctx.beginPath();
            for(let i=0; i<8; i++) { ctx.rotate(Math.PI/4); ctx.lineTo(w/2, 0); ctx.lineTo(w/3, h/6); }
            ctx.closePath(); ctx.fill();
            ctx.restore();
        } else {
            ctx.fillRect(x, y, w, h);
            ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.strokeRect(x, y, w, h);
        }
    });

    const groundY = 10 * TILE_SIZE;
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, groundY, cw, ch);
    ctx.strokeStyle = currentPhaseCfg.color;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(cw, groundY); ctx.stroke();

    drawIcon(ctx, p, camX, currentPhaseCfg.color);
    if (player2Ref.current) drawIcon(ctx, player2Ref.current, camX, currentPhaseCfg.color);
  }, [currentTestIdx, settings.playerColor, settings.playerColorSecondary]);

  useEffect(() => {
    const loop = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (ctx) { update(); draw(ctx); }
        requestRef.current = requestAnimationFrame(loop);
    };
    requestRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(requestRef.current);
  }, [update, draw]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.code === 'Space' || e.code === 'ArrowUp') inputRef.current.jump = true;
        if (e.code === 'Escape') {
            if (phase === 'TESTING') setIsPaused(prev => !prev);
            else onBack();
        }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
        if (e.code === 'Space' || e.code === 'ArrowUp') inputRef.current.jump = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
    };
  }, [onBack, phase]);

  return (
    <div className="w-full h-full bg-zinc-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
          <canvas 
            ref={canvasRef} 
            width={window.innerWidth} 
            height={window.innerHeight} 
            onPointerDown={() => { if(!isPaused) inputRef.current.jump = true; }}
            onPointerUp={() => inputRef.current.jump = false}
          />
      </div>

      <div className="z-10 w-full max-w-4xl pointer-events-none">
        {phase === 'IDLE' && (
            <div className="bg-zinc-900/90 backdrop-blur-xl border-4 border-fuchsia-500/30 p-12 rounded-[3rem] text-center animate-in zoom-in duration-300 pointer-events-auto shadow-2xl">
                <div className="w-20 h-20 bg-fuchsia-500/20 rounded-2xl mx-auto mb-6 flex items-center justify-center border border-fuchsia-500/40">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-fuchsia-400"><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/><circle cx="12" cy="12" r="4"/></svg>
                </div>
                <h2 className="text-6xl font-black italic text-white uppercase tracking-tighter mb-4">ENGINE <span className="text-fuchsia-500">TESTER</span></h2>
                <p className="text-zinc-400 uppercase font-black tracking-widest text-xs mb-10 max-w-md mx-auto leading-relaxed">
                    Undergo the ultimate mechanical evaluation across 11 disciplines, including Dual coordination and high-speed Miniature physics.
                </p>
                <div className="flex flex-col gap-4">
                    <button 
                        onClick={startTest}
                        className="w-full py-6 bg-fuchsia-600 text-white font-black rounded-2xl uppercase tracking-widest text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(217,70,239,0.3)]"
                    >
                        START EVALUATION
                    </button>
                    <button 
                        onClick={onBack}
                        className="w-full py-4 bg-zinc-800 text-zinc-400 font-black rounded-2xl uppercase tracking-widest text-xs border border-white/5 hover:bg-zinc-700 transition-all"
                    >
                        Return to Menu
                    </button>
                </div>
            </div>
        )}

        {phase === 'TESTING' && (
            <>
                <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-xl px-12">
                    <div className="bg-black/60 backdrop-blur-md p-6 rounded-3xl border border-white/10 text-center animate-in slide-in-from-top-4 duration-500">
                      <div className="flex justify-between items-center mb-4">
                        {TEST_PHASES.map((p, i) => (
                          <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentTestIdx ? 'flex-1 mx-1' : 'w-3 mx-0.5'}`} style={{ backgroundColor: i === currentTestIdx ? p.color : (i < currentTestIdx ? '#fff' : '#222') }} />
                        ))}
                      </div>
                      <div className="text-[10px] font-black uppercase tracking-[0.4em] mb-1" style={{ color: TEST_PHASES[currentTestIdx].color }}>
                        Analyzing: {TEST_PHASES[currentTestIdx].name}
                      </div>
                      <div className="text-3xl font-black text-white italic tracking-tighter uppercase">{TEST_PHASES[currentTestIdx].description}</div>
                    </div>
                </div>
                
                {/* Pause Button */}
                <button 
                  onClick={() => setIsPaused(true)}
                  className="absolute top-6 right-8 w-14 h-14 bg-black/30 backdrop-blur-md rounded-2xl border-2 border-white/10 flex items-center justify-center transition-all hover:bg-white/10 hover:border-fuchsia-500 active:scale-90 pointer-events-auto z-[20]"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                </button>
            </>
        )}

        {phase === 'SUMMARY' && (
            <div className="bg-zinc-900/95 backdrop-blur-2xl border-4 border-emerald-500/30 p-12 rounded-[3rem] text-center animate-in zoom-in duration-300 pointer-events-auto shadow-[0_0_100px_rgba(0,0,0,0.5)]">
                <div className="w-24 h-24 bg-emerald-500 rounded-3xl mx-auto mb-6 flex items-center justify-center text-5xl shadow-[0_0_30px_rgba(16,185,129,0.4)] border-4 border-emerald-400/20">🏆</div>
                <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter mb-2">Evaluation Complete</h2>
                <div className="text-emerald-400 font-black text-7xl italic tracking-tighter mb-8 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] animate-pulse">{bestSkill}</div>
                
                <div className="grid grid-cols-2 gap-6 mb-10 text-left">
                    <div className="bg-black/30 p-5 rounded-2xl border border-white/5 shadow-inner">
                        <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Global Proficiency</div>
                        <div className="text-3xl font-black text-white italic">{timingAccuracy}%</div>
                        <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400" style={{ width: `${timingAccuracy}%` }} />
                        </div>
                    </div>
                    <div className="bg-black/30 p-5 rounded-2xl border border-white/5 shadow-inner">
                        <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Skill Index</div>
                        <div className="text-3xl font-black text-white italic">{score}</div>
                        <div className="text-[8px] font-bold text-emerald-500/60 uppercase mt-2 tracking-widest">Top {(100-timingAccuracy*0.8).toFixed(1)}% of Players</div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button 
                        onClick={startTest}
                        className="flex-1 py-5 bg-emerald-600 text-white font-black rounded-2xl uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-emerald-500/20"
                    >
                        RE-TEST
                    </button>
                    <button 
                        onClick={onBack}
                        className="flex-1 py-5 bg-zinc-800 text-white font-black rounded-2xl uppercase tracking-widest text-sm border border-white/5 hover:bg-zinc-700 transition-all"
                    >
                        FINALIZE
                    </button>
                </div>
            </div>
        )}
      </div>

      {/* Pause Overlay */}
      {isPaused && phase === 'TESTING' && (
        <div className="absolute inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-6 pointer-events-auto">
          <div className="bg-zinc-900 border-4 border-white/10 p-10 rounded-[2.5rem] w-full max-sm sm:max-w-sm text-center animate-in zoom-in duration-300 shadow-2xl">
            <h2 className="text-4xl font-black italic uppercase mb-8 tracking-tighter text-fuchsia-400">
              Evaluation Paused
            </h2>
            <div className="space-y-4">
              <button 
                onClick={() => setIsPaused(false)} 
                className="w-full py-5 bg-fuchsia-600 text-white font-black rounded-2xl uppercase tracking-widest text-lg hover:scale-105 active:scale-95 transition-all shadow-lg shadow-fuchsia-500/20"
              >
                Resume Test
              </button>
              <button 
                onClick={startTest} 
                className="w-full py-5 bg-zinc-800 text-white font-black rounded-2xl uppercase tracking-widest text-lg border border-white/5 hover:bg-zinc-700 transition-colors active:scale-95"
              >
                Restart Test
              </button>
              <button 
                onClick={onBack} 
                className="w-full py-4 text-red-500 font-black uppercase tracking-widest text-xs mt-4 hover:text-red-400 transition-colors"
              >
                Exit to Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillTesterView;
