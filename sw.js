/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 * Founder: B. R. Shriradhakrishnasharnam
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

const CACHE_NAME = 'shriradhakrishna-sarvam-v12-c20261231';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './favicon.svg',
  './data/official-media-feeds.json',
  './data/microblog-feed.json',
  './assets/icons/shriradhakrishna-sarvam-icon.svg',
  './assets/icons/shriradhakrishna-sarvam-logo.svg',
  './assets/icons/shriradhakrishna-chaturanga-icon.svg',
  './assets/icons/shriradhakrishna-panchangam-icon.svg',
  './assets/icons/shriradhakrishna-pratispardha-icon.svg',
  './assets/icons/shriradhakrishna-karyalaya-icon.svg',
  './assets/icons/shriradhakrishna-vittam-icon.svg',
  './assets/icons/shriradhakrishna-aarogyam-icon.svg',
  './assets/icons/shriradhakrishna-anveshaka-icon.svg',
  './assets/icons/shriradhakrishna-anveshaka-agni-icon.svg',
  './assets/icons/shriradhakrishna-sanganaka-icon.svg',
  './assets/icons/shriradhakrishna-naam-jaap-sadhana-icon.svg',
  './assets/icons/shriradhakrishna-srishti-kalachakra-icon.svg',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/org/shriradhakrishnasharnam-informatics-logo-dark.svg',
  './assets/org/shriradhakrishnasharnam-informatics-logo-light.svg',
  './assets/org/shriradhakrishnasharnam-informatics-logo-parchment.svg',
  './assets/org/shriradhakrishnasharnam-informatics-logo-mono.svg',
  './css/theme.css',
  './css/layout.css',
  './css/modules.css',
  './css/chess.css',
  './js/i18n.js',
  './js/db.js',
  './js/backend-adapter.js',
  './js/demo-seed.js',
  './js/official-media.js',
  './js/app.js',
  './js/miniapps.js',
  './js/ecosystem.js',
  './js/videos.js',
  './js/clips.js',
  './js/microblog.js',
  './js/studio.js',
  './js/vault.js',
  './js/chess.js'
];

function isNetworkFirstAsset(request, url) {
  if (request.mode === 'navigate') return true;
  const path = url.pathname.toLowerCase();
  return (
    path.endsWith('/') ||
    path.endsWith('.html') ||
    path.endsWith('.js') ||
    path.endsWith('.css') ||
    path.endsWith('.json')
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        // Fetch fresh network copies during install to avoid HTTP cache staleness
        Promise.all(
          CORE_ASSETS.map((asset) =>
            cache.add(new Request(asset, { cache: 'reload' })).catch(() => cache.add(asset))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    // Cache Google Fonts stylesheets & font files opportunistically
    if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
      event.respondWith(
        caches.open(CACHE_NAME).then((cache) =>
          cache.match(request).then((cached) => {
            const networkFetch = fetch(request)
              .then((res) => {
                if (res && res.status === 200) cache.put(request, res.clone());
                return res;
              })
              .catch(() => cached);
            return cached || networkFetch;
          })
        )
      );
    }
    return;
  }

  // Only intercept requests within Shriradhakrishna Sarvam's own scope subpath
  const scopePath = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scopePath)) return;

  // Network-First for index.html, .js, .css, .json, and navigations
  // so updates deploy immediately instead of getting stuck on stale cache.
  if (isNetworkFirstAsset(request, url)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(request, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            if (request.mode === 'navigate') return caches.match('./index.html');
            return undefined;
          })
        )
    );
    return;
  }

  // Cache-First for immutable icons / images / static media
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      });
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
