'use client';
// app/dashboard/create/page.tsx - 4-Step Wizard
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const STEPS = ['URL & Info', 'AI Config', 'Crawling', 'Widget Ready!'];

export default function CreateBotPage() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (!data.user) {
          router.replace('/login?next=/dashboard/create');
        } else {
          setAuthChecked(true);
        }
      })
      .catch(() => router.replace('/login?next=/dashboard/create'));
  }, [router]);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [botData, setBotData] = useState({
    name: '',
    website_url: '',
    bot_color: '#6366f1',
    welcome_message: 'Assalam o Alaikum! Main aapki kaise madad kar sakta hoon? / Hello! How can I help you today?',
  });
  const [createdBot, setCreatedBot] = useState<any>(null);
  const [crawlResult, setCrawlResult] = useState<any>(null);
  const [crawlProgress, setCrawlProgress] = useState(0);
  const [crawlStatus, setCrawlStatus] = useState('');

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3005');

  const handleStep1 = () => {
    if (!botData.name.trim()) return setError('Bot ka naam zaroori hai');
    if (!botData.website_url.trim()) return setError('Website URL zaroori hai');
    try {
      new URL(botData.website_url);
    } catch {
      return setError('Valid URL daalein (e.g. https://example.com)');
    }
    setError('');
    setStep(1);
  };

  const handleStep2 = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/bots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(botData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Bot create karne mein masla hua');
      setCreatedBot(data.bot);
      setStep(2);
      startCrawling(data.bot.id);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const startCrawling = async (botId: string) => {
    setCrawlStatus('Website crawling shuru ho rahi hai...');
    // Animate progress
    const interval = setInterval(() => {
      setCrawlProgress(p => {
        if (p >= 90) { clearInterval(interval); return 90; }
        return p + Math.random() * 8;
      });
    }, 1000);

    try {
      const res = await fetch(`/api/bots/${botId}/crawl`, { method: 'POST' });
      const data = await res.json();
      clearInterval(interval);
      setCrawlProgress(100);

      if (!res.ok) throw new Error(data.error || 'Crawling failed');

      setCrawlResult(data);
      setCrawlStatus(`✅ ${data.pages_crawled} pages crawl ho gayi, ${data.chunks_created} chunks banay!`);
      setTimeout(() => setStep(3), 1500);
    } catch (err: any) {
      clearInterval(interval);
      setCrawlStatus('❌ Crawling mein masla: ' + err.message);
    }
  };

  const widgetCode = createdBot
    ? `<!-- Sellora AI Widget -->\n<script\n  src="${appUrl}/widget.js"\n  data-bot-id="${createdBot.id}"\n  async\n></script>`
    : '';

  const copyWidget = () => {
    navigator.clipboard.writeText(widgetCode);
    alert('Widget code copy ho gaya! 📋');
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#05060a] flex flex-col items-center justify-center text-slate-400 text-sm gap-2">
        <h1 className="text-2xl font-bold text-white">Create AI Chatbot — Sellora</h1>
        <span>Checking authentication...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05060a] bg-grid overflow-x-clip">
      {/* Header */}
      <header
        className="sticky top-0 z-50 px-6 py-4 border-b border-white/[0.07] bg-[#05060a]/85 backdrop-blur-xl"
      >
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
            ← Dashboard
          </Link>
          <div className="flex items-center gap-2">
            <img src="/sellora-logo.png" alt="Sellora" className="w-7 h-7 rounded-lg object-cover ring-1 ring-indigo-400/30" />
            <span className="text-white font-bold text-sm sm:text-base">Sellora — Create Chatbot</span>
          </div>
          <Link href="/" className="text-slate-400 hover:text-white text-sm">
            Home
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-12 relative">
          <div
            className="absolute top-5 left-0 right-0 h-0.5 z-0"
            style={{ background: 'rgba(99,102,241,0.15)' }}
          />
          <div
            className="absolute top-5 left-0 h-0.5 z-0 transition-all duration-700"
            style={{
              background: 'linear-gradient(90deg,#6366f1,#4f46e5)',
              width: `${(step / (STEPS.length - 1)) * 100}%`,
            }}
          />
          {STEPS.map((s, i) => (
            <div key={i} className="flex flex-col items-center z-10 relative">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                style={{
                  background: i <= step ? 'linear-gradient(135deg,#6366f1,#4f46e5)' : 'rgba(30,30,45,1)',
                  border: i <= step ? 'none' : '2px solid rgba(99,102,241,0.3)',
                  color: i <= step ? 'white' : '#64748b',
                  boxShadow: i === step ? '0 0 20px rgba(99,102,241,0.6)' : 'none',
                }}
              >
                {i < step ? '✓' : i + 1}
              </div>
              <span
                className="mt-2 text-xs font-medium hidden sm:block"
                style={{ color: i <= step ? '#818cf8' : '#475569' }}
              >
                {s}
              </span>
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div
            className="mb-6 p-4 rounded-xl text-sm"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }}
          >
            ⚠️ {error}
          </div>
        )}

        {/* STEP 0: URL & Name */}
        {step === 0 && (
          <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-white mb-2">Website ka URL daalein</h2>
            <p className="text-slate-400 mb-8">AI aapki website crawl karke knowledge base banayega</p>

            <div className="space-y-5">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Chatbot ka Naam *</label>
                <input
                  type="text"
                  placeholder="e.g. Fashion Store Bot, Tech Support Bot"
                  value={botData.name}
                  onChange={e => setBotData({ ...botData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 text-sm"
                  style={{
                    background: 'rgba(21,21,31,0.9)',
                    border: '1px solid rgba(99,102,241,0.25)',
                  }}
                />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Website URL *</label>
                <input
                  type="url"
                  placeholder="https://www.yourwebsite.com"
                  value={botData.website_url}
                  onChange={e => setBotData({ ...botData, website_url: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 text-sm"
                  style={{
                    background: 'rgba(21,21,31,0.9)',
                    border: '1px solid rgba(99,102,241,0.25)',
                  }}
                />
                <p className="text-slate-500 text-xs mt-2">AI is URL se poori website ka data scan karega</p>
              </div>
            </div>

            <button
              onClick={handleStep1}
              className="mt-8 w-full py-4 rounded-xl font-bold text-white text-lg transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}
            >
              Agle Step par Jao →
            </button>
          </div>
        )}

        {/* STEP 1: AI Config */}
        {step === 1 && (
          <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-white mb-2">Chatbot Customize Karein</h2>
            <p className="text-slate-400 mb-8">Rang aur welcome message set karein</p>

            <div className="space-y-5">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Bot Color</label>
                <div className="flex items-center gap-4">
                  <input
                    type="color"
                    value={botData.bot_color}
                    onChange={e => setBotData({ ...botData, bot_color: e.target.value })}
                    className="w-14 h-14 rounded-xl cursor-pointer border-0"
                    style={{ background: 'transparent' }}
                  />
                  <div className="flex flex-wrap gap-2">
                    {['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6'].map(c => (
                      <button
                        key={c}
                        onClick={() => setBotData({ ...botData, bot_color: c })}
                        className="w-8 h-8 rounded-full transition-all hover:scale-110"
                        style={{
                          background: c,
                          boxShadow: botData.bot_color === c ? `0 0 12px ${c}` : 'none',
                          border: botData.bot_color === c ? '2px solid white' : '2px solid transparent',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-slate-300 text-sm font-medium block mb-2">Welcome Message</label>
                <textarea
                  rows={3}
                  value={botData.welcome_message}
                  onChange={e => setBotData({ ...botData, welcome_message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 text-sm resize-none"
                  style={{
                    background: 'rgba(21,21,31,0.9)',
                    border: '1px solid rgba(99,102,241,0.25)',
                  }}
                />
              </div>

              {/* Preview */}
              <div
                className="p-4 rounded-xl"
                style={{ background: 'rgba(10,10,15,0.8)', border: '1px solid rgba(99,102,241,0.1)' }}
              >
                <p className="text-slate-500 text-xs mb-3">Preview:</p>
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: botData.bot_color }}
                  >
                    🤖
                  </div>
                  <div
                    className="px-3 py-2 rounded-2xl rounded-tl-sm text-sm text-white max-w-xs"
                    style={{ background: 'rgba(30,30,45,0.9)', border: '1px solid rgba(99,102,241,0.2)' }}
                  >
                    {botData.welcome_message}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button
                onClick={() => setStep(0)}
                className="flex-1 py-4 rounded-xl font-semibold text-slate-300 transition-all"
                style={{ background: 'rgba(30,30,45,0.8)', border: '1px solid rgba(99,102,241,0.2)' }}
              >
                ← Wapas
              </button>
              <button
                onClick={handleStep2}
                disabled={loading}
                className="flex-1 py-4 rounded-xl font-bold text-white transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Bot Bana raha hai...' : 'Crawling Shuru Karein →'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Crawling */}
        {step === 2 && (
          <div className="animate-fade-in-up text-center">
            <div className="text-6xl mb-6">🕷️</div>
            <h2 className="text-2xl font-bold text-white mb-2">Website Crawl Ho Rahi Hai</h2>
            <p className="text-slate-400 mb-8">AI agents milke aapki website ka sara data scan kar rahe hain...</p>

            {/* Progress Bar */}
            <div
              className="w-full h-3 rounded-full mb-4 overflow-hidden"
              style={{ background: 'rgba(99,102,241,0.15)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${crawlProgress}%`,
                  background: 'linear-gradient(90deg,#6366f1,#a78bfa)',
                  boxShadow: '0 0 10px rgba(99,102,241,0.6)',
                }}
              />
            </div>

            <div className="text-right mb-6">
              <span className="text-slate-400 text-sm">{Math.round(crawlProgress)}%</span>
            </div>

            <div
              className="p-4 rounded-xl text-sm text-left"
              style={{ background: 'rgba(21,21,31,0.8)', border: '1px solid rgba(99,102,241,0.15)' }}
            >
              <p className="text-green-400">{crawlStatus || 'Initializing...'}</p>
              {crawlResult && (
                <>
                  <p className="text-slate-400 mt-1">📄 Pages: {crawlResult.pages_crawled}</p>
                  <p className="text-slate-400">🔢 Knowledge Chunks: {crawlResult.chunks_created}</p>
                </>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Widget Ready */}
        {step === 3 && (
          <div className="animate-fade-in-up">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold text-white mb-2">Chatbot Ready Hai!</h2>
              <p className="text-slate-400">
                Neeche script copy karein aur apni website ke &lt;body&gt; tag se pehle paste karein
              </p>
            </div>

            {/* Stats */}
            {crawlResult && (
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div
                  className="p-4 rounded-xl text-center"
                  style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
                >
                  <div className="text-2xl font-black text-green-400">{crawlResult.pages_crawled}</div>
                  <div className="text-slate-400 text-sm">Pages Crawled</div>
                </div>
                <div
                  className="p-4 rounded-xl text-center"
                  style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}
                >
                  <div className="text-2xl font-black text-indigo-400">{crawlResult.chunks_created}</div>
                  <div className="text-slate-400 text-sm">Knowledge Chunks</div>
                </div>
              </div>
            )}

            {/* Widget Code */}
            <div
              className="p-4 rounded-xl mb-6 relative"
              style={{ background: '#0d0d16', border: '1px solid rgba(99,102,241,0.3)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400 text-xs font-mono">Embed Code</span>
                <button
                  onClick={copyWidget}
                  className="text-xs px-3 py-1 rounded-lg font-medium transition-all hover:opacity-80"
                  style={{ background: 'rgba(99,102,241,0.3)', color: '#818cf8' }}
                >
                  Copy 📋
                </button>
              </div>
              <pre className="text-green-400 text-xs font-mono overflow-x-auto whitespace-pre-wrap break-all">
                {widgetCode}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/chat/${createdBot?.id}`}
                className="flex-1 py-4 rounded-xl font-semibold text-white text-center transition-all hover:opacity-80"
                style={{ background: 'rgba(99,102,241,0.3)', border: '1px solid rgba(99,102,241,0.4)' }}
              >
                💬 Test Chat
              </Link>
              <Link
                href={`/dashboard/${createdBot?.id}`}
                className="flex-1 py-4 rounded-xl font-bold text-white text-center transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}
              >
                📊 Dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
