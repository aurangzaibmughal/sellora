'use client';
// components/Navbar.tsx - Unified Sticky Navigation with Google Auth & EN/UR Toggle
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar_url?: string | null;
  provider: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoaded, setAuthLoaded] = useState(false);

  const navLinks = [
    { href: '/', label: lang === 'ur' ? 'Home' : 'Home' },
    { href: '/pricing', label: lang === 'ur' ? 'Rates / Pricing' : 'Pricing' },
    { href: '/about', label: lang === 'ur' ? 'About' : 'About' },
    { href: '/ceo-message', label: lang === 'ur' ? 'CEO Message' : 'CEO Message' },
    { href: '/faqs', label: lang === 'ur' ? 'FAQs' : 'FAQs' },
    { href: '/contact', label: lang === 'ur' ? 'Contact' : 'Contact' },
    { href: '/dashboard', label: lang === 'ur' ? 'Dashboard' : 'Dashboard' },
    ...(isAdmin ? [{ href: '/admin', label: 'Admin' }] : []),
  ];

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        setUser(data.user || null);
        setIsAdmin(Boolean(data.isAdmin));
      })
      .catch(() => {})
      .finally(() => setAuthLoaded(true));
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setMobileOpen(false);
    router.push('/');
    router.refresh();
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#05060a]/80 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <img
            src="/sellora-logo.png"
            alt="Sellora Logo"
            className="w-9 h-9 rounded-xl object-cover ring-1 ring-indigo-400/30 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform"
          />
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-lg tracking-tight">Sellora</span>
            <span className="hidden sm:inline-flex text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
              AI
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-full px-2 py-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  active
                    ? 'bg-indigo-500/20 text-white border border-indigo-400/30 shadow-sm'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Language Switcher + Auth + CTA */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* 1-Click EN / UR Toggle */}
          <div
            className="inline-flex items-center p-0.5 rounded-xl bg-white/[0.04] border border-white/10"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                lang === 'en'
                  ? 'bg-indigo-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('ur')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                lang === 'ur'
                  ? 'bg-indigo-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Urdu
            </button>
          </div>

          {authLoaded && user ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.name}
                    className="w-6 h-6 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-bold flex items-center justify-center">
                    {user.name.slice(0, 1).toUpperCase()}
                  </div>
                )}
                <span className="text-xs font-medium text-slate-200 max-w-[100px] truncate">
                  {user.name}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-all"
              >
                {lang === 'ur' ? 'Sign Out' : 'Sign Out'}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-all whitespace-nowrap"
            >
              {lang === 'ur' ? 'Sign In' : 'Sign In'}
            </Link>
          )}

          <Link
            href="/dashboard/create"
            className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>{lang === 'ur' ? 'Chatbot Banayein' : 'Build Chatbot'}</span>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>

        {/* Mobile Controls (Quick EN/UR + Hamburger) */}
        <div className="flex md:hidden items-center gap-2">
          <div className="inline-flex items-center p-0.5 rounded-lg bg-white/[0.04] border border-white/10">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-md text-[11px] font-bold ${
                lang === 'en' ? 'bg-indigo-500 text-white' : 'text-slate-400'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ur')}
              className={`px-2 py-1 rounded-md text-[11px] font-bold ${
                lang === 'ur' ? 'bg-indigo-500 text-white' : 'text-slate-400'
              }`}
            >
              UR
            </button>
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="p-2 rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:text-white"
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.07] bg-[#080910]/95 backdrop-blur-xl px-4 py-4 space-y-2">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-500/20 text-white border border-indigo-400/30'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {user ? (
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-xs text-slate-300 truncate">{user.email}</span>
              <button onClick={handleLogout} className="text-xs font-semibold text-red-400">
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="block text-center px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 bg-white/[0.05] border border-white/10"
            >
              Sign In with Google
            </Link>
          )}

          <Link
            href="/dashboard/create"
            onClick={() => setMobileOpen(false)}
            className="btn-primary block text-center px-4 py-3 rounded-xl text-sm font-semibold text-white mt-2"
          >
            {lang === 'ur' ? 'Chatbot Banayein Free →' : 'Build Chatbot Free →'}
          </Link>
        </div>
      )}
    </header>
  );
}
