// app/layout.tsx - Root Layout with Global SEO Metadata, OpenGraph, Twitter & JSON-LD
import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';

const BASE_URL = 'https://sellora-dun-omega.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'Sellora AI — Autonomous Website Chatbot Builder',
  description:
    'Turn any website into a 24/7 autonomous AI sales rep speaking fluent Roman Urdu and English. Crawl pages and capture WhatsApp leads free.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Sellora AI',
    title: 'Sellora AI — Autonomous Website Chatbot Builder',
    description:
      'Turn any website into a 24/7 autonomous AI sales rep speaking fluent Roman Urdu and English.',
    images: [
      {
        url: '/sellora-logo.jpg',
        width: 1024,
        height: 1024,
        alt: 'Sellora AI Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sellora AI — Autonomous Website Chatbot Builder',
    description:
      'Turn any website into a 24/7 autonomous AI sales rep speaking fluent Roman Urdu and English.',
    images: ['/sellora-logo.jpg'],
  },
  icons: {
    icon: '/sellora-logo.png',
    apple: '/sellora-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Sellora AI',
        url: BASE_URL,
        logo: `${BASE_URL}/sellora-logo.jpg`,
        description:
          'Autonomous multi-agent AI website chatbot builder with Roman Urdu and English support.',
      },
      {
        '@type': 'WebSite',
        name: 'Sellora AI',
        url: BASE_URL,
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Sellora AI Chatbot Builder',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="bg-[#05060a] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
