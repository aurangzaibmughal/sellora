// lib/crawler.ts - FREE website scraper using cheerio
import * as cheerio from 'cheerio';

export interface CrawledPage {
  url: string;
  title: string;
  content: string;
}

// Clean and extract text from HTML
function extractText(html: string): string {
  const $ = cheerio.load(html);

  // Remove unwanted tags
  $('script, style, noscript, nav, footer, header, .cookie-banner, #cookie, [role="banner"]').remove();

  // Get main content
  const bodyText = $('body').text();
  return bodyText
    .replace(/\s+/g, ' ')
    .replace(/\n+/g, '\n')
    .trim()
    .substring(0, 8000); // limit per page
}

// Get all internal links from a page
function extractLinks(html: string, baseUrl: string): string[] {
  const $ = cheerio.load(html);
  const links: Set<string> = new Set();
  const base = new URL(baseUrl);

  $('a[href]').each((_, el) => {
    const href = $(el).attr('href');
    if (!href) return;
    try {
      const url = new URL(href, baseUrl);
      if (url.hostname === base.hostname && !url.pathname.match(/\.(jpg|jpeg|png|gif|pdf|zip|css|js|svg|ico|woff)$/i)) {
        links.add(url.origin + url.pathname);
      }
    } catch {}
  });

  return Array.from(links).slice(0, 20); // max 20 links per page
}

// Crawl a single URL
async function crawlPage(url: string): Promise<CrawledPage | null> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SelloraBot/1.0)',
        'Accept': 'text/html,application/xhtml+xml',
      },
      signal: AbortSignal.timeout(10000), // 10 second timeout
    });

    if (!response.ok) return null;

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return null;

    const html = await response.text();
    const $ = cheerio.load(html);
    const title = $('title').text().trim() || url;
    const content = extractText(html);

    if (content.length < 50) return null;

    return { url, title, content };
  } catch {
    return null;
  }
}

// Split content into smaller chunks for RAG
export function chunkContent(content: string, chunkSize: number = 500): string[] {
  const sentences = content.split(/(?<=[.!?।])\s+/);
  const chunks: string[] = [];
  let currentChunk = '';

  for (const sentence of sentences) {
    if ((currentChunk + sentence).length > chunkSize && currentChunk) {
      chunks.push(currentChunk.trim());
      currentChunk = sentence;
    } else {
      currentChunk += ' ' + sentence;
    }
  }

  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }

  return chunks.filter(c => c.length > 30);
}

// Main crawl function - crawl entire website (FREE, no paid API)
export async function crawlWebsite(
  startUrl: string,
  maxPages: number = 15,
  onProgress?: (page: number, total: number, url: string) => void
): Promise<CrawledPage[]> {
  const visited = new Set<string>();
  const toVisit: string[] = [startUrl];
  const results: CrawledPage[] = [];

  while (toVisit.length > 0 && results.length < maxPages) {
    const url = toVisit.shift()!;
    if (visited.has(url)) continue;
    visited.add(url);

    onProgress?.(results.length + 1, maxPages, url);

    const page = await crawlPage(url);
    if (page) {
      results.push(page);

      // Get more links from first few pages
      if (results.length <= 5) {
        try {
          const response = await fetch(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SelloraBot/1.0)' },
            signal: AbortSignal.timeout(10000),
          });
          const html = await response.text();
          const links = extractLinks(html, startUrl);
          for (const link of links) {
            if (!visited.has(link)) toVisit.push(link);
          }
        } catch {}
      }
    }

    // Small delay to be polite
    await new Promise(r => setTimeout(r, 300));
  }

  return results;
}
