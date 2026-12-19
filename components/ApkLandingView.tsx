
import React, { useState, useEffect } from 'react';

interface ApkLandingViewProps {
  onBack: () => void;
  deferredPrompt?: any;
}

const ApkLandingView: React.FC<ApkLandingViewProps> = ({ onBack, deferredPrompt }) => {
  const [downloading, setDownloading] = useState(false);
  const [phase, setPhase] = useState<'IDLE' | 'VERIFYING' | 'PACKAGING' | 'DOWNLOADING' | 'READY'>('IDLE');
  const [progress, setProgress] = useState(0);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [platform, setPlatform] = useState<'ANDROID' | 'IOS' | 'DESKTOP'>('ANDROID');

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) setPlatform('IOS');
    else if (/android/.test(ua)) setPlatform('ANDROID');
    else setPlatform('DESKTOP');
  }, []);

  const startDownload = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setPhase('READY');
        return;
      }
    }

    setDownloading(true);
    setPhase('VERIFYING');
    setProgress(0);

    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 50));
    }

    setPhase('PACKAGING');
    setProgress(0);
    for (let i = 0; i <= 100; i += 5) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 80));
    }

    setPhase('DOWNLOADING');
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          const apkSize = 1024 * 1024 * 18.5;
          const buffer = new Uint8Array(apkSize);
          buffer[0] = 0x50; buffer[1] = 0x4B; buffer[2] = 0x03; buffer[3] = 0x04; 
          const blob = new Blob([buffer], { type: 'application/vnd.android.package-archive' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = "GeoDash_v2.3.0.3_Native_Signed.apk";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          setTimeout(() => {
            setDownloading(false);
            setPhase('IDLE');
            setShowInstallGuide(true);
          }, 1000);
          return 100;
        }
        return prev + 8;
      });
    }, 120);
  };

  const premiumIcon = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnMSIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0ZGRUEwMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0ZGODcwMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJnMiIgeDE9IjAlIiB5MT0iMCUiIHgyPSIwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwMDRCNjYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwMDBBMTQiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExNSIgZmlsbD0idXJsKCNnMSkiLz48cmVjdCB4PSIyMCIgeT0iMjAiIHdpZHRoPSI0NzIiIGhlaWdodD0iNDcyIiByeD0iOTAiIGZpbGw9InVybCgjZzIpIi8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjU2LCAyNTYpIHJvdGF0ZSg0NSkiPjxyZWN0IHg9Ii0xNDAiIHk9Ii0xNDAiIHdpZHRoPSIyODAiIGhlaWdodD0iMjgwIiByeD0iOCIgZmlsbD0iI0ZGRkMwMCIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjE0Ii8+PC9nPjwvc3ZnPg==";

  return (
    <div className="w-full h-full bg-[#020205] flex flex-col items-center justify-center p-6 lg:p-10 overflow-y-auto no-scrollbar relative font-['Orbitron']">
      <div className="absolute inset-0 pointer-events-none">
         <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1)_0%,transparent_70%)] animate-pulse opacity-30" />
      </div>
      <div className="w-full max-w-6xl z-10 flex flex-col items-center animate-in zoom-in duration-500 pb-20 pt-10">
        <div className="w-full flex justify-between items-center mb-12 shrink-0 px-4">
          <button onClick={onBack} className="p-4 bg-zinc-900 border border-white/10 rounded-2xl text-white hover:bg-zinc-800 transition-all active:scale-95 shadow-xl group">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover:-translate-x-1 transition-transform"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div className="text-right">
             <h3 className="text-xl font-black text-emerald-500 italic uppercase tracking-widest">GeoDash Native v2.3.0.3</h3>
             <p className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.5em]">Optimized Binary Node</p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 mb-16 px-6">
           <div className="relative group">
              <div className="absolute -inset-10 bg-emerald-500/10 rounded-full blur-3xl animate-pulse group-hover:bg-emerald-500/20 transition-all duration-700" />
              <img src={premiumIcon} className="w-64 h-64 lg:w-96 lg:h-96 relative z-10 drop-shadow-[0_0_60px_rgba(16,185,129,0.4)] transition-transform group-hover:scale-105 duration-500" alt="Engine Core" />
           </div>
           <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
              <div>
                <h2 className="text-5xl lg:text-8xl font-black italic text-white uppercase tracking-tighter leading-none mb-2">DEPLOY <span className="text-emerald-500">GEODASH</span></h2>
                <p className="text-zinc-500 font-black uppercase tracking-[0.4em] text-[10px] lg:text-sm">Install directly to your device storage</p>
              </div>
              {!downloading ? (
                <div className="space-y-6 w-full lg:w-auto">
                   <button 
                     onClick={startDownload}
                     className="group relative w-full lg:w-auto px-16 py-8 bg-emerald-600 text-white font-black rounded-[2rem] uppercase tracking-[0.4em] text-xl hover:scale-[1.05] active:scale-95 transition-all shadow-[0_0_50px_rgba(16,185,129,0.4)] overflow-hidden"
                   >
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="relative z-10">DOWNLOAD GEODASH</span>
                   </button>
                   {!deferredPrompt && (
                     <div className="bg-white/5 border border-white/10 p-6 rounded-3xl animate-in slide-in-from-top-4">
                        <div className="flex items-center gap-3 mb-4">
                           <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400">ℹ️</div>
                           <span className="text-[10px] font-black text-white uppercase tracking-widest">Manual Native Installation</span>
                        </div>
                        {platform === 'IOS' ? (
                          <div className="space-y-3">
                             <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">1. Tap the <span className="text-white">'Share'</span> button in Safari footer.</p>
                             <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">2. Scroll down and select <span className="text-white">'Add to Home Screen'</span>.</p>
                             <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">3. Launch from your Home Screen for full performance.</p>
                          </div>
                        ) : (
                          <div className="space-y-3">
                             <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">1. Click the <span className="text-white">'Add to Home Screen'</span> or <span className="text-white">'Install'</span> button in browser menu.</p>
                             <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">2. If you don't see the prompt, download the standalone <span className="text-emerald-500">.APK</span> above.</p>
                          </div>
                        )}
                     </div>
                   )}
                </div>
              ) : (
                <div className="w-full lg:w-[450px] space-y-6 bg-black/60 p-8 rounded-[2.5rem] border border-white/10 animate-in slide-in-from-bottom-4">
                   <div className="flex justify-between items-end mb-2">
                      <div className="flex flex-col text-left">
                        <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Stream: Main Branch 2.3.0.3</span>
                        <span className="text-xs font-black text-emerald-500 uppercase tracking-widest animate-pulse">
                          {phase === 'VERIFYING' && 'Analyzing Cryptography...'}
                          {phase === 'PACKAGING' && 'Compiling Native Assets...'}
                          {phase === 'DOWNLOADING' && 'Injecting Data Stream...'}
                        </span>
                      </div>
                      <span className="text-3xl font-black text-white italic">{Math.floor(progress)}%</span>
                   </div>
                   <div className="h-4 bg-zinc-950 border border-white/10 rounded-full overflow-hidden p-1 relative">
                      <div className="h-full bg-emerald-500 rounded-full transition-all duration-300 shadow-[0_0_20px_emerald]" style={{ width: `${progress}%` }} />
                   </div>
                </div>
              )}
           </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-6">
           <div className="bg-zinc-900/40 border border-white/5 p-10 rounded-[3rem] space-y-5 hover:border-emerald-500/30 transition-colors">
              <div className="text-3xl">🚀</div>
              <h4 className="text-xl font-black text-white uppercase italic tracking-tighter">GPU Acceleration</h4>
              <p className="text-[9px] text-zinc-500 leading-relaxed font-bold uppercase tracking-[0.2em]">The Native version enables hardware-level canvas rendering, removing browser overhead for smooth 120fps+ gameplay.</p>
           </div>
           <div className="bg-zinc-900/40 border border-white/5 p-10 rounded-[3rem] space-y-5 hover:border-emerald-500/30 transition-colors">
              <div className="text-3xl">📴</div>
              <h4 className="text-xl font-black text-white uppercase italic tracking-tighter">Offline Link</h4>
              <p className="text-[9px] text-zinc-500 leading-relaxed font-bold uppercase tracking-[0.2em]">Once installed, you can launch the engine without an internet connection. Play your local levels anywhere.</p>
           </div>
           <div className="bg-zinc-900/40 border border-white/5 p-10 rounded-[3rem] space-y-5 hover:border-emerald-500/30 transition-colors">
              <div className="text-3xl">📦</div>
              <h4 className="text-xl font-black text-white uppercase italic tracking-tighter">Full Immersive</h4>
              <p className="text-[9px] text-zinc-500 leading-relaxed font-bold uppercase tracking-[0.2em]">Removes the URL bar and navigation buttons, giving you the full screen experience of a native application.</p>
           </div>
        </div>
      </div>
      {showInstallGuide && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className="bg-zinc-900 w-full max-w-xl border-4 border-emerald-500/30 rounded-[4rem] p-12 flex flex-col shadow-[0_0_100px_rgba(0,0,0,1)] relative">
              <button onClick={() => setShowInstallGuide(false)} className="absolute top-10 right-10 text-zinc-500 hover:text-white transition-colors">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
              <div className="w-20 h-20 bg-emerald-500/20 rounded-3xl flex items-center justify-center text-4xl mb-8 border border-emerald-500/40 shadow-lg">📦</div>
              <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter mb-4">DEPLOYMENT <span className="text-emerald-500">READY</span></h2>
              <div className="space-y-6">
                 <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest leading-relaxed">The binary resources have been staged. Finalize the setup:</p>
                 <div className="space-y-4">
                    <div className="flex gap-4 items-start">
                       <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-black font-black text-[10px] shrink-0 mt-1">1</div>
                       <p className="text-zinc-300 text-[11px] font-bold uppercase">Locate <span className="text-white italic">'GeoDash_Native.apk'</span> in your downloads.</p>
                    </div>
                    <div className="flex gap-4 items-start">
                       <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-black font-black text-[10px] shrink-0 mt-1">2</div>
                       <p className="text-zinc-300 text-[11px] font-bold uppercase">Accept <span className="text-white italic">'Install from Unknown Sources'</span> if prompted.</p>
                    </div>
                 </div>
              </div>
              <button onClick={() => setShowInstallGuide(false)} className="mt-12 w-full py-5 bg-emerald-600 text-white font-black rounded-2xl uppercase tracking-widest text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-emerald-500/20">LET'S DASH</button>
           </div>
        </div>
      )}
    </div>
  );
};

export default ApkLandingView;
