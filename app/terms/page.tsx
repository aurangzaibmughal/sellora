// app/terms/page.tsx - Sellora Terms of Service
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Terms of Service — Sellora AI',
  description:
    'Review Sellora AI’s Terms of Service for using our autonomous multi-agent website chatbot builder, embed widget, and dashboard.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms of Service — Sellora AI',
    description: 'Terms of Service for using Sellora AI website chatbots and embed widgets.',
    url: '/terms',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service — Sellora AI',
    description: 'Terms of Service for using Sellora AI website chatbots and embed widgets.',
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Terms of Service</h1>
          <p className="text-xs text-slate-400">Last updated: December 6, 2026</p>

          <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
            <h2 className="text-lg font-bold text-white">1. Acceptable Use</h2>
            <p>
              You agree to crawl only websites that you own or have explicit permission to index, and to use Sellora AI chatbots in compliance with applicable laws.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
            <h2 className="text-lg font-bold text-white">2. AI Responses</h2>
            <p>
              Sellora AI generates responses grounded in your crawled website content using Google Gemini and fallback heuristics. You remain responsible for reviewing pricing and policy accuracy displayed on your website.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
            <h2 className="text-lg font-bold text-white">3. Service Availability</h2>
            <p>
              Sellora AI is provided on an &ldquo;as is&rdquo; basis. We may update features, security protections, or limits to keep the platform reliable.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
