import React, { useState } from 'react';
import { UserProfile } from '../types';
import { supabase } from '../lib/supabase';

interface AuthViewProps {
  onSuccess: (user: Partial<UserProfile>, userId: string) => void;
  onBack: () => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onSuccess, onBack }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const redirectTo = new URL('./', window.location.href).toString();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo }
      });
      if (error) throw error;
    } catch (err) {
      setError(err instanceof Error ? err.message.toUpperCase() : 'GOOGLE AUTHENTICATION FAILED');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    if (isRegister && !username.trim()) return;

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isRegister) {
        if (password.length < 6) throw new Error('PASSWORD MUST BE AT LEAST 6 CHARACTERS');
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            data: { username: username.trim().slice(0, 24) }
          }
        });
        if (signUpError) throw signUpError;
        if (!data.user) throw new Error('ACCOUNT COULD NOT BE CREATED');

        if (!data.session) {
          setMessage('ACCOUNT CREATED, BUT EMAIL CONFIRMATION IS STILL ENABLED IN SUPABASE. DISABLE IT IN AUTH SETTINGS TO LOG IN WITHOUT EMAIL.');
          return;
        }

        await supabase.from('profiles')
          .update({ username: username.trim().slice(0, 24) })
          .eq('id', data.user.id);

        onSuccess({
          username: username.trim().toUpperCase(),
          isLoggedIn: true,
          joinedDate: new Date().getFullYear().toString(),
          bio: 'New Dash Member'
        }, data.user.id);
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password
        });
        if (signInError) throw signInError;
        if (!data.user) throw new Error('INVALID CREDENTIALS');

        const { data: profile } = await supabase
          .from('profiles')
          .select('username, created_at')
          .eq('id', data.user.id)
          .maybeSingle();

        const savedUsername = profile?.username || data.user.user_metadata?.username || email.split('@')[0];
        onSuccess({
          username: savedUsername.toUpperCase(),
          isLoggedIn: true,
          joinedDate: profile?.created_at ? new Date(profile.created_at).getFullYear().toString() : new Date().getFullYear().toString(),
          bio: 'Welcome back to GeoDash'
        }, data.user.id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message.toUpperCase() : 'AUTHENTICATION FAILED');
    } finally {
      setLoading(false);
    }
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
          Secure Supabase Account
        </p>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full py-4 mb-4 flex items-center justify-center gap-3 bg-white text-zinc-900 font-black rounded-2xl uppercase tracking-widest text-[10px] transition-all hover:bg-zinc-200 active:scale-95 disabled:opacity-50"
        >
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.95 46.98 31.82 46.98 24.55z"/>
            <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Continue with Google
        </button>
        <div className="w-full flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Or use email</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {error && <div className="bg-red-500/10 border border-red-500/20 py-2 px-3 rounded-lg text-center"><span className="text-[8px] font-black text-red-500 uppercase tracking-widest">{error}</span></div>}
          {message && <div className="bg-emerald-500/10 border border-emerald-500/20 py-2 px-3 rounded-lg text-center"><span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">{message}</span></div>}

          {isRegister && (
            <div className="space-y-1">
              <label className="text-[8px] font-black text-zinc-600 uppercase tracking-widest ml-1">Username</label>
              <input required maxLength={24} value={username} onChange={e => setUsername(e.target.value)} placeholder="PLAYER_NAME" className="w-full bg-black/40 border-2 border-white/5 rounded-xl px-5 py-3 text-white font-black uppercase tracking-widest focus:border-blue-500 outline-none transition-all" />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[8px] font-black text-zinc-600 uppercase tracking-widest ml-1">Email</label>
            <input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="PLAYER@EMAIL.COM" className="w-full bg-black/40 border-2 border-white/5 rounded-xl px-5 py-3 text-white font-black tracking-widest focus:border-blue-500 outline-none transition-all" />
          </div>

          <div className="space-y-1">
            <label className="text-[8px] font-black text-zinc-600 uppercase tracking-widest ml-1">Password</label>
            <input required minLength={6} type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-black/40 border-2 border-white/5 rounded-xl px-5 py-3 text-white font-black tracking-widest focus:border-blue-500 outline-none transition-all" />
          </div>

          <button type="submit" disabled={loading} className={`w-full py-5 text-white font-black rounded-2xl uppercase tracking-[0.2em] text-xs transition-all shadow-lg active:scale-95 disabled:opacity-50 mt-4 ${isRegister ? 'bg-emerald-600 shadow-emerald-500/20 hover:bg-emerald-500' : 'bg-blue-600 shadow-blue-500/20 hover:bg-blue-500'}`}>
            {loading ? 'CONNECTING...' : isRegister ? 'CREATE ACCOUNT' : 'LOGIN'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 w-full text-center">
          <button onClick={() => { setIsRegister(!isRegister); setError(null); setMessage(null); }} className="text-[9px] font-black text-zinc-500 hover:text-white uppercase tracking-widest transition-all">
            {isRegister ? 'Already have an account? Login' : 'Need an account? Register'}
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 text-[8px] font-black text-zinc-800 uppercase tracking-[1.5em] animate-pulse">
        Real Account Authentication
      </div>
    </div>
  );
};

export default AuthView;
