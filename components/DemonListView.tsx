
import React, { useState } from 'react';
import { AppSettings, LevelData, LevelDifficulty } from '../types';
import DifficultyFace from './DifficultyFace';

interface DemonEntry {
  rank: number;
  name: string;
  creator: string;
  verifier: string;
  points: number;
  id: string;
  desc: string;
  videoUrl: string;
  ytId: string; 
  status?: 'VERIFIED' | 'UPCOMING' | 'LEGACY';
}

interface DemonListViewProps {
  settings: AppSettings;
  onBack: () => void;
  onSelectLevel: (l: LevelData) => void;
}

const DEMON_LIST: DemonEntry[] = [
  { rank: 1, name: "Aeternus", creator: "Riot & More", verifier: "Wulzy", points: 2500, id: "aeternus", desc: "The ultimate successor to Acheron. Projected to be the hardest level ever created.", status: 'UPCOMING', videoUrl: "https://www.youtube.com/watch?v=Fst5j0A97E0", ytId: "Fst5j0A97E0" },
  { rank: 2, name: "Orbit", creator: "MindCap & More", verifier: "Trick", points: 2450, id: "orbit-top", desc: "A psychological and physical endurance test. Features some of the most complex triggers and timings.", status: 'UPCOMING', videoUrl: "https://www.youtube.com/watch?v=A_0S733tVwE", ytId: "A_0S733tVwE" },
  { rank: 3, name: "Tidal Wave", creator: "OniLink", verifier: "Zoink", points: 1500, id: "tidal-wave", desc: "A colorful but brutal memory-intensive wave challenge.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=Kz6M8J1Zq2I", ytId: "Kz6M8J1Zq2I" },
  { rank: 4, name: "Grief", creator: "Icedcave", verifier: "Doggie", points: 1480, id: "grief", desc: "An incredible atmospheric remake of Slaughterhouse with impossible timings.", status: 'UPCOMING', videoUrl: "https://www.youtube.com/watch?v=N_8Vf_3_G78", ytId: "N_8Vf_3_G78" },
  { rank: 5, name: "Avernus", creator: "Pigu", verifier: "Diamond", points: 1420, id: "avernus", desc: "Red-themed hellish gameplay with tight fixed-hitbox spikes.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=7_hV_p4G_1k", ytId: "7_hV_p4G_1k" },
  { rank: 6, name: "Flamewall", creator: "Bli & More", verifier: "Trick", points: 1400, id: "flamewall", desc: "High-octane fast paced gameplay that tests every single skill a player has.", status: 'UPCOMING', videoUrl: "https://www.youtube.com/watch?v=Xh0YyYm9X-E", ytId: "Xh0YyYm9X-E" },
  { rank: 7, name: "Slaughterhouse", creator: "Icedcave", verifier: "Doggie", points: 1350, id: "slaughterhouse", desc: "The legendary former top 1 known for its impossible wave spam.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=2n-Ym7OqO9o", ytId: "2n-Ym7OqO9o" },
  { rank: 8, name: "KOCMOC", creator: "CherryTeam", verifier: "Vertigo", points: 1290, id: "kocmoc", desc: "An atmospheric space-themed remake of Slaughterhouse.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=S0y_6uG-P78", ytId: "S0y_6uG-P78" },
  { rank: 9, name: "Nullscapes", creator: "ItzKiba", verifier: "ItzKiba", points: 1270, id: "nullscapes", desc: "A mind-bending minimal aesthetic level with technical frame-perfects.", status: 'UPCOMING', videoUrl: "https://www.youtube.com/watch?v=F0S_XvX0_kE", ytId: "F0S_XvX0_kE" },
  { rank: 10, name: "Azure Flare", creator: "Team Azure", verifier: "Trusta", points: 1240, id: "azure-flare", desc: "Cold, blue, and absolutely unforgiving timings.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=tIe-M_0W090", ytId: "tIe-M_0W090" },
  { rank: 11, name: "Silent Clubstep", creator: "Sailent", verifier: "Paqoe", points: 1200, id: "silent-clubstep", desc: "A classic impossible level finally verified after 8 years.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=0kH8O1J2U6g", ytId: "0kH8O1J2U6g" },
  { rank: 12, name: "Acheron", creator: "Riot", verifier: "Zoink", points: 1150, id: "acheron", desc: "The true spiritual successor to Tartarus.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=18G4h7O9N78", ytId: "18G4h7O9N78" },
  { rank: 13, name: "Abyss of Darkness", creator: "Exen", verifier: "Cursed", points: 1100, id: "aod", desc: "Unseen levels of difficulty in pitch black environments.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=eB1N9O0Zz1c", ytId: "eB1N9O0Zz1c" },
  { rank: 14, name: "Sakupen Circles", creator: "Sakupen", verifier: "Diamond", points: 1050, id: "sakupen-circles", desc: "The ultimate wave test of consistency.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=5V_p_4C0_1Y", ytId: "5V_p_4C0_1Y" },
  { rank: 15, name: "Tartarus", creator: "Riot", verifier: "Dolgoma", points: 1000, id: "tartarus", desc: "The king that reigned for over a year.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=7M0f_7lX4M8", ytId: "7M0f_7lX4M8" },
  { rank: 16, name: "Firework", creator: "Trick", verifier: "Trick", points: 950, id: "firework", desc: "A greyscale masterpiece focused on precision and sync.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=I0v-G_0B_1Y", ytId: "I0v-G_0B_1Y" },
  { rank: 17, name: "The Hallucination", creator: "Syrax", verifier: "Cursed", points: 920, id: "hallucination", desc: "Nine Circles style taken to its absolute limit.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=U97vW1t6fA0", ytId: "U97vW1t6fA0" },
  { rank: 18, name: "Zodiac", creator: "Bianox", verifier: "Technical", points: 900, id: "zodiac", desc: "A massive multi-creator project that defined an era.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=h0yV-zG0S_Y", ytId: "h0yV-zG0S_Y" },
  { rank: 19, name: "The Golden", creator: "Bo", verifier: "nSwish", points: 880, id: "golden", desc: "Nature-themed green hell with frame-perfect ship control.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=m7H8O0L0L8M", ytId: "m7H8O0L0L8M" },
  { rank: 20, name: "Kenos", creator: "Bianox", verifier: "Npesta", points: 850, id: "kenos", desc: "The legendary reaction level. Red and intense.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=680O7l7S8Sg", ytId: "680O7l7S8Sg" },
  { rank: 21, name: "Bloodlust", creator: "Manix648", verifier: "Knobbelboy", points: 800, id: "bloodlust", desc: "The most hyped verification in history. 98% fail legend.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=7_6_R_P_0_Y", ytId: "7_6_R_P_0_Y" },
  { rank: 22, name: "Limbo", creator: "MindCap", verifier: "BGiramisu", points: 780, id: "limbo", desc: "FOCUS. 🔑🔑🔑🔑🔑🔑🔑🔑", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=m3t5e_7L0YI", ytId: "m3t5e_7L0YI" },
  { rank: 23, name: "Sonic Wave Infinity", creator: "APTeam", verifier: "Xanii", points: 750, id: "swi", desc: "The definitive version of the blue circles demon.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=l_0L7M8S8M8", ytId: "l_0L7M8S8M8" },
  { rank: 24, name: "Trueffet", creator: "Syrax", verifier: "Trick", points: 700, id: "trueffet", desc: "Tight spaces and heavy mechanical skill required.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=h8L0L7M8S8M", ytId: "h8L0L7M8S8M" },
  { rank: 25, name: "Hard Machine", creator: "Komp", verifier: "Curse", points: 650, id: "hardmachine", desc: "Industrial and unforgiving ship maneuvers.", status: 'VERIFIED', videoUrl: "https://www.youtube.com/watch?v=j9L0L7M8S8M", ytId: "j9L0L7M8S8M" },
];

const DemonListView: React.FC<DemonListViewProps> = ({ settings, onBack, onSelectLevel }) => {
  const [selectedEntry, setSelectedEntry] = useState<DemonEntry | null>(DEMON_LIST[0]);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);

  const getStatusColor = (status?: string) => {
    switch(status) {
      case 'UPCOMING': return 'text-amber-400 border-amber-400/30 bg-amber-400/5';
      case 'LEGACY': return 'text-zinc-500 border-zinc-500/30 bg-zinc-500/5';
      default: return 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5';
    }
  };

  const handleEntryClick = (demon: DemonEntry) => {
    setSelectedEntry(demon);
    if (window.innerWidth < 1024) {
      setIsMobileDetailOpen(true);
    }
  };

  const renderDetails = (demon: DemonEntry) => (
    <div className="bg-zinc-900 border border-white/10 rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-10 h-full flex flex-col gap-6 lg:gap-8 shadow-2xl relative overflow-hidden animate-in slide-in-from-right-8 duration-500">
      <div className="absolute top-0 right-0 p-8 lg:p-12 opacity-5 pointer-events-none">
        <DifficultyFace difficulty={LevelDifficulty.EXTREME_DEMON} size={300} />
      </div>
      
      <div className="relative z-10 flex justify-between items-start">
         <div>
            <div className="text-red-600 font-black text-3xl lg:text-5xl italic tracking-tighter mb-1 lg:mb-2">#{demon.rank}</div>
            <h3 className="text-2xl lg:text-4xl font-black text-white uppercase italic tracking-tighter leading-none mb-4">{demon.name}</h3>
         </div>
         {isMobileDetailOpen && (
           <button onClick={() => setIsMobileDetailOpen(false)} className="p-2 bg-white/5 rounded-xl text-zinc-500 lg:hidden">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12"/></svg>
           </button>
         )}
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-4 lg:gap-6">
        <div>
          <div className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-1">Creator</div>
          <div className="text-white font-black uppercase text-xs lg:text-sm tracking-widest truncate">{demon.creator}</div>
        </div>
        <div>
          <div className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-1">Verifier</div>
          <div className={`${demon.status === 'UPCOMING' ? 'text-amber-400' : 'text-emerald-400'} font-black uppercase text-xs lg:text-sm tracking-widest truncate`}>{demon.verifier}</div>
        </div>
      </div>

      <div className="relative group/video overflow-hidden rounded-2xl lg:rounded-3xl border border-white/10 aspect-video bg-black/60 z-10">
         <img 
           src={`https://img.youtube.com/vi/${demon.ytId}/hqdefault.jpg`} 
           className="w-full h-full object-cover opacity-50 group-hover/video:opacity-80 transition-all duration-700 group-hover/video:scale-105" 
           alt="Verification Preview"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
         <div className="absolute inset-0 flex items-center justify-center">
            <a 
              href={demon.videoUrl} 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 lg:w-16 lg:h-16 bg-red-600 rounded-full flex items-center justify-center text-white shadow-[0_0_30px_rgba(220,38,38,0.5)] group-hover/video:scale-110 transition-transform active:scale-90"
            >
               <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><path d="M8 5v14l11-7z"/></svg>
            </a>
         </div>
      </div>

      <div className="bg-black/40 border border-white/5 p-5 lg:p-6 rounded-2xl lg:rounded-3xl relative z-10 flex-1">
         <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-2 lg:mb-3 italic">Level Statistics & Analysis</div>
         <p className="text-zinc-400 text-[10px] lg:text-xs leading-relaxed italic pr-4">"{demon.desc}"</p>
         
         <div className="mt-4 lg:mt-6 grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-3 lg:p-4 rounded-xl lg:rounded-2xl text-center border border-white/5">
               <div className="text-lg lg:text-xl font-black text-white italic">{demon.status === 'UPCOMING' ? '???' : (Math.floor(Math.random() * 5000) + 100).toLocaleString()}</div>
               <div className="text-[7px] text-zinc-600 font-black uppercase tracking-widest mt-1">Victors</div>
            </div>
            <div className="bg-white/5 p-3 lg:p-4 rounded-xl lg:rounded-2xl text-center border border-white/5">
               <div className="text-lg lg:text-xl font-black text-white italic">{demon.status === 'UPCOMING' ? '???' : (Math.floor(Math.random() * 500000) + 50000).toLocaleString()}</div>
               <div className="text-[7px] text-zinc-600 font-black uppercase tracking-widest mt-1">Attempts</div>
            </div>
         </div>
      </div>

      <div className="flex gap-3 lg:gap-4 relative z-10 shrink-0">
         <button 
           onClick={() => onSelectLevel({ id: demon.id, name: demon.name, difficulty: LevelDifficulty.EXTREME_DEMON, creatorName: demon.creator, objects: [], isModerated: true, stars: 10, musicTrackId: '' })}
           className="flex-1 py-3 lg:py-4 bg-white text-black font-black rounded-xl lg:rounded-2xl uppercase text-[9px] lg:text-[10px] tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-lg active:scale-95"
         >
           View Map
         </button>
      </div>
    </div>
  );

  return (
    <div className="w-full h-full bg-[#050505] flex flex-col p-4 lg:p-6 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto flex flex-col h-full animate-in fade-in duration-700">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4 lg:mb-8 shrink-0 border-b border-white/5 pb-4 lg:pb-6">
          <div className="flex items-center gap-4 lg:gap-6">
            <button onClick={onBack} className="p-3 lg:p-4 bg-zinc-900 rounded-xl lg:rounded-2xl border border-white/10 text-white hover:bg-zinc-800 transition-all active:scale-95">
              <svg className="w-5 h-5 lg:w-6 lg:h-6" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
            </button>
            <div>
              <h2 className="text-2xl lg:text-4xl font-black italic uppercase tracking-tighter text-white leading-none">THE <span className="text-red-600">DEMON LIST</span></h2>
              <p className="text-[7px] lg:text-[10px] font-black uppercase tracking-[0.3em] lg:tracking-[0.4em] text-zinc-500 mt-1">Ranking the Hardest Extreme Demons</p>
            </div>
          </div>
          <div className="flex items-center gap-3 lg:gap-4 bg-red-600/10 px-4 py-2 lg:px-6 lg:py-3 rounded-xl lg:rounded-2xl border border-red-600/20">
             <div className="text-right hidden sm:block">
                <div className="text-[7px] lg:text-[8px] font-black text-red-500 uppercase tracking-widest leading-none">Demon List Points</div>
                <div className="text-xl font-black text-white">{settings.user.listPoints}</div>
             </div>
             <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg lg:rounded-xl bg-red-600 flex items-center justify-center text-black font-black text-lg lg:text-xl shadow-[0_0_15px_rgba(220,38,38,0.4)]">L</div>
          </div>
        </div>

        <div className="flex-1 flex gap-8 overflow-hidden relative">
          <div className="flex-1 overflow-y-auto pr-2 lg:pr-4 space-y-2 lg:space-y-3 scrollbar-hide pb-12">
            {DEMON_LIST.map((demon) => (
              <button 
                key={demon.id}
                onClick={() => handleEntryClick(demon)}
                className={`w-full p-4 lg:p-6 rounded-xl lg:rounded-2xl border-2 flex items-center gap-4 lg:gap-6 transition-all group ${selectedEntry?.id === demon.id ? 'bg-red-600/20 border-red-500 shadow-[0_0_30px_rgba(220,38,38,0.1)] scale-[1.01]' : 'bg-zinc-900/40 border-white/5 hover:border-white/10'}`}
              >
                <div className={`text-xl lg:text-3xl font-black italic tracking-tighter w-8 lg:w-12 text-center ${selectedEntry?.id === demon.id ? 'text-white' : 'text-zinc-700'}`}>
                  #{demon.rank}
                </div>
                <div className="shrink-0">
                  <DifficultyFace difficulty={LevelDifficulty.EXTREME_DEMON} size={window.innerWidth < 1024 ? 32 : 48} className={selectedEntry?.id === demon.id ? 'animate-pulse' : ''} />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <h3 className={`text-sm lg:text-xl font-black uppercase truncate tracking-tight ${selectedEntry?.id === demon.id ? 'text-white' : 'text-zinc-300'}`}>
                      {demon.name}
                    </h3>
                    {demon.status && (
                      <span className={`text-[6px] lg:text-[7px] font-black px-1.5 lg:px-2 py-0.5 border rounded-md uppercase tracking-widest w-fit ${getStatusColor(demon.status)}`}>
                        {demon.status}
                      </span>
                    )}
                  </div>
                  <div className="text-[8px] lg:text-[10px] font-bold text-zinc-500 uppercase tracking-widest truncate">
                    by {demon.creator}
                  </div>
                </div>
                <div className="text-right shrink-0">
                   <div className="text-[6px] lg:text-[8px] font-black text-zinc-600 uppercase tracking-tighter">Value</div>
                   <div className={`text-sm lg:text-lg font-black ${selectedEntry?.id === demon.id ? 'text-red-400' : 'text-zinc-400'}`}>{demon.points}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="w-[400px] lg:w-[450px] hidden lg:flex flex-col gap-6 shrink-0">
            {selectedEntry ? renderDetails(selectedEntry) : (
              <div className="h-full flex items-center justify-center bg-zinc-900/20 border border-dashed border-white/5 rounded-[2.5rem]">
                <p className="text-zinc-700 font-black uppercase text-xs tracking-widest">Select an entry for details</p>
              </div>
            )}
          </div>

          {isMobileDetailOpen && selectedEntry && (
             <div className="fixed inset-0 z-[200] lg:hidden bg-black/95 backdrop-blur-xl p-4 flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-300">
                <div className="flex-1 overflow-y-auto no-scrollbar pb-8">
                   {renderDetails(selectedEntry)}
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DemonListView;
