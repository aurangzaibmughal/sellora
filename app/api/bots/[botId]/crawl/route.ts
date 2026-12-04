// app/api/bots/[botId]/crawl/route.ts - Crawl website & build knowledge base (Supabase + SQLite)
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { execute, queryOne } from '@/lib/db';
import { crawlWebsite, chunkContent } from '@/lib/crawler';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ botId: string }> }
) {
  const { botId } = await params;

  try {
    const bot = await queryOne<any>('SELECT * FROM bots WHERE id = ?', [botId]);

    if (!bot) {
      return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
    }

    await execute("UPDATE bots SET status = 'crawling' WHERE id = ?", [botId]);
    await execute('DELETE FROM knowledge_chunks WHERE bot_id = ?', [botId]);

    let pagesCount = 0;
    let chunksCount = 0;

    const pages = await crawlWebsite(bot.website_url, 15, (current, total, url) => {
      console.log(`Crawling page ${current}/${total}: ${url}`);
    });

    for (const page of pages) {
      const chunks = chunkContent(`${page.title}\n\n${page.content}`);
      for (let i = 0; i < chunks.length; i++) {
        await execute(
          'INSERT INTO knowledge_chunks (id, bot_id, content, source_url, chunk_index) VALUES (?, ?, ?, ?, ?)',
          [uuidv4(), botId, chunks[i], page.url, i]
        );
        chunksCount++;
      }
      pagesCount++;
    }

    await execute(
      "UPDATE bots SET status = 'ready', pages_crawled = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [pagesCount, botId]
    );

    return NextResponse.json({
      success: true,
      pages_crawled: pagesCount,
      chunks_created: chunksCount,
    });
  } catch (error) {
    console.error('Crawl error:', error);
    await execute("UPDATE bots SET status = 'error' WHERE id = ?", [botId]).catch(() => {});
    return NextResponse.json({ error: 'Crawling failed' }, { status: 500 });
  }
}
