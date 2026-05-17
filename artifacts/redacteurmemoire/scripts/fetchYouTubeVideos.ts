#!/usr/bin/env node
/**
 * Fetches the latest videos from the Rédacteur Mémoire YouTube channel via the
 * public RSS feed (no API key required) and writes them to
 * `public/youtube-videos.json`.
 *
 * Run: pnpm --filter @workspace/redacteurmemoire run yt:fetch
 */
import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const CHANNEL_ID = "UC_w5DlB_0TkN-6w7BrXLc7Q";
const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

type VideoEntry = {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  publishedISO: string;
  views: number;
  isShort: boolean;
};

function extractBlock(xml: string, tag: string): string[] {
  const re = new RegExp(`<${tag}[\\s\\S]*?</${tag}>`, "g");
  return xml.match(re) ?? [];
}

function extractTag(xml: string, tag: string): string | null {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`);
  const m = xml.match(re);
  return m ? m[1].trim() : null;
}

function extractAttr(xml: string, tag: string, attr: string): string | null {
  const re = new RegExp(`<${tag}[^>]*\\s${attr}="([^"]+)"`);
  const m = xml.match(re);
  return m ? m[1] : null;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

async function main() {
  console.log(`Fetching ${RSS_URL}…`);
  const res = await fetch(RSS_URL, {
    headers: { "User-Agent": "Mozilla/5.0 (RedacteurMemoireBot)" },
  });
  if (!res.ok) {
    throw new Error(`RSS fetch failed: ${res.status} ${res.statusText}`);
  }
  const xml = await res.text();

  const entries: VideoEntry[] = [];
  for (const block of extractBlock(xml, "entry")) {
    const id = extractTag(block, "yt:videoId");
    const title = extractTag(block, "title");
    const url = extractAttr(block, "link", "href");
    const publishedISO = extractTag(block, "published");
    const description = extractTag(block, "media:description") ?? "";
    const thumbnail = extractAttr(block, "media:thumbnail", "url");
    const viewsAttr = extractAttr(block, "media:statistics", "views");

    if (!id || !title || !url) continue;

    entries.push({
      id,
      title: decodeEntities(title),
      description: decodeEntities(description).slice(0, 600),
      url,
      thumbnail: thumbnail ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      publishedISO: publishedISO ?? new Date().toISOString(),
      views: viewsAttr ? parseInt(viewsAttr, 10) : 0,
      isShort: url.includes("/shorts/"),
    });
  }

  if (entries.length === 0) {
    throw new Error("No videos parsed from RSS feed.");
  }

  entries.sort((a, b) => b.publishedISO.localeCompare(a.publishedISO));

  const payload = {
    channelId: CHANNEL_ID,
    channelUrl: "https://www.youtube.com/@redacteurmemoire",
    channelName: "Rédacteur Mémoire",
    subscribers: 16000,
    fetchedAtISO: new Date().toISOString(),
    videos: entries,
  };

  const outPath = resolve(__dirname, "../public/youtube-videos.json");
  writeFileSync(outPath, JSON.stringify(payload, null, 2), "utf8");
  console.log(`✓ Wrote ${entries.length} videos to public/youtube-videos.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
