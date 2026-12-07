'use client';
// app/ceo-message/page.tsx - Founder & CEO Message Page (English + Urdu Click Toggle)
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import LanguageToggle from '@/components/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';

export default function CeoMessagePage() {
  const { lang } = useLanguage();
  const isUr = lang === 'ur';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Aurangzaib Mughal',
    jobTitle: 'Founder & CEO',
    worksFor: {
      '@type': 'Organization',
      name: 'Sellora AI',
      url: 'https://sellora-dun-omega.vercel.app',
    },
    image: 'https://sellora-dun-omega.vercel.app/ceo-aurangzaib.jpg',
    url: 'https://sellora-dun-omega.vercel.app/ceo-message',
  };

  const pillars = isUr
    ? [
        {
          title: 'Better Ideas, Bigger Impact',
          desc: 'Har business ko modern AI tools milne chahiyen — bina kisi technical mushkil ya mehnge monthly bills ke.',
        },
        {
          title: 'Apni Zubaan Mein Growth',
          desc: 'Pakistan aur global markets mein customers Roman Urdu aur English mein baat karte hain — Sellora dono zubanon mein sales close karta hai.',
        },
        {
          title: '24/7 Autonomous Execution',
          desc: 'Aap sote rahein ya kaam par hon, Sellora ke 4 AI agents aapki website par har visitor ko guide aur lead capture karte hain.',
        },
      ]
    : [
        {
          title: 'Better Ideas, Bigger Impact',
          desc: 'Every ambitious business deserves enterprise-grade AI automation without steep technical barriers or costly subscriptions.',
        },
        {
          title: 'Built for Real Conversations',
          desc: 'Customers across Pakistan and global markets communicate naturally in both English and Roman Urdu — Sellora masters both.',
        },
        {
          title: '24/7 Autonomous Growth',
          desc: 'While you focus on building your brand, Sellora’s 4 specialized AI agents greet visitors, answer accurately, and capture WhatsApp leads.',
        },
      ];

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: isUr ? 'CEO Ka Paigham' : 'CEO Message' },
        ]}
      />

      <main className="flex-1 overflow-x-clip">
        {/* Hero */}
        <section className="hero-glow py-12 sm:py-16 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                {isUr ? 'Founder & CEO Ka Paigham' : 'Message from the CEO'}
              </span>
              <LanguageToggle />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Executive Portrait */}
              <div className="lg:col-span-5 min-w-0">
                <div className="glass-panel rounded-3xl p-4 sm:p-5 space-y-4">
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 aspect-[4/5] bg-[#090b12]">
                    <img
                      src="/ceo-aurangzaib.jpg"
                      alt="Aurangzaib Mughal — Founder & CEO of Sellora AI"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05060a] via-[#05060a]/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-lg sm:text-xl font-extrabold text-white">
                        Aurangzaib Mughal
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-indigo-300">
                        Founder &amp; CEO — Sellora AI
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-sm font-bold text-white">Sellora AI</div>
                      <div className="text-[11px] text-slate-400">
                        {isUr ? 'Founder & Developer' : 'Founder & Lead Architect'}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-sm font-bold text-emerald-400">24/7 AI</div>
                      <div className="text-[11px] text-slate-400">
                        Roman Urdu &amp; English
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Content */}
              <div className="lg:col-span-7 min-w-0 space-y-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  {isUr ? (
                    <>
                      Har Website Ko{' '}
                      <span className="gradient-accent-text">Zinda Aur Baat-Cheet</span>{' '}
                      Ke Qabil Banana
                    </>
                  ) : (
                    <>
                      Giving Every Website a{' '}
                      <span className="gradient-accent-text">Voice That Converts</span>
                    </>
                  )}
                </h1>

                <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5 text-slate-300 text-sm sm:text-base leading-relaxed">
                  {isUr ? (
                    <>
                      <p className="text-white font-semibold text-base sm:text-lg">
                        Assalam o Alaikum! Main Aurangzaib Mughal hoon, Sellora AI ka Founder aur Developer.
                      </p>
                      <p>
                        Aaj ke digital daur mein har business ki website hoti hai, lekin jab customer raat ke 12 baje website par aata hai aur Roman Urdu ya English mein sawal poochta hai, to fori jawab na milne ki wajah se woh sale zaya ho jati hai.
                      </p>
                      <p>
                        <strong>Sellora AI</strong> isi maslay ka hal hai. Humne ek aisa autonomous multi-agent system banaya hai jo sirf aapki website ka URL le kar 2 minute mein poora business samajh leta hai — aur aapke customers se bilkul insaanon ki tarah Roman Urdu aur English mein baat karke unka WhatsApp number aur order lead capture karta hai.
                      </p>
                      <p>
                        Mera vision simple hai: <strong>Better Ideas, Bigger Impact.</strong> Chahe aap ek chhota online store chala rahe hon ya ek badi agency, technology aapko aage badhane ke liye aasaan aur accessible honi chahiye.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-white font-semibold text-base sm:text-lg">
                        Welcome to Sellora AI — I&apos;m Aurangzaib Mughal, Founder &amp; Developer.
                      </p>
                      <p>
                        Businesses invest heavily in building websites, yet most visitors leave within seconds when nobody is available to answer their questions in real time—especially when customers naturally type in Roman Urdu or English.
                      </p>
                      <p>
                        I built <strong>Sellora AI</strong> to solve this exact gap. By combining automated website crawling with 4 specialized AI agents, Sellora turns any URL into a 24/7 autonomous sales representative in under 2 minutes—delivering grounded answers and capturing qualified WhatsApp leads effortlessly.
                      </p>
                      <p>
                        Our philosophy is simple: <strong>Better Ideas, Bigger Impact.</strong> Powerful AI automation shouldn&apos;t be locked behind complex engineering or expensive subscriptions—it should empower every founder and brand to execute and grow.
                      </p>
                    </>
                  )}

                  <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-white font-bold text-base">Aurangzaib Mughal</div>
                      <div className="text-xs text-indigo-300">Founder &amp; CEO, Sellora AI</div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href="/dashboard/create"
                        className="btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white"
                      >
                        {isUr ? 'Chatbot Banayein →' : 'Launch Your Bot →'}
                      </Link>
                      <Link
                        href="/contact"
                        className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10"
                      >
                        {isUr ? 'Rabta Karein' : 'Contact Team'}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Pillars */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((item, idx) => (
              <div key={item.title} className="glass-panel glass-panel-hover rounded-2xl p-6">
                <div className="text-xs font-mono text-indigo-400 mb-2">0{idx + 1}</div>
                <h2 className="text-lg font-bold text-white mb-2">{item.title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
