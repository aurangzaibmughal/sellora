'use client';
// app/page.tsx - Sellora Flagship Landing Page
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const HERO_PREFIX = 'Turn Any Website Into an ';
const HERO_ACCENT = 'AI Sales Rep';
const HERO_SUFFIX = ' in 2 Minutes';
const HERO_FULL = HERO_PREFIX + HERO_ACCENT + HERO_SUFFIX;

interface DemoMessage {
  role: 'user' | 'bot';
  text: string;
  agentTag?: string;
}

const DEMO_SCENARIOS: Array<{
  label: string;
  langBadge: string;
  userText: string;
  agentTag: string;
  botText: string;
  leadDetected?: string;
}> = [
  {
    label: 'Roman Urdu Sales',
    langBadge: 'Roman Urdu',
    userText: 'Bhai delivery charges kitne hain aur Lahore mein kitne din lagenge?',
    agentTag: 'Router: Roman Urdu • Researcher + Sales Agent',
    botText:
      'Assalam o Alaikum! Lahore aur poore Pakistan mein delivery charges sirf Rs. 250 hain aur 2-3 working days mein parcel mil jata hai. Kya aap order book karwana chahenge?',
  },
  {
    label: 'English Inquiry',
    langBadge: 'English',
    userText: 'Do you offer custom pricing or a 14-day trial for agencies?',
    agentTag: 'Router: English • Researcher + Sales Agent',
    botText:
      'Yes! You can deploy Sellora completely free using the Gemini Free API tier and local storage, with unlimited website crawling and instant 1-line script embedding.',
  },
  {
    label: 'Lead Capture',
    langBadge: 'Lead Closer',
    userText: 'Theek hai mera naam Hamza hai, WhatsApp 03001234567 par detail bhej dein.',
    agentTag: 'Lead Detector Agent • Saved to CRM',
    botText:
      'Shukriya Hamza! Aapka WhatsApp number (3001234567) save kar liya gaya hai. Humari team thodi der mein aapko detail aur pricing bhej degi!',
    leadDetected: 'Hamza • 3001234567',
  },
];

export default function HomePage() {
  const [typedCount, setTypedCount] = useState(0);
  const [activeScenario, setActiveScenario] = useState(0);

  useEffect(() => {
    setTypedCount(0);
    const interval = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= HERO_FULL.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 38);
    return () => clearInterval(interval);
  }, []);

  const prefixTyped = HERO_PREFIX.slice(0, Math.min(typedCount, HERO_PREFIX.length));
  const accentStart = HERO_PREFIX.length;
  const accentTyped = HERO_ACCENT.slice(
    0,
    Math.max(0, Math.min(typedCount - accentStart, HERO_ACCENT.length))
  );
  const suffixStart = HERO_PREFIX.length + HERO_ACCENT.length;
  const suffixTyped = HERO_SUFFIX.slice(0, Math.max(0, typedCount - suffixStart));
  const [messages, setMessages] = useState<DemoMessage[]>([
    {
      role: 'bot',
      text: 'Assalam o Alaikum! Main Sellora AI hoon. Website ke baare mein Roman Urdu ya English mein kuch bhi poochein!',
      agentTag: 'Sellora Autonomous Sales Rep',
    },
    {
      role: 'user',
      text: DEMO_SCENARIOS[0].userText,
    },
    {
      role: 'bot',
      text: DEMO_SCENARIOS[0].botText,
      agentTag: DEMO_SCENARIOS[0].agentTag,
    },
  ]);
  const [leadPill, setLeadPill] = useState<string | null>(null);

  const runScenario = (index: number) => {
    setActiveScenario(index);
    const sc = DEMO_SCENARIOS[index];
    setMessages([
      {
        role: 'bot',
        text: 'Assalam o Alaikum! Main Sellora AI hoon. Website ke baare mein Roman Urdu ya English mein kuch bhi poochein!',
        agentTag: 'Sellora Autonomous Sales Rep',
      },
      { role: 'user', text: sc.userText },
      { role: 'bot', text: sc.botText, agentTag: sc.agentTag },
    ]);
    setLeadPill(sc.leadDetected || null);
  };

  const agents = [
    {
      name: 'Router Agent',
      tag: '01 • Detection',
      desc: 'Automatically identifies customer language (Roman Urdu, English, or Mixed) and buying intent in milliseconds.',
      accent: 'from-indigo-500/20 to-indigo-500/5 border-indigo-400/25',
      icon: (
        <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      ),
    },
    {
      name: 'Researcher Agent',
      tag: '02 • Grounding',
      desc: 'Searches your crawled website chunks so every price, policy, and product answer stays 100% accurate with zero hallucination.',
      accent: 'from-violet-500/20 to-violet-500/5 border-violet-400/25',
      icon: (
        <svg className="w-6 h-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
      ),
    },
    {
      name: 'Sales Closer Agent',
      tag: '03 • Conversion',
      desc: 'Replies naturally like a trained human rep—matching Roman Urdu warmth or crisp English professionalism to close deals.',
      accent: 'from-cyan-500/20 to-cyan-500/5 border-cyan-400/25',
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
        </svg>
      ),
    },
    {
      name: 'Lead Detector Agent',
      tag: '04 • Capture',
      desc: 'Extracts visitor names and WhatsApp numbers directly from chat conversations and logs them with 1-click WhatsApp follow-up.',
      accent: 'from-emerald-500/20 to-emerald-500/5 border-emerald-400/25',
      icon: (
        <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const steps = [
    { num: '01', title: 'Paste Website URL', desc: 'Bas apni website ka link enter karein — WordPress, Shopify, ya custom site.' },
    { num: '02', title: 'Customize Brand', desc: 'Bot ka naam, brand color, aur welcome greeting set karein.' },
    { num: '03', title: 'Auto Web Indexing', desc: 'Sellora crawler pages scan karke structured knowledge chunks banata hai.' },
    { num: '04', title: '1-Line Embed', desc: 'Script tag copy karein aur website par paste karte hi AI agent live!' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />

      <main className="flex-1 overflow-x-clip">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden hero-glow pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 min-w-0 space-y-6 sm:space-y-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                Autonomous Multi-Agent Sales Platform • 100% Free Stack
              </div>

              <h1
                aria-label={HERO_FULL}
                className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white min-h-[108px] sm:min-h-[168px] lg:min-h-[196px]"
              >
                <span className="sr-only">{HERO_FULL}</span>
                <span aria-hidden="true">
                  {prefixTyped}
                  {accentTyped && <span className="gradient-accent-text">{accentTyped}</span>}
                  {suffixTyped}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.9em] ml-1 align-middle bg-indigo-400 animate-pulse"
                />
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Apni website ka URL daalein — <strong className="text-white">Sellora</strong> ke 4 specialized AI agents poori site scan karke ek autonomous chatbot banate hain jo{' '}
                <span className="text-indigo-300 font-semibold">Roman Urdu</span> aur{' '}
                <span className="text-cyan-300 font-semibold">English</span> dono mein customers close karta hai.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
                <Link
                  href="/dashboard/create"
                  className="btn-primary px-7 py-3.5 rounded-xl font-semibold text-white text-center inline-flex items-center justify-center gap-2"
                >
                  <span>Build Your Chatbot Free</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/dashboard"
                  className="px-7 py-3.5 rounded-xl font-semibold text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-all text-center"
                >
                  Open Bot Dashboard
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Gemini Free API Ready
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  Auto WhatsApp Lead Capture
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  Works on Shopify, WordPress &amp; HTML
                </span>
              </div>
            </div>

            {/* Right Interactive Live Simulation */}
            <div className="lg:col-span-5 min-w-0">
              <div className="glass-panel rounded-2xl overflow-hidden max-w-full">
                {/* Simulator Header */}
                <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2 bg-white/[0.02]">
                  <div className="flex items-center gap-3">
                    <img
                      src="/sellora-logo.png"
                      alt="Sellora"
                      className="w-9 h-9 rounded-xl object-cover ring-1 ring-indigo-400/30"
                    />
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-2">
                        Sellora AI Agent
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                          Live Demo
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">Roman Urdu • English • Lead Capture</p>
                    </div>
                  </div>
                  {leadPill && (
                    <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      Lead: {leadPill}
                    </span>
                  )}
                </div>

                {/* Scenario Selector Pills */}
                <div className="px-4 py-3 border-b border-white/[0.06] flex flex-wrap gap-2 bg-[#070910]">
                  {DEMO_SCENARIOS.map((sc, idx) => (
                    <button
                      key={sc.label}
                      onClick={() => runScenario(idx)}
                      className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                        activeScenario === idx
                          ? 'bg-indigo-500/25 text-white border border-indigo-400/40'
                          : 'bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.06]'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>

                {/* Messages */}
                <div className="p-5 space-y-4 min-h-[290px] bg-[#080a12]">
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      {m.agentTag && (
                        <span className="text-[10px] font-mono text-indigo-300/80 mb-1 px-1">
                          {m.agentTag}
                        </span>
                      )}
                      <div
                        className={`max-w-[88%] px-4 py-2.5 text-sm leading-relaxed ${
                          m.role === 'user' ? 'chat-bubble-user text-white' : 'chat-bubble-bot text-slate-200'
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer bar */}
                <div className="px-4 sm:px-5 py-3 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 bg-[#06070c] text-xs text-slate-400">
                  <span>Click any tab above to preview agent switching</span>
                  <Link href="/dashboard/create" className="text-indigo-400 hover:text-indigo-300 font-semibold">
                    Try Your Own URL →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-3">
                4-Step Setup Wizard
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Website se Autonomous Bot — Sirf 4 Steps
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Kisi coding ya complex setup ki zaroorat nahi. URL daalein aur Sellora baaki sab khud handle kar lega.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((step) => (
                <div key={step.num} className="glass-panel glass-panel-hover rounded-2xl p-6">
                  <div className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-400/20 w-fit px-2.5 py-1 rounded-lg mb-5">
                    STEP {step.num}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-AGENT ARCHITECTURE */}
        <section className="py-20 px-4 sm:px-6 border-b border-white/[0.06] bg-white/[0.01]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
                  Multi-Agent Intelligence
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  4 Specialized Agents Working Together
                </h2>
              </div>
              <Link
                href="/about#agents"
                className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Explore Architecture Details →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {agents.map((agent) => (
                <div
                  key={agent.name}
                  className="glass-panel glass-panel-hover rounded-2xl p-7 flex items-start gap-5"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.accent} border flex items-center justify-center flex-shrink-0`}>
                    {agent.icon}
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                      {agent.tag}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1 mb-2">{agent.name}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{agent.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BILINGUAL COMPARISON */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto glass-panel rounded-3xl p-5 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-center">
              <div className="min-w-0 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  Built for Local &amp; Global Brands
                </span>
                <h2 className="text-3xl font-bold text-white">
                  Fluency in Both Roman Urdu &amp; English
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  Aam AI chatbots Roman Urdu mein atakte hain ya unnatural reply dete hain. Sellora ka Router Agent har message ki zubaan pehchan kar customer ke hi andaaz mein jawab deta hai.
                </p>
                <div className="pt-2 flex gap-3">
                  <Link
                    href="/faqs"
                    className="px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-sm font-semibold text-white transition-all"
                  >
                    Read FAQs
                  </Link>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/30 text-sm font-semibold text-indigo-300 transition-all"
                  >
                    Talk to Us
                  </Link>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-[#070910] border border-white/[0.07]">
                  <div className="text-xs font-mono text-indigo-300 mb-2">ROMAN URDU MODE</div>
                  <p className="text-xs text-slate-400 mb-2">Customer: &quot;Bhai cash on delivery available hai?&quot;</p>
                  <p className="text-sm text-white font-medium">
                    Sellora: &quot;Ji bilkul! Poore Pakistan mein Cash on Delivery available hai. Aap apna shehar aur WhatsApp number bata dein!&quot;
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#070910] border border-white/[0.07]">
                  <div className="text-xs font-mono text-cyan-300 mb-2">ENGLISH MODE</div>
                  <p className="text-xs text-slate-400 mb-2">Customer: &quot;What is your return policy?&quot;</p>
                  <p className="text-sm text-white font-medium">
                    Sellora: &quot;We offer a hassle-free 7-day return &amp; exchange policy on all unused items. Would you like help placing an order?&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <img
              src="/sellora-logo.png"
              alt="Sellora"
              className="w-16 h-16 rounded-2xl mx-auto ring-1 ring-indigo-400/40 shadow-2xl shadow-indigo-500/30"
            />
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
              Ready to Launch <span className="gradient-accent-text">Sellora</span>?
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto">
              Apni website ke liye pehla autonomous Roman Urdu + English chatbot abhi 2 minute mein create karein — bilkul free.
            </p>
            <div className="pt-2">
              <Link
                href="/dashboard/create"
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white text-base"
              >
                Create Your First Chatbot →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
