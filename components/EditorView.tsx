import React, { useState, useRef } from 'react';
import { LevelData, GameObject, ObjectType, AppSettings } from '../types';
import { TILE_SIZE, COLORS, TRANSLATIONS } from '../constants';

interface EditorViewProps {
  level: LevelData;
  settings: AppSettings;
  onSave: (level: LevelData) => void;
  onExit: () => void;
  onTest: (level: LevelData) => void;
  onPublish: (level: LevelData) => void;
}

const EditorView: React.FC<EditorViewProps> = ({ level, settings, onSave, onExit, onTest, onPublish }) => {
  const [objects, setObjects] = useState<GameObject[]>(level.objects);
  const [selectedType, setSelectedType] = useState<ObjectType>(ObjectType.BLOCK);
  const [cameraX, setCameraX] = useState(0);
  const [tool, setTool] = useState<'BUILD' | 'DELETE'>('BUILD');
  const [saveStatus, setSaveStatus] = useState<'IDLE' | 'SAVING' | 'DONE'>('IDLE');
  const containerRef = useRef<HTMLDivElement>(null);

  const T = TRANSLATIONS[settings.language] || TRANSLATIONS.EN;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left + cameraX) / TILE_SIZE);
    const y = Math.floor((e.clientY - rect.top) / TILE_SIZE);

    if (tool === 'BUILD') {
      if (objects.some(o => o.x === x && o.y === y)) return;
      const newObj: GameObject = { id: Math.random().toString(36).substr(2, 9), type: selectedType, x, y };
      setObjects(prev => [...prev, newObj]);
    } else {
      setObjects(prev => prev.filter(o => o.x !== x || o.y !== y));
    }
  };

  const handleEditorSave = () => {
    setSaveStatus('SAVING');
    onSave({...level, objects}); // This now triggers App.tsx broadcastToNetwork
    
    setTimeout(() => {
        setSaveStatus('DONE');
        setTimeout(() => setSaveStatus('IDLE'), 2000);
    }, 1200);
  };

  const handleScroll = (e: React.WheelEvent) => {
    setCameraX(prev => Math.max(0, prev + e.deltaY));
  };

  const CATEGORIES = {
    [T.editor_blocks]: [ObjectType.BLOCK, ObjectType.D_BLOCK, ObjectType.SLAB],
    [T.editor_hazards]: [ObjectType.SPIKE, ObjectType.SAW, ObjectType.SPIKE_SMALL],
    [T.editor_portals]: [ObjectType.PORTAL_CUBE, ObjectType.PORTAL_SHIP, ObjectType.PORTAL_BALL],
  };

  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 text-white select-none font-['Orbitron']">
      <div className="h-20 border-b border-white/10 flex items-center justify-between px-6 bg-zinc-900 shrink-0">
        <div className="flex gap-4 items-center">
           <button onClick={onExit} className="px-4 py-2 bg-zinc-800 rounded-lg text-[10px] font-black uppercase transition-colors hover:bg-zinc-700">{T.editor_exit}</button>
           <div className="flex bg-black/40 p-1 rounded-xl">
             <button onClick={() => setTool('BUILD')} className={`px-4 py-1 rounded-lg text-[10px] font-black uppercase transition-all ${tool === 'BUILD' ? 'bg-cyan-500 text-black' : 'text-zinc-500 hover:text-zinc-300'}`}>{T.editor_build}</button>
             <button onClick={() => setTool('DELETE')} className={`px-4 py-1 rounded-lg text-[10px] font-black uppercase transition-all ${tool === 'DELETE' ? 'bg-red-500 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>{T.editor_delete}</button>
           </div>
        </div>

        <div className="flex flex-col items-center">
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
               {T.editor_objects}: <span className="text-white">{objects.length}</span>
               {saveStatus === 'SAVING' && <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />}
            </div>
            {saveStatus === 'DONE' && <span className="text-[7px] font-black text-emerald-500 uppercase animate-pulse mt-1">IP RELAY SYNCED</span>}
        </div>

        <div className="flex gap-3">
          <button onClick={() => onTest({...level, objects})} className="px-6 py-2 bg-zinc-800 rounded-lg text-[10px] font-black uppercase transition-colors hover:bg-zinc-700">{T.editor_test}</button>
          
          <button 
            onClick={handleEditorSave} 
            disabled={saveStatus === 'SAVING'}
            className={`px-8 py-2 rounded-lg text-[10px] font-black uppercase transition-all border-2 ${saveStatus === 'DONE' ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-zinc-800 border-white/5 hover:border-cyan-500 hover:bg-zinc-700'}`}
          >
            {saveStatus === 'SAVING' ? 'TRANSMITTING...' : saveStatus === 'DONE' ? 'LOCAL & CLOUD SAVED' : T.editor_save}
          </button>

          <button onClick={() => onPublish({...level, objects})} className="px-6 py-2 bg-emerald-600 rounded-lg text-[10px] font-black uppercase text-black transition-all hover:bg-emerald-500 shadow-lg active:scale-95">
             Publish
          </button>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 relative overflow-hidden bg-[#050510] cursor-crosshair"
        onPointerDown={handlePointerDown}
        onWheel={handleScroll}
      >
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`, backgroundSize: `${TILE_SIZE}px ${TILE_SIZE}px`, transform: `translateX(${-cameraX}px)` }} />
        
        {objects.map(obj => (
          <div 
            key={obj.id}
            className="absolute"
            style={{ 
              left: obj.x * TILE_SIZE - cameraX, 
              top: obj.y * TILE_SIZE, 
              width: TILE_SIZE, 
              height: TILE_SIZE, 
              backgroundColor: (COLORS as any)[obj.type] || '#fff',
              clipPath: obj.type === ObjectType.SPIKE ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          />
        ))}

        <div className="absolute bottom-0 left-0 w-full h-1 bg-cyan-500/20 shadow-[0_-5px_15px_cyan]" />
      </div>

      <div className="h-48 bg-zinc-900 border-t border-white/10 p-6 shrink-0 overflow-x-auto no-scrollbar">
         <div className="flex gap-6">
            {Object.entries(CATEGORIES).map(([name, types]) => (
              <div key={name} className="flex flex-col gap-2">
                 <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-white/5 pb-1">{name}</span>
                 <div className="flex gap-2">
                    {types.map(t => (
                      <button 
                        key={t}
                        onClick={() => setSelectedType(t)}
                        className={`w-14 h-14 rounded-xl border-2 transition-all flex items-center justify-center ${selectedType === t ? 'border-cyan-400 bg-cyan-400/10 scale-110 shadow-lg' : 'border-white/5 bg-black/40 hover:border-white/20'}`}
                      >
                         <div className="w-8 h-8 rounded" style={{ backgroundColor: (COLORS as any)[t], clipPath: t === ObjectType.SPIKE ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none' }} />
                      </button>
                    ))}
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default EditorView;