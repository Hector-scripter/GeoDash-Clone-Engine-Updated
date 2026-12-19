
import React, { useState, useMemo } from 'react';
import { GameObject, ObjectType, CustomTemplate } from '../types';
import { TILE_SIZE, COLORS } from '../constants';

interface WorkshopItem {
  id: string;
  name: string;
  creator: string;
  downloads: number;
  category: 'DECORATION' | 'STRUCTURES' | 'ART' | 'TRIGGERS';
  objects: Omit<GameObject, 'id'>[];
}

interface ObjectWorkshopViewProps {
  onBack: () => void;
  onImport: (template: CustomTemplate) => void;
}

const WORKSHOP_ITEMS: WorkshopItem[] = [
  {
    id: 'w-1',
    name: 'Tech Pillar',
    creator: 'VIPRIN',
    downloads: 12500,
    category: 'STRUCTURES',
    objects: [
      { type: ObjectType.BLOCK, x: 0, y: 0, zOrder: 0 },
      { type: ObjectType.BLOCK, x: 0, y: 1, zOrder: 0 },
      { type: ObjectType.BLOCK, x: 0, y: 2, zOrder: 0 },
      { type: ObjectType.DECO_GLOW, x: -0.5, y: 0.5, width: 2, height: 2, alpha: 0.3, color: '#00ffff', zOrder: -1 },
      { type: ObjectType.DECO_CHAIN, x: 0, y: -1, zOrder: -2 }
    ]
  },
  {
    id: 'w-2',
    name: 'Cyber Tree',
    creator: 'ROBTOP',
    downloads: 8400,
    category: 'DECORATION',
    objects: [
      { type: ObjectType.BLOCK, x: 0, y: 2, width: 0.5, height: 1, color: '#444' },
      { type: ObjectType.DECO_BUSH, x: -1, y: 0, width: 2, height: 2, color: '#00ffaa' },
      { type: ObjectType.DECO_GLOW, x: -0.5, y: 0.5, width: 1.5, height: 1.5, alpha: 0.2, color: '#ffffff' }
    ]
  },
  {
    id: 'w-3',
    name: 'Triple Spike X',
    creator: 'MICHIGUN',
    downloads: 45000,
    category: 'STRUCTURES',
    objects: [
      { type: ObjectType.SPIKE, x: 0, y: 0 },
      { type: ObjectType.SPIKE, x: 1, y: 0 },
      { type: ObjectType.SPIKE, x: 2, y: 0 }
    ]
  },
  {
    id: 'w-4',
    name: 'Neon Sign',
    creator: 'CYCLIC',
    downloads: 3100,
    category: 'ART',
    objects: [
      { type: ObjectType.DECO_GLOW, x: 0, y: 0, width: 3, height: 1, color: '#ff00ff', alpha: 0.4 },
      { type: ObjectType.BLOCK, x: 0, y: 0, width: 0.2, height: 1, color: '#fff' },
      { type: ObjectType.BLOCK, x: 2.8, y: 0, width: 0.2, height: 1, color: '#fff' },
      { type: ObjectType.BLOCK, x: 0, y: 0, width: 3, height: 0.1, color: '#fff' }
    ]
  },
  {
    id: 'w-5',
    name: 'Modern Glow Block',
    creator: 'XANDER',
    downloads: 15200,
    category: 'STRUCTURES',
    objects: [
      { type: ObjectType.BLOCK, x: 0, y: 0, color: '#111' },
      { type: ObjectType.DECO_GLOW, x: -0.2, y: -0.2, width: 1.4, height: 1.4, color: '#00ffff', alpha: 0.3, zOrder: -1 }
    ]
  },
  {
    id: 'w-6',
    name: 'Crystal Cluster',
    creator: 'KNOCK',
    downloads: 6700,
    category: 'DECORATION',
    objects: [
      { type: ObjectType.SLOPE_UP, x: 0, y: 0, color: '#00ffff', alpha: 0.6 },
      { type: ObjectType.SLOPE_DOWN, x: 1, y: 0, color: '#0088ff', alpha: 0.6 },
      { type: ObjectType.DECO_GLOW, x: 0.2, y: -0.5, width: 0.6, height: 1.5, color: '#fff', alpha: 0.4 }
    ]
  },
  {
    id: 'w-7',
    name: 'Pulse Trigger Set',
    creator: 'WOOGI1411',
    downloads: 9800,
    category: 'TRIGGERS',
    objects: [
      { type: ObjectType.TRIGGER_PULSE, x: 0, y: 0, targetGroup: 1, duration: 0.5, targetColor: '#ff0000' },
      { type: ObjectType.TRIGGER_PULSE, x: 0.5, y: 0, targetGroup: 1, duration: 0.5, targetColor: '#ffffff' }
    ]
  },
  {
    id: 'w-8',
    name: 'Death Cog',
    creator: 'RIOT',
    downloads: 22000,
    category: 'STRUCTURES',
    objects: [
      { type: ObjectType.SAW, x: 0, y: 0, scale: 2 },
      { type: ObjectType.DECO_GLOW, x: -0.5, y: -0.5, width: 3, height: 3, color: '#ff0000', alpha: 0.2, zOrder: -1 }
    ]
  },
  {
    id: 'w-9',
    name: 'Cloud Platform',
    creator: 'SERPONGE',
    downloads: 18400,
    category: 'DECORATION',
    objects: [
      { type: ObjectType.DECO_CLOUD, x: 0, y: 0, width: 2, height: 1, alpha: 0.8 },
      { type: ObjectType.DECO_CLOUD, x: 1, y: -0.2, width: 1.5, height: 0.8, alpha: 0.6 },
      { type: ObjectType.DECO_CLOUD, x: -0.5, y: 0.2, width: 1.2, height: 0.7, alpha: 0.5 }
    ]
  },
  {
    id: 'w-10',
    name: 'Laser Grid',
    creator: 'TEAM ZEBRA',
    downloads: 5400,
    category: 'ART',
    objects: [
      { type: ObjectType.BLOCK, x: 0, y: 0, width: 5, height: 0.05, color: '#ff0000' },
      { type: ObjectType.BLOCK, x: 0, y: 1, width: 5, height: 0.05, color: '#ff0000' },
      { type: ObjectType.BLOCK, x: 0, y: 2, width: 5, height: 0.05, color: '#ff0000' },
      { type: ObjectType.DECO_GLOW, x: 0, y: -1, width: 5, height: 4, color: '#ff0000', alpha: 0.1 }
    ]
  },
  {
    id: 'w-11',
    name: 'Mini Wave Tunnel',
    creator: 'ZOBROS',
    downloads: 13200,
    category: 'STRUCTURES',
    objects: [
      { type: ObjectType.BLOCK, x: 0, y: 0, width: 4, height: 1 },
      { type: ObjectType.BLOCK, x: 0, y: 3, width: 4, height: 1 },
      { type: ObjectType.SPIKE, x: 1, y: 1, rotation: 180 },
      { type: ObjectType.SPIKE, x: 2, y: 2 }
    ]
  },
  {
    id: 'w-12',
    name: 'Orb Shrine',
    creator: 'HINDS',
    downloads: 7100,
    category: 'DECORATION',
    objects: [
      { type: ObjectType.DECO_PILLAR, x: 0, y: 0, height: 3 },
      { type: ObjectType.ORB_GREEN, x: 0, y: -1 },
      { type: ObjectType.DECO_GLOW, x: -0.5, y: -1.5, width: 2, height: 2, color: '#00ff00', alpha: 0.3 }
    ]
  },
  {
    id: 'w-13',
    name: 'Auto-Move Set',
    creator: 'ABSOLUTE',
    downloads: 11000,
    category: 'TRIGGERS',
    objects: [
      { type: ObjectType.TRIGGER_MOVE, x: 0, y: 0, targetGroup: 2, moveY: 2, duration: 0.5 },
      { type: ObjectType.TRIGGER_MOVE, x: 2, y: 0, targetGroup: 2, moveY: -2, duration: 0.5 }
    ]
  },
  {
    id: 'w-14',
    name: 'Geometric Sun',
    creator: 'DANCOLE',
    downloads: 4200,
    category: 'ART',
    objects: [
      { type: ObjectType.ORB_YELLOW, x: 0, y: 0, scale: 2 },
      { type: ObjectType.DECO_GLOW, x: -1, y: -1, width: 4, height: 4, color: '#ffff00', alpha: 0.2 },
      { type: ObjectType.SLOPE_UP, x: 1, y: -1, rotation: 45, scale: 0.5 },
      { type: ObjectType.SLOPE_UP, x: -1, y: 1, rotation: 225, scale: 0.5 }
    ]
  }
];

const ObjectWorkshopView: React.FC<ObjectWorkshopViewProps> = ({ onBack, onImport }) => {
  const [activeCategory, setActiveCategory] = useState<WorkshopItem['category'] | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  const filteredItems = useMemo(() => {
    return WORKSHOP_ITEMS.filter(item => {
      const matchesCategory = activeCategory === 'ALL' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                           item.creator.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const renderPreview = (objects: Omit<GameObject, 'id'>[]) => {
    const minX = Math.min(...objects.map(o => o.x));
    const minY = Math.min(...objects.map(o => o.y));
    const maxX = Math.max(...objects.map(o => o.x + (o.width || 1)));
    const maxY = Math.max(...objects.map(o => o.y + (o.height || 1)));
    
    const rangeX = maxX - minX;
    const rangeY = maxY - minY;
    
    const scale = Math.min(25, 80 / Math.max(rangeX, rangeY, 1));

    return (
      <div className="relative w-full h-40 bg-black/40 rounded-xl overflow-hidden flex items-center justify-center border border-white/5 shadow-inner">
        <div className="relative" style={{ width: '100%', height: '100%' }}>
          {objects.map((obj, i) => {
            const objColor = obj.color || (COLORS as any)[obj.type] || '#fff';
            return (
              <div 
                key={i}
                className="absolute pointer-events-none"
                style={{
                  left: `calc(50% + ${(obj.x - minX - rangeX/2) * scale}px)`,
                  top: `calc(50% + ${(obj.y - minY - rangeY/2) * scale}px)`,
                  width: scale * (obj.width || 1) * (obj.scale || 1),
                  height: scale * (obj.height || 1) * (obj.scale || 1),
                  backgroundColor: obj.type === ObjectType.SPIKE ? 'transparent' : objColor,
                  opacity: obj.alpha ?? 1,
                  transform: `rotate(${obj.rotation || 0}deg)`,
                  borderRadius: obj.type.startsWith('ORB') ? '50%' : '2px',
                  zIndex: obj.zOrder || 0
                }}
              >
                 {obj.type === ObjectType.SPIKE && (
                   <div 
                    className="w-full h-full" 
                    style={{ 
                      clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', 
                      backgroundColor: objColor 
                    }} 
                   />
                 )}
                 {obj.type === ObjectType.SAW && (
                   <div className="w-full h-full rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white/40" />
                   </div>
                 )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-[#050508] flex flex-col p-6 sm:p-10 overflow-hidden relative font-['Orbitron']">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1)_0%,transparent_70%)] animate-pulse" />
      </div>

      <div className="w-full max-w-6xl mx-auto flex flex-col h-full z-10">
        <div className="flex items-center justify-between mb-8 shrink-0">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-4 bg-zinc-900 border border-white/10 rounded-2xl text-white hover:bg-zinc-800 active:scale-95 transition-all shadow-xl group">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover:-translate-x-1 transition-transform"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div>
              <h2 className="text-4xl font-black italic text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">OBJECT <span className="text-white">WORKSHOP</span></h2>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] mt-1">Acquire community-engineered assets</p>
            </div>
          </div>
          <div className="hidden md:flex gap-4">
             <div className="px-6 py-2 bg-black/40 rounded-full border border-white/5">
                <span className="text-[10px] font-black text-zinc-500 uppercase">Available Assets: {WORKSHOP_ITEMS.length}</span>
             </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8 shrink-0">
          <div className="relative flex-1">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input 
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search assets..." 
              className="w-full bg-zinc-900/60 border-2 border-white/5 rounded-2xl px-12 py-4 text-white font-black uppercase tracking-widest focus:border-emerald-500/50 outline-none transition-all placeholder:text-zinc-700" 
            />
          </div>
          <div className="flex gap-1 bg-zinc-900/50 p-1 rounded-2xl border border-white/5 overflow-x-auto no-scrollbar">
            {(['ALL', 'STRUCTURES', 'DECORATION', 'ART', 'TRIGGERS'] as const).map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border whitespace-nowrap ${activeCategory === cat ? 'bg-emerald-500 border-emerald-400 text-black shadow-lg shadow-emerald-500/20' : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-300'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 no-scrollbar pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-zinc-900/50 border border-white/10 rounded-[2.5rem] p-6 flex flex-col gap-6 hover:bg-zinc-900 transition-all group">
                {renderPreview(item.objects)}
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-black text-white uppercase italic tracking-tight">{item.name}</h3>
                    <span className="text-[8px] font-black px-2 py-1 bg-white/5 text-zinc-500 rounded uppercase tracking-widest border border-white/5">{item.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-emerald-500 uppercase">By {item.creator}</span>
                    <div className="h-1 w-1 rounded-full bg-zinc-700" />
                    <span className="text-[10px] font-bold text-zinc-500 uppercase">{item.downloads.toLocaleString()} ⬇</span>
                  </div>
                </div>

                <button 
                  onClick={() => onImport({ id: 'import-' + item.id + '-' + Date.now(), name: item.name, objects: item.objects })}
                  className="w-full py-4 bg-emerald-600 text-white font-black rounded-2xl uppercase tracking-[0.2em] text-xs hover:bg-emerald-500 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-3"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                  Import Asset
                </button>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 opacity-20 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-2xl font-black uppercase tracking-widest">No assets found</p>
              <p className="text-[10px] font-bold uppercase mt-2">Try a different category or search term</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ObjectWorkshopView;
