// components/Breadcrumbs.tsx - Accessible Breadcrumbs + BreadcrumbList JSON-LD
import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const baseUrl = 'https://sellora-dun-omega.vercel.app';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: item.href ? `${baseUrl}${item.href}` : undefined,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-1">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          {items.map((item, idx) => (
            <li key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true" className="text-slate-600">/</span>}
              {item.href && idx < items.length - 1 ? (
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-indigo-300 font-medium" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
