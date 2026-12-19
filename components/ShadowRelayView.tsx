import React, { useState, useEffect } from 'react';
import { AppSettings } from '../types';

interface ShadowRelayViewProps {
    settings: AppSettings;
    onBack: () => void;
}

const ShadowRelayView: React.FC<ShadowRelayViewProps> = ({ settings, onBack }) => {
    const [glitch, setGlitch] = useState(false);
    const [packets, setPackets] = useState<{id: number, data: string}[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
            
            setPackets(prev => [
                { id: Date.now(), data: `OVERRIDE_PACKET_${Math.random().toString(16).substr(2, 8).toUpperCase()} - BYPASSING_MODERATION` },
                ...prev
            ].slice(0, 15));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`w-full h-full bg-black flex flex-col p-6 font-['Orbitron'] text-red-600 overflow-hidden relative transition-all duration-75 ${glitch ? 'invert scale-[1.01]' : ''}`}>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-red-950/20 to-transparent pointer-events-none" />

            <div className="flex justify-between items-center mb-12 z-10">
                <div className="flex items-center gap-6">
                    <button onClick={onBack} className="p-4 bg-red-950/20 border border-red-500/30 rounded-2xl hover:bg-red-900 transition-all active:scale-95 text-red-500">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>
                    <div>
                        <h2 className="text-3xl lg:text-5xl font-black italic tracking-tighter text-red-600 animate-pulse">SHADOW <span className="text-white">RELAY</span></h2>
                        <p className="text-[10px] font-black text-red-900 uppercase tracking-[0.4em]">Unauthorized Sub-Terminal Node</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 px-6 py-2 bg-red-600 text-black font-black text-xs rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                    ALARM ACTIVE
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 overflow-hidden z-10">
                <div className="bg-black/60 border-2 border-red-600/20 p-8 rounded-[2.5rem] flex flex-col gap-6">
                    <h3 className="text-xs font-black uppercase tracking-widest text-red-400">Raw Packet Stream</h3>
                    <div className="flex-1 font-mono text-[10px] space-y-1 overflow-y-auto no-scrollbar">
                        {packets.map(p => (
                            <div key={p.id} className="animate-in slide-in-from-right-2 fade-in duration-300">
                                <span className="text-red-900 font-bold mr-2">{'>>>'}</span>
                                {p.data}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-red-600/5 border border-red-600/20 p-8 rounded-[2.5rem] flex flex-col items-center text-center gap-6">
                        <div className="text-6xl animate-bounce">💀</div>
                        <h4 className="text-xl font-black uppercase italic text-white">Ghost Archive</h4>
                        <p className="text-[9px] font-bold text-red-900 uppercase tracking-widest leading-relaxed">
                            Accessing forbidden level metadata. These nodes are not mirrored to the stable branch.
                        </p>
                        <button className="w-full py-4 bg-red-600 text-black font-black rounded-xl uppercase text-[10px] tracking-widest hover:brightness-125 transition-all">DECRYPT ARCHIVE</button>
                    </div>

                    <div className="bg-zinc-950 border border-white/5 p-8 rounded-[2.5rem] flex-1">
                         <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] font-black text-red-900 uppercase">System Integrity</span>
                            <span className="text-xs font-black text-red-600">CRITICAL</span>
                         </div>
                         <div className="h-1.5 w-full bg-red-950 rounded-full overflow-hidden">
                            <div className="h-full bg-red-600 animate-pulse" style={{ width: '85%' }} />
                         </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-black text-red-900 uppercase tracking-[1em] whitespace-nowrap animate-pulse">
                GEODASH_CORE_EXPLOIT_ACTIVE_V2.3
            </div>
        </div>
    );
};

export default ShadowRelayView;