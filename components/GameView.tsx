import React, { useEffect, useRef, useState, useCallback } from 'react';
import { LevelData, Player, ObjectType, AppSettings, GameObject } from '../types';
import { TILE_SIZE, GRAVITY, JUMP_FORCE, PLAYER_SPEED, CAMERA_OFFSET_X, COLORS, GROUND_Y_GRID, BACKGROUNDS, GROUNDS } from '../constants';

interface GameViewProps {
  level: LevelData;
  settings: AppSettings;
  onExit: () => void;
  onDeath: () => void;
  onFinish: () => void;
  onUpdateSettings: (s: AppSettings | ((prev: AppSettings) => AppSettings)) => void;
  onOpenSettings: () => void;
}

const GameView: React.FC<GameViewProps> = ({ level, settings, onExit, onDeath, onFinish, onUpdateSettings }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const playerRef = useRef<Player>({
    x: 100, y: (GROUND_Y_GRID - 1) * TILE_SIZE, vx: PLAYER_SPEED, vy: 0,
    isJumping: false, rotation: 0, isDead: false, mode: 'CUBE', gravityDir: 1,
    speedMultiplier: 1, scale: 1, trail: []
  });

  const inputRef = useRef({ 
    jumpRequested: false, // For jump buffering
    isPressing: false,
    bufferTimer: 0
  });

  const resetPlayer = useCallback(() => {
    playerRef.current = {
      x: 100, y: (GROUND_Y_GRID - 1) * TILE_SIZE, vx: PLAYER_SPEED, vy: 0,
      isJumping: false, rotation: 0, isDead: false, mode: level.startMode || 'CUBE',
      gravityDir: 1, speedMultiplier: 1, scale: 1, trail: []
    };
    onDeath();
  }, [level.startMode, onDeath]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) {
          inputRef.current.isPressing = true;
          inputRef.current.jumpRequested = true;
          inputRef.current.bufferTimer = 6; // 6 frames of buffer
      }
      if (e.code === 'Escape') setIsPaused(p => !p);
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) {
          inputRef.current.isPressing = false;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const update = useCallback(() => {
    if (isPaused) return;
    const p = playerRef.current;
    const ts = settings.timeScale || 1;

    // Buffering and Input logic
    if (inputRef.current.bufferTimer > 0) {
        inputRef.current.bufferTimer--;
        if (inputRef.current.bufferTimer <= 0) inputRef.current.jumpRequested = false;
    }

    // Apply Gravity
    p.vy += GRAVITY * p.gravityDir * ts;
    
    // Check for jump (if requesting OR holding while on ground)
    const canJump = !p.isJumping;
    if (canJump && (inputRef.current.jumpRequested || inputRef.current.isPressing)) {
      p.vy = JUMP_FORCE * p.gravityDir;
      p.isJumping = true;
      inputRef.current.jumpRequested = false;
      onUpdateSettings(s => ({...s, stats: {...s.stats, totalJumps: s.stats.totalJumps + 1}}));
    }

    p.x += p.vx * ts;
    p.y += p.vy * ts;

    // Ground Collision
    const groundY = GROUND_Y_GRID * TILE_SIZE;
    if (p.y + TILE_SIZE >= groundY) {
      p.y = groundY - TILE_SIZE;
      p.vy = 0;
      p.isJumping = false;
    }

    // Rotation logic
    if (p.isJumping) p.rotation += 5 * p.gravityDir * ts;
    else p.rotation = Math.round(p.rotation / 90) * 90;

    // Object Collisions
    for (const obj of level.objects) {
      const ox = obj.x * TILE_SIZE;
      const oy = obj.y * TILE_SIZE;
      const ow = (obj.width || 1) * TILE_SIZE;
      const oh = (obj.height || 1) * TILE_SIZE;

      // Simple AABB Collision
      if (p.x < ox + ow && p.x + TILE_SIZE > ox && p.y < oy + oh && p.y + TILE_SIZE > oy) {
        if (obj.type === ObjectType.SPIKE || obj.type === ObjectType.SAW) {
          resetPlayer();
          return;
        }
        
        if (obj.type === ObjectType.BLOCK) {
            // Check if falling onto the top
            const playerBottom = p.y + TILE_SIZE;
            const prevPlayerBottom = playerBottom - p.vy;
            
            if (p.vy >= 0 && prevPlayerBottom <= oy + 10) {
                p.y = oy - TILE_SIZE;
                p.vy = 0;
                p.isJumping = false;
            } else {
                // Hitting the side or bottom is fatal
                resetPlayer();
                return;
            }
        }
      }
    }

    const lastX = level.objects.length > 0 ? Math.max(...level.objects.map(o => o.x)) * TILE_SIZE : 2000;
    setProgress(Math.min(100, (p.x / (lastX + 500)) * 100));
    
    if (p.x > lastX + 800) onFinish();

  }, [isPaused, level.objects, settings.timeScale, onFinish, resetPlayer, onUpdateSettings]);

  const draw = useCallback((ctx: CanvasRenderingContext2D) => {
    const p = playerRef.current;
    const camX = p.x - CAMERA_OFFSET_X;
    const bg = BACKGROUNDS[level.bgId || 0];
    const gr = GROUNDS[level.groundId || 0];

    // Background
    ctx.fillStyle = bg.secondary;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // Grid Lines
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    for (let x = -camX % TILE_SIZE; x < ctx.canvas.width; x += TILE_SIZE) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ctx.canvas.height); ctx.stroke();
    }

    // Level Objects
    level.objects.forEach(obj => {
      const x = obj.x * TILE_SIZE - camX;
      const y = obj.y * TILE_SIZE;
      const w = (obj.width || 1) * TILE_SIZE;
      const h = (obj.height || 1) * TILE_SIZE;

      if (x + w < 0 || x > ctx.canvas.width) return;

      ctx.fillStyle = (COLORS as any)[obj.type] || '#fff';
      if (obj.type === ObjectType.SPIKE) {
        ctx.beginPath();
        ctx.moveTo(x + w/2, y);
        ctx.lineTo(x, y + h);
        ctx.lineTo(x + w, y + h);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.stroke();
      } else {
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.strokeRect(x, y, w, h);
      }
    });

    // Ground
    const groundY = GROUND_Y_GRID * TILE_SIZE;
    ctx.fillStyle = gr.color;
    ctx.fillRect(0, groundY, ctx.canvas.width, ctx.canvas.height - groundY);
    ctx.strokeStyle = gr.line;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(ctx.canvas.width, groundY); ctx.stroke();

    // Player
    ctx.save();
    ctx.translate(p.x - camX + TILE_SIZE/2, p.y + TILE_SIZE/2);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.fillStyle = settings.playerColor;
    ctx.fillRect(-TILE_SIZE/2 + 4, -TILE_SIZE/2 + 4, TILE_SIZE - 8, TILE_SIZE - 8);
    ctx.strokeStyle = settings.playerColorSecondary;
    ctx.lineWidth = 2;
    ctx.strokeRect(-TILE_SIZE/2 + 6, -TILE_SIZE/2 + 6, TILE_SIZE - 12, TILE_SIZE - 12);
    ctx.restore();

  }, [level, settings.playerColor, settings.playerColorSecondary]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame: number;
    const loop = () => {
      update();
      draw(ctx);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [update, draw]);

  const handlePointerDown = (e: React.PointerEvent) => {
      inputRef.current.isPressing = true;
      inputRef.current.jumpRequested = true;
      inputRef.current.bufferTimer = 6;
  };

  const handlePointerUp = () => {
      inputRef.current.isPressing = false;
  };

  return (
    <div 
      className="relative w-full h-full bg-black select-none touch-none overflow-hidden"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <canvas ref={canvasRef} width={window.innerWidth} height={window.innerHeight} />
      
      {/* HUD Elements */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-64 h-2 bg-white/10 rounded-full overflow-hidden border border-white/5">
        <div className="h-full bg-cyan-400 transition-all shadow-[0_0_10px_cyan]" style={{ width: `${progress}%` }} />
      </div>

      <button 
        onClick={(e) => { e.stopPropagation(); setIsPaused(true); }}
        className="absolute top-6 right-6 w-12 h-12 bg-black/40 border border-white/10 rounded-xl flex items-center justify-center text-white active:scale-90 transition-all"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
      </button>

      {isPaused && (
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-8 backdrop-blur-sm z-50">
          <div className="bg-zinc-900 p-12 rounded-[3rem] border border-white/10 flex flex-col items-center gap-8 shadow-2xl animate-in zoom-in duration-300">
            <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter">PAUSED</h2>
            <div className="flex gap-4">
               <button onClick={onExit} className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center border-b-4 border-red-700 active:translate-y-1 transition-all">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><path d="M18 6L6 18M6 6l12 12"/></svg>
               </button>
               <button onClick={() => setIsPaused(false)} className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all">
                  <div className="w-0 h-0 border-t-[20px] border-t-transparent border-l-[35px] border-l-black border-b-[20px] border-b-transparent ml-2" />
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameView;
