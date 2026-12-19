import React from 'react';
import { LevelData, LevelDifficulty, AppSettings, ObjectType } from '../types';
import { COLORS, TRANSLATIONS } from '../constants';
import DifficultyFace from './DifficultyFace';

interface LevelSelectViewProps {
  levels: LevelData[];
  title?: string;
  settings: AppSettings;
  onSelect: (level: LevelData) => void;
  onCreate: () => void;
  onGenerateAI: () => void;
  onDelete: (id: string) => void;
  onBack: () => void;
  isGenerating?: boolean;
}

const LevelSelectView: React.FC<LevelSelectViewProps> = ({ levels, title = "SELECT LEVEL", settings, onSelect, onCreate, onGenerateAI, onDelete, onBack, isGenerating }) => {
  const T = TRANSLATIONS[settings.language] || TRANSLATIONS.EN;

  const getDifficultyColor = (diff: LevelDifficulty) => {
    return (COLORS.DIFFICULTY as any)[diff] || COLORS.DIFFICULTY.NORMAL;
  };

  const isHighIntensity = (diff: LevelDifficulty) => {
    return diff.includes('DEMON') || diff === LevelDifficulty.CRUEL;
  };

  return (
    <div className="w-full h-full flex flex-col items-center p-8 overflow-y-auto bg-zinc-950 font-['Orbitron']">
      {isGenerating && (
          <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center">
              <div className="w-24 h-24 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-8 shadow-[0_0_20px_emerald]" />
              <h2 className="text-2xl font-black italic text-emerald-400 animate-pulse tracking-widest uppercase">{T.ai_loading}</h2>
          </div>
      )}

      <div className="w-full max-w-6xl flex flex-col sm:flex-row justify-between items-center mb-12 gap-6">
        <button 
          onClick={onBack}
          className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors border border-white/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
          </svg>
        </button>
        <h2 className={`text-4xl font-black italic tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] ${title === "THE TOWER" ? "text-orange-400" : "text-white"}`}>
          {title}
        </h2>
        <div className="flex gap-4">
            <button 
              onClick={onGenerateAI}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-black font-black rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center gap-2"
            >
              <span className="text-lg">✨</span>
              {T.ai_generate}
            </button>
            <button 
              onClick={onCreate}
              className="px-6 py-3 bg-white hover:bg-zinc-200 text-black font-black rounded-xl transition-all"
            >
              NEW LEVEL
            </button>
        </div>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
        {levels.map((lvl) => {
          const coinObjects = lvl.objects.filter(o => o.type === ObjectType.SECRET_COIN || o.type === ObjectType.USER_COIN);
          
          return (
            <div 
              key={lvl.id}
              onClick={() => onSelect(lvl)}
              className="group relative bg-zinc-900/50 border border-white/10 p-6 rounded-2xl hover:border-cyan-500/50 hover:bg-zinc-900 transition-all duration-300 flex flex-col gap-6 overflow-hidden cursor-pointer"
              style={{ borderLeft: `6px solid ${getDifficultyColor(lvl.difficulty)}` }}
            >
              {isHighIntensity(lvl.difficulty) && (
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-red-500/5 rounded-full blur-3xl" />
              )}
              
              <div className="flex justify-between items-start z-10">
                <div className="flex gap-4 items-center">
                  <DifficultyFace difficulty={lvl.difficulty} size={56} className="shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                      <h3 className="text-xl font-bold text-white mb-1 uppercase tracking-tight group-hover:text-cyan-400 transition-colors">
                      {lvl.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2">
                          <span 
                              className={`text-[9px] font-black px-2 py-0.5 rounded flex items-center ${(lvl.difficulty === LevelDifficulty.EXTREME_DEMON || lvl.difficulty === LevelDifficulty.CRUEL) ? 'border border-red-500 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]' : 'text-black'}`} 
                              style={{ backgroundColor: (lvl.difficulty === LevelDifficulty.EXTREME_DEMON || lvl.difficulty === LevelDifficulty.CRUEL) ? 'transparent' : getDifficultyColor(lvl.difficulty) }}
                          >
                              {lvl.difficulty}
                          </span>
                          <p className="text-[10px] text-zinc-500 font-mono uppercase">
                              {lvl.objects.length} {T.editor_objects}
                          </p>
                      </div>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDelete(lvl.id); }}
                  className="p-2 text-zinc-600 hover:text-red-500 transition-colors shrink-0"
                  title="Delete Level"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                    <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                  </svg>
                </button>
              </div>

              {/* Coin Display */}
              <div className="flex gap-2 z-10">
                {coinObjects.slice(0, 3).map((coin, coinIdx) => {
                  const actualIdx = lvl.objects.findIndex(o => o === coin);
                  const coinId = `${lvl.id}-coin-${actualIdx}`;
                  const isCollected = settings.collectedCoinIds.includes(coinId);
                  const isSecret = coin.type === ObjectType.SECRET_COIN;
                  
                  return (
                    <div 
                      key={coinId}
                      className={`w-6 h-6 rounded-full border-2 border-white/20 flex items-center justify-center transition-all ${isCollected ? (isSecret ? 'bg-yellow-500 shadow-[0_0_8px_gold]' : 'bg-zinc-300 shadow-[0_0_8px_white]') : 'bg-black/40 grayscale opacity-30'}`}
                    >
                      <span className={`text-[10px] font-black ${isCollected ? 'text-white' : 'text-zinc-600'}`}>{isSecret ? '★' : 'C'}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                 <span>Play Mode Selection</span>
                 <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-black transition-all">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="m9 18 6-6-6-6"/></svg>
                 </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelectView;
