// app/robots.ts - Robots.txt with Sitemap reference & private route rules
import type { MetadataRoute } from 'next';

const BASE_URL = 'https://sellora-dun-omega.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/pricing', '/about', '/ceo-message', '/faqs', '/contact', '/privacy', '/terms'],
        disallow: ['/api/', '/dashboard/', '/admin/', '/login/', '/chat/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
