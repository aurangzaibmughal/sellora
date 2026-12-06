// app/about/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Sellora AI — 4-Agent Bilingual Chatbot Engine',
  description:
    'Discover how Sellora uses 4 specialized AI agents, Gemini AI, and website crawling to deliver fluent Roman Urdu and English customer support.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Sellora AI — 4-Agent Bilingual Chatbot Engine',
    description:
      'Discover how Sellora uses 4 specialized AI agents for Roman Urdu and English website sales.',
    url: '/about',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Sellora AI — 4-Agent Bilingual Chatbot Engine',
    description:
      'Discover how Sellora uses 4 specialized AI agents for Roman Urdu and English website sales.',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
