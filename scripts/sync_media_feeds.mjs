/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 * Founder: B. R. Shriradhakrishnasharnam
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

// Syncs official public YouTube Atom RSS feeds (zero API keys required)
// into ./data/official-media-feeds.json for Shriradhakrishna Sarvam.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'data', 'official-media-feeds.json');

const CHANNELS = {
  records: {
    key: 'records',
    name: 'Shriradhakrishnasharnam Records',
    handle: '@ShriradhakrishnasharnamRecords',
    channelId: 'UC8E-CUve6d_cVyjhIBNE2Jg',
    uploadsPlaylistId: 'UU8E-CUve6d_cVyjhIBNE2Jg',
    channelUrl: 'https://www.youtube.com/@ShriradhakrishnasharnamRecords',
    subscribeUrl: 'https://www.youtube.com/@ShriradhakrishnasharnamRecords?sub_confirmation=1',
    rssUrl: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC8E-CUve6d_cVyjhIBNE2Jg',
    isShorts: false
  },
  shorts: {
    key: 'shorts',
    name: 'Shriradhakrishnasharnam Shorts',
    handle: '@ShriradhakrishnasharnamShorts',
    channelId: 'UC-fYCx5PmsQeMJwmQ6NfxCw',
    uploadsPlaylistId: 'UU-fYCx5PmsQeMJwmQ6NfxCw',
    shortsPlaylistId: 'UUSH-fYCx5PmsQeMJwmQ6NfxCw',
    channelUrl: 'https://www.youtube.com/@ShriradhakrishnasharnamShorts',
    subscribeUrl: 'https://www.youtube.com/@ShriradhakrishnasharnamShorts?sub_confirmation=1',
    rssUrl: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC-fYCx5PmsQeMJwmQ6NfxCw',
    isShorts: true
  }
};

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(parseInt(num, 10)))
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

function tagText(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)</${tagName}>`, 'i');
  const m = block.match(re);
  return m ? decodeXmlEntities(m[1]).trim() : '';
}

function attrVal(block, tagName, attrName) {
  const re = new RegExp(`<${tagName}[^>]*\\b${attrName}="([^"]*)"[^>]*/?>`, 'i');
  const m = block.match(re);
  return m ? decodeXmlEntities(m[1]).trim() : '';
}

function excerptDescription(raw) {
  const cleaned = String(raw || '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= 220) return cleaned;
  return `${cleaned.slice(0, 217).trimEnd()}…`;
}

function parseAtomFeed(xml, meta) {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  const items = [];
  for (const entry of entries) {
    const id = tagText(entry, 'yt:videoId');
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) continue;
    const title = tagText(entry, 'title') || meta.name;
    const publishedAt = tagText(entry, 'published');
    const updatedAt = tagText(entry, 'updated') || publishedAt;
    const link = attrVal(entry, 'link', 'href') || (meta.isShorts ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`);
    const description = tagText(entry, 'media:description');
    const viewsRaw = attrVal(entry, 'media:statistics', 'views');
    const views = Number.isFinite(Number(viewsRaw)) ? Number(viewsRaw) : 0;

    items.push({
      id,
      title,
      publishedAt,
      updatedAt,
      url: link,
      thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      descriptionExcerpt: excerptDescription(description),
      views,
      channelId: meta.channelId,
      channelHandle: meta.handle,
      channelName: meta.name,
      isShort: meta.isShorts
    });
  }
  return items;
}

async function readExisting() {
  try {
    const raw = await fs.readFile(OUT_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function fetchChannel(meta, existingChannel) {
  try {
    const res = await fetch(meta.rssUrl, {
      headers: { 'User-Agent': 'ShriradhakrishnaSarvam-FeedSync/1.0 (+https://github.com/Shriradhakrishnasharnam-Informatics/shriradhakrishna-sarvam)' },
      signal: AbortSignal.timeout(20000)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = parseAtomFeed(xml, meta);
    if (!items.length && existingChannel && Array.isArray(existingChannel.items) && existingChannel.items.length) {
      console.warn(`[warn] Empty RSS for ${meta.handle}, keeping ${existingChannel.items.length} cached items.`);
      return { ...meta, rssSynced: false, items: existingChannel.items };
    }
    console.log(`[ok] ${meta.handle} (${meta.channelId}): ${items.length} items`);
    return {
      key: meta.key,
      name: meta.name,
      handle: meta.handle,
      channelId: meta.channelId,
      uploadsPlaylistId: meta.uploadsPlaylistId,
      ...(meta.shortsPlaylistId ? { shortsPlaylistId: meta.shortsPlaylistId } : {}),
      channelUrl: meta.channelUrl,
      subscribeUrl: meta.subscribeUrl,
      rssUrl: meta.rssUrl,
      isShorts: meta.isShorts,
      rssSynced: true,
      items
    };
  } catch (err) {
    console.warn(`[warn] Failed RSS fetch for ${meta.handle}: ${err.message}`);
    return {
      key: meta.key,
      name: meta.name,
      handle: meta.handle,
      channelId: meta.channelId,
      uploadsPlaylistId: meta.uploadsPlaylistId,
      ...(meta.shortsPlaylistId ? { shortsPlaylistId: meta.shortsPlaylistId } : {}),
      channelUrl: meta.channelUrl,
      subscribeUrl: meta.subscribeUrl,
      rssUrl: meta.rssUrl,
      isShorts: meta.isShorts,
      rssSynced: false,
      items: (existingChannel && Array.isArray(existingChannel.items)) ? existingChannel.items : []
    };
  }
}

async function main() {
  const existing = await readExisting();
  const [records, shorts] = await Promise.all([
    fetchChannel(CHANNELS.records, existing?.channels?.records),
    fetchChannel(CHANNELS.shorts, existing?.channels?.shorts)
  ]);

  const payload = {
    schema: 'shriradhakrishna-official-media-feeds/v1',
    updatedAt: new Date().toISOString(),
    source: 'YouTube Public Atom RSS Feeds (zero API keys)',
    channels: {
      records,
      shorts
    }
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`[done] Wrote ${OUT_FILE} (records=${records.items.length}, shorts=${shorts.items.length})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
