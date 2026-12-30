/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 * Founder: B. R. Shriradhakrishnasharnam
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.ShriradhakrishnaDB = (() => {
  const DB_NAME = 'SRK_Sarvam_DB';
  const DB_VERSION = 1;
  const PREFS_KEY = 'shri_sarvam_prefs_v1';

  const STORES = [
    'meta',
    'videos',
    'clips',
    'posts',
    'comments',
    'playlists',
    'history',
    'feeds',
    'channels',
    'mediaBlobs'
  ];

  const DEFAULT_PREFS = {
    theme: 'light', // light | dark | grayscale
    fontScale: 'md', // sm | md | lg | xl
    defaultSpeed: 1,
    autoLoopClips: true,
    sidebarCollapsed: false,
    pinnedApps: ['shriradhakrishna-panchangam', 'shriradhakrishna-karyalaya', 'shriradhakrishna-sanganaka'],
    watchLater: [],
    likedVideos: [],
    likedClips: [],
    bookmarkedClips: [],
    likedPosts: [],
    repostedPosts: [],
    bookmarkedPosts: [],
    followingChannels: ['@shri_informatics', '@vedic_science'],
    pollVotes: {}, // { postId: optionIndex }
    demoSeeded: false,
    profile: {
      name: 'Shriradhakrishna Creator',
      handle: '@my_channel',
      bio: 'Sharing knowledge, study notes, and creative media on Shriradhakrishna Sarvam.',
      avatar: ''
    },
    postDraft: null
  };

  let dbInstance = null;

  function open() {
    if (dbInstance) return Promise.resolve(dbInstance);
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (event) => {
        const db = event.target.result;
        STORES.forEach((storeName) => {
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName, { keyPath: 'id' });
          }
        });
      };
      req.onsuccess = (event) => {
        dbInstance = event.target.result;
        dbInstance.onversionchange = () => {
          dbInstance.close();
          dbInstance = null;
        };
        resolve(dbInstance);
      };
      req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
    });
  }

  async function getAll(storeName) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function get(storeName, id) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function put(storeName, record) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function bulkPut(storeName, records) {
    if (!Array.isArray(records) || records.length === 0) return;
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      records.forEach((rec) => {
        if (rec && rec.id != null) store.put(rec);
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function remove(storeName, id) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function clearStore(storeName) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function clearAll() {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORES, 'readwrite');
      STORES.forEach((s) => tx.objectStore(s).clear());
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // Shared Preference Engine (localStorage)
  function getPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return structuredClone(DEFAULT_PREFS);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_PREFS),
        ...parsed,
        profile: { ...DEFAULT_PREFS.profile, ...(parsed.profile || {}) },
        pollVotes: { ...(parsed.pollVotes || {}) }
      };
    } catch (_) {
      return structuredClone(DEFAULT_PREFS);
    }
  }

  function savePrefs(partial) {
    const merged = { ...getPrefs(), ...partial };
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(merged));
    } catch (_) {}
    return merged;
  }

  function resetPrefs() {
    try { localStorage.removeItem(PREFS_KEY); } catch (_) {}
    return structuredClone(DEFAULT_PREFS);
  }

  async function estimateStorage() {
    if (navigator.storage && navigator.storage.estimate) {
      try {
        const est = await navigator.storage.estimate();
        return { usage: est.usage || 0, quota: est.quota || 0 };
      } catch (_) {}
    }
    return { usage: 0, quota: 0 };
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    return `${(bytes / (1024 ** i)).toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
  }

  function uid(prefix = 'id') {
    const rand = Math.random().toString(36).slice(2, 9);
    return `${prefix}_${Date.now().toString(36)}_${rand}`;
  }


  // One-time client-side migration for returning users with cached legacy Shri* records
  async function migrateLegacyCache() {
    const SLUG_MAP = {
      'shri-sarvam': 'shriradhakrishna-sarvam',
      'shri-panchangam': 'shriradhakrishna-panchangam',
      'shri-pratispardha': 'shriradhakrishna-pratispardha',
      'shri-karyalaya': 'shriradhakrishna-karyalaya',
      'shri-vittam': 'shriradhakrishna-vittam',
      'shri-aarogyam': 'shriradhakrishna-aarogyam',
      'shri-anveshaka': 'shriradhakrishna-anveshaka',
      'shri-anveshaka-agni': 'shriradhakrishna-anveshaka-agni',
      'shri-sanganaka': 'shriradhakrishna-sanganaka',
      'shri-naam-jaap-sadhana': 'shriradhakrishna-naam-jaap-sadhana',
      'radha-krishna-naam-jaap-sadhana': 'shriradhakrishna-naam-jaap-sadhana'
    };
    const rewriteText = (val) => {
      if (typeof val !== 'string') return val;
      let out = val;
      Object.entries(SLUG_MAP).forEach(([oldSlug, newSlug]) => {
        if (out.includes(oldSlug)) out = out.split(oldSlug).join(newSlug);
      });
      out = out
        .replace(/Shri\s+Radha\s+Krishna\s+Naam\s+Jaap\s+Sadhana/g, 'Shriradhakrishna Naam Jaap Sadhana')
        .replace(/Shri\s+Radha\s+Krishna/g, 'Shriradhakrishna')
        .replace(/Shri\s+Software\s+Ecosystem/g, 'Shriradhakrishna Software Ecosystem')
        .replace(/Shri\s+Software\s+Suite/g, 'Shriradhakrishna Software Ecosystem')
        .replace(/Shri\s+Ecosystem/g, 'Shriradhakrishna Software Ecosystem')
        .replace(/the\s+Shri\s+ecosystem/g, 'the Shriradhakrishna Software Ecosystem')
        .replace(/Shri\s+Sarvam/g, 'Shriradhakrishna Sarvam')
        .replace(/Shri\s+Panchangam/g, 'Shriradhakrishna Panchangam')
        .replace(/Shri\s+Pratispardha/g, 'Shriradhakrishna Pratispardha')
        .replace(/Shri\s+Karyalaya/g, 'Shriradhakrishna Karyalaya')
        .replace(/Shri\s+Vittam/g, 'Shriradhakrishna Vittam')
        .replace(/Shri\s+Aarogyam/g, 'Shriradhakrishna Aarogyam')
        .replace(/Shri\s+Anveshaka/g, 'Shriradhakrishna Anveshaka')
        .replace(/Shri\s+Sanganaka/g, 'Shriradhakrishna Sanganaka')
        .replace(/Shri\s+Form-Setu/g, 'Shriradhakrishna Form-Setu')
        .replace(/Shri\s+Creator/g, 'Shriradhakrishna Creator')
        .replace(/Shri\s+Fundamentals/g, 'Shriradhakrishna Fundamentals')
        .replace(/All\s+8\s+Shri\s+apps/g, 'All Shriradhakrishna apps')
        .replace(/all\s+8\s+Shri\s+applications/g, 'all Shriradhakrishna applications')
        .replace(/श्री\s+इकोसिस्टम/g, 'श्रीराधाकृष्ण सॉफ्टवेयर पारिस्थितिकी')
        .replace(/श्री\s+परिस्थितितन्त्र/g, 'श्रीराधाकृष्ण-सॉफ्टवेयर-परिवार')
        .replace(/श्री\s+संगणक/g, 'श्रीराधाकृष्ण सङ्गणक')
        .replace(/श्री\s+फ़ॉर्म-सेतु/g, 'श्रीराधाकृष्ण फ़ॉर्म-सेतु');
      if (out === './favicon.svg') {
        out = './assets/icons/shriradhakrishnasharnam-informatics-logo.svg';
      }
      return out;
    };
    const deepRewrite = (obj) => {
      if (typeof obj === 'string') return { val: rewriteText(obj), changed: rewriteText(obj) !== obj };
      if (Array.isArray(obj)) {
        let changed = false;
        const arr = obj.map((item) => {
          const r = deepRewrite(item);
          if (r.changed) changed = true;
          return r.val;
        });
        return { val: arr, changed };
      }
      if (obj && typeof obj === 'object') {
        let changed = false;
        const next = {};
        Object.keys(obj).forEach((k) => {
          const r = deepRewrite(obj[k]);
          if (r.changed) changed = true;
          next[k] = r.val;
        });
        return { val: next, changed };
      }
      return { val: obj, changed: false };
    };

    try {
      const prefs = getPrefs();
      let prefsChanged = false;
      if (Array.isArray(prefs.pinnedApps)) {
        const mapped = [...new Set(prefs.pinnedApps.map((id) => SLUG_MAP[id] || id))];
        if (JSON.stringify(mapped) !== JSON.stringify(prefs.pinnedApps)) {
          prefs.pinnedApps = mapped;
          prefsChanged = true;
        }
      }
      if (prefs.profile && prefs.profile.name === 'Shri Creator') {
        prefs.profile.name = 'Shriradhakrishna Creator';
        prefsChanged = true;
      }
      if (prefsChanged) savePrefs(prefs);
    } catch (_) {}

    try {
      const flag = await get('meta', 'srk_migration_v2');
      if (flag && flag.done) return;
      for (const storeName of ['videos', 'clips', 'posts', 'channels']) {
        const rows = await getAll(storeName);
        const updated = [];
        rows.forEach((row) => {
          const r = deepRewrite(row);
          if (r.changed) updated.push(r.val);
        });
        if (updated.length) await bulkPut(storeName, updated);
      }
      await put('meta', { id: 'srk_migration_v2', done: true, ts: Date.now() });
    } catch (_) {}
  }

  return {
    DB_NAME,
    DB_VERSION,
    STORES,
    DEFAULT_PREFS,
    open,
    getAll,
    get,
    put,
    bulkPut,
    remove,
    clearStore,
    clearAll,
    getPrefs,
    savePrefs,
    resetPrefs,
    migrateLegacyCache,
    estimateStorage,
    formatBytes,
    uid
  };
})();
