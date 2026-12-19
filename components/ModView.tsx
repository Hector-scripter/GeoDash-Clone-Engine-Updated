
import React, { useState, useRef } from 'react';
import { AppSettings, NotificationType, CustomMod } from '../types';

interface ModViewProps {
  settings: AppSettings;
  onUpdate: (s: AppSettings) => void;
  onBack: () => void;
  onNotify: (type: NotificationType, title: string, message?: string) => void;
}

const BUILT_IN_MODS = [
  { id: 'rainbow', name: 'Rainbow Icon', desc: 'Cycles icon colors rapidly' },
  { id: 'ghost', name: 'Ghost Mode', desc: 'Display previous attempts as ghosts' },
  { id: 'music_hack', name: 'Pitch Shift', desc: 'Dynamic music pitch based on speed' },
  { id: 'infinite_trail', name: 'Infinite Trail', desc: 'Player trails never vanish' }
];

const ModView: React.FC<ModViewProps> = ({ settings, onUpdate, onBack, onNotify }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadMode, setUploadMode] = useState<'FILE' | 'MANUAL'>('FILE');
  
  // Manual creation states
  const [manualName, setManualName] = useState("");
  const [manualDesc, setManualDesc] = useState("");
  const [manualVer, setManualVer] = useState("1.0.0");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleMod = (id: string) => {
    const isEnabled = settings.activeMods.includes(id);
    const newMods = isEnabled 
      ? settings.activeMods.filter(m => m !== id)
      : [...settings.activeMods, id];
    
    onUpdate({ ...settings, activeMods: newMods });
    onNotify(isEnabled ? 'INFO' : 'SUCCESS', isEnabled ? 'Mod Disabled' : 'Mod Activated', id.toUpperCase());
  };

  const deleteCustomMod = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onUpdate({
      ...settings,
      customMods: settings.customMods.filter(m => m.id !== id),
      activeMods: settings.activeMods.filter(m => m !== id)
    });
    onNotify('INFO', 'MOD REMOVED', 'Custom modification deleted.');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (!json.name || !json.desc) throw new Error("Invalid Mod Format");

        const newMod: CustomMod = {
          id: 'custom-' + Date.now(),
          name: json.name.toUpperCase(),
          desc: json.desc,
          version: json.version || "1.0.0",
          isCustom: true
        };

        onUpdate({ ...settings, customMods: [...(settings.customMods || []), newMod] });
        onNotify('SUCCESS', 'MOD IMPORTED', newMod.name);
        setShowUploadModal(false);
      } catch (err) {
        onNotify('ERROR', 'IMPORT FAILED', 'Ensure file is a valid .json mod manifest.');
      }
    };
    reader.readAsText(file);
  };

  const handleManualCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName.trim() || !manualDesc.trim()) return;

    const newMod: CustomMod = {
      id: 'custom-' + Date.now(),
      name: manualName.trim().toUpperCase(),
      desc: manualDesc.trim(),
      version: manualVer.trim(),
      isCustom: true
    };

    onUpdate({ ...settings, customMods: [...(settings.customMods || []), newMod] });
    onNotify('SUCCESS', 'MOD CREATED', newMod.name);
    setShowUploadModal(false);
    // Reset
    setManualName(""); setManualDesc(""); setManualVer("1.0.0");
  };

  const allMods = [...BUILT_IN_MODS, ...(settings.customMods || [])];

  return (
    <div className="w-full h-full bg-[#050510] p-6 sm:p-10 flex flex-col items-center overflow-y-auto no-scrollbar">
      <div className="w-full max-w-5xl animate-in zoom-in duration-300">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-12">
           <div className="flex items-center gap-6">
              <button onClick={onBack} className="p-4 bg-zinc-900 border border-white/10 rounded-2xl text-white hover:bg-zinc-800 active:scale-95 transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <h2 className="text-4xl sm:text-5xl font-black italic text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">MOD CENTER</h2>
           </div>
           
           <button 
             onClick={() => setShowUploadModal(true)}
             className="px-8 py-3 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20 active:scale-95 flex items-center gap-3 group"
           >
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover:translate-y-[-2px] transition-transform"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
             Import Custom Mod
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {allMods.map(mod => {
            const active = settings.activeMods.includes(mod.id);
            const isCustom = (mod as any).isCustom;
            
            return (
              <button 
                key={mod.id}
                onClick={() => toggleMod(mod.id)}
                className={`p-6 sm:p-8 rounded-[2.5rem] border-2 text-left transition-all relative overflow-hidden group ${active ? 'bg-emerald-500 border-white shadow-lg' : isCustom ? 'bg-purple-900/10 border-purple-500/30 hover:border-emerald-500/50' : 'bg-zinc-900/60 border-white/5 hover:border-emerald-500/50'}`}
              >
                <div className="flex justify-between items-start mb-2">
                    <div className={`text-xl sm:text-2xl font-black uppercase italic ${active ? 'text-black' : 'text-white'}`}>{mod.name}</div>
                    {isCustom && (
                        <button 
                          onClick={(e) => deleteCustomMod(e, mod.id)}
                          className={`p-2 rounded-xl transition-all ${active ? 'bg-black/20 hover:bg-black/40 text-black' : 'bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white'}`}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                    )}
                </div>
                <div className={`text-xs font-bold leading-relaxed pr-10 ${active ? 'text-emerald-950' : 'text-zinc-500'}`}>{mod.desc}</div>
                
                <div className="mt-4 flex items-center gap-3">
                    <div className={`text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${active ? 'bg-black/20 text-black' : 'bg-white/5 text-zinc-700'}`}>
                        {isCustom ? 'User Mod' : 'Official'}
                    </div>
                    <div className={`text-[8px] font-black uppercase tracking-widest ${active ? 'text-emerald-900' : 'text-zinc-800'}`}>
                        v{(mod as any).version || '2.3.0'}
                    </div>
                </div>
              </button>
            );
          })}
        </div>
        
        <div className="mt-12 p-8 bg-black/40 rounded-[2rem] border border-white/5 text-center">
           <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest leading-relaxed">
             Modifications are stored locally. Using unverified custom mods may cause engine instability or performance drops. 
             Ranked leaderboards automatically disable custom mods during competitive play.
           </p>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className="bg-zinc-950 w-full max-w-lg border-2 border-white/10 rounded-[3rem] p-10 relative shadow-[0_0_100px_rgba(16,185,129,0.1)]">
              <button onClick={() => setShowUploadModal(false)} className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>

              <h3 className="text-3xl font-black italic text-white uppercase tracking-tighter mb-2">Import <span className="text-emerald-500">Mod</span></h3>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-8">Extend your engine capabilities</p>

              <div className="flex gap-1 bg-black p-1 rounded-2xl border border-white/5 mb-8">
                 <button onClick={() => setUploadMode('FILE')} className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${uploadMode === 'FILE' ? 'bg-emerald-500 text-black' : 'text-zinc-600 hover:text-zinc-300'}`}>File Import</button>
                 <button onClick={() => setUploadMode('MANUAL')} className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${uploadMode === 'MANUAL' ? 'bg-emerald-500 text-black' : 'text-zinc-600 hover:text-zinc-300'}`}>Manual Entry</button>
              </div>

              {uploadMode === 'FILE' ? (
                <div className="space-y-6">
                   <div 
                     onClick={() => fileInputRef.current?.click()}
                     className="border-2 border-dashed border-white/10 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center group hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all cursor-pointer"
                   >
                      <input type="file" ref={fileInputRef} className="hidden" accept=".json" onChange={handleFileUpload} />
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">📄</div>
                      <span className="text-sm font-black text-white uppercase">Drop mod manifest here</span>
                      <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest mt-2">Only .JSON files are supported</span>
                   </div>
                </div>
              ) : (
                <form onSubmit={handleManualCreate} className="space-y-6">
                   <div className="space-y-4">
                      <div className="space-y-1">
                         <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-1">Mod Name</label>
                         <input required maxLength={20} value={manualName} onChange={e => setManualName(e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-5 py-3 text-white font-black uppercase tracking-widest outline-none focus:border-emerald-500" placeholder="E.G. TURBO MODE" />
                      </div>
                      <div className="space-y-1">
                         <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-1">Version</label>
                         <input required value={manualVer} onChange={e => setManualVer(e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-5 py-3 text-white font-black outline-none focus:border-emerald-500" placeholder="1.0.0" />
                      </div>
                      <div className="space-y-1">
                         <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-1">Description</label>
                         <textarea required maxLength={100} value={manualDesc} onChange={e => setManualDesc(e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-5 py-3 text-zinc-300 text-xs h-24 resize-none outline-none focus:border-emerald-500" placeholder="What does this mod do?" />
                      </div>
                   </div>
                   <button type="submit" className="w-full py-4 bg-emerald-500 text-black font-black rounded-2xl uppercase tracking-[0.2em] text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-emerald-500/20">REGISTER MODULE</button>
                </form>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default ModView;
