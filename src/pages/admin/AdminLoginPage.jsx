import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Key, 
  ArrowRight, 
  AlertCircle, 
  Terminal, 
  Sparkles,
  ArrowLeft
} from 'lucide-react';

export default function AdminLoginPage() {
  const { login, demoLogin, isAuthenticated, adminEmail, adminPassword } = useAuth();
  const navigate = useNavigate();

  const [emailOrUser, setEmailOrUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to dashboard
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!emailOrUser.trim() || !password) {
      setError('Please provide administrator credentials.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = login(emailOrUser, password);
      setLoading(false);
      if (res.success) {
        navigate('/admin/dashboard');
      } else {
        setError(res.error);
      }
    }, 400);
  };

  const handleQuickDemoLogin = () => {
    setLoading(true);
    setTimeout(() => {
      const res = demoLogin();
      setLoading(false);
      if (res.success) {
        navigate('/admin/dashboard');
      }
    }, 300);
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Cyber Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] ambient-glow-blue opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[300px] ambient-glow-violet opacity-25 pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        
        {/* Top Back Link */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Site</span>
          </Link>
        </div>

        {/* Login Glass Card */}
        <div className="rounded-3xl bg-dark-900/80 border border-white/[0.12] backdrop-blur-2xl p-7 sm:p-9 shadow-2xl shadow-black/80">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              <Lock className="w-6 h-6" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-950 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>RESTRICTED ACCESS PORTAL</span>
            </div>

            <h1 className="text-2xl font-orbitron font-bold text-white tracking-wide">
              SHIFIT LABS ADMIN
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Portfolio &amp; Digital Content Management Engine
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2.5 text-xs text-rose-300 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email / Username */}
            <div>
              <label className="block text-[11px] font-square font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Admin Username or Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={emailOrUser}
                  onChange={(e) => setEmailOrUser(e.target.value)}
                  placeholder="admin@shifitlabs.com"
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500/70 focus:outline-none focus:ring-1 focus:ring-blue-500/70 text-sm text-white placeholder-slate-500 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] font-square font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Security Password
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500/70 focus:outline-none focus:ring-1 focus:ring-blue-500/70 text-sm text-white placeholder-slate-500 transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-orbitron font-bold tracking-wider text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access Bar */}
          <div className="mt-6 pt-5 border-t border-white/[0.08] text-center">
            <p className="text-[11px] text-slate-400 mb-3">
              Default credentials configured: <br />
              <code className="text-blue-300 font-mono text-[10px] bg-white/[0.04] px-2 py-0.5 rounded">
                admin@shifitlabs.com
              </code> / <code className="text-blue-300 font-mono text-[10px] bg-white/[0.04] px-2 py-0.5 rounded">
                shifit2026
              </code>
            </p>
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              disabled={loading}
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>One-Click Quick Admin Login</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
