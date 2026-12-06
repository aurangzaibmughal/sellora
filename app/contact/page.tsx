'use client';
// app/contact/page.tsx - Contact Page (English + Urdu Click Toggle)
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import Breadcrumbs from '@/components/Breadcrumbs';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
  const { lang } = useLanguage();
  const isUr = lang === 'ur';

  const [form, setForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    subject: 'Custom Chatbot Setup',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(
        isUr
          ? 'Baraye meherbani Name, Email aur Message zaroor likhein.'
          : 'Please fill in Name, Email, and Message.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');

      setSuccess(
        isUr
          ? 'Aapka message receive ho gaya hai! Hum jald rabta karenge.'
          : 'Your message has been received! We will get back to you soon.'
      );
      setForm({
        name: '',
        email: '',
        whatsapp: '',
        subject: 'Custom Chatbot Setup',
        message: '',
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: isUr ? 'Rabta' : 'Contact' }]} />

      <main className="flex-1 overflow-x-clip">
        <section className="hero-glow py-16 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                {isUr ? 'Sellora Se Rabta' : 'Contact Sellora'}
              </span>
              <LanguageToggle />
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
              {isUr ? (
                <>
                  Humse <span className="gradient-accent-text">Rabta Karein</span>
                </>
              ) : (
                <>
                  Get in <span className="gradient-accent-text">Touch</span>
                </>
              )}
            </h1>
            <p className="text-slate-400 text-sm sm:text-base">
              {isUr
                ? 'Custom AI chatbot integration, agency partnership, ya technical support ke liye message bhejein.'
                : 'Send us a message for custom AI chatbot integration, agency partnerships, or technical support.'}
            </p>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Info Cards */}
            <div className="lg:col-span-5 min-w-0 space-y-5">
              <div className="glass-panel rounded-2xl p-6 space-y-3">
                <div className="text-xs font-mono text-indigo-400 uppercase">
                  {isUr ? 'Support Hours' : 'Support Hours'}
                </div>
                <h3 className="text-lg font-bold text-white">
                  {isUr ? 'Roman Urdu & English Helpdesk' : 'English & Roman Urdu Helpdesk'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isUr
                    ? 'Chahe aap WordPress store chala rahe hon, Shopify brand, ya custom agency website — hum widget setup aur Gemini key configuration mein poori madad karte hain.'
                    : 'Whether you run a WordPress store, Shopify brand, or custom agency website, we help you with widget setup, Google OAuth, and Gemini AI configuration.'}
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-6 space-y-4">
                <div className="text-xs font-mono text-emerald-400 uppercase">
                  {isUr ? 'Fori Links' : 'Quick Actions'}
                </div>
                <div className="space-y-3">
                  <Link
                    href="/dashboard/create"
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] transition-all"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {isUr ? 'Khud Chatbot Banayein' : 'Try Self-Serve Wizard'}
                      </div>
                      <div className="text-xs text-slate-400">
                        {isUr ? '2 minute mein khud bot banayein' : 'Launch your bot in 2 minutes'}
                      </div>
                    </div>
                    <span className="text-indigo-400">→</span>
                  </Link>
                  <Link
                    href="/faqs"
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] transition-all"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {isUr ? 'Sawalat Dekhein (FAQs)' : 'Browse FAQs'}
                      </div>
                      <div className="text-xs text-slate-400">
                        {isUr ? 'Aam sawalon ke fori jawabat' : 'Instant answers to common questions'}
                      </div>
                    </div>
                    <span className="text-indigo-400">→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 min-w-0">
              <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-7 sm:p-9 space-y-5">
                <h2 className="text-2xl font-bold text-white">
                  {isUr ? 'Message Bhejein' : 'Send a Message'}
                </h2>

                {error && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
                    {success}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      {isUr ? 'Pura Naam *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      placeholder="Ali Khan"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#070910] border border-white/10 text-white placeholder-slate-500 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      {isUr ? 'Email Address *' : 'Email Address *'}
                    </label>
                    <input
                      type="email"
                      placeholder="ali@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#070910] border border-white/10 text-white placeholder-slate-500 text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      {isUr ? 'WhatsApp Number' : 'WhatsApp Number'}
                    </label>
                    <input
                      type="text"
                      placeholder="+92 300 1234567"
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#070910] border border-white/10 text-white placeholder-slate-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      {isUr ? 'Mozu (Topic)' : 'Topic'}
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#070910] border border-white/10 text-white text-sm"
                    >
                      <option value="Custom Chatbot Setup">Custom Chatbot Setup</option>
                      <option value="Roman Urdu AI Tuning">Roman Urdu AI Tuning</option>
                      <option value="Agency Partnership">Agency Partnership</option>
                      <option value="Technical Support">Technical Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    {isUr ? 'Message *' : 'Message *'}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={
                      isUr
                        ? 'Apni website aur requirements ke baare mein likhein...'
                        : 'Tell us about your website and chatbot requirements...'
                    }
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#070910] border border-white/10 text-white placeholder-slate-500 text-sm resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-3.5 rounded-xl font-semibold text-white text-sm disabled:opacity-60"
                >
                  {submitting
                    ? isUr
                      ? 'Message Bheja Ja Raha Hai...'
                      : 'Sending Message...'
                    : isUr
                    ? 'Message Submit Karein →'
                    : 'Submit Message →'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
