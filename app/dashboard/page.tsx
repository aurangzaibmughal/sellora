'use client';
// app/dashboard/page.tsx - Sellora Unified Dashboard (English + Urdu Click Toggle)
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import Breadcrumbs from '@/components/Breadcrumbs';
import { useLanguage } from '@/context/LanguageContext';

interface Bot {
  id: string;
  name: string;
  website_url: string;
  status: string;
  bot_color: string;
  pages_crawled: number;
  chunk_count: number;
  lead_count: number;
  session_count: number;
  created_at: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const isUr = lang === 'ur';

  const [bots, setBots] = useState<Bot[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBots = async () => {
    try {
      const res = await fetch('/api/bots');
      if (res.status === 401) {
        router.replace('/login?next=/dashboard');
        return;
      }
      const data = await res.json();
      setBots(data.bots || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBots();
  }, []);

  const deleteBot = async (id: string) => {
    const msg = isUr
      ? 'Kya aap is chatbot ko delete karna chahte hain?'
      : 'Are you sure you want to delete this chatbot?';
    if (!confirm(msg)) return;
    await fetch(`/api/bots/${id}`, { method: 'DELETE' });
    fetchBots();
  };

  const getStatusBadge = (status: string) => {
    const map: Record<string, { label: string; cls: string }> = {
      pending: { label: isUr ? 'Pending' : 'Pending', cls: 'text-amber-300 bg-amber-500/10 border-amber-500/25' },
      crawling: { label: isUr ? 'Crawl Ho Raha Hai...' : 'Crawling...', cls: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/25' },
      ready: { label: isUr ? 'Tayyar (Ready)' : 'Ready', cls: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25' },
      error: { label: isUr ? 'Error' : 'Error', cls: 'text-red-300 bg-red-500/10 border-red-500/25' },
    };
    const s = map[status] || map.pending;
    return (
      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${s.cls}`}>
        {s.label}
      </span>
    );
  };

  const totalLeads = bots.reduce((acc, b) => acc + (b.lead_count || 0), 0);
  const totalSessions = bots.reduce((acc, b) => acc + (b.session_count || 0), 0);
  const readyBots = bots.filter((b) => b.status === 'ready').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Dashboard' }]} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 overflow-x-clip">
        {/* Top Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isUr ? 'Sellora Bot Dashboard' : 'Sellora Bot Dashboard'}
              </h1>
              <LanguageToggle />
            </div>
            <p className="text-slate-400 text-sm mt-1">
              {isUr
                ? 'Apne crawled website chatbots, WhatsApp leads, aur embed widgets yahan se manage karein.'
                : 'Manage your crawled website bots, captured WhatsApp leads, and embed widgets.'}
            </p>
          </div>
          <Link
            href="/dashboard/create"
            className="btn-primary px-5 py-3 rounded-xl text-sm font-semibold text-white text-center"
          >
            {isUr ? '+ Naya Chatbot Banayein' : '+ Create New Chatbot'}
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: isUr ? 'Total Chatbots' : 'Total Bots', value: bots.length, accent: 'text-indigo-400' },
            { label: isUr ? 'Ready Chatbots' : 'Ready Bots', value: readyBots, accent: 'text-emerald-400' },
            { label: isUr ? 'Captured Leads' : 'Captured Leads', value: totalLeads, accent: 'text-amber-400' },
            { label: isUr ? 'Chat Sessions' : 'Chat Sessions', value: totalSessions, accent: 'text-cyan-400' },
          ].map((stat) => (
            <div key={stat.label} className="glass-panel rounded-2xl p-5">
              <div className={`text-3xl font-extrabold ${stat.accent}`}>{stat.value}</div>
              <div className="text-slate-400 text-xs sm:text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-10 h-10 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin mx-auto mb-3" />
            <p className="text-slate-400 text-sm">
              {isUr ? 'Aapke chatbots load ho rahe hain...' : 'Loading your bots...'}
            </p>
          </div>
        ) : bots.length === 0 ? (
          <div className="glass-panel rounded-3xl text-center py-20 px-6 border-dashed border-white/15">
            <img
              src="/sellora-logo.png"
              alt="Sellora"
              className="w-14 h-14 rounded-2xl mx-auto mb-4 ring-1 ring-indigo-400/30"
            />
            <h3 className="text-xl font-bold text-white mb-2">
              {isUr ? 'Abhi Koi Chatbot Nahi' : 'No Chatbots Yet'}
            </h3>
            <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">
              {isUr
                ? 'Pehla Sellora AI chatbot banayein — website URL daalein aur 2 minute mein live karein.'
                : 'Create your first Sellora AI chatbot — enter a website URL and launch it in 2 minutes.'}
            </p>
            <Link
              href="/dashboard/create"
              className="btn-primary inline-flex px-6 py-3 rounded-xl font-semibold text-white text-sm"
            >
              {isUr ? 'Pehla Chatbot Banayein →' : 'Create First Chatbot →'}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bots.map((bot) => (
              <div key={bot.id} className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg"
                        style={{ background: bot.bot_color || '#6366f1' }}
                      >
                        {bot.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-white font-bold truncate">{bot.name}</h3>
                        <p className="text-slate-500 text-xs truncate">{bot.website_url}</p>
                      </div>
                    </div>
                    {getStatusBadge(bot.status)}
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {[
                      { label: isUr ? 'Pages' : 'Pages', value: bot.pages_crawled || 0 },
                      { label: isUr ? 'Leads' : 'Leads', value: bot.lead_count || 0 },
                      { label: isUr ? 'Chats' : 'Chats', value: bot.session_count || 0 },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="text-center p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                      >
                        <div className="text-white font-bold text-base">{s.value}</div>
                        <div className="text-slate-500 text-[11px]">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/dashboard/${bot.id}`}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-slate-200 hover:text-white text-center bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-all"
                  >
                    {isUr ? 'Manage' : 'Manage'}
                  </Link>
                  <Link
                    href={`/chat/${bot.id}`}
                    className="btn-primary flex-1 py-2.5 rounded-xl text-xs font-semibold text-white text-center"
                  >
                    {isUr ? 'Test Chat' : 'Test Chat'}
                  </Link>
                  <button
                    onClick={() => deleteBot(bot.id)}
                    title={isUr ? 'Delete Bot' : 'Delete Bot'}
                    className="px-3 py-2.5 rounded-xl text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-all"
                  >
                    {isUr ? 'Delete' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
