'use client';
// app/pricing/page.tsx - Sellora Pricing & Payment Page (PKR/USD + EasyPaisa + HBL + WhatsApp)
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import LanguageToggle from '@/components/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';

const WHATSAPP_NUMBER = '923182359380';
const EASYPAISA_NUMBER = '923182359380';
const HBL_ACCOUNT = '08787900366903';
const HBL_IBAN = 'PK23HABB0008787900366903';

export default function PricingPage() {
  const { lang } = useLanguage();
  const isUr = lang === 'ur';

  const [currency, setCurrency] = useState<'PKR' | 'USD'>('PKR');
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<string>('Pro');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const plans = [
    {
      id: 'Starter',
      name: 'Starter',
      badge: isUr ? 'Free Trial' : 'Free Trial',
      pkrMonthly: 'Rs. 0',
      pkrYearly: 'Rs. 0',
      usdMonthly: '$0',
      usdYearly: '$0',
      period: isUr ? 'Hamesha Free' : 'Free Forever',
      desc: isUr
        ? 'Try karne ke liye — apni website par pehla AI chatbot test karein.'
        : 'Perfect for trying Sellora AI on your first website.',
      features: isUr
        ? [
            '1 Website Bot',
            'Up to 10 Pages Crawl',
            'Roman Urdu + English AI Replies',
            'Sellora Branding on Widget',
            '1-Line Embed Script',
          ]
        : [
            '1 Website Bot',
            'Up to 10 Pages Crawl',
            'Roman Urdu + English AI Replies',
            'Sellora Branding on Widget',
            '1-Line Embed Script',
          ],
      highlight: false,
      isFree: true,
    },
    {
      id: 'Pro',
      name: 'Pro',
      badge: isUr ? 'Sabse Popular' : 'Most Popular',
      pkrMonthly: 'Rs. 2,999',
      pkrYearly: 'Rs. 2,399',
      usdMonthly: '$15',
      usdYearly: '$12',
      period: isUr ? '/ month' : '/ month',
      desc: isUr
        ? 'Growing stores aur brands ke liye jo WhatsApp leads chahte hain.'
        : 'Ideal for growing brands capturing WhatsApp leads 24/7.',
      features: isUr
        ? [
            '3 Website Bots',
            'Unlimited Pages Crawl',
            'Roman Urdu + English AI',
            'Automatic WhatsApp Lead Capture',
            'No Sellora Branding (Clean Widget)',
          ]
        : [
            '3 Website Bots',
            'Unlimited Pages Crawl',
            'Roman Urdu + English AI',
            'Automatic WhatsApp Lead Capture',
            'No Sellora Branding (Clean Widget)',
          ],
      highlight: true,
      isFree: false,
    },
    {
      id: 'Business / Agency',
      name: 'Business / Agency',
      badge: isUr ? 'Agency Scale' : 'Agency Scale',
      pkrMonthly: 'Rs. 7,999',
      pkrYearly: 'Rs. 6,399',
      usdMonthly: '$39',
      usdYearly: '$31',
      period: isUr ? '/ month' : '/ month',
      desc: isUr
        ? 'Agencies aur high-volume businesses ke liye complete power.'
        : 'Built for agencies and high-volume businesses managing multiple clients.',
      features: isUr
        ? [
            '10+ Website Bots',
            'Custom Prompt Tuning',
            'Priority WhatsApp & Setup Support',
            'No Sellora Branding',
            'Multi-Client Lead Dashboard',
          ]
        : [
            '10+ Website Bots',
            'Custom Prompt Tuning',
            'Priority Support & Setup Help',
            'No Sellora Branding',
            'Multi-Client Lead Dashboard',
          ],
      highlight: false,
      isFree: false,
    },
  ];

  const getPrice = (plan: (typeof plans)[number]) => {
    if (currency === 'PKR') {
      return billing === 'monthly' ? plan.pkrMonthly : plan.pkrYearly;
    }
    return billing === 'monthly' ? plan.usdMonthly : plan.usdYearly;
  };

  const getWhatsAppUrl = (planName: string, priceText: string) => {
    const msg = `Assalam o Alaikum! Main Sellora AI ka "${planName}" plan (${priceText} - ${billing}) activate karwana chahta hoon. Payment screenshot share kar raha hoon.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: isUr ? 'Rates / Pricing' : 'Pricing' }]} />

      <main className="flex-1 overflow-x-clip">
        {/* Hero */}
        <section className="hero-glow py-14 sm:py-16 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                {isUr ? 'Simple & Transparent Rates' : 'Simple & Transparent Pricing'}
              </span>
              <LanguageToggle />
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {isUr ? (
                <>
                  Apne Business Ke Liye <span className="gradient-accent-text">Sahi Plan</span> Chunein
                </>
              ) : (
                <>
                  Choose the Right <span className="gradient-accent-text">Sellora Plan</span>
                </>
              )}
            </h1>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
              {isUr
                ? 'Free trial se shuru karein ya Pro / Agency plan le kar EasyPaisa / HBL Bank Transfer ke zariye WhatsApp par foran activate karwayein.'
                : 'Start free or upgrade to Pro or Business/Agency. Pay easily via EasyPaisa or HBL Bank Transfer (IBFT) and activate directly on WhatsApp.'}
            </p>

            {/* Currency & Billing Controls */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <div className="inline-flex p-1 rounded-xl bg-white/[0.04] border border-white/10">
                <button
                  type="button"
                  onClick={() => setCurrency('PKR')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    currency === 'PKR' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  PKR (Rs.)
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    currency === 'USD' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  USD ($)
                </button>
              </div>

              <div className="inline-flex p-1 rounded-xl bg-white/[0.04] border border-white/10">
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    billing === 'monthly' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isUr ? 'Monthly' : 'Monthly'}
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('yearly')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    billing === 'yearly' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isUr ? 'Yearly (20% Off)' : 'Yearly (Save 20%)'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-14 px-4 sm:px-6 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan) => {
              const price = getPrice(plan);
              const isSelected = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  className={`glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                    plan.highlight
                      ? 'border-indigo-400/50 ring-1 ring-indigo-500/30 shadow-2xl shadow-indigo-500/15'
                      : ''
                  } ${isSelected && !plan.isFree ? 'ring-2 ring-emerald-400/50' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h2 className="text-xl font-extrabold text-white">{plan.name}</h2>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                          plan.highlight
                            ? 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40'
                            : 'bg-white/[0.05] text-slate-300 border-white/10'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5 mb-2">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white">{price}</span>
                      {!plan.isFree && <span className="text-xs text-slate-400">{plan.period}</span>}
                    </div>
                    {plan.isFree && (
                      <p className="text-xs text-emerald-400 font-medium mb-2">{plan.period}</p>
                    )}

                    <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">{plan.desc}</p>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <svg
                            className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.isFree ? (
                    <Link
                      href="/dashboard/create"
                      className="w-full py-3.5 px-4 rounded-xl text-center text-sm font-semibold text-white bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 transition-all"
                    >
                      {isUr ? 'Free Shuru Karein →' : 'Start Free Trial →'}
                    </Link>
                  ) : (
                    <div className="space-y-2.5">
                      <a
                        href={getWhatsAppUrl(plan.name, price)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary w-full py-3.5 px-4 rounded-xl text-center text-sm font-semibold text-white block"
                      >
                        {isUr ? 'Order on WhatsApp →' : 'Order on WhatsApp →'}
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPlan(plan.id);
                          document.getElementById('payment-details')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full py-2.5 px-4 rounded-xl text-center text-xs font-semibold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-400/25 transition-all"
                      >
                        {isUr ? 'EasyPaisa / HBL Details Dekhein' : 'View EasyPaisa / HBL Details'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Payment Details Section (EasyPaisa + HBL + WhatsApp Activation) */}
        <section id="payment-details" className="py-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto glass-panel rounded-3xl p-6 sm:p-10 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                {isUr ? 'Zero Gateway Fees • Instant Activation' : 'Direct Local Payments (Pakistan)'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isUr
                  ? 'EasyPaisa ya HBL Bank Transfer (IBFT) Se Pay Karein'
                  : 'Pay via EasyPaisa or HBL Bank Transfer (IBFT)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                {isUr
                  ? `Selected Plan: "${selectedPlan}" — Neeche diye gaye account par payment bhej kar WhatsApp par screenshot send karein, hum aapka plan foran activate kar denge.`
                  : `Selected Plan: "${selectedPlan}" — Transfer your plan amount to either account below and send the payment screenshot on WhatsApp for instant activation.`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* EasyPaisa Card */}
              <div className="p-6 rounded-2xl bg-[#070910] border border-emerald-500/25 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-emerald-400">EasyPaisa</span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                    Mobile Wallet
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="text-xs text-slate-400">
                    {isUr ? 'EasyPaisa Account Number' : 'Account Number'}
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <span className="font-mono text-sm sm:text-base font-bold text-white">
                      {EASYPAISA_NUMBER}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('ep', EASYPAISA_NUMBER)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 transition-all"
                    >
                      {copiedKey === 'ep' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              {/* HBL Bank Card */}
              <div className="p-6 rounded-2xl bg-[#070910] border border-indigo-500/25 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-indigo-300">HBL Bank (IBFT)</span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
                    Bank Transfer
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Account Number</div>
                    <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="font-mono text-xs sm:text-sm font-bold text-white break-all">
                        {HBL_ACCOUNT}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText('hbl_acc', HBL_ACCOUNT)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/15 text-indigo-300 hover:bg-indigo-500/25 flex-shrink-0"
                      >
                        {copiedKey === 'hbl_acc' ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-400 mb-1">IBAN</div>
                    <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="font-mono text-xs sm:text-sm font-bold text-white break-all">
                        {HBL_IBAN}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText('hbl_iban', HBL_IBAN)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/15 text-indigo-300 hover:bg-indigo-500/25 flex-shrink-0"
                      >
                        {copiedKey === 'hbl_iban' ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom WhatsApp Screenshot CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
              <p className="text-xs sm:text-sm text-slate-300 text-center sm:text-left">
                {isUr
                  ? 'Payment bhejne ke baad screenshot WhatsApp par send karein — activation sirf 5 minute mein!'
                  : 'After sending payment, share your screenshot on WhatsApp for instant plan activation.'}
              </p>
              <a
                href={getWhatsAppUrl(
                  selectedPlan,
                  getPrice(plans.find((p) => p.id === selectedPlan) || plans[1])
                )}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/25 flex-shrink-0"
              >
                {isUr ? 'WhatsApp Par Screenshot Bhejein →' : 'Send Screenshot on WhatsApp →'}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
