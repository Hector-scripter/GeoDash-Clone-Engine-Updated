import React, { useState } from 'react';
import { AppSettings, UserProfile } from '../types';
import { CLOUD_RELAY_EMAIL, CLOUD_STORAGE_TYPE } from '../constants';

interface AuthViewProps {
  onSuccess: (user: Partial<UserProfile>) => void;
  onBack: () => void;
}

const ACCOUNTS_KEY = 'GEODASH_SIMULATED_ACCOUNTS';

const AuthView: React.FC<AuthViewProps> = ({ onSuccess, onBack }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    setLoading(true);
    setError(null);

    setTimeout(() => {
      const dbRaw = localStorage.getItem(ACCOUNTS_KEY) || "{}";
      const db = JSON.parse(dbRaw);

      if (isRegister) {
        if (db[username.toUpperCase()]) {
          setError("USER ALREADY REGISTERED");
          setLoading(false);
          return;
        }
        db[username.toUpperCase()] = { password, joinDate: new Date().getFullYear().toString() };
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(db));
        onSuccess({
          username: username.toUpperCase(),
          isLoggedIn: true,
          joinedDate: new Date().getFullYear().toString(),
          bio: `New Dash Member`
        });
      } else {
        const user = db[username.toUpperCase()];
        if (!user || user.password !== password) {
          setError("INVALID CREDENTIALS");
          setLoading(false);
          return;
        }
        onSuccess({
          username: username.toUpperCase(),
          isLoggedIn: true,
          joinedDate: user.joinDate,
          bio: `Welcome back to the relay`
        });
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="w-full h-full bg-[#020205] flex flex-col items-center justify-center p-6 font-['Orbitron'] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(66,133,244,0.15)_0%,transparent_70%)] animate-pulse" />
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

      <div className="z-10 w-full max-w-md bg-zinc-900/80 backdrop-blur-xl border-4 border-white/10 rounded-[3rem] p-10 flex flex-col items-center shadow-[0_0_100px_rgba(0,0,0,0.8)] animate-in zoom-in duration-300 relative">
        <button onClick={onBack} className="absolute top-6 left-6 p-2 text-zinc-500 hover:text-white transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6"/></svg>
        </button>

        <div className="w-20 h-20 bg-white/5 rounded-[1.5rem] flex items-center justify-center mb-6 border border-white/10 shadow-inner">
           <svg width="40" height="40" viewBox="0 0 24 24">
              <path fill={isRegister ? "#34A853" : "#4285F4"} d="M15.445 15.1l3.555-6.1H7.135l-3.555 6.1z"/>
              <path fill={isRegister ? "#FBBC05" : "#34A853"} d="M10.66 17.61L7.1 23.71h12.115l3.555-6.1z"/>
              <path fill={isRegister ? "#4285F4" : "#FBBC05"} d="M2.14 15.1L5.7 21.21l3.555-6.11L5.7 9z"/>
           </svg>
        </div>

        <h2 className="text-2xl font-black italic uppercase text-white tracking-tighter mb-1 text-center">
          {isRegister ? 'CREATE' : 'LOGIN TO'} <span className={isRegister ? 'text-emerald-500' : 'text-blue-500'}>ACCOUNT</span>
        </h2>
        <p className="text-[7px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-8 text-center">
          Cloud Node Relay Connection
        </p>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 py-2 rounded-lg text-center">
               <span className="text-[8px] font-black text-red-500 uppercase tracking-widest">{error}</span>
            </div>
          )}

          <div className="space-y-1">
             <label className="text-[8px] font-black text-zinc-600 uppercase tracking-widest ml-1">Username</label>
             <input 
               required
               value={username}
               onChange={e => setUsername(e.target.value)}
               placeholder="PLAYER_NAME"
               className="w-full bg-black/40 border-2 border-white/5 rounded-xl px-5 py-3 text-white font-black uppercase tracking-widest focus:border-blue-500 outline-none transition-all"
             />
          </div>

          <div className="space-y-1">
             <label className="text-[8px] font-black text-zinc-600 uppercase tracking-widest ml-1">Password</label>
             <input 
               required
               type="password"
               value={password}
               onChange={e => setPassword(e.target.value)}
               placeholder="••••••••"
               className="w-full bg-black/40 border-2 border-white/5 rounded-xl px-5 py-3 text-white font-black tracking-widest focus:border-blue-500 outline-none transition-all"
             />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className={`w-full py-5 text-white font-black rounded-2xl uppercase tracking-[0.2em] text-xs transition-all shadow-lg active:scale-95 disabled:opacity-50 mt-4 ${isRegister ? 'bg-emerald-600 shadow-emerald-500/20 hover:bg-emerald-500' : 'bg-blue-600 shadow-blue-500/20 hover:bg-blue-500'}`}
          >
            {loading ? 'LINKING...' : isRegister ? 'INITIALIZE IDENTITY' : 'RESTORE ACCESS'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 w-full text-center">
           <button 
             onClick={() => setIsRegister(!isRegister)}
             className="text-[9px] font-black text-zinc-500 hover:text-white uppercase tracking-widest transition-all"
           >
             {isRegister ? 'Already have a node? Login' : 'Need a new signature? Register'}
           </button>
        </div>
      </div>

      <div className="absolute bottom-8 text-[8px] font-black text-zinc-800 uppercase tracking-[1.5em] animate-pulse">
        IP Signature Authentication Enabled
      </div>
    </div>
  );
};

export default AuthView;