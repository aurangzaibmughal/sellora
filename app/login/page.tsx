'use client';
// app/login/page.tsx - Sellora Google OAuth + Email/Password Sign In
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ERROR_MESSAGES: Record<string, string> = {
  google_not_configured:
    'Google OAuth credentials (.env.local mein GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET) abhi add nahi kiye gaye. Neeche setup steps dekhein ya Email/Password se Sign In karein.',
  google_access_denied: 'Google Sign-In cancel kar diya gaya.',
  oauth_state_mismatch: 'Security verification fail hui. Dobara try karein.',
  google_token_exchange_failed: 'Google token exchange fail hua. Client ID aur Secret check karein.',
  google_profile_failed: 'Google profile fetch nahi ho saki.',
};

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/dashboard';
  const queryError = searchParams.get('error');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(queryError ? ERROR_MESSAGES[queryError] || 'Authentication error.' : '');
  const [googleConfigured, setGoogleConfigured] = useState<boolean>(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        setGoogleConfigured(Boolean(data.googleConfigured));
        if (data.user) {
          router.replace(nextPath);
        }
      })
      .catch(() => {});
  }, [nextPath, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login' ? { email, password } : { name, email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed');

      router.push(nextPath);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />

      <main className="flex-1 hero-glow flex items-center justify-center px-4 py-10 sm:py-14 overflow-x-clip">
        <div className="w-full max-w-md space-y-6">
          <div className="glass-panel rounded-3xl p-7 sm:p-9 space-y-6">
            {/* Brand Header */}
            <div className="text-center space-y-2">
              <img
                src="/sellora-logo.png"
                alt="Sellora"
                className="w-12 h-12 rounded-2xl mx-auto ring-1 ring-indigo-400/35 shadow-lg shadow-indigo-500/20"
              />
              <h1 className="text-2xl font-extrabold text-white">
                {mode === 'login' ? 'Welcome back to Sellora' : 'Create your Sellora account'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Apne AI chatbots, crawled websites, aur WhatsApp leads manage karein.
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs leading-relaxed">
                {error}
              </div>
            )}

            {/* Google OAuth Button */}
            <a
              href={`/api/auth/google?next=${encodeURIComponent(nextPath)}`}
              className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm flex items-center justify-center gap-3 transition-all shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span>Continue with Google</span>
            </a>

            {/* Divider */}
            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-white/[0.08]" />
              <span className="flex-shrink mx-3 text-[11px] uppercase tracking-wider text-slate-500">
                or use email
              </span>
              <div className="flex-grow border-t border-white/[0.08]" />
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                  mode === 'login' ? 'bg-indigo-500/25 text-white border border-indigo-400/30' : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                  mode === 'register' ? 'bg-indigo-500/25 text-white border border-indigo-400/30' : 'text-slate-400 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Email/Password Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Muhammad Ibrahim"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#070910] border border-white/10 text-white placeholder-slate-500 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#070910] border border-white/10 text-white placeholder-slate-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#070910] border border-white/10 text-white placeholder-slate-500 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 rounded-xl font-semibold text-white text-sm disabled:opacity-60"
              >
                {loading
                  ? 'Please wait...'
                  : mode === 'login'
                  ? 'Sign In →'
                  : 'Create Account →'}
              </button>
            </form>
          </div>

          {/* Google OAuth Setup Helper Note (shown if not configured yet) */}
          {!googleConfigured && (
            <div className="glass-panel rounded-2xl p-5 text-xs text-slate-300 space-y-2 border border-indigo-400/25">
              <div className="font-semibold text-indigo-300">
                Google Sign-In Setup (Free via Google Cloud Console)
              </div>
              <p className="text-slate-400 leading-relaxed">
                Google OAuth activate karne ke liye <code className="text-slate-200">.env.local</code> mein apni free <code className="text-slate-200">GOOGLE_CLIENT_ID</code> aur <code className="text-slate-200">GOOGLE_CLIENT_SECRET</code> add karein aur Redirect URI set karein:
              </p>
              <div className="p-2.5 rounded-lg bg-[#05060a] border border-white/10 font-mono text-[11px] text-emerald-300 break-all">
                http://localhost:3005/api/auth/google/callback
              </div>
            </div>
          )}

          <p className="text-center text-xs text-slate-500">
            Need help?{' '}
            <Link href="/contact" className="text-indigo-400 hover:text-indigo-300">
              Contact Support
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#05060a] flex flex-col items-center justify-center text-slate-400 text-sm gap-2">
          <h1 className="text-2xl font-extrabold text-white">Sign In to Sellora AI</h1>
          <span>Loading...</span>
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
