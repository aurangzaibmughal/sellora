'use client';
// app/dashboard/[botId]/page.tsx - Bot Detail Page
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function BotDetailPage() {
  const { botId } = useParams() as { botId: string };
  const [bot, setBot] = useState<any>(null);
  const [leads, setLeads] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'chats' | 'widget'>('overview');
  const [loading, setLoading] = useState(true);
  const [recrawling, setRecrawling] = useState(false);
  const [recrawlStatus, setRecrawlStatus] = useState('');

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3005');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [botRes, leadsRes, sessionsRes] = await Promise.all([
          fetch(`/api/bots/${botId}`),
          fetch(`/api/bots/${botId}/leads`),
          fetch(`/api/bots/${botId}/chat`),
        ]);
        const [botData, leadsData, sessionsData] = await Promise.all([
          botRes.json(), leadsRes.json(), sessionsRes.json()
        ]);
        setBot(botData.bot);
        setLeads(leadsData.leads || []);
        setSessions(sessionsData.sessions || []);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [botId]);

  const handleRecrawl = async () => {
    setRecrawling(true);
    setRecrawlStatus('Re-crawling shuru ho rahi hai...');
    try {
      const res = await fetch(`/api/bots/${botId}/crawl`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setRecrawlStatus(`✅ ${data.pages_crawled} pages crawl ho gayi!`);
      const botRes = await fetch(`/api/bots/${botId}`);
      const botData = await botRes.json();
      setBot(botData.bot);
    } catch (err: any) {
      setRecrawlStatus('❌ ' + err.message);
    } finally {
      setRecrawling(false);
    }
  };

  const widgetCode = `<!-- Sellora AI Widget -->\n<script\n  src="${appUrl}/widget.js"\n  data-bot-id="${botId}"\n  async\n></script>`;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0f' }}>
        <div className="text-slate-400">Loading...</div>
      </div>
    );
  }

  if (!bot) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0f' }}>
        <div className="text-center">
          <p className="text-white text-xl mb-4">Bot nahi mila</p>
          <Link href="/dashboard" className="text-indigo-400 hover:text-indigo-300">← Dashboard par wapas jao</Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'leads', label: `🎯 Leads (${leads.length})` },
    { key: 'chats', label: `💬 Chats (${sessions.length})` },
    { key: 'widget', label: '🔧 Widget Code' },
  ];

  return (
    <div className="min-h-screen bg-[#05060a] bg-grid overflow-x-clip">
      {/* Header */}
      <header
        className="sticky top-0 z-50 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-white/[0.07] bg-[#05060a]/85 backdrop-blur-xl"
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors text-xs sm:text-sm flex-shrink-0">
              ← Dashboard
            </Link>
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: bot.bot_color || '#6366f1' }}
              >
                🤖
              </div>
              <span className="text-white font-bold text-sm sm:text-base truncate">{bot.name}</span>
              <span
                className="text-[11px] px-2 py-0.5 rounded-full flex-shrink-0"
                style={{
                  background: bot.status === 'ready' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                  color: bot.status === 'ready' ? '#10b981' : '#f59e0b',
                }}
              >
                {bot.status}
              </span>
            </div>
          </div>
          <Link
            href={`/chat/${botId}`}
            className="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white flex-shrink-0"
          >
            💬 Test Chat
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Tabs */}
        <div
          className="flex flex-wrap sm:flex-nowrap gap-1.5 sm:gap-2 mb-6 sm:mb-8 p-1.5 rounded-2xl w-full sm:w-fit"
          style={{ background: 'rgba(21,21,31,0.8)', border: '1px solid rgba(99,102,241,0.15)' }}
        >
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className="flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap"
              style={{
                background: activeTab === tab.key ? 'linear-gradient(135deg,#6366f1,#4f46e5)' : 'transparent',
                color: activeTab === tab.key ? 'white' : '#94a3b8',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Pages Crawled', value: bot.pages_crawled || 0, icon: '📄', color: '#6366f1' },
                { label: 'Knowledge Chunks', value: bot.chunk_count || 0, icon: '🧠', color: '#a78bfa' },
                { label: 'Leads Captured', value: bot.lead_count || 0, icon: '🎯', color: '#f59e0b' },
                { label: 'Chat Sessions', value: bot.session_count || 0, icon: '💬', color: '#10b981' },
              ].map((s, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl"
                  style={{ background: 'rgba(21,21,31,0.8)', border: '1px solid rgba(99,102,241,0.15)' }}
                >
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="text-3xl font-black" style={{ color: s.color }}>{s.value}</div>
                  <div className="text-slate-400 text-sm mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl mb-6"
              style={{ background: 'rgba(21,21,31,0.8)', border: '1px solid rgba(99,102,241,0.15)' }}>
              <h3 className="text-white font-bold mb-4">Bot Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-slate-400">Website URL</span>
                  <a href={bot.website_url} target="_blank" rel="noreferrer"
                    className="text-indigo-400 hover:underline truncate max-w-full sm:max-w-64">{bot.website_url}</a>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status</span>
                  <span className="text-green-400">{bot.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Bot Color</span>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ background: bot.bot_color }} />
                    <span className="text-slate-300">{bot.bot_color}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Re-crawl */}
            <div className="p-6 rounded-2xl"
              style={{ background: 'rgba(21,21,31,0.8)', border: '1px solid rgba(99,102,241,0.15)' }}>
              <h3 className="text-white font-bold mb-2">Website Re-Crawl</h3>
              <p className="text-slate-400 text-sm mb-4">Website par naya content add hua? Re-crawl karein</p>
              {recrawlStatus && (
                <p className="text-sm mb-3" style={{ color: recrawlStatus.includes('✅') ? '#10b981' : recrawlStatus.includes('❌') ? '#ef4444' : '#818cf8' }}>
                  {recrawlStatus}
                </p>
              )}
              <button
                onClick={handleRecrawl}
                disabled={recrawling}
                className="px-6 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                style={{ background: 'rgba(99,102,241,0.4)', opacity: recrawling ? 0.6 : 1 }}
              >
                {recrawling ? '⏳ Re-crawling...' : '🔄 Re-Crawl Website'}
              </button>
            </div>
          </div>
        )}

        {/* LEADS TAB */}
        {activeTab === 'leads' && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6">🎯 Captured Leads ({leads.length})</h2>
            {leads.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <div className="text-5xl mb-4">🎯</div>
                <p>Abhi koi leads nahi</p>
                <p className="text-sm mt-1">Jab customers apna number share karenge, yahan dikhai dega</p>
              </div>
            ) : (
              <div className="space-y-3">
                {leads.map((lead: any) => (
                  <div key={lead.id} className="p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={{ background: 'rgba(21,21,31,0.8)', border: '1px solid rgba(99,102,241,0.15)' }}>
                    <div className="min-w-0">
                      <p className="text-white font-medium">{lead.name || 'Anonymous'}</p>
                      <p className="text-slate-400 text-sm break-words">{lead.message?.substring(0, 80)}...</p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 flex-shrink-0">
                      {lead.whatsapp && (
                        <a
                          href={`https://wa.me/92${lead.whatsapp}?text=Aap ne chatbot par rabta kiya tha...`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105"
                          style={{ background: 'rgba(37,211,102,0.15)', color: '#25d366', border: '1px solid rgba(37,211,102,0.3)' }}
                        >
                          📱 {lead.whatsapp}
                        </a>
                      )}
                      <p className="text-slate-500 text-xs mt-1">
                        {new Date(lead.created_at).toLocaleDateString('ur-PK')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CHATS TAB */}
        {activeTab === 'chats' && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6">💬 Chat Sessions ({sessions.length})</h2>
            {sessions.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <div className="text-5xl mb-4">💬</div>
                <p>Koi chat session nahi</p>
              </div>
            ) : (
              <div className="space-y-3">
                {sessions.map((s: any) => (
                  <div key={s.id} className="p-4 rounded-xl"
                    style={{ background: 'rgba(21,21,31,0.8)', border: '1px solid rgba(99,102,241,0.15)' }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium">{s.visitor_name || 'Unknown Visitor'}</p>
                        {s.visitor_whatsapp && (
                          <p className="text-green-400 text-sm">📱 {s.visitor_whatsapp}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="text-slate-300 font-bold">{s.message_count} messages</span>
                        <p className="text-slate-500 text-xs mt-1">
                          {new Date(s.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* WIDGET TAB */}
        {activeTab === 'widget' && (
          <div>
            <h2 className="text-xl font-bold text-white mb-2">🔧 Widget Embed Code</h2>
            <p className="text-slate-400 mb-6">Yeh code apni website ke &lt;body&gt; closing tag se pehle paste karein</p>

            <div className="p-5 rounded-xl mb-4 relative"
              style={{ background: '#0d0d16', border: '1px solid rgba(99,102,241,0.3)' }}>
              <button
                onClick={() => { navigator.clipboard.writeText(widgetCode); alert('Copied! 📋'); }}
                className="absolute top-4 right-4 text-xs px-3 py-1 rounded-lg"
                style={{ background: 'rgba(99,102,241,0.3)', color: '#818cf8' }}
              >
                Copy 📋
              </button>
              <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap break-all pr-16">
                {widgetCode}
              </pre>
            </div>

            <div className="p-5 rounded-xl"
              style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.2)' }}>
              <h4 className="text-green-400 font-semibold mb-3">📌 Kahan Lagayein?</h4>
              <ul className="text-slate-300 text-sm space-y-2">
                <li>✅ <strong>WordPress:</strong> Appearance → Theme Editor → footer.php</li>
                <li>✅ <strong>Shopify:</strong> Online Store → Themes → Edit Code → theme.liquid</li>
                <li>✅ <strong>Custom HTML:</strong> &lt;/body&gt; tag se pehle paste karein</li>
                <li>✅ <strong>Wix / Webflow:</strong> Custom Code section mein add karein</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
