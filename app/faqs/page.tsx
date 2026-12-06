'use client';
// app/faqs/page.tsx - Interactive Searchable & Categorized FAQs (English + Urdu Click Toggle)
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import Breadcrumbs from '@/components/Breadcrumbs';
import { useLanguage } from '@/context/LanguageContext';

interface FAQItem {
  id: string;
  category: 'Getting Started' | 'Roman Urdu & AI' | 'Website Widget' | 'Pricing & Free Tier';
  q_en: string;
  a_en: string;
  q_ur: string;
  a_ur: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Getting Started',
    q_en: 'How long does it take to build my first chatbot on Sellora?',
    a_en: 'Only 1 to 2 minutes! Enter your website URL in the Create Chatbot wizard, customize your bot name and brand color, and Sellora’s crawler automatically indexes your pages.',
    q_ur: 'Sellora par apna pehla chatbot banane mein kitna waqt lagta hai?',
    a_ur: 'Sirf 1 se 2 minute! Aap Create Chatbot wizard mein apni website ka URL daalte hain, bot ka naam aur color select karte hain, aur Sellora ka crawler pages scan karke chatbot ready kar deta hai.',
  },
  {
    id: 'faq-2',
    category: 'Roman Urdu & AI',
    q_en: 'Does Sellora really reply in both English and Roman Urdu?',
    a_en: 'Yes! Sellora’s Router Agent detects the language of every incoming message. If a visitor types in Roman Urdu, the bot responds naturally in Roman Urdu; if they write in English, it replies in clear English.',
    q_ur: 'Kya Sellora waqai Roman Urdu aur English dono mein reply karta hai?',
    a_ur: 'Ji haan! Sellora ka Router Agent har customer message ko analyze karta hai. Agar customer Roman Urdu mein likhe ("Bhai delivery kitne din mein hogi?"), to bot Roman Urdu mein jawab deta hai. Agar English mein pooche, to professional English mein reply karta hai.',
  },
  {
    id: 'faq-3',
    category: 'Roman Urdu & AI',
    q_en: 'Will the chatbot invent fake prices or wrong information?',
    a_en: 'No. Our Researcher Agent retrieves answers strictly from your crawled website chunks. If information is missing from your site, the bot politely offers to connect the visitor with your team.',
    q_ur: 'Kya chatbot galat price ya jhooti information to nahi dega?',
    a_ur: 'Nahi. Researcher Agent sirf aapki crawled website ke chunks se answer retrieve karta hai. Agar koi cheez website par mojood na ho, to bot clearly keh deta hai ke woh team se confirm karke batayega.',
  },
  {
    id: 'faq-4',
    category: 'Website Widget',
    q_en: 'How do I install the Sellora widget on my website?',
    a_en: 'Once your bot is ready, copy the single <script> tag from your dashboard and paste it before the closing </body> tag. It works on WordPress, Shopify, Wix, Webflow, and custom HTML/Next.js sites.',
    q_ur: 'Apni website par Sellora widget kaise lagayein?',
    a_ur: 'Bot ready hone ke baad aapko ek single <script> tag milta hai. Bas us code ko apni website ke </body> tag se pehle paste kar dein. Yeh WordPress, Shopify, Wix, Webflow aur custom HTML/Next.js sites par foran kaam karta hai.',
  },
  {
    id: 'faq-5',
    category: 'Website Widget',
    q_en: 'What happens if I update products or prices on my website?',
    a_en: 'Simply open your bot in the Dashboard and click "Re-Crawl Website" anytime. Sellora will re-scan your pages and refresh your knowledge base immediately.',
    q_ur: 'Agar main apni website par naye products ya prices update karoon to kya hoga?',
    a_ur: 'Aap Dashboard mein ja kar kisi bhi waqt "Re-Crawl Website" button par click kar sakte hain. Bot naye pages scan karke apni knowledge base update kar lega.',
  },
  {
    id: 'faq-6',
    category: 'Pricing & Free Tier',
    q_en: 'Do I need a credit card or paid subscription to use Sellora?',
    a_en: 'Not at all! Sellora runs on a 100% free stack: Next.js + local SQLite database + Cheerio scraper + Google Gemini API free tier (free API key from Google AI Studio).',
    q_ur: 'Kya Sellora use karne ke liye koi monthly fee ya credit card chahiye?',
    a_ur: 'Bilkul nahi! Yeh complete stack free tools par chalta hai: Next.js + SQLite local database + Cheerio web scraper + Google Gemini API free tier (Google AI Studio se bilkul free key milti hai).',
  },
  {
    id: 'faq-7',
    category: 'Getting Started',
    q_en: 'Where can I view captured customer leads and WhatsApp numbers?',
    a_en: 'Whenever a visitor shares their name or WhatsApp number in chat, the Lead Detector Agent saves it automatically. View all leads under Dashboard > Bot > Leads with 1-click WhatsApp follow-up.',
    q_ur: 'Captured leads (WhatsApp numbers aur names) kahan dikhte hain?',
    a_ur: 'Jab bhi koi customer chat mein apna naam ya WhatsApp number share karta hai, Lead Detector Agent use automatically save kar leta hai. Aap Dashboard > Bot > Leads tab mein ja kar 1-click WhatsApp par message bhej sakte hain.',
  },
];

const CATEGORIES = ['All', 'Getting Started', 'Roman Urdu & AI', 'Website Widget', 'Pricing & Free Tier'] as const;

export default function FAQsPage() {
  const { lang } = useLanguage();
  const isUr = lang === 'ur';

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const filtered = FAQS.filter((item) => {
    const q = isUr ? item.q_ur : item.q_en;
    const a = isUr ? item.a_ur : item.a_en;
    const matchCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchSearch =
      !search.trim() ||
      q.toLowerCase().includes(search.toLowerCase()) ||
      a.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q_en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a_en,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]} />

      <main className="flex-1 overflow-x-clip">
        <section className="hero-glow py-16 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                Help Center &amp; FAQs
              </span>
              <LanguageToggle />
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
              {isUr ? (
                <>
                  Aksar Pooche Jane Wale <span className="gradient-accent-text">Sawalat</span>
                </>
              ) : (
                <>
                  Frequently Asked <span className="gradient-accent-text">Questions</span>
                </>
              )}
            </h1>
            <p className="text-slate-400 text-sm sm:text-base">
              {isUr
                ? 'Sellora setup, Roman Urdu AI agents, widget embedding, aur free API key ke baare mein mukammal maloomat.'
                : 'Everything you need to know about Sellora setup, bilingual AI agents, widget embedding, and the free stack.'}
            </p>

            {/* Search */}
            <div className="max-w-xl mx-auto pt-2">
              <input
                type="text"
                placeholder={
                  isUr
                    ? 'Sawal search karein (e.g. Roman Urdu, widget, WhatsApp, free)...'
                    : 'Search questions (e.g. Roman Urdu, widget, WhatsApp, free)...'
                }
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-5 py-3.5 rounded-2xl bg-[#0b0d14] border border-white/10 text-white placeholder-slate-500 text-sm"
              />
            </div>
          </div>
        </section>

        <section id="widget" className="py-14 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-indigo-500/25 text-white border border-indigo-400/40'
                      : 'bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Accordion */}
            <div className="space-y-3">
              {filtered.length === 0 ? (
                <div className="glass-panel rounded-2xl p-10 text-center text-slate-400 text-sm">
                  {isUr ? 'Koi matching sawal nahi mila. Aap humse ' : 'No matching questions found. You can ask us directly on the '}
                  <Link href="/contact" className="text-indigo-400 underline">
                    {isUr ? 'Contact page' : 'Contact page'}
                  </Link>
                  {isUr ? ' par direct pooch sakte hain.' : '.'}
                </div>
              ) : (
                filtered.map((item) => {
                  const isOpen = openId === item.id;
                  const question = isUr ? item.q_ur : item.q_en;
                  const answer = isUr ? item.a_ur : item.a_en;
                  return (
                    <div key={item.id} className="glass-panel rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                      >
                        <div>
                          <span className="text-[11px] font-mono text-indigo-400 block mb-1">
                            {item.category}
                          </span>
                          <span className="text-white font-semibold text-sm sm:text-base">
                            {question}
                          </span>
                        </div>
                        <span
                          className={`w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-300 flex-shrink-0 transition-transform ${
                            isOpen ? 'rotate-45 text-indigo-300' : ''
                          }`}
                        >
                          +
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/[0.05]">
                          {answer}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Still have questions */}
            <div className="mt-12 glass-panel rounded-2xl p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-white font-bold text-lg">
                  {isUr ? 'Koi aur sawal hai?' : 'Still have questions?'}
                </h3>
                <p className="text-slate-400 text-sm">
                  {isUr
                    ? 'Humari team aapko Roman Urdu ya English mein guide karne ke liye ready hai.'
                    : 'Our team is ready to guide you in English or Roman Urdu.'}
                </p>
              </div>
              <Link href="/contact" className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold text-white flex-shrink-0">
                {isUr ? 'Rabta Karein →' : 'Contact Us →'}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
