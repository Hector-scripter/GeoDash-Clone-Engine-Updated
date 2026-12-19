import React from 'react';
import { LevelDifficulty } from '../types';
import { COLORS } from '../constants';

interface DifficultyFaceProps {
  difficulty: LevelDifficulty;
  size?: number;
  className?: string;
}

const DifficultyFace: React.FC<DifficultyFaceProps> = ({ difficulty, size = 40, className = "" }) => {
  const color = (COLORS.DIFFICULTY as any)[difficulty] || COLORS.DIFFICULTY.NORMAL;

  const renderFace = () => {
    switch (difficulty) {
      case LevelDifficulty.CASUAL:
        return (
          <g>
            <circle cx="12" cy="12" r="10" fill={color} stroke="black" strokeWidth="1" />
            <path d="M7 10c.5-1 1.5-1 2 0m4 0c.5-1 1.5-1 2 0" stroke="black" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M8 14.5c2 2.5 6 2.5 8 0" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case LevelDifficulty.EASY:
        return (
          <g>
            <circle cx="12" cy="12" r="10" fill={color} stroke="black" strokeWidth="1" />
            <circle cx="8.5" cy="10" r="1.5" fill="black" />
            <circle cx="15.5" cy="10" r="1.5" fill="black" />
            <path d="M8 15.5c1.5 1.5 6.5 1.5 8 0" stroke="black" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case LevelDifficulty.NORMAL:
        return (
          <g>
            <circle cx="12" cy="12" r="10" fill={color} stroke="black" strokeWidth="1" />
            <circle cx="8" cy="9.5" r="2" fill="black" />
            <circle cx="16" cy="9.5" r="2" fill="black" />
            <path d="M7 14.5c2 2 8 2 10 0" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case LevelDifficulty.HARD:
        return (
          <g>
            <path d="M2 12c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10S2 17.5 2 12z" fill={color} stroke="black" strokeWidth="1" />
            <path d="M7 8l3 2" stroke="black" strokeWidth="2" strokeLinecap="round" />
            <path d="M17 8l-3 2" stroke="black" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 16h8" stroke="black" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case LevelDifficulty.TOUGH:
        return (
          <g>
            <path d="M2 12c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10S2 17.5 2 12z" fill={color} stroke="black" strokeWidth="1" />
            <path d="M6 9l4 1m4-1l4 1" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M8 15.5h8" stroke="black" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case LevelDifficulty.HARDER:
        return (
          <g>
            <path d="M2 12c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10S2 17.5 2 12z" fill={color} stroke="black" strokeWidth="1" />
            <path d="M6 10l4-2" stroke="black" strokeWidth="2" strokeLinecap="round" />
            <path d="M18 10l-4-2" stroke="black" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 16c-2-2-6-2-8 0" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case LevelDifficulty.INSANE:
        return (
          <g>
            <path d="M2 12c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10S2 17.5 2 12z" fill={color} stroke="black" strokeWidth="1" />
            <path d="M6 11l4-4" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M18 11l-4-4" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M7 17s2-3 5-3 5 3 5 3" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case LevelDifficulty.EASY_DEMON:
      case LevelDifficulty.MEDIUM_DEMON:
      case LevelDifficulty.HARD_DEMON:
      case LevelDifficulty.INSANE_DEMON:
      case LevelDifficulty.EXTREME_DEMON:
        const isExtreme = difficulty === LevelDifficulty.EXTREME_DEMON;
        return (
          <g>
            <path d="M5 6L2 2l5 3z" fill={isExtreme ? "#ff0000" : color} stroke="black" strokeWidth="1" />
            <path d="M19 6L22 2l-5 3z" fill={isExtreme ? "#ff0000" : color} stroke="black" strokeWidth="1" />
            <path d="M2 14c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10S2 19.5 2 14z" fill={color} stroke={isExtreme ? "#ff0000" : "black"} strokeWidth="1.5" />
            <path d="M6 12l4-3" stroke={isExtreme ? "#ff0000" : "black"} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M18 12l-4-3" stroke={isExtreme ? "#ff0000" : "black"} strokeWidth="2.5" strokeLinecap="round" />
            {(difficulty === LevelDifficulty.INSANE_DEMON || isExtreme) && (
                <>
                  <circle cx="8" cy="11" r="1.5" fill="#ff0000" className="animate-pulse" />
                  <circle cx="16" cy="11" r="1.5" fill="#ff0000" className="animate-pulse" />
                </>
            )}
            <path d="M7 18s2-2 5-2 5 2 5 2" stroke={isExtreme ? "#ff0000" : "black"} strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case LevelDifficulty.GOD_DEMON:
        return (
          <g>
            <circle cx="12" cy="12" r="11" fill="rgba(255, 255, 255, 0.2)" className="animate-pulse" />
            <path d="M6 5l-2-3 4 2 4-4 4 4 4-2-2 3z" fill={color} stroke="black" strokeWidth="1" />
            <path d="M2 14c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10S2 19.5 2 14z" fill={color} stroke="#fff" strokeWidth="2" />
            <circle cx="8" cy="12" r="2" fill="#fff" />
            <circle cx="16" cy="12" r="2" fill="#fff" />
            <path d="M7 17c2 2 8 2 10 0" stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      default:
        return <circle cx="12" cy="12" r="10" fill={color} />;
    }
  };

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      className={`drop-shadow-sm ${className}`}
      style={{ 
        overflow: 'visible',
        filter: `drop-shadow(0 0 ${size/8}px ${color}66)`
      }}
    >
      {renderFace()}
    </svg>
  );
};

export default DifficultyFace;