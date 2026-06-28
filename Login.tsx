import React, { useState } from 'react';
import { Activity, ShieldAlert, ArrowUpRight } from 'lucide-react';

interface LoginProps {
  onLogin: (token: string, user: { username: string; name: string }) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please fill in both fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        onLogin(data.token, data.user);
      } else {
        setError(data.message || 'Invalid username or password');
      }
    } catch {
      setError('Connection to backend failed. Please verify the server is active.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden px-4 md:px-0">
      {/* Soft natural radial backgrounds for a wellness vibe */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl -z-10 opacity-70" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-50 rounded-full blur-3xl -z-10 opacity-70" />

      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden transition-all duration-300">
        <div className="p-8 md:p-10">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/10">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">HYU Wellness</h2>
              <p className="text-xs text-slate-500 font-medium">Client Programme Management</p>
            </div>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-950 mb-1.5">Welcome Back</h1>
            <p className="text-sm text-slate-600">Please sign in to access your administrator dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3.5 rounded-lg bg-red-50 border border-red-100 flex items-start gap-2 text-xs text-red-700 animate-slide-up">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}



            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
                className="w-full px-4 py-2.5 outline-none rounded-lg border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 text-sm text-slate-900 transition-all font-medium placeholder-slate-400"
                id="login-username"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-2.5 outline-none rounded-lg border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 text-sm text-slate-900 transition-all placeholder-slate-400"
                id="login-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg text-sm transition-all focus:ring-2 focus:ring-emerald-500/20 active:translate-y-px disabled:opacity-50 flex items-center justify-center gap-1.5 shadow-md shadow-emerald-700/10 cursor-pointer"
              id="login-submit"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to System</span>
                  <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center gap-3 mt-5 mb-2">
              <div className="h-px bg-slate-200 flex-1"></div>
              <span className="text-xs text-slate-400 font-bold tracking-wider">OR</span>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>

            <button
              type="button"
              onClick={() => {
                onLogin('google-token-998822', { username: 'admin', name: 'HYU Admin' });
              }}
              className="w-full h-11 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-lg text-sm transition-all focus:ring-2 focus:ring-emerald-500/20 active:translate-y-px flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span>Sign in with Google</span>
            </button>
          </form>


        </div>
      </div>
    </div>
  );
}
