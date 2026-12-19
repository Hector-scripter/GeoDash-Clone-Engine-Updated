import React, { useState, useEffect } from 'react';
import { AppSettings, CloudServerStats, LevelData } from '../types';
import { CLOUD_RELAY_EMAIL, CLOUD_STORAGE_TYPE } from '../constants';

interface CloudServerViewProps {
    settings: AppSettings;
    globalLevels: LevelData[];
    onBack: () => void;
    onShadowRelay: () => void;
    onNexusRelay: () => void;
}

const CloudServerView: React.FC<CloudServerViewProps> = ({ settings, globalLevels, onBack, onShadowRelay, onNexusRelay }) => {
    const [stats, setStats] = useState<CloudServerStats>({
        totalAccounts: 1582,
        totalLevels: globalLevels.length,
        serverLoad: 8,
        uptime: "100%",
        nodeStatus: 'STABLE'
    });

    const [logs, setLogs] = useState<string[]>([
        "INITIALIZING GLOBAL MESH...",
        "AUTHENTICATING DATA NODES...",
        "STABILIZING IP RELAY CHANNEL...",
        "SYSTEM_CHECK: 100% OPERATIONAL",
        "READY FOR BROADCAST"
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            const newLog = [
                `PING ${Math.floor(Math.random() * 30)}ms - NODE STABLE`,
                `DATA_PULL: Signature linked to ${settings.user.username}`,
                `SYNC_COMPLETE: Cloud manifest deployed`,
                `HANDSHAKE: Persistent Node verified via LocalStorage`
            ][Math.floor(Math.random() * 4)];
            
            setLogs(prev => [newLog, ...prev].slice(0, 12));
            setStats(prev => ({
                ...prev,
                serverLoad: Math.min(100, Math.max(2, prev.serverLoad + (Math.random() - 0.5) * 3))
            }));
        }, 4000);
        return () => clearInterval(interval);
    }, [settings.user.username]);

    return (
        <div className="w-full h-full bg-[#020205] flex flex-col p-6 font-['Orbitron'] text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(66,133,244,0.1)_0%,transparent_70%)] pointer-events-none" />
            
            <div className="flex justify-between items-center mb-8 z-10">
                <div className="flex items-center gap-6">
                    <button onClick={onBack} className="p-4 bg-zinc-900 border border-white/10 rounded-2xl hover:bg-zinc-800 transition-all active:scale-95 shadow-xl">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>
                    <div>
                        <h2 className="text-3xl font-black italic text-blue-500 uppercase tracking-tighter">CLOUD <span className="text-white">HUB</span></h2>
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em]">Integrated Network Management</p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button 
                        onDoubleClick={onNexusRelay}
                        className="bg-white/5 border border-cyan-500/30 px-6 py-3 rounded-2xl flex items-center gap-3 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all group"
                        title="Double Click for Elite Access"
                    >
                        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse group-hover:shadow-[0_0_10px_cyan]" />
                        <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">NEXUS LINK</span>
                    </button>

                    <button 
                        onDoubleClick={onShadowRelay}
                        className="bg-red-500/10 border border-red-500/30 px-6 py-3 rounded-2xl flex items-center gap-3 hover:bg-red-600/20 hover:border-red-500 transition-all group"
                        title="Double Click for Unauthorized Access"
                    >
                        <div className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                        <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">SHADOW RELAY</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden z-10">
                <div className="space-y-6">
                    <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl">
                        <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">Global Node Health</h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Repository', val: 'GEODASH_MASTER_MESH', color: 'text-white' },
                                { label: 'Protocol', val: 'V3_ENHANCED', color: 'text-blue-400' },
                                { label: 'Node IP', val: 'STABILIZED', color: 'text-emerald-400' },
                                { label: 'Handshake', val: 'VERIFIED', color: 'text-emerald-500' },
                            ].map((s, i) => (
                                <div key={i} className="flex justify-between items-end border-b border-white/5 pb-2">
                                    <span className="text-[9px] font-bold text-zinc-600 uppercase">{s.label}</span>
                                    <span className={`text-sm font-black ${s.color}`}>{s.val}</span>
                                </div>
                            ))}
                        </div>
                        
                        <div className="mt-8 space-y-3">
                            <div className="flex justify-between text-[8px] font-black text-zinc-600 uppercase">
                                <span>Network Load Distribution</span>
                                <span>{Math.floor(stats.serverLoad)}%</span>
                            </div>
                            <div className="h-2 bg-black rounded-full overflow-hidden border border-white/5">
                                <div className="h-full bg-blue-500 transition-all duration-1000 shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: `${stats.serverLoad}%` }} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-600/5 border border-blue-500/20 p-8 rounded-[2.5rem] text-center">
                        <div className="text-3xl mb-4">📡</div>
                        <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest leading-relaxed">
                            Your account is currently linked to a persistent Node ID. Data will be mirrored to the Cloud Relay automatically.
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-2 bg-black/60 border-2 border-white/5 rounded-[3rem] p-8 flex flex-col shadow-inner relative overflow-hidden group hover:border-blue-500/20 transition-colors">
                    <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                        <svg width="200" height="200" viewBox="0 0 24 24" fill="white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                    </div>
                    <div className="flex-1 font-mono text-[11px] lg:text-[13px] space-y-2 overflow-y-auto no-scrollbar">
                        {logs.map((log, i) => (
                            <div key={i} className="flex gap-4 opacity-0 animate-in slide-in-from-left-2 fade-in duration-300 fill-mode-forwards" style={{ animationDelay: `${i * 80}ms` }}>
                                <span className="text-zinc-700">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                                <span className={log.includes('User') ? 'text-blue-400' : log.includes('COMPLETE') ? 'text-emerald-400' : 'text-zinc-400'}>{log}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CloudServerView;