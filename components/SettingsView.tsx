
import React, { useState, useRef } from 'react';
import { AppSettings, TexturePack, Language, CustomTexturePack } from '../types';
import { TRANSLATIONS } from '../constants';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdate: (settings: AppSettings) => void;
  onBack: () => void;
  onVault: () => void;
}

const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'EN', label: 'English' },
  { id: 'PT', label: 'Português' },
  { id: 'ES', label: 'Español' },
  { id: 'FR', label: 'Français' },
];

const TEXTURE_PACKS: TexturePack[] = ['STANDARD', 'NEON', 'FLAT', 'VECTOR', 'GOLDEN', 'GLITCH', 'DARK', 'CUSTOM'];

const SettingsView: React.FC<SettingsViewProps> = ({ settings, onUpdate, onBack, onVault }) => {
  const [activeTab, setActiveTab] = useState<'GENERAL' | 'GRAPHICS' | 'EXPERIMENTAL'>('GENERAL');
  const textureInputRef = useRef<HTMLInputElement>(null);
  const T = TRANSLATIONS[settings.language] || TRANSLATIONS.EN;

  const updateField = (field: keyof AppSettings, value: any) => {
    onUpdate({ ...settings, [field]: value });
  };

  const handleTextureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const newPack: CustomTexturePack = {
        id: 'pack-' + Date.now(),
        name: `Pack #${(settings.customTexturePacks?.length || 0) + 1}`,
        url: dataUrl
      };
      
      const newPacks = [...(settings.customTexturePacks || []), newPack];
      
      onUpdate({
        ...settings,
        texturePack: 'CUSTOM',
        customTextureUrl: dataUrl,
        activeCustomTextureId: newPack.id,
        customTexturePacks: newPacks
      });
    };
    reader.readAsDataURL(file);
    if (textureInputRef.current) textureInputRef.current.value = "";
  };

  const selectCustomPack = (pack: CustomTexturePack) => {
    onUpdate({
      ...settings,
      texturePack: 'CUSTOM',
      customTextureUrl: pack.url,
      activeCustomTextureId: pack.id
    });
  };

  const deleteCustomPack = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newPacks = (settings.customTexturePacks || []).filter(p => p.id !== id);
    const updates: Partial<AppSettings> = { customTexturePacks: newPacks };
    
    if (settings.activeCustomTextureId === id) {
        updates.activeCustomTextureId = undefined;
        updates.customTextureUrl = undefined;
        updates.texturePack = 'STANDARD';
    }
    
    onUpdate({ ...settings, ...updates });
  };

  return (
    <div className="w-full h-full flex flex-col items-center p-4 sm:p-8 bg-zinc-950 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-4xl space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center bg-zinc-900/50 p-6 rounded-[2rem] border border-white/10">
          <button onClick={onBack} className="p-3 bg-zinc-800 rounded-2xl border border-white/10 text-white hover:bg-zinc-700 transition-colors">
            <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor"><path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>
          </button>
          <h2 className="text-2xl font-black text-white uppercase">{T.settings}</h2>
          <div className="flex gap-1 bg-black/40 p-1 rounded-2xl">
            {(['GENERAL', 'GRAPHICS', 'EXPERIMENTAL'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-xl text-[8px] font-black uppercase transition-all ${activeTab === tab ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}>{tab}</button>
            ))}
          </div>
        </div>

        <div className="bg-zinc-900/40 p-8 rounded-[2.5rem] border border-white/10">
          {activeTab === 'GENERAL' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">{T.language}</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.id}
                      onClick={() => updateField('language', lang.id)}
                      className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase transition-all border-2 ${settings.language === lang.id ? 'bg-cyan-500 border-white text-black shadow-lg' : 'bg-black/40 border-white/5 text-zinc-500 hover:bg-zinc-800'}`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <button onClick={() => updateField('orbGuideEnabled', !settings.orbGuideEnabled)} className={`p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${settings.orbGuideEnabled ? 'bg-emerald-500 border-white text-black shadow-lg' : 'bg-black/30 border-white/5 text-zinc-600 hover:border-white/10'}`}>
                    <span className="text-[10px] font-black uppercase tracking-widest">Enable Orb Guide</span>
                    <div className={`w-4 h-4 rounded-full ${settings.orbGuideEnabled ? 'bg-black' : 'bg-zinc-800'}`} />
                 </button>
                 <button onClick={() => updateField('portalGuideEnabled', !settings.portalGuideEnabled)} className={`p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${settings.portalGuideEnabled ? 'bg-emerald-500 border-white text-black shadow-lg' : 'bg-black/30 border-white/5 text-zinc-600 hover:border-white/10'}`}>
                    <span className="text-[10px] font-black uppercase tracking-widest">Enable Portal Guide</span>
                    <div className={`w-4 h-4 rounded-full ${settings.portalGuideEnabled ? 'bg-black' : 'bg-zinc-800'}`} />
                 </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Music Volume ({settings.musicVolume}%)</label>
                    <input type="range" value={settings.musicVolume} onChange={e => updateField('musicVolume', parseInt(e.target.value))} className="w-full accent-cyan-500 h-2 bg-black rounded-lg appearance-none cursor-pointer" />
                 </div>
                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">SFX Volume ({settings.sfxVolume}%)</label>
                    <input type="range" value={settings.sfxVolume} onChange={e => updateField('sfxVolume', parseInt(e.target.value))} className="w-full accent-cyan-500 h-2 bg-black rounded-lg appearance-none cursor-pointer" />
                 </div>
              </div>

              <div className="pt-4 flex justify-center">
                 <button onClick={onVault} className="px-10 py-4 bg-purple-600/20 border-2 border-purple-500/30 text-purple-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-purple-600 hover:text-white transition-all shadow-lg active:scale-95">Open The Vault</button>
              </div>
            </div>
          )}

          {activeTab === 'GRAPHICS' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">{T.texturePack}</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TEXTURE_PACKS.map(tp => (
                    <button
                      key={tp}
                      onClick={() => updateField('texturePack', tp)}
                      className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase transition-all border-2 ${settings.texturePack === tp ? 'bg-cyan-500 border-white text-black shadow-lg' : 'bg-black/40 border-white/5 text-zinc-500 hover:bg-zinc-800'}`}
                    >
                      {tp}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Texture Library</label>
                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <button 
                      onClick={() => textureInputRef.current?.click()}
                      disabled={(settings.customTexturePacks?.length || 0) >= 10}
                      className="aspect-square bg-black/40 border-2 border-dashed border-white/10 rounded-[2rem] flex flex-col items-center justify-center gap-2 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                       <span className="text-3xl text-emerald-500 group-hover:scale-125 transition-transform">+</span>
                       <span className="text-[8px] font-black text-zinc-500 uppercase">Upload Pack</span>
                    </button>

                    <input 
                      type="file" 
                      ref={textureInputRef} 
                      className="hidden" 
                      accept="image/png, image/jpeg" 
                      onChange={handleTextureUpload} 
                    />

                    {(settings.customTexturePacks || []).map(pack => {
                      const isActive = settings.activeCustomTextureId === pack.id && settings.texturePack === 'CUSTOM';
                      return (
                        <div 
                          key={pack.id} 
                          onClick={() => selectCustomPack(pack)}
                          className={`aspect-square relative rounded-[2rem] border-2 transition-all cursor-pointer group overflow-hidden ${isActive ? 'border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'border-white/5 bg-zinc-900/60 hover:border-white/20'}`}
                        >
                           <img src={pack.url} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt={pack.name} />
                           
                           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                           
                           <div className="absolute bottom-3 left-0 w-full px-4 flex justify-between items-center z-10">
                              <span className={`text-[7px] font-black uppercase tracking-widest ${isActive ? 'text-cyan-400' : 'text-white'}`}>{pack.name}</span>
                              <button 
                                onClick={(e) => deleteCustomPack(e, pack.id)}
                                className="p-1.5 bg-red-600/20 text-red-500 rounded-lg hover:bg-red-600 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                              >
                                 <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                              </button>
                           </div>

                           {isActive && (
                              <div className="absolute top-2 right-2 w-4 h-4 bg-cyan-500 rounded-full flex items-center justify-center border-2 border-zinc-950">
                                 <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4"><path d="M20 6L9 17l-5-5"/></svg>
                              </div>
                           )}
                        </div>
                      );
                    })}
                 </div>
                 {(settings.customTexturePacks?.length || 0) >= 10 && (
                   <p className="text-[7px] text-red-500 font-black uppercase tracking-widest text-center mt-2">Library storage limit reached (10/10)</p>
                 )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="bg-black/30 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-black text-zinc-400 uppercase">Primary Color</span>
                    <input type="color" value={settings.playerColor} onChange={e => updateField('playerColor', e.target.value)} className="w-10 h-10 rounded-lg bg-transparent border-none cursor-pointer" />
                 </div>
                 <div className="bg-black/30 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-black text-zinc-400 uppercase">Secondary Color</span>
                    <input type="color" value={settings.playerColorSecondary} onChange={e => updateField('playerColorSecondary', e.target.value)} className="w-10 h-10 rounded-lg bg-transparent border-none cursor-pointer" />
                 </div>
                 <button onClick={() => updateField('showFPS', !settings.showFPS)} className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${settings.showFPS ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-black/30 border-white/5 text-zinc-600'}`}>
                    <span className="text-[10px] font-black uppercase">Show FPS Counter</span>
                    <div className={`w-4 h-4 rounded-full ${settings.showFPS ? 'bg-emerald-500 shadow-[0_0_8px_emerald]' : 'bg-zinc-800'}`} />
                 </button>
                 <button onClick={() => updateField('particlesEnabled', !settings.particlesEnabled)} className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${settings.particlesEnabled ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-black/30 border-white/5 text-zinc-600'}`}>
                    <span className="text-[10px] font-black uppercase">Particles Enabled</span>
                    <div className={`w-4 h-4 rounded-full ${settings.particlesEnabled ? 'bg-emerald-500 shadow-[0_0_8px_emerald]' : 'bg-zinc-800'}`} />
                 </button>
              </div>
            </div>
          )}

          {activeTab === 'EXPERIMENTAL' && (
            <div className="space-y-6">
               <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl mb-4">
                  <p className="text-[8px] font-black text-red-400 uppercase tracking-widest leading-relaxed">
                    Warning: Experimental features can break game balance. Using these tools in online modes may result in automatic level de-listing.
                  </p>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Noclip Mode', key: 'noclip' },
                    { label: 'Infinite Jump', key: 'infiniteJump' },
                    { label: 'Show Hitboxes', key: 'showHitboxes' },
                    { label: 'Force Platformer', key: 'forcePlatformer' },
                    { label: 'Map Bypass', key: 'theMapBypass' },
                    { label: 'Tower Bypass', key: 'theTowerBypass' },
                    { label: 'Vault Hack', key: 'vaultMinigameBypass' },
                    { label: 'Achievements Bypass', key: 'achievementsBypass' },
                    { label: 'Shop Bypass', key: 'shopBypass' }
                  ].map(item => (
                    <button 
                      key={item.key}
                      onClick={() => updateField(item.key as any, !settings[item.key as keyof AppSettings])}
                      className={`p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${settings[item.key as keyof AppSettings] ? 'bg-purple-600 border-purple-400 text-white shadow-lg' : 'bg-black/30 border-white/5 text-zinc-600 hover:border-white/10'}`}
                    >
                       <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                       <div className={`w-4 h-4 rounded-full ${settings[item.key as keyof AppSettings] ? 'bg-white shadow-[0_0_10px_white]' : 'bg-zinc-800'}`} />
                    </button>
                  ))}
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
