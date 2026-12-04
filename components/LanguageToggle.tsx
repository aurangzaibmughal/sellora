'use client';
// components/LanguageToggle.tsx - Reusable Page-Level English / Urdu Click Switcher
import { useLanguage } from '@/context/LanguageContext';

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
      role="group"
      aria-label="Choose Language"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
          lang === 'en'
            ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
            : 'text-slate-400 hover:text-white'
        }`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => setLang('ur')}
        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
          lang === 'ur'
            ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
            : 'text-slate-400 hover:text-white'
        }`}
      >
        Urdu (Roman)
      </button>
    </div>
  );
}
