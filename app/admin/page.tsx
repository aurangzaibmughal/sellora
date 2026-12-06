'use client';
// app/admin/page.tsx - Sellora Super Admin Panel (Users, All Bots, Leads, Contact Inbox)
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';

type TabKey = 'overview' | 'users' | 'bots' | 'leads' | 'contacts';

export default function AdminPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const isUr = lang === 'ur';

  const [tab, setTab] = useState<TabKey>('overview');
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [search, setSearch] = useState('');
  const [data, setData] = useState<{
    stats: {
      totalUsers: number;
      totalBots: number;
      readyBots: number;
      totalLeads: number;
      totalSessions: number;
      totalContacts: number;
    };
    users: any[];
    bots: any[];
    leads: any[];
    contacts: any[];
  } | null>(null);

  const loadData = async () => {
    try {
      const res = await fetch('/api/admin/overview');
      if (res.status === 401) {
        router.replace('/login?next=/admin');
        return;
      }
      if (res.status === 403) {
        setForbidden(true);
        return;
      }
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (type: 'bot' | 'user' | 'lead' | 'contact', id: string) => {
    const msg = isUr
      ? `Kya aap waqai is ${type} ko delete karna chahte hain?`
      : `Are you sure you want to delete this ${type}?`;
    if (!confirm(msg)) return;

    const res = await fetch(`/api/admin/overview?type=${type}&id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      loadData();
    } else {
      const err = await res.json().catch(() => ({}));
      alert(err.error || 'Delete failed');
    }
  };

  const q = search.trim().toLowerCase();
  const filteredUsers = (data?.users || []).filter(
    (u) => !q || u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
  );
  const filteredBots = (data?.bots || []).filter(
    (b) =>
      !q ||
      b.name?.toLowerCase().includes(q) ||
      b.website_url?.toLowerCase().includes(q) ||
      b.owner_email?.toLowerCase().includes(q)
  );
  const filteredLeads = (data?.leads || []).filter(
    (l) =>
      !q ||
      l.name?.toLowerCase().includes(q) ||
      l.whatsapp?.toLowerCase().includes(q) ||
      l.bot_name?.toLowerCase().includes(q) ||
      l.message?.toLowerCase().includes(q)
  );
  const filteredContacts = (data?.contacts || []).filter(
    (c) =>
      !q ||
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.subject?.toLowerCase().includes(q) ||
      c.message?.toLowerCase().includes(q)
  );

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'overview', label: isUr ? 'Overview' : 'Overview' },
    { key: 'users', label: `${isUr ? 'Users' : 'Users'} (${data?.users?.length || 0})` },
    { key: 'bots', label: `${isUr ? 'All Bots' : 'All Bots'} (${data?.bots?.length || 0})` },
    { key: 'leads', label: `${isUr ? 'Leads' : 'Leads'} (${data?.leads?.length || 0})` },
    { key: 'contacts', label: `${isUr ? 'Contact Inbox' : 'Contact Inbox'} (${data?.contacts?.length || 0})` },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 overflow-x-clip">
        {loading ? (
          <div className="text-center py-24">
            <div className="w-10 h-10 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin mx-auto mb-3" />
            <p className="text-slate-400 text-sm">
              {isUr ? 'Admin panel load ho raha hai...' : 'Loading Admin Panel...'}
            </p>
          </div>
        ) : forbidden ? (
          <div className="max-w-lg mx-auto glass-panel rounded-3xl p-8 text-center space-y-4 my-12">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400">
              403 • Access Restricted
            </div>
            <h1 className="text-2xl font-extrabold text-white">
              {isUr ? 'Sirf Admin Ke Liye' : 'Admin Access Only'}
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              {isUr
                ? 'Yeh page sirf Sellora ke Admin account ke liye hai. Agar aap owner hain to .env.local / Vercel mein ADMIN_EMAILS mein apna Gmail add karein.'
                : 'This page is restricted to Sellora administrators. If you are the owner, set your email in ADMIN_EMAILS.'}
            </p>
            <Link
              href="/dashboard"
              className="btn-primary inline-flex px-6 py-3 rounded-xl text-sm font-semibold text-white"
            >
              {isUr ? 'Dashboard Par Wapas Jayein' : 'Go to User Dashboard'}
            </Link>
          </div>
        ) : (
          <>
            {/* Top Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                    Super Admin
                  </span>
                  <LanguageToggle />
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {isUr ? 'Sellora Admin Control Center' : 'Sellora Admin Control Center'}
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  {isUr
                    ? 'Poore platform ke registered users, chatbots, WhatsApp leads, aur contact messages yahan manage karein.'
                    : 'Monitor and manage all registered users, chatbots, captured leads, and contact inbox messages.'}
                </p>
              </div>

              <div className="flex gap-2.5">
                <button
                  onClick={loadData}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-all"
                >
                  {isUr ? 'Refresh Data' : 'Refresh'}
                </button>
                <Link
                  href="/dashboard"
                  className="btn-primary px-4 py-2.5 rounded-xl text-xs font-semibold text-white"
                >
                  {isUr ? 'My Dashboard →' : 'My Dashboard →'}
                </Link>
              </div>
            </div>

            {/* Platform Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8">
              {[
                { label: isUr ? 'Total Users' : 'Total Users', value: data?.stats.totalUsers || 0, cls: 'text-indigo-400' },
                { label: isUr ? 'All Bots' : 'Total Bots', value: data?.stats.totalBots || 0, cls: 'text-violet-400' },
                { label: isUr ? 'Ready Bots' : 'Ready Bots', value: data?.stats.readyBots || 0, cls: 'text-emerald-400' },
                { label: isUr ? 'Total Leads' : 'Total Leads', value: data?.stats.totalLeads || 0, cls: 'text-amber-400' },
                { label: isUr ? 'Chat Sessions' : 'Sessions', value: data?.stats.totalSessions || 0, cls: 'text-cyan-400' },
                { label: isUr ? 'Contact Inbox' : 'Inbox Msgs', value: data?.stats.totalContacts || 0, cls: 'text-pink-400' },
              ].map((s) => (
                <div key={s.label} className="glass-panel rounded-2xl p-4 sm:p-5">
                  <div className={`text-2xl sm:text-3xl font-extrabold ${s.cls}`}>{s.value}</div>
                  <div className="text-slate-400 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Tabs + Search */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] w-full lg:w-fit">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                      tab === t.key
                        ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab !== 'overview' && (
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isUr ? 'Search karein...' : 'Search records...'}
                  className="w-full lg:w-72 px-4 py-2.5 rounded-xl bg-[#0b0d14] border border-white/10 text-white placeholder-slate-500 text-sm"
                />
              )}
            </div>

            {/* OVERVIEW TAB */}
            {tab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Latest Bots */}
                <div className="glass-panel rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">
                      {isUr ? 'Haaliya Chatbots' : 'Recent Chatbots'}
                    </h2>
                    <button onClick={() => setTab('bots')} className="text-xs text-indigo-400 hover:text-indigo-300">
                      {isUr ? 'Sab Dekhein →' : 'View All →'}
                    </button>
                  </div>
                  {(data?.bots || []).slice(0, 5).length === 0 ? (
                    <p className="text-sm text-slate-500">{isUr ? 'Abhi koi bot nahi.' : 'No bots created yet.'}</p>
                  ) : (
                    <div className="space-y-3">
                      {(data?.bots || []).slice(0, 5).map((b) => (
                        <div key={b.id} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-white truncate">{b.name}</div>
                            <div className="text-xs text-slate-400 truncate">{b.owner_email || b.website_url}</div>
                          </div>
                          <span className="text-[11px] px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/25 flex-shrink-0">
                            {b.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Latest Contact Messages */}
                <div className="glass-panel rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">
                      {isUr ? 'Contact Inbox' : 'Recent Contact Messages'}
                    </h2>
                    <button onClick={() => setTab('contacts')} className="text-xs text-indigo-400 hover:text-indigo-300">
                      {isUr ? 'Sab Dekhein →' : 'View All →'}
                    </button>
                  </div>
                  {(data?.contacts || []).slice(0, 5).length === 0 ? (
                    <p className="text-sm text-slate-500">{isUr ? 'Abhi koi message nahi.' : 'No contact messages yet.'}</p>
                  ) : (
                    <div className="space-y-3">
                      {(data?.contacts || []).slice(0, 5).map((c) => (
                        <div key={c.id} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-white truncate">{c.name}</span>
                            <span className="text-[11px] text-indigo-300 flex-shrink-0">{c.subject}</span>
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-2">{c.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* USERS TAB */}
            {tab === 'users' && (
              <div className="space-y-3">
                {filteredUsers.length === 0 ? (
                  <div className="glass-panel rounded-2xl p-10 text-center text-slate-400 text-sm">
                    {isUr ? 'Koi user nahi mila.' : 'No users found.'}
                  </div>
                ) : (
                  filteredUsers.map((u) => (
                    <div
                      key={u.id}
                      className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {u.avatar_url ? (
                          <img src={u.avatar_url} alt={u.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-indigo-500/25 text-indigo-200 font-bold flex items-center justify-center flex-shrink-0">
                            {(u.name || 'U').slice(0, 1).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-white font-semibold text-sm truncate">{u.name}</span>
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-300 border border-white/10">
                              {u.provider || 'email'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 truncate">{u.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <div className="text-xs text-slate-400">
                          <strong className="text-white">{u.bot_count || 0}</strong> bots
                        </div>
                        <button
                          onClick={() => handleDelete('user', u.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* ALL BOTS TAB */}
            {tab === 'bots' && (
              <div className="space-y-3">
                {filteredBots.length === 0 ? (
                  <div className="glass-panel rounded-2xl p-10 text-center text-slate-400 text-sm">
                    {isUr ? 'Koi chatbot nahi mila.' : 'No chatbots found.'}
                  </div>
                ) : (
                  filteredBots.map((b) => (
                    <div
                      key={b.id}
                      className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-white font-bold text-sm sm:text-base">{b.name}</span>
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                            {b.status}
                          </span>
                        </div>
                        <p className="text-xs text-indigo-300 truncate">{b.website_url}</p>
                        <p className="text-xs text-slate-500">
                          Owner: {b.owner_email || 'Legacy / Unassigned'} • Pages: {b.pages_crawled || 0} • Leads: {b.lead_count || 0}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 flex-shrink-0">
                        <Link
                          href={`/dashboard/${b.id}`}
                          className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10"
                        >
                          Manage
                        </Link>
                        <Link
                          href={`/chat/${b.id}`}
                          className="btn-primary px-3.5 py-2 rounded-xl text-xs font-semibold text-white"
                        >
                          Test Chat
                        </Link>
                        <button
                          onClick={() => handleDelete('bot', b.id)}
                          className="px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* LEADS TAB */}
            {tab === 'leads' && (
              <div className="space-y-3">
                {filteredLeads.length === 0 ? (
                  <div className="glass-panel rounded-2xl p-10 text-center text-slate-400 text-sm">
                    {isUr ? 'Abhi koi captured lead nahi.' : 'No leads captured yet.'}
                  </div>
                ) : (
                  filteredLeads.map((l) => (
                    <div
                      key={l.id}
                      className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-white font-semibold text-sm">{l.name || 'Visitor'}</span>
                          {l.bot_name && (
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                              {l.bot_name}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 break-words">{l.message}</p>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {l.whatsapp && (
                          <a
                            href={`https://wa.me/92${l.whatsapp}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          >
                            WhatsApp: {l.whatsapp}
                          </a>
                        )}
                        <button
                          onClick={() => handleDelete('lead', l.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* CONTACT INBOX TAB */}
            {tab === 'contacts' && (
              <div className="space-y-3">
                {filteredContacts.length === 0 ? (
                  <div className="glass-panel rounded-2xl p-10 text-center text-slate-400 text-sm">
                    {isUr ? 'Contact inbox khali hai.' : 'Contact inbox is empty.'}
                  </div>
                ) : (
                  filteredContacts.map((c) => (
                    <div
                      key={c.id}
                      className="glass-panel rounded-2xl p-5 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-white font-bold text-sm">{c.name}</span>
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                              {c.subject || 'General'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {c.email} {c.whatsapp ? `• ${c.whatsapp}` : ''}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDelete('contact', c.id)}
                          className="w-fit px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20"
                        >
                          Delete
                        </button>
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.05]">
                        {c.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
