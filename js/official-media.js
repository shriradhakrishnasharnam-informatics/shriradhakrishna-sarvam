/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 * Founder: B. R. Shriradhakrishnasharnam
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

/* Shared official channel metadata, privacy-enhanced embed builders,
 * cached feed loaders, and microblog resilience helpers.
 */
(function (global) {
  'use strict';

  const OFFICIAL_CHANNELS = {
    records: {
      key: 'records',
      name: 'Shriradhakrishnasharnam Records',
      handle: '@ShriradhakrishnasharnamRecords',
      channelId: 'UC8E-CUve6d_cVyjhIBNE2Jg',
      uploadsPlaylistId: 'UU8E-CUve6d_cVyjhIBNE2Jg',
      channelUrl: 'https://www.youtube.com/@ShriradhakrishnasharnamRecords',
      subscribeUrl: 'https://www.youtube.com/@ShriradhakrishnasharnamRecords?sub_confirmation=1',
      channelSubscribeUrl: 'https://www.youtube.com/channel/UC8E-CUve6d_cVyjhIBNE2Jg?sub_confirmation=1',
      rssUrl: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC8E-CUve6d_cVyjhIBNE2Jg'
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
      channelSubscribeUrl: 'https://www.youtube.com/channel/UC-fYCx5PmsQeMJwmQ6NfxCw?sub_confirmation=1',
      rssUrl: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC-fYCx5PmsQeMJwmQ6NfxCw'
    },
    x: {
      name: 'B. R. Shriradhakrishnasharnam',
      handle: '@Shriradhakrsna',
      affiliation: 'Shriradhakrishnasharnam Informatics',
      profileUrl: 'https://x.com/Shriradhakrsna',
      twitterHref: 'https://twitter.com/Shriradhakrsna',
      followUrl: 'https://x.com/intent/follow?screen_name=Shriradhakrsna'
    }
  };

  const ICONS = {
    ytBadge: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="1.5" y="4" width="21" height="16" rx="4.5" fill="currentColor"/><polygon points="10,8.5 16.5,12 10,15.5" fill="#FFFFFF"/></svg>',
    ytBell: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    shortsMark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" stroke="currentColor" stroke-width="2"/><polygon points="10,8.5 15.8,12 10,15.5" fill="currentColor"/></svg>',
    xMark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    verified: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M8 12.5l2.7 2.7L16.2 9.4" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    playlist: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="15" y2="18"/><polygon points="17,15 22,18 17,21" fill="currentColor" stroke="none"/></svg>',
    refresh: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    wifiOff: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    arrowUp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>',
    arrowDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    grid: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>'
  };

  function sanitizeVideoId(raw) {
    const val = String(raw || '').trim();
    return /^[A-Za-z0-9_-]{11}$/.test(val) ? val : '';
  }

  function sanitizePlaylistId(raw) {
    const val = String(raw || '').trim();
    return /^[A-Za-z0-9_-]{10,48}$/.test(val) ? val : '';
  }

  function buildYouTubeEmbedUrl(videoId, opts) {
    const id = sanitizeVideoId(videoId);
    if (!id) return '';
    const o = opts || {};
    const params = ['rel=0', 'modestbranding=1', 'playsinline=1'];
    if (o.autoplay) params.push('autoplay=1');
    if (o.loop) {
      params.push('loop=1', `playlist=${id}`);
    }
    return `https://www.youtube-nocookie.com/embed/${id}?${params.join('&')}`;
  }

  function buildYouTubePlaylistEmbedUrl(playlistId) {
    const pid = sanitizePlaylistId(playlistId);
    if (!pid) return '';
    return `https://www.youtube-nocookie.com/embed/videoseries?list=${pid}&rel=0&modestbranding=1&playsinline=1`;
  }

  function buildThumbnailUrl(videoId) {
    const id = sanitizeVideoId(videoId);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '';
  }

  function buildYouTubeWatchUrl(videoId, isShort) {
    const id = sanitizeVideoId(videoId);
    if (!id) return OFFICIAL_CHANNELS.records.channelUrl;
    return isShort
      ? `https://www.youtube.com/shorts/${id}`
      : `https://www.youtube.com/watch?v=${id}`;
  }

  function resolveMicroblogState(input) {
    const s = input || {};
    if (!s.online) {
      return { mode: 'fallback', reason: 'offline', showFallback: true, showEmbed: false };
    }
    if (s.embedLoaded && !s.embedBlocked) {
      return { mode: 'embed', reason: 'loaded', showFallback: false, showEmbed: true };
    }
    if (s.embedBlocked) {
      return { mode: 'fallback', reason: 'blocked', showFallback: true, showEmbed: false };
    }
    return { mode: 'loading', reason: 'pending', showFallback: Boolean(s.hasFallbackPosts), showEmbed: true };
  }

  function emptyMediaFeeds() {
    return {
      schema: 'shriradhakrishna-official-media-feeds/v1',
      updatedAt: '',
      channels: {
        records: { ...OFFICIAL_CHANNELS.records, items: [] },
        shorts: { ...OFFICIAL_CHANNELS.shorts, items: [] }
      }
    };
  }

  let _mediaFeedsPromise = null;
  let _microblogFeedPromise = null;

  function loadOfficialMediaFeeds(forceRefresh) {
    if (forceRefresh) _mediaFeedsPromise = null;
    if (_mediaFeedsPromise) return _mediaFeedsPromise;
    _mediaFeedsPromise = fetch('./data/official-media-feeds.json', { cache: forceRefresh ? 'reload' : 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const base = emptyMediaFeeds();
        if (data && data.channels) {
          if (data.channels.records) {
            base.channels.records = {
              ...OFFICIAL_CHANNELS.records,
              ...data.channels.records,
              items: Array.isArray(data.channels.records.items) ? data.channels.records.items.filter((x) => sanitizeVideoId(x?.id)) : []
            };
          }
          if (data.channels.shorts) {
            base.channels.shorts = {
              ...OFFICIAL_CHANNELS.shorts,
              ...data.channels.shorts,
              items: Array.isArray(data.channels.shorts.items) ? data.channels.shorts.items.filter((x) => sanitizeVideoId(x?.id)) : []
            };
          }
        }
        base.updatedAt = data?.updatedAt || '';
        return base;
      })
      .catch(() => emptyMediaFeeds());
    return _mediaFeedsPromise;
  }

  function loadMicroblogFeed(forceRefresh) {
    if (forceRefresh) _microblogFeedPromise = null;
    if (_microblogFeedPromise) return _microblogFeedPromise;
    _microblogFeedPromise = fetch('./data/microblog-feed.json', { cache: forceRefresh ? 'reload' : 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => ({
        profile: { ...OFFICIAL_CHANNELS.x, ...(data?.profile || {}) },
        posts: Array.isArray(data?.posts) ? data.posts : []
      }))
      .catch(() => ({
        profile: { ...OFFICIAL_CHANNELS.x },
        posts: []
      }));
    return _microblogFeedPromise;
  }

  function bindOutboundOfflineGuard(rootEl) {
    if (!rootEl || !rootEl.querySelectorAll) return;
    rootEl.querySelectorAll('[data-outbound-social]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          e.preventDefault();
          const msg = global.ShriradhakrishnaI18n ? global.ShriradhakrishnaI18n.t('offlineSocialToast') : 'You are offline.';
          if (global.ShriradhakrishnaApp && global.ShriradhakrishnaApp.toast) {
            global.ShriradhakrishnaApp.toast(msg, 'warn');
          }
        }
      });
    });
  }

  global.ShriradhakrishnaOfficialMedia = {
    OFFICIAL_CHANNELS,
    ICONS,
    sanitizeVideoId,
    sanitizePlaylistId,
    buildYouTubeEmbedUrl,
    buildYouTubePlaylistEmbedUrl,
    buildThumbnailUrl,
    buildYouTubeWatchUrl,
    resolveMicroblogState,
    loadOfficialMediaFeeds,
    loadMicroblogFeed,
    bindOutboundOfflineGuard
  };
})(typeof window !== 'undefined' ? window : globalThis);
