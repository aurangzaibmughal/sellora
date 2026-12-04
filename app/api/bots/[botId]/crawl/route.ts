// app/api/bots/[botId]/crawl/route.ts - Crawl website & build knowledge base
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import getDb from '@/lib/db';
import { crawlWebsite, chunkContent } from '@/lib/crawler';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ botId: string }> }
) {
  const { botId } = await params;

  try {
    const db = getDb();
    const bot = db.prepare('SELECT * FROM bots WHERE id = ?').get(botId) as any;

    if (!bot) {
      return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
    }

    // Update status to crawling
    db.prepare("UPDATE bots SET status = 'crawling' WHERE id = ?").run(botId);

    // Delete old knowledge chunks
    db.prepare('DELETE FROM knowledge_chunks WHERE bot_id = ?').run(botId);

    let pagesCount = 0;
    let chunksCount = 0;

    // Crawl the website
    const pages = await crawlWebsite(bot.website_url, 15, (current, total, url) => {
      console.log(`Crawling page ${current}/${total}: ${url}`);
    });

    // Store chunks in SQLite
    const insertChunk = db.prepare(
      'INSERT INTO knowledge_chunks (id, bot_id, content, source_url, chunk_index) VALUES (?, ?, ?, ?, ?)'
    );

    for (const page of pages) {
      const chunks = chunkContent(`${page.title}\n\n${page.content}`);
      for (let i = 0; i < chunks.length; i++) {
        insertChunk.run(uuidv4(), botId, chunks[i], page.url, i);
        chunksCount++;
      }
      pagesCount++;
    }

    // Update bot status
    db.prepare(
      "UPDATE bots SET status = 'ready', pages_crawled = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
    ).run(pagesCount, botId);

    return NextResponse.json({
      success: true,
      pages_crawled: pagesCount,
      chunks_created: chunksCount,
    });
  } catch (error) {
    console.error('Crawl error:', error);
    // Reset bot status on error
    getDb()
      .prepare("UPDATE bots SET status = 'error' WHERE id = ?")
      .run(botId);
    return NextResponse.json({ error: 'Crawling failed' }, { status: 500 });
  }
}
