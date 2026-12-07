'use client';
// components/Footer.tsx - Sellora Multi-Column SaaS Footer (EN/UR)
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-white/[0.07] bg-[#040508] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/sellora-logo.png"
                alt="Sellora Logo"
                className="w-9 h-9 rounded-xl object-cover ring-1 ring-indigo-400/30"
              />
              <span className="text-white font-bold text-lg tracking-tight">Sellora</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              {lang === 'ur'
                ? 'Har website ko 2 minute mein ek autonomous AI sales representative mein badlein — fluent Roman Urdu aur English support ke saath.'
                : 'Turn any website into an autonomous AI sales representative in 2 minutes — with fluent English and Roman Urdu support.'}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              100% Free Stack Active
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              {lang === 'ur' ? 'Navigation' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">{lang === 'ur' ? 'Rates / Pricing' : 'Pricing'}</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">{lang === 'ur' ? 'Hamare Baare Mein' : 'About Sellora'}</Link></li>
              <li><Link href="/ceo-message" className="hover:text-white transition-colors">{lang === 'ur' ? 'CEO Ka Paigham' : 'CEO Message'}</Link></li>
              <li><Link href="/faqs" className="hover:text-white transition-colors">{lang === 'ur' ? 'Sawalat (FAQs)' : 'FAQs'}</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">{lang === 'ur' ? 'Rabta Karein' : 'Contact Us'}</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              {lang === 'ur' ? 'Platform' : 'Platform'}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Bot Dashboard</Link></li>
              <li><Link href="/dashboard/create" className="hover:text-white transition-colors">{lang === 'ur' ? 'Naya Chatbot Banayein' : 'Create Chatbot Wizard'}</Link></li>
              <li><Link href="/about#agents" className="hover:text-white transition-colors">Multi-Agent Architecture</Link></li>
              <li><Link href="/faqs#widget" className="hover:text-white transition-colors">1-Line Embed Widget</Link></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              {lang === 'ur' ? 'Rabta Aur Support' : 'Connect'}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Roman Urdu + English AI Support</li>
              <li>Powered by Gemini Free API &amp; SQLite</li>
              <li className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold transition-all"
                >
                  {lang === 'ur' ? 'Message Bhejein →' : 'Send a Message →'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Sellora AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
          <p>
            Developed by{' '}
            <Link href="/ceo-message" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
              Aurangzaib Mughal
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
