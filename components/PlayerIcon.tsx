import React, { useEffect, useRef, useState } from 'react';
import { PlayerMode, TexturePack } from '../types';

interface PlayerIconProps {
  mode: PlayerMode;
  id: number;
  primaryColor: string;
  secondaryColor: string;
  glowEnabled?: boolean;
  glowColor?: string;
  texturePack?: TexturePack;
  customTextureUrl?: string;
  size?: number;
  className?: string;
  gravityDir?: number;
}

const PlayerIcon: React.FC<PlayerIconProps> = ({ mode, id, primaryColor, secondaryColor, glowEnabled = false, glowColor = "#ffffff", texturePack = 'STANDARD', customTextureUrl, size = 40, className = "", gravityDir = 1 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>(0);
  const [customImg, setCustomImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (texturePack === 'CUSTOM' && customTextureUrl) {
      const img = new Image();
      img.src = customTextureUrl;
      img.onload = () => setCustomImg(img);
    } else {
      setCustomImg(null);
    }
  }, [texturePack, customTextureUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (time: number) => {
      const s = size;
      const half = s / 2;
      ctx.clearRect(0, 0, s, s);
      ctx.save();
      ctx.translate(half, half);
      if (gravityDir === -1) ctx.scale(1, -1);

      // Custom Texture Pack rendering
      if (texturePack === 'CUSTOM' && customImg) {
        ctx.drawImage(customImg, -half, -half, s, s);
        ctx.restore();
        animationFrameRef.current = requestAnimationFrame(render);
        return;
      }

      // Texture Pack Modifiers
      let pColor = primaryColor;
      let sColor = secondaryColor;
      let lWidth = Math.max(2, s / 15);

      if (texturePack === 'GOLDEN') {
        const grad = ctx.createLinearGradient(-half, -half, half, half);
        grad.addColorStop(0, '#ffd700');
        grad.addColorStop(0.5, '#fff7ae');
        grad.addColorStop(1, '#b8860b');
        pColor = grad as any;
        sColor = '#ffffff';
      }

      if (texturePack === 'DARK') {
        pColor = '#111111';
        sColor = primaryColor; 
        lWidth = Math.max(3, s / 10);
      }

      if (glowEnabled || texturePack === 'NEON') {
        ctx.shadowBlur = s / 6;
        ctx.shadowColor = glowColor || primaryColor;
      }

      ctx.fillStyle = pColor;
      ctx.strokeStyle = sColor;
      ctx.lineWidth = lWidth;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      const drawCube = (xScale = 1, yScale = 1) => {
        ctx.save();
        ctx.scale(xScale, yScale);
        if (texturePack === 'GLITCH') {
          const offset = Math.sin(time / 50) * 2;
          ctx.fillStyle = '#ff0055';
          ctx.fillRect(-half + 4 + offset, -half + 4, s - 8, s - 8);
          ctx.fillStyle = '#00ffff';
          ctx.fillRect(-half + 4 - offset, -half + 4, s - 8, s - 8);
          ctx.fillStyle = pColor;
        }

        if (texturePack === 'VECTOR') {
          ctx.strokeStyle = pColor;
          ctx.strokeRect(-half + 6, -half + 6, s - 12, s - 12);
          ctx.strokeStyle = sColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(-half + 12, -half + 12, s - 24, s - 24);
          ctx.restore();
          return;
        }
        
        if (texturePack === 'FLAT') {
          ctx.fillRect(-half + 4, -half + 4, s - 8, s - 8);
          ctx.restore();
          return;
        }

        ctx.fillRect(-half + 4, -half + 4, s - 8, s - 8);
        ctx.strokeRect(-half + 8, -half + 8, s - 16, s - 16);
        ctx.restore();
      };

      const drawShip = () => {
        ctx.beginPath();
        ctx.moveTo(-half, 0); 
        ctx.lineTo(half, -half/1.5); 
        ctx.lineTo(half, half/1.5); 
        ctx.closePath();
        if (texturePack === 'VECTOR') ctx.stroke(); else { ctx.fill(); ctx.stroke(); }
        // Cockpit
        ctx.fillStyle = sColor;
        ctx.beginPath();
        ctx.arc(0, -half/6, half/4, 0, Math.PI * 2);
        ctx.fill();
      };

      const drawBall = () => {
        const r = half - 2;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
        if (texturePack === 'VECTOR') ctx.stroke(); else { ctx.fill(); ctx.stroke(); }
        ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, r/2, 0, Math.PI * 2); ctx.stroke();
      };

      const drawWave = () => {
        ctx.beginPath(); 
        ctx.moveTo(-half, 0); 
        ctx.lineTo(half, 0); 
        ctx.lineTo(0, -half/1.2); 
        ctx.closePath();
        if (texturePack === 'VECTOR') ctx.stroke(); else { ctx.fill(); ctx.stroke(); }
      };

      const drawUfo = () => {
        // Base
        ctx.beginPath();
        ctx.ellipse(0, half/3, half, half/3, 0, 0, Math.PI * 2);
        if (texturePack === 'VECTOR') ctx.stroke(); else { ctx.fill(); ctx.stroke(); }
        // Dome
        ctx.beginPath();
        ctx.arc(0, 0, half/2, Math.PI, 0);
        ctx.stroke();
        ctx.fillStyle = sColor;
        ctx.globalAlpha = 0.3;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      };

      const drawRobot = () => {
        // Body
        ctx.fillRect(-half/2, -half, half, half*1.2);
        ctx.strokeRect(-half/2, -half, half, half*1.2);
        // Head
        ctx.fillRect(-half/3, -half*1.3, half/1.5, half/2);
        ctx.strokeRect(-half/3, -half*1.3, half/1.5, half/2);
        // Foot
        ctx.fillRect(-half/2, half/4, half/2, half/2);
        ctx.strokeRect(-half/2, half/4, half/2, half/2);
      };

      const drawSpider = () => {
        // Core
        ctx.beginPath();
        ctx.moveTo(-half, 0); ctx.lineTo(0, -half); ctx.lineTo(half, 0); ctx.lineTo(0, half);
        ctx.closePath();
        if (texturePack === 'VECTOR') ctx.stroke(); else { ctx.fill(); ctx.stroke(); }
        // Legs
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-half, 0); ctx.lineTo(-half*1.2, -half/2);
        ctx.moveTo(half, 0); ctx.lineTo(half*1.2, -half/2);
        ctx.moveTo(0, half); ctx.lineTo(-half/2, half*1.2);
        ctx.moveTo(0, half); ctx.lineTo(half/2, half*1.2);
        ctx.stroke();
      };

      const drawSwing = () => {
        // Double ship/pod
        ctx.beginPath();
        ctx.arc(-half/2, 0, half/2.2, 0, Math.PI * 2);
        if (texturePack === 'VECTOR') ctx.stroke(); else { ctx.fill(); ctx.stroke(); }
        ctx.beginPath();
        ctx.arc(half/2, 0, half/2.2, 0, Math.PI * 2);
        if (texturePack === 'VECTOR') ctx.stroke(); else { ctx.fill(); ctx.stroke(); }
        // Connector
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-half/2, 0); ctx.lineTo(half/2, 0); ctx.stroke();
      };

      const drawHelicopter = () => {
        // Rounded body
        ctx.beginPath();
        ctx.ellipse(0, 0, half, half/2, 0, 0, Math.PI * 2);
        if (texturePack === 'VECTOR') ctx.stroke(); else { ctx.fill(); ctx.stroke(); }
        // Tail
        ctx.beginPath(); ctx.moveTo(-half, 0); ctx.lineTo(-half*1.5, -half/4); ctx.stroke();
        // Rotor
        ctx.lineWidth = 3;
        const rPos = Math.sin(time / 20) * half;
        ctx.beginPath(); ctx.moveTo(-half/2, -half/1.5); ctx.lineTo(half/2, -half/1.5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(rPos, -half/1.5); ctx.lineTo(rPos, -half/1.2); ctx.stroke();
      };

      switch(mode) {
        case 'CUBE': drawCube(); break;
        case 'SHIP': drawShip(); break;
        case 'BALL': drawBall(); break;
        case 'WAVE': drawWave(); break;
        case 'UFO': drawUfo(); break;
        case 'ROBOT': drawRobot(); break;
        case 'SPIDER': drawSpider(); break;
        case 'SWING': drawSwing(); break;
        case 'HELICOPTER': drawHelicopter(); break;
        default: drawCube(); break;
      }

      ctx.restore();
      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [mode, id, primaryColor, secondaryColor, glowEnabled, glowColor, size, gravityDir, texturePack, customImg]);

  return (
    <canvas ref={canvasRef} width={size} height={size} className={`select-none pointer-events-none ${className}`} />
  );
};

export default PlayerIcon;