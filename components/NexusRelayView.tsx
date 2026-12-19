import React, { useState, useEffect } from 'react';
import { AppSettings } from '../types';

interface NexusRelayViewProps {
    settings: AppSettings;
    onBack: () => void;
}

const NexusRelayView: React.FC<NexusRelayViewProps> = ({ settings, onBack }) => {
    const [metrics, setMetrics] = useState({
        syncedNerve: 100,
        activeCores: 12,
        integrity: 99.98
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setMetrics(prev => ({
                ...prev,
                integrity: Math.min(100, prev.integrity + (Math.random() - 0.5) * 0.01)
            }));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-full bg-[#f8f9fa] flex flex-col p-6 sm:p-10 font-['Orbitron'] text-zinc-900 overflow-hidden relative">
            {/* High-End Background FX */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.05)_0%,transparent_80%)]" />
                <div className="w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')]" />
                {/* Floating Geometric Shapes */}
                <div className="absolute top-20 right-40 w-96 h-96 border border-cyan-500/10 rounded-full animate-spin-slow" />
                <div className="absolute bottom-20 left-40 w-64 h-64 border border-amber-500/10 rounded-full animate-spin-slow-reverse" />
            </div>

            <div className="w-full max-w-7xl mx-auto flex flex-col h-full z-10 animate-in fade-in duration-1000">
                <div className="flex justify-between items-center mb-16 shrink-0">
                    <div className="flex items-center gap-8">
                        <button onClick={onBack} className="p-4 bg-white border border-zinc-200 rounded-2xl text-zinc-400 hover:text-cyan-500 hover:border-cyan-500 transition-all active:scale-95 shadow-xl">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
                        </button>
                        <div>
                            <h2 className="text-4xl lg:text-7xl font-black italic tracking-tighter text-zinc-900 leading-none">NEXUS <span className="text-cyan-500">RELAY</span></h2>
                            <p className="text-[10px] font-black text-cyan-600/60 uppercase tracking-[0.6em] mt-2">Elite-Tier Architecture Node</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-white px-8 py-4 rounded-[2rem] border border-zinc-100 shadow-2xl">
                        <div className="text-right">
                           <div className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">System Integrity</div>
                           <div className="text-xl font-black text-cyan-500">{metrics.integrity.toFixed(2)}%</div>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-500">
                           <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 overflow-hidden">
                    <div className="lg:col-span-4 space-y-8 overflow-y-auto no-scrollbar pb-10">
                        <div className="bg-white border border-zinc-100 p-8 rounded-[3rem] shadow-xl">
                           <h3 className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em] mb-8 border-b border-zinc-50 pb-2">Core Processor Stats</h3>
                           <div className="space-y-6">
                              {[
                                { label: 'Neural Linkage', val: 'ACTIVE', color: 'text-emerald-500' },
                                { label: 'Packet Throughput', val: '4.2 TB/s', color: 'text-zinc-900' },
                                { label: 'Redundancy Layer', val: 'STABLE', color: 'text-cyan-500' },
                                { label: 'Admin Override', val: 'GRANTED', color: 'text-amber-500' },
                              ].map((stat, i) => (
                                <div key={i} className="flex justify-between items-center">
                                   <span className="text-[9px] font-bold text-zinc-500 uppercase">{stat.label}</span>
                                   <span className={`text-xs font-black ${stat.color}`}>{stat.val}</span>
                                </div>
                              ))}
                           </div>
                        </div>

                        <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-1 rounded-[3rem] shadow-2xl">
                           <div className="bg-white rounded-[2.8rem] p-8 flex flex-col items-center text-center gap-4">
                              <div className="text-4xl">💎</div>
                              <h4 className="text-xl font-black uppercase text-zinc-900">Elite Manifest</h4>
                              <p className="text-[9px] font-bold text-zinc-400 leading-relaxed uppercase">Nexus Relay handles high-precision data streams and global leaderboard validation.</p>
                              <button className="w-full py-4 bg-zinc-900 text-white font-black rounded-2xl uppercase text-[10px] tracking-widest hover:bg-cyan-500 transition-all active:scale-95">Verify Account</button>
                           </div>
                        </div>
                    </div>

                    <div className="lg:col-span-8 flex flex-col gap-8 overflow-hidden">
                        <div className="bg-white border border-zinc-100 rounded-[3rem] p-10 flex-1 shadow-2xl relative group overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-amber-200 to-cyan-400" />
                            <h4 className="text-xs font-black text-zinc-300 uppercase tracking-widest mb-6">Real-Time Mesh Visualizer</h4>
                            <div className="h-full flex items-center justify-center">
                                <div className="relative w-full h-full border border-dashed border-zinc-100 rounded-2xl overflow-hidden bg-zinc-50/30 flex items-center justify-center">
                                    <div className="w-20 h-20 bg-cyan-500 rounded-full blur-[60px] animate-pulse opacity-20" />
                                    <div className="flex gap-4">
                                        {[60, 40, 90, 70, 55, 80, 100, 65, 45, 75].map((h, i) => (
                                            <div key={i} className="w-4 bg-zinc-200 rounded-t-sm transition-all duration-1000" style={{ height: `${h * 2}px` }} />
                                        ))}
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-[10px] font-black text-cyan-600/30 uppercase tracking-[1em] animate-pulse">OPTIMIZING MESH</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8 shrink-0">
                            <div className="bg-white border border-zinc-100 p-8 rounded-[3rem] shadow-xl flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 text-2xl">🏆</div>
                                <div>
                                    <div className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Node Status</div>
                                    <div className="text-xl font-black text-zinc-900 uppercase italic">Pioneer Branch</div>
                                </div>
                            </div>
                            <div className="bg-white border border-zinc-100 p-8 rounded-[3rem] shadow-xl flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-500 text-2xl">📡</div>
                                <div>
                                    <div className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Traffic Link</div>
                                    <div className="text-xl font-black text-zinc-900 uppercase italic">Secured Stream</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all cursor-default">
                <span className="text-[8px] font-black uppercase tracking-[0.5em]">GEODASH_NEXUS_v2.3</span>
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                <span className="text-[8px] font-black uppercase tracking-[0.5em]">CERTIFIED_ARCHITECTURE</span>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes spin-slow-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
                .animate-spin-slow { animation: spin-slow 20s linear infinite; }
                .animate-spin-slow-reverse { animation: spin-slow-reverse 25s linear infinite; }
            `}} />
        </div>
    );
};

export default NexusRelayView;