/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 * Founder: B. R. Shriradhakrishnasharnam
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

// Automated verification suite for Shriradhakrishna Sarvam official media embeds,
// Subscribe/Follow outbound URLs, resilient X fallback state machine, CSP, and
// Hindi Vault terminology (सुरक्षित कोष / कोष — zero तिजोरी).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`✓ ${name}`);
}

function makeSandbox() {
  let externalOpened = 0;
  const ctx = {
    window: null,
    console,
    Date,
    Math,
    JSON,
    Set,
    Map,
    Array,
    Object,
    Number,
    String,
    Boolean,
    RegExp,
    URL,
    Promise,
    parseInt,
    parseFloat,
    isNaN,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    document: {
      documentElement: { dataset: { theme: 'light' }, lang: 'hi' },
      getElementById: () => null,
      querySelectorAll: () => [],
      querySelector: () => null,
      addEventListener: () => {},
      removeEventListener: () => {}
    },
    navigator: { onLine: true },
    location: { href: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-sarvam/#videos' },
    open: () => { externalOpened++; },
    localStorage: {
      _data: {},
      getItem(k) { return this._data[k] ?? null; },
      setItem(k, v) { this._data[k] = String(v); },
      removeItem(k) { delete this._data[k]; }
    },
    getExternalOpened: () => externalOpened
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  return vm.createContext(ctx);
}

const ctx = makeSandbox();
for (const rel of ['js/i18n.js', 'js/official-media.js', 'js/videos.js', 'js/clips.js', 'js/microblog.js']) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  vm.runInContext(src, ctx, { filename: rel });
}

const OM = ctx.ShriradhakrishnaOfficialMedia;
const I18N_RAW = fs.readFileSync(path.join(ROOT, 'js/i18n.js'), 'utf8');

test('Zero तिजोरी / tijori occurrences anywhere in repository source files', () => {
  const bad = [];
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === '.git' || ent.name === 'node_modules') continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else {
        const rel = path.relative(ROOT, full);
        if (rel === 'scripts/verify_sarvam.mjs') continue;
        if (!/\.(html|js|mjs|css|json|md|yml|yaml)$/i.test(ent.name)) continue;
        const txt = fs.readFileSync(full, 'utf8');
        if (/तिजोरी|tijori/i.test(txt)) bad.push(rel);
      }
    }
  }
  walk(ROOT);
  assert.deepEqual(bad, [], `Found leftover तिजोरी/tijori in: ${bad.join(', ')}`);
});

test('Official media JSON snapshot has valid Channel IDs, Playlist IDs & RSS entries', () => {
  const feeds = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/official-media-feeds.json'), 'utf8'));
  assert.equal(feeds.channels.records.channelId, 'UC8E-CUve6d_cVyjhIBNE2Jg');
  assert.equal(feeds.channels.records.uploadsPlaylistId, 'UU8E-CUve6d_cVyjhIBNE2Jg');
  assert.equal(feeds.channels.records.subscribeUrl, 'https://www.youtube.com/@ShriradhakrishnasharnamRecords?sub_confirmation=1');
  assert.ok(feeds.channels.records.items.length > 0, 'Expected at least 1 Records video');
  for (const item of feeds.channels.records.items) {
    assert.match(item.id, /^[A-Za-z0-9_-]{11}$/);
    assert.equal(item.thumbnailUrl, `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`);
  }

  assert.equal(feeds.channels.shorts.channelId, 'UC-fYCx5PmsQeMJwmQ6NfxCw');
  assert.equal(feeds.channels.shorts.uploadsPlaylistId, 'UU-fYCx5PmsQeMJwmQ6NfxCw');
  assert.equal(feeds.channels.shorts.shortsPlaylistId, 'UUSH-fYCx5PmsQeMJwmQ6NfxCw');
  assert.equal(feeds.channels.shorts.subscribeUrl, 'https://www.youtube.com/@ShriradhakrishnasharnamShorts?sub_confirmation=1');
  assert.ok(feeds.channels.shorts.items.length > 0, 'Expected at least 1 Short clip');
  for (const item of feeds.channels.shorts.items) {
    assert.match(item.id, /^[A-Za-z0-9_-]{11}$/);
    assert.equal(item.thumbnailUrl, `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`);
  }
});

test('Microblog fallback JSON contains @Shriradhakrsna profile, follow URL, and trilingual posts', () => {
  const mb = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/microblog-feed.json'), 'utf8'));
  assert.equal(mb.profile.handle, '@Shriradhakrsna');
  assert.equal(mb.profile.followUrl, 'https://x.com/intent/follow?screen_name=Shriradhakrsna');
  assert.ok(mb.posts.length >= 3);
  for (const p of mb.posts) {
    assert.ok(p.text.en && p.text.hi && p.text.sa, `Post ${p.id} missing trilingual text`);
  }
});

test('YouTube privacy-enhanced embed builders, XSS sanitization & exact outbound URLs', () => {
  assert.equal(
    OM.buildYouTubeEmbedUrl('D0hqGzf7UGU'),
    'https://www.youtube-nocookie.com/embed/D0hqGzf7UGU?rel=0&modestbranding=1&playsinline=1'
  );
  assert.equal(
    OM.buildYouTubeEmbedUrl('itrzQBn4A7M', { loop: true }),
    'https://www.youtube-nocookie.com/embed/itrzQBn4A7M?rel=0&modestbranding=1&playsinline=1&loop=1&playlist=itrzQBn4A7M'
  );
  assert.equal(
    OM.buildYouTubePlaylistEmbedUrl('UU8E-CUve6d_cVyjhIBNE2Jg'),
    'https://www.youtube-nocookie.com/embed/videoseries?list=UU8E-CUve6d_cVyjhIBNE2Jg&rel=0&modestbranding=1&playsinline=1'
  );
  assert.equal(OM.buildYouTubeEmbedUrl('../../evil'), '');
  assert.equal(OM.buildYouTubeEmbedUrl('<script>alert(1)</script>'), '');
  assert.equal(OM.OFFICIAL_CHANNELS.records.subscribeUrl, 'https://www.youtube.com/@ShriradhakrishnasharnamRecords?sub_confirmation=1');
  assert.equal(OM.OFFICIAL_CHANNELS.shorts.subscribeUrl, 'https://www.youtube.com/@ShriradhakrishnasharnamShorts?sub_confirmation=1');
  assert.equal(OM.OFFICIAL_CHANNELS.x.followUrl, 'https://x.com/intent/follow?screen_name=Shriradhakrsna');
});

test('Microblog fallback state machine covers offline, loading, live embed, and blocked cases', () => {
  assert.deepEqual(
    JSON.parse(JSON.stringify(OM.resolveMicroblogState({ online: false, embedLoaded: false, embedBlocked: true, hasFallbackPosts: true }))),
    { mode: 'fallback', reason: 'offline', showFallback: true, showEmbed: false }
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(OM.resolveMicroblogState({ online: true, embedLoaded: true, embedBlocked: false, hasFallbackPosts: true }))),
    { mode: 'embed', reason: 'loaded', showFallback: false, showEmbed: true }
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(OM.resolveMicroblogState({ online: true, embedLoaded: false, embedBlocked: true, hasFallbackPosts: true }))),
    { mode: 'fallback', reason: 'blocked', showFallback: true, showEmbed: false }
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(OM.resolveMicroblogState({ online: true, embedLoaded: false, embedBlocked: false, hasFallbackPosts: true }))),
    { mode: 'loading', reason: 'pending', showFallback: true, showEmbed: true }
  );
});

test('Selecting video/short updates strictly in-app state with zero external navigation', () => {
  const beforeHref = ctx.location.href;
  assert.equal(ctx.ShriradhakrishnaVideos.selectOfficialVideo('D0hqGzf7UGU'), true);
  assert.equal(ctx.ShriradhakrishnaVideos.getOfficialState().activeOfficialVideoId, 'D0hqGzf7UGU');
  assert.equal(ctx.ShriradhakrishnaVideos.getOfficialState().officialPlaylistMode, false);
  assert.equal(ctx.getExternalOpened(), 0);
  assert.equal(ctx.location.href, beforeHref);
});

test('Trilingual i18n parity & refined Hindi/Sanskrit Vault labels', () => {
  const requiredKeys = [
    'vidTabOfficial', 'clipTabOfficial', 'clipTabLocal', 'mbTabOfficial', 'mbTabLocalNotes',
    'officialRecordsName', 'officialShortsName', 'openOnYouTube', 'subscribeBtn',
    'subscribeShortsBtn', 'followXBtn', 'openOnX', 'playAllPlaylist', 'continuousShortsPlaylist',
    'backToVideoList', 'allClipsGrid', 'prevVideo', 'nextVideo', 'offlineEmbedTitle',
    'offlineSocialToast', 'xFallbackNotice', 'xRefreshBtn', 'xViewLiveThread', 'inAppPlaybackNote'
  ];
  for (const lang of ['en', 'hi', 'sa']) {
    ctx.ShriradhakrishnaI18n.setLang(lang);
    for (const k of requiredKeys) {
      const v = ctx.ShriradhakrishnaI18n.t(k);
      assert.ok(v && v !== k, `Missing ${lang}.${k}`);
    }
  }
  ctx.ShriradhakrishnaI18n.setLang('hi');
  assert.equal(ctx.ShriradhakrishnaI18n.t('navVault'), 'बैकअप व सुरक्षित कोष');
  assert.equal(ctx.ShriradhakrishnaI18n.t('navVaultShort'), 'कोष');
  assert.ok(ctx.ShriradhakrishnaI18n.t('vaultTitle').includes('सुरक्षित कोष'));
  assert.equal(ctx.ShriradhakrishnaI18n.t('subscribeBtn'), 'सब्सक्राइब करें');
  assert.equal(ctx.ShriradhakrishnaI18n.t('followXBtn'), '@Shriradhakrsna को फॉलो करें');

  ctx.ShriradhakrishnaI18n.setLang('sa');
  assert.equal(ctx.ShriradhakrishnaI18n.t('navVault'), 'सुरक्षितकोशः');
  assert.equal(ctx.ShriradhakrishnaI18n.t('navVaultShort'), 'कोशः');
  assert.equal(ctx.ShriradhakrishnaI18n.t('subscribeBtn'), 'सदस्यः भवतु');
  assert.equal(ctx.ShriradhakrishnaI18n.t('followXBtn'), '@Shriradhakrsna अनुसरतु');

  assert.ok(!/तिजोरी/.test(I18N_RAW), 'js/i18n.js must not contain तिजोरी');
});

test('CSP, lazy X script guarantee, SW cache bump, zero emojis & SPDX headers', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.includes('Content-Security-Policy'));
  assert.ok(html.includes('https://www.youtube-nocookie.com'));
  assert.ok(html.includes('https://i.ytimg.com'));
  assert.ok(html.includes('https://platform.twitter.com'));
  assert.ok(!html.includes('<script src="https://platform.twitter.com/widgets.js"'), 'widgets.js must NOT load eagerly on initial page paint');

  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.ok(sw.includes('shriradhakrishna-sarvam-v12-c20261231'), 'Expected bumped SW cache name');
  assert.ok(sw.includes('./js/official-media.js'));
  assert.ok(sw.includes('./data/official-media-feeds.json'));
  assert.ok(sw.includes('./data/microblog-feed.json'));

  const picEmojiRe = /[\u{1F300}-\u{1FAFF}]/u;
  for (const rel of ['index.html', 'js/official-media.js', 'js/videos.js', 'js/clips.js', 'js/microblog.js', 'js/app.js', 'js/i18n.js', 'js/ecosystem.js', 'sw.js']) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(content.includes('SPDX-License-Identifier: AGPL-3.0-or-later'), `Missing SPDX header in ${rel}`);
    assert.ok(!picEmojiRe.test(content), `Pictorial emoji found in ${rel}`);
  }
});

console.log(`\nALL ${passed} SARVAM CHECKS PASSED!`);
