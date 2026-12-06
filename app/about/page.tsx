'use client';
// app/about/page.tsx - About Sellora Page (English + Urdu Click Toggle)
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import Breadcrumbs from '@/components/Breadcrumbs';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
  const { lang } = useLanguage();
  const isUr = lang === 'ur';

  const pillars = isUr
    ? [
        {
          title: '100% Grounded Knowledge',
          desc: 'Har reply aapki website ke crawled pages se verify hota hai. Sellora prices ya policies khud se invent nahi karta.',
        },
        {
          title: 'Native Roman Urdu Fluency',
          desc: 'South Asian & Pakistani e-commerce aur service businesses ke liye specially tuned prompts jo natural Roman Urdu samajhte aur bolte hain.',
        },
        {
          title: 'Zero Paid Lock-In',
          desc: 'Google Gemini Free API, local SQLite storage, aur zero-dependency Vanilla JS widget — kisi mehange cloud subscription ki zaroorat nahi.',
        },
        {
          title: 'Built-In Lead Generation',
          desc: 'Customer chats se automatically naam aur WhatsApp numbers extract karke business owners ko instant follow-up link deta hai.',
        },
      ]
    : [
        {
          title: '100% Grounded Knowledge',
          desc: 'Every reply is verified against your crawled website pages. Sellora never invents fake prices, policies, or product details.',
        },
        {
          title: 'Native Roman Urdu & English Fluency',
          desc: 'Purpose-built prompts for global and South Asian businesses so customers get natural replies in whichever language they type.',
        },
        {
          title: 'Zero Paid Lock-In',
          desc: 'Powered by Google Gemini Free API, local SQLite storage, and a zero-dependency Vanilla JS widget — no expensive monthly SaaS bills.',
        },
        {
          title: 'Built-In Lead Generation',
          desc: 'Automatically extracts visitor names and WhatsApp numbers from chat conversations with 1-click WhatsApp follow-up.',
        },
      ];

  const stats = [
    { value: '4 Agents', label: isUr ? 'Specialized AI Pipeline' : 'Specialized AI Pipeline' },
    { value: '< 2 Min', label: isUr ? 'Website Crawl se Live Bot' : 'Website Crawl to Live Bot' },
    { value: '2 Languages', label: 'English & Roman Urdu' },
    { value: '100% Free', label: isUr ? 'Open Architecture Stack' : 'Open Architecture Stack' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: isUr ? 'Hamare Baare Mein' : 'About' }]} />

      <main className="flex-1 overflow-x-clip">
        {/* Hero */}
        <section className="hero-glow py-20 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                {isUr ? 'Sellora Ke Baare Mein' : 'About Sellora'}
              </span>
              <LanguageToggle />
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {isUr ? (
                <>
                  Har Website Ko Milta Hai Ek{' '}
                  <span className="gradient-accent-text">24/7 Autonomous Sales Rep</span>
                </>
              ) : (
                <>
                  Every Website Deserves a{' '}
                  <span className="gradient-accent-text">24/7 Autonomous Sales Rep</span>
                </>
              )}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              {isUr
                ? 'Sellora is liye banaya gaya taake har chhota ya bada business bina kisi developer ya mehnge SaaS bills ke apni website par ek intelligent AI assistant deploy kar sake — jo customers ki apni zubaan mein baat kare.'
                : 'Sellora was built so any business—small or enterprise—can deploy an intelligent AI sales assistant on their website in minutes, speaking fluently in both English and Roman Urdu without expensive SaaS fees.'}
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 px-4 sm:px-6 border-b border-white/[0.06] bg-white/[0.015]">
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((s) => (
              <div key={s.label} className="glass-panel rounded-2xl p-6 text-center">
                <div className="text-2xl sm:text-3xl font-extrabold gradient-accent-text">{s.value}</div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Multi-Agent Pipeline Deep Dive */}
        <section id="agents" className="py-20 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-2">
                {isUr ? 'Engine Ke Andar' : 'Inside The Engine'}
              </p>
              <h2 className="text-3xl font-bold text-white mb-3">
                {isUr
                  ? 'Sellora Ka Multi-Agent System Kaise Kaam Karta Hai?'
                  : 'How Sellora’s Multi-Agent System Works'}
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                {isUr
                  ? 'Jab koi visitor aapki website par message bhejta hai, ek single prompt ke bajaye 4 agents pipeline mein execute hote hain:'
                  : 'Instead of relying on a single generic prompt, every visitor message is processed through 4 specialized AI agents working in sequence:'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pillars.map((item, idx) => (
                <div key={item.title} className="glass-panel glass-panel-hover rounded-2xl p-7">
                  <div className="text-xs font-mono text-indigo-400 mb-3">0{idx + 1}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto glass-panel rounded-3xl p-10 space-y-5">
            <h2 className="text-3xl font-bold text-white">
              {isUr ? 'Apni Website Par Test Karein' : 'Try Sellora on Your Website'}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              {isUr
                ? 'Sirf website URL enter karein aur dekhein Sellora kitni jaldi aapka business samajh kar chatbot ready karta hai.'
                : 'Just enter your website URL and watch Sellora crawl your pages and launch your AI sales agent in under 2 minutes.'}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <Link href="/dashboard/create" className="btn-primary px-7 py-3 rounded-xl text-sm font-semibold text-white">
                {isUr ? 'Abhi Chatbot Banayein →' : 'Create Chatbot Now →'}
              </Link>
              <Link
                href="/contact"
                className="px-7 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10"
              >
                {isUr ? 'Team Se Rabta Karein' : 'Contact Team'}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
