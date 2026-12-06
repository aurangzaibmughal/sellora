// app/privacy/page.tsx - Sellora Privacy Policy
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Privacy Policy — Sellora AI',
  description:
    'Read Sellora AI’s Privacy Policy covering Google OAuth sign-in, website crawl data, chat sessions, and lead storage practices.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy — Sellora AI',
    description: 'How Sellora AI handles authentication, website crawling, and chat lead data.',
    url: '/privacy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy — Sellora AI',
    description: 'How Sellora AI handles authentication, website crawling, and chat lead data.',
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      <Navbar />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
          <p className="text-xs text-slate-400">Last updated: December 6, 2026</p>

          <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
            <h2 className="text-lg font-bold text-white">1. Information We Collect</h2>
            <p>
              When you sign in to Sellora AI using Google OAuth or email registration, we store your name, email address, and optional profile avatar solely to manage your chatbot workspace.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
            <h2 className="text-lg font-bold text-white">2. Website Crawling &amp; Chat Data</h2>
            <p>
              Sellora crawls only the public website URLs you submit to build your chatbot’s knowledge base. Visitor chat messages and voluntarily shared WhatsApp numbers are stored for your dashboard lead management.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
            <h2 className="text-lg font-bold text-white">3. Data Deletion &amp; Contact</h2>
            <p>
              You can delete your chatbots at any time from your dashboard. For account or data removal requests, please reach out via our Contact page.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
