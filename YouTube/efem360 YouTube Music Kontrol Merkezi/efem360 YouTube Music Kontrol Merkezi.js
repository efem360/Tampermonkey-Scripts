// ==UserScript==
// @name         efem360 YouTube Music Kontrol Merkezi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube Music için yüzen kontrol paneli, tema seçenekleri, otomatik duraklatma engeli, reklam atlama, 5 bantlı ekolayzır, kesintisiz tekli tekrar ve Opus/IndexedDB önbellek desteği sunar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Music%20Kontrol%20Merkezi.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://music.youtube.com/*
// @icon         https://music.youtube.com/img/favicon_144.png
// @license      GPL 3.0
// @grant        none
// @inject-into  page
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Music%20Kontrol%20Merkezi.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Music%20Kontrol%20Merkezi.js
// ==/UserScript==
(function () {
    'use strict';

    const LOG_PREFIX = '[YTM Pro v7.0]';
    const RUNTIME_KEY = '__ytmProRuntimeV7';

    // The userscript may be evaluated more than once during SPA navigation.
    // Keep one runtime for the page and prevent duplicate UI/listeners.
    if (window[RUNTIME_KEY]) return;
    window[RUNTIME_KEY] = { initializedAt: Date.now() };

    // =========================================================================
    // 0. 全局配置读取与持久化管理
    // =========================================================================
    const Config = {
        get(key, defaultVal) {
            const val = localStorage.getItem(`ytm-pro4-${key}`);
            if (val === null) return defaultVal;
            if (typeof defaultVal === 'boolean') return val === 'true';
            if (typeof defaultVal === 'number') return parseFloat(val);
            try {
                if (typeof defaultVal === 'object') return JSON.parse(val);
            } catch (e) {}
            return val;
        },
        set(key, val) {
            if (typeof val === 'object') {
                localStorage.setItem(`ytm-pro4-${key}`, JSON.stringify(val));
            } else {
                localStorage.setItem(`ytm-pro4-${key}`, String(val));
            }
        }
    };

    // 均衡器 5 个频段定义 (Hz) 与预设方案 (单位: dB)
    const EQ_FREQS = [60, 230, 910, 3600, 14000];
    const EQ_LABELS = ['60', '230', '910', '3.6k', '14k'];
    const EQ_PRESETS = {
        flat:  { name: '原声', gains: [0, 0, 0, 0, 0] },
        bass:  { name: '重低音', gains: [8, 5, 0, 1, 2] },
        pop:   { name: '流行', gains: [-1, 3, 5, 2, -1] },
        vocal: { name: '人声', gains: [-3, -1, 5, 4, 1] },
        rock:  { name: '摇滚', gains: [5, 3, -2, 3, 5] },
        acg:   { name: 'ACG', gains: [4, 1, 2, 5, 6] }
    };

    const state = {
        showFab: Config.get('show-fab', true),
        enableCache: Config.get('enable-cache', true),
        forceOpus: Config.get('force-opus', true),
        disableAutoPause: Config.get('disable-auto-pause', true),
        enableAdBlock: Config.get('enable-ad-block', true),
        modernUI: Config.get('modern-ui', true),
        theme: Config.get('theme', 'aurora'),
        customPrimary: Config.get('custom-bg', '#f8fafc'),
        customAccent: Config.get('custom-accent', '#2563eb'),
        preamp: Config.get('preamp', 1.0),
        eqPreset: Config.get('eq-preset', 'flat'),
        eqGains: Config.get('eq-gains', [0, 0, 0, 0, 0]),
        fabX: Config.get('fab-x', -1),
        fabY: Config.get('fab-y', -1)
    };

    // 预设主题色板（5 款暗黑主题 + 4 款高对比度日间主题 + 自定义）
    const THEMES = {
        // --- 暗黑主题 ---
        default: {
            mode: 'dark',
            c1: '#09090b', c2: '#ff0033',
            accent: '#ff0033', accentSoft: 'rgba(255, 0, 51, 0.18)',
            bgPrimary: '#030303', bgSecondary: '#0f0f0f', bgSurface: '#1c1c1f', bgGlass: 'rgba(15, 15, 18, 0.92)',
            textPrimary: '#ffffff', textSecondary: '#a1a1aa', border: 'rgba(255, 255, 255, 0.14)'
        },
        aurora: {
            mode: 'dark',
            c1: '#130f24', c2: '#a855f7',
            accent: '#a855f7', accentSoft: 'rgba(168, 85, 247, 0.22)',
            bgPrimary: '#0b0813', bgSecondary: '#130e21', bgSurface: '#1f1735', bgGlass: 'rgba(19, 14, 33, 0.92)',
            textPrimary: '#f5f3ff', textSecondary: '#c4b5fd', border: 'rgba(168, 85, 247, 0.22)'
        },
        ocean: {
            mode: 'dark',
            c1: '#091926', c2: '#06b6d4',
            accent: '#06b6d4', accentSoft: 'rgba(6, 182, 212, 0.22)',
            bgPrimary: '#060d14', bgSecondary: '#0b1622', bgSurface: '#13263a', bgGlass: 'rgba(11, 22, 34, 0.92)',
            textPrimary: '#ecfeff', textSecondary: '#67e8f9', border: 'rgba(6, 182, 212, 0.22)'
        },
        emerald: {
            mode: 'dark',
            c1: '#091c15', c2: '#10b981',
            accent: '#10b981', accentSoft: 'rgba(16, 185, 129, 0.22)',
            bgPrimary: '#060e0b', bgSecondary: '#0b1813', bgSurface: '#132a21', bgGlass: 'rgba(11, 24, 19, 0.92)',
            textPrimary: '#ecfdf5', textSecondary: '#6ee7b7', border: 'rgba(16, 185, 129, 0.22)'
        },
        sunset: {
            mode: 'dark',
            c1: '#240c15', c2: '#f43f5e',
            accent: '#f43f5e', accentSoft: 'rgba(244, 63, 94, 0.22)',
            bgPrimary: '#12060a', bgSecondary: '#1f0b12', bgSurface: '#33121e', bgGlass: 'rgba(31, 11, 18, 0.92)',
            textPrimary: '#fff1f2', textSecondary: '#fda4af', border: 'rgba(244, 63, 94, 0.22)'
        },

        // --- 日间主题 ---
        daylight: {
            mode: 'light',
            c1: '#ffffff', c2: '#2563eb',
            accent: '#2563eb', accentSoft: 'rgba(37, 99, 235, 0.14)',
            bgPrimary: '#f8fafc', bgSecondary: '#ffffff', bgSurface: '#e2e8f0', bgGlass: 'rgba(255, 255, 255, 0.94)',
            textPrimary: '#0f172a', textSecondary: '#475569', border: 'rgba(15, 23, 42, 0.16)'
        },
        sakura: {
            mode: 'light',
            c1: '#fff5f7', c2: '#db2777',
            accent: '#db2777', accentSoft: 'rgba(219, 39, 119, 0.14)',
            bgPrimary: '#fff8fa', bgSecondary: '#ffffff', bgSurface: '#fce7f3', bgGlass: 'rgba(255, 250, 252, 0.94)',
            textPrimary: '#3b0724', textSecondary: '#831843', border: 'rgba(131, 24, 67, 0.18)'
        },
        latte: {
            mode: 'light',
            c1: '#fefcf6', c2: '#d97706',
            accent: '#d97706', accentSoft: 'rgba(217, 119, 6, 0.15)',
            bgPrimary: '#faf6ee', bgSecondary: '#fffdf9', bgSurface: '#ede4d3', bgGlass: 'rgba(255, 252, 245, 0.94)',
            textPrimary: '#291d12', textSecondary: '#6b4f35', border: 'rgba(41, 29, 18, 0.18)'
        },
        matcha: {
            mode: 'light',
            c1: '#f2fbf7', c2: '#059669',
            accent: '#059669', accentSoft: 'rgba(5, 150, 105, 0.14)',
            bgPrimary: '#f4fbf7', bgSecondary: '#ffffff', bgSurface: '#d1fae5', bgGlass: 'rgba(248, 253, 250, 0.94)',
            textPrimary: '#062e22', textSecondary: '#115e46', border: 'rgba(6, 46, 34, 0.18)'
        }
    };

    function hexToRgb(hex) {
        const clean = (hex || '#000000').replace('#', '');
        const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16) || 0;
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    function hexToRgba(hex, alpha) {
        const { r, g, b } = hexToRgb(hex);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function isColorLight(hex) {
        const { r, g, b } = hexToRgb(hex);
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return lum > 0.58;
    }

    function adjustBrightness(hex, delta) {
        const { r, g, b } = hexToRgb(hex);
        const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
        const nr = clamp(r + delta), ng = clamp(g + delta), nb = clamp(b + delta);
        return `#${[nr, ng, nb].map(x => x.toString(16).padStart(2, '0')).join('')}`;
    }

    function getActiveThemeObject() {
        if (state.theme !== 'custom') {
            return THEMES[state.theme] || THEMES.aurora;
        }
        const bg = state.customPrimary || '#f8fafc';
        const acc = state.customAccent || '#2563eb';
        const light = isColorLight(bg);
        const bgSec = light ? adjustBrightness(bg, 10) : adjustBrightness(bg, 12);
        const bgSurf = light ? adjustBrightness(bg, -16) : adjustBrightness(bg, 26);
        const { r: ar, g: ag, b: ab } = hexToRgb(acc);
        const { r: br, g: bgG, b: bb } = hexToRgb(bgSec);
        return {
            mode: light ? 'light' : 'dark',
            c1: bg,
            c2: acc,
            accent: acc,
            accentSoft: `rgba(${ar}, ${ag}, ${ab}, ${light ? 0.15 : 0.22})`,
            bgPrimary: bg,
            bgSecondary: bgSec,
            bgSurface: bgSurf,
            bgGlass: `rgba(${br}, ${bgG}, ${bb}, 0.94)`,
            textPrimary: light ? '#0f172a' : '#f8fafc',
            textSecondary: light ? '#475569' : '#cbd5e1',
            border: light ? 'rgba(15, 23, 42, 0.18)' : `rgba(${ar}, ${ag}, ${ab}, 0.24)`
        };
    }

    // =========================================================================
    // 1. 强制 Opus 编码器劫持 (拦截 mp4a/aac 迫使优先拉取 WebM/Opus 251)
    // =========================================================================
    try {
        if (window.MediaSource && typeof window.MediaSource.isTypeSupported === 'function') {
            const origIsTypeSupported = window.MediaSource.isTypeSupported.bind(window.MediaSource);
            window.MediaSource.isTypeSupported = function (mimeType) {
                if (state.forceOpus && typeof mimeType === 'string') {
                    const lower = mimeType.toLowerCase();
                    if (lower.includes('mp4a') || lower.includes('aac')) {
                        return false;
                    }
                }
                return origIsTypeSupported(mimeType);
            };
        }

        if (window.HTMLMediaElement && window.HTMLMediaElement.prototype.canPlayType) {
            const origCanPlayType = window.HTMLMediaElement.prototype.canPlayType;
            window.HTMLMediaElement.prototype.canPlayType = function (mimeType) {
                if (state.forceOpus && typeof mimeType === 'string') {
                    const lower = mimeType.toLowerCase();
                    if (lower.includes('mp4a') || lower.includes('aac')) {
                        return '';
                    }
                }
                return origCanPlayType.call(this, mimeType);
            };
        }
    } catch (e) {}

    // =========================================================================
    // 2. 本地音频流缓存引擎 (IndexedDB 持久化最近播放音频分片)
    // =========================================================================
    const CACHE_DB_NAME = 'YTMusicProAudioCacheDB';
    const CACHE_STORE_NAME = 'audioChunks';
    const MAX_CACHE_BYTES = 500 * 1024 * 1024; // 500MB 容量上限

    let cacheDBPromise = null;
    let cacheStats = {
        hits: 0,
        savedBytes: 0,
        totalStoredBytes: 0
    };
    let currentVideoId = 'unknown';

    function getCurrentVideoId() {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.get('v')) return urlParams.get('v');
            const player = document.getElementById('movie_player');
            if (player && typeof player.getVideoData === 'function') {
                const data = player.getVideoData();
                if (data && data.video_id) return data.video_id;
            }
        } catch (e) {}
        return currentVideoId || 'unknown';
    }

    function openCacheDB() {
        if (cacheDBPromise) return cacheDBPromise;
        cacheDBPromise = new Promise((resolve, reject) => {
            if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
            const req = window.indexedDB.open(CACHE_DB_NAME, 1);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(CACHE_STORE_NAME)) {
                    const store = db.createObjectStore(CACHE_STORE_NAME, { keyPath: 'key' });
                    store.createIndex('timestamp', 'timestamp', { unique: false });
                    store.createIndex('videoId', 'videoId', { unique: false });
                }
            };
            req.onsuccess = (e) => {
                const db = e.target.result;
                refreshTotalCacheSize(db);
                resolve(db);
            };
            req.onerror = (e) => reject(e.target.error);
        });
        return cacheDBPromise;
    }

    function refreshTotalCacheSize(db) {
        try {
            const tx = db.transaction(CACHE_STORE_NAME, 'readonly');
            const store = tx.objectStore(CACHE_STORE_NAME);
            const req = store.openCursor();
            let total = 0;
            req.onsuccess = (e) => {
                const cursor = e.target.result;
                if (cursor) {
                    total += (cursor.value.size || 0);
                    cursor.continue();
                } else {
                    cacheStats.totalStoredBytes = total;
                    updateStatsUI();
                }
            };
        } catch (e) {}
    }

    async function getCachedChunk(key) {
        try {
            const db = await openCacheDB();
            return await new Promise((resolve) => {
                const tx = db.transaction(CACHE_STORE_NAME, 'readonly');
                const req = tx.objectStore(CACHE_STORE_NAME).get(key);
                req.onsuccess = () => resolve(req.result || null);
                req.onerror = () => resolve(null);
            });
        } catch (e) {
            return null;
        }
    }

    async function saveCachedChunk(key, videoId, buffer, contentType) {
        try {
            if (!buffer || buffer.byteLength < 1024 || buffer.byteLength > 25 * 1024 * 1024) return;
            const db = await openCacheDB();
            const size = buffer.byteLength;

            if (cacheStats.totalStoredBytes + size > MAX_CACHE_BYTES) {
                await evictOldestChunks(db, (cacheStats.totalStoredBytes + size) - MAX_CACHE_BYTES + 30 * 1024 * 1024);
            }

            await new Promise((resolve) => {
                const tx = db.transaction(CACHE_STORE_NAME, 'readwrite');
                tx.objectStore(CACHE_STORE_NAME).put({
                    key,
                    videoId,
                    buffer,
                    size,
                    contentType: contentType || 'audio/webm',
                    timestamp: Date.now()
                });
                tx.oncomplete = () => {
                    cacheStats.totalStoredBytes += size;
                    updateStatsUI();
                    resolve();
                };
                tx.onerror = () => resolve();
            });
        } catch (e) {}
    }

    function evictOldestChunks(db, bytesToFree) {
        return new Promise((resolve) => {
            try {
                const tx = db.transaction(CACHE_STORE_NAME, 'readwrite');
                const index = tx.objectStore(CACHE_STORE_NAME).index('timestamp');
                const req = index.openCursor();
                let freed = 0;
                req.onsuccess = (e) => {
                    const cursor = e.target.result;
                    if (cursor && freed < bytesToFree) {
                        freed += (cursor.value.size || 0);
                        cacheStats.totalStoredBytes = Math.max(0, cacheStats.totalStoredBytes - (cursor.value.size || 0));
                        cursor.delete();
                        cursor.continue();
                    } else {
                        resolve();
                    }
                };
                req.onerror = () => resolve();
            } catch (e) {
                resolve();
            }
        });
    }

    async function clearAllAudioCache() {
        try {
            const db = await openCacheDB();
            const tx = db.transaction(CACHE_STORE_NAME, 'readwrite');
            tx.objectStore(CACHE_STORE_NAME).clear();
            tx.oncomplete = () => {
                cacheStats.totalStoredBytes = 0;
                cacheStats.hits = 0;
                cacheStats.savedBytes = 0;
                updateStatsUI();
            };
        } catch (e) {}
    }

    function parseAudioStreamRequest(urlString) {
        try {
            if (!urlString || !urlString.includes('/videoplayback')) return null;
            const url = new URL(urlString, window.location.origin);
            const mime = url.searchParams.get('mime') || '';
            if (!mime.startsWith('audio/')) return null;

            const itag = url.searchParams.get('itag') || '';
            const range = url.searchParams.get('range') || 'full';
            const clen = url.searchParams.get('clen') || '0';
            const vid = getCurrentVideoId();
            const cacheKey = `${vid}_itag${itag}_clen${clen}_range${range}`;
            return { key: cacheKey, videoId: vid, mime };
        } catch (e) {
            return null;
        }
    }

    const origFetch = window.fetch;
    window.fetch = async function (input, init) {
        const urlString = typeof input === 'string' ? input : (input && input.url ? input.url : '');
        const audioInfo = state.enableCache ? parseAudioStreamRequest(urlString) : null;

        if (audioInfo && (!init || !init.method || init.method === 'GET')) {
            const cached = await getCachedChunk(audioInfo.key);
            if (cached && cached.buffer) {
                cacheStats.hits++;
                cacheStats.savedBytes += cached.size || cached.buffer.byteLength;
                updateStatsUI();
                return new Response(cached.buffer.slice(0), {
                    status: 200,
                    headers: {
                        'Content-Type': cached.contentType || audioInfo.mime || 'audio/webm',
                        'Content-Length': String(cached.buffer.byteLength),
                        'Access-Control-Allow-Origin': '*'
                    }
                });
            }

            const response = await origFetch.apply(this, arguments);
            if (response && response.ok && response.status === 200) {
                const clone = response.clone();
                const contentType = response.headers.get('Content-Type') || audioInfo.mime;
                clone.arrayBuffer().then((buffer) => {
                    saveCachedChunk(audioInfo.key, audioInfo.videoId, buffer, contentType);
                }).catch(() => {});
            }
            return response;
        }

        return origFetch.apply(this, arguments);
    };

    const origXhrOpen = XMLHttpRequest.prototype.open;
    const origXhrSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.open = function (method, url) {
        this._ytmUrl = url;
        this._ytmMethod = method;
        return origXhrOpen.apply(this, arguments);
    };

    XMLHttpRequest.prototype.send = function (body) {
        const xhr = this;
        const audioInfo = (state.enableCache && (xhr._ytmMethod === 'GET' || !xhr._ytmMethod))
            ? parseAudioStreamRequest(xhr._ytmUrl)
            : null;

        if (audioInfo && xhr.responseType === 'arraybuffer') {
            getCachedChunk(audioInfo.key).then((cached) => {
                if (cached && cached.buffer) {
                    cacheStats.hits++;
                    cacheStats.savedBytes += cached.size || cached.buffer.byteLength;
                    updateStatsUI();

                    Object.defineProperty(xhr, 'readyState', { value: 4, configurable: true });
                    Object.defineProperty(xhr, 'status', { value: 200, configurable: true });
                    Object.defineProperty(xhr, 'response', { value: cached.buffer.slice(0), configurable: true });
                    xhr.dispatchEvent(new Event('readystatechange'));
                    xhr.dispatchEvent(new ProgressEvent('load'));
                    xhr.dispatchEvent(new ProgressEvent('loadend'));
                } else {
                    xhr.addEventListener('load', function () {
                        if (xhr.status === 200 && xhr.response instanceof ArrayBuffer) {
                            saveCachedChunk(audioInfo.key, audioInfo.videoId, xhr.response.slice(0), audioInfo.mime);
                        }
                    }, { once: true });
                    origXhrSend.call(xhr, body);
                }
            }).catch(() => {
                origXhrSend.call(xhr, body);
            });
            return;
        }

        return origXhrSend.apply(this, arguments);
    };

    // =========================================================================
    // 3. 默认内置：无缝单曲循环引擎
    // =========================================================================
    let lastSeekTime = 0;
    const LOOP_THRESHOLD_SECONDS = 0.18;
    const DEBOUNCE_MS = 1000;

    function isRepeatOneActive() {
        const playerBar = document.querySelector('ytmusic-player-bar');
        if (playerBar) {
            const repeatMode = (
                playerBar.getAttribute('repeat-mode') ||
                playerBar.repeatMode ||
                (playerBar.polymerController && playerBar.polymerController.repeatMode) ||
                (playerBar.inst && playerBar.inst.repeatMode) ||
                ''
            ).toString().trim().toUpperCase();
            if (repeatMode) {
                return repeatMode === 'ONE' || repeatMode === 'REPEAT_ONE';
            }
        }

        const repeatRenderer = document.querySelector('ytmusic-player-bar ytmusic-repeat-button-renderer') ||
                               document.querySelector('ytmusic-repeat-button-renderer');
        if (repeatRenderer) {
            const stateAttr = (
                repeatRenderer.getAttribute('state') ||
                repeatRenderer.state ||
                ''
            ).toString().trim().toUpperCase();
            if (stateAttr) {
                return stateAttr === 'ONE' || stateAttr === 'REPEAT_ONE';
            }
        }

        const repeatOneIcon = document.querySelector(
            'ytmusic-player-bar tp-yt-paper-icon-button.repeat [icon*="repeat-one"], ' +
            'ytmusic-player-bar tp-yt-paper-icon-button.repeat [icon*="repeat_one"], ' +
            'ytmusic-player-bar tp-yt-paper-icon-button.repeat[icon*="repeat-one"], ' +
            'ytmusic-player-bar tp-yt-paper-icon-button.repeat[icon*="repeat_one"], ' +
            'ytmusic-repeat-button-renderer [icon*="repeat-one"], ' +
            'ytmusic-repeat-button-renderer [icon*="repeat_one"]'
        );
        return Boolean(repeatOneIcon);
    }

    function doSeamlessLoop(video) {
        const now = performance.now();
        if (now - lastSeekTime < DEBOUNCE_MS) return;
        lastSeekTime = now;

        const player = document.getElementById('movie_player');
        if (player && typeof player.seekTo === 'function') {
            player.seekTo(0, true);
            if (typeof player.playVideo === 'function') player.playVideo();
        } else if (video) {
            video.currentTime = 0;
            video.play().catch(() => {});
        }
    }

    const origLoopDesc = (typeof HTMLVideoElement !== 'undefined' && Object.getOwnPropertyDescriptor(HTMLVideoElement.prototype, 'loop')) || {
        get() { return Boolean(this.hasAttribute && this.hasAttribute('loop')); },
        set(val) {
            if (!this.setAttribute || !this.removeAttribute) return;
            val ? this.setAttribute('loop', '') : this.removeAttribute('loop');
        }
    };

    function syncVideoLoopState(video) {
        const active = isRepeatOneActive();
        const targets = video ? [video] : Array.from(document.querySelectorAll('video'));
        targets.forEach((v) => {
            if (!v) return;
            try {
                if (origLoopDesc.get.call(v) !== active) {
                    origLoopDesc.set.call(v, active);
                }
            } catch (e) {}
        });
        return active;
    }

    try {
        Object.defineProperty(HTMLVideoElement.prototype, 'loop', {
            get() {
                const active = isRepeatOneActive();
                if (!active && origLoopDesc.get.call(this)) {
                    origLoopDesc.set.call(this, false);
                }
                return active;
            },
            set(val) {
                if (isRepeatOneActive()) {
                    origLoopDesc.set.call(this, true);
                } else {
                    origLoopDesc.set.call(this, false);
                }
            },
            configurable: true,
            enumerable: true
        });
    } catch (e) {}

    const boundVideos = new WeakSet();

    function bindVideoEvents(video) {
        if (!video || boundVideos.has(video)) return;
        boundVideos.add(video);
        syncVideoLoopState(video);

        video.addEventListener('ended', (e) => {
            if (isRepeatOneActive()) {
                e.stopImmediatePropagation();
                e.preventDefault();
                doSeamlessLoop(video);
            } else {
                syncVideoLoopState(video);
            }
        }, true);

        video.addEventListener('timeupdate', () => {
            if (!isRepeatOneActive()) {
                syncVideoLoopState(video);
                return;
            }
            const duration = video.duration;
            const currentTime = video.currentTime;
            if (duration && duration > 0 && currentTime > 0 && (duration - currentTime <= LOOP_THRESHOLD_SECONDS)) {
                doSeamlessLoop(video);
            }
        }, { passive: true });

        video.addEventListener('play', () => {
            currentVideoId = getCurrentVideoId();
            syncVideoLoopState(video);
        }, { passive: true });
    }

    // =========================================================================
    // 4. 新增整合模块 A：禁止自动暂停引擎 (Disable YouTube Music AutoPause - 源自 CY Fung)
    //    彻底拦截「视频已暂停。是否继续观看？」和「仍在观看？视频即将暂停」弹窗与自动断流
    // =========================================================================
    const SafePromise = (async () => {})().constructor;
    const youThereDataHashMapPauseDelay = new WeakMap();
    const youThereDataHashMapPromptDelay = new WeakMap();
    const youThereDataHashMapLactThreshold = new WeakMap();
    const autoPauseSymbol = Symbol('ytmProAutoPauseHook');
    let psChangeRid = 0;
    let messagesRunnerRid = 0;

    const insp = (o) => (o ? (o.polymerController || o.inst || o || 0) : (o || 0));

    function defineAutoPauseProp1(youThereData, key, retType, constVal, hashMap) {
        Object.defineProperty(youThereData, key, {
            enumerable: true,
            configurable: true,
            get() {
                if (!state.disableAutoPause) {
                    return hashMap.get(this);
                }
                const ret = constVal;
                return retType === 2 ? `${ret}` : ret;
            },
            set(newValue) {
                hashMap.set(this, newValue);
                return true;
            }
        });
    }

    function defineAutoPauseProp2(youThereData, key, qKey) {
        Object.defineProperty(youThereData, key, {
            enumerable: true,
            configurable: true,
            get() {
                const r = this[qKey];
                if (state.disableAutoPause && (r || 0).length >= 1) {
                    r.length = 0;
                }
                return r;
            },
            set() {
                return true;
            }
        });
    }

    function hookYouThereData(youThereData) {
        if (!youThereData || youThereDataHashMapPauseDelay.has(youThereData)) return;
        const retPauseDelay = youThereData.playbackPauseDelayMs;
        const retPromptDelay = youThereData.promptDelaySec;
        const retLactThreshold = youThereData.lactThresholdMs;
        const tenPU = Math.floor(Number.MAX_SAFE_INTEGER * 0.1);
        const mPU = Math.floor(tenPU / 1000);

        if ('playbackPauseDelayMs' in youThereData && retPauseDelay >= 0 && retPauseDelay < 4 * tenPU) {
            youThereDataHashMapPauseDelay.set(youThereData, retPauseDelay);
            const retType = typeof retPauseDelay === 'string' ? 2 : +(typeof retPauseDelay === 'number');
            if (retType >= 1) {
                defineAutoPauseProp1(youThereData, 'playbackPauseDelayMs', retType, 5 * tenPU, youThereDataHashMapPauseDelay);
            }
            if (typeof ((youThereData.showPausedActions || 0).length) === 'number' && !youThereData.tvTyh) {
                youThereData.tvTyh = [];
                defineAutoPauseProp2(youThereData, 'showPausedActions', 'tvTyh');
            }
        }

        if ('promptDelaySec' in youThereData && retPromptDelay >= 0 && retPromptDelay < 4 * mPU) {
            youThereDataHashMapPromptDelay.set(youThereData, retPromptDelay);
            const retType = typeof retPromptDelay === 'string' ? 2 : +(typeof retPromptDelay === 'number');
            if (retType >= 1) {
                defineAutoPauseProp1(youThereData, 'promptDelaySec', retType, 5 * mPU, youThereDataHashMapPromptDelay);
            }
        }

        if ('lactThresholdMs' in youThereData && retLactThreshold >= 0 && retLactThreshold < 4 * tenPU) {
            youThereDataHashMapLactThreshold.set(youThereData, retLactThreshold);
            const retType = typeof retLactThreshold === 'string' ? 2 : +(typeof retLactThreshold === 'number');
            if (retType >= 1) {
                defineAutoPauseProp1(youThereData, 'lactThresholdMs', retType, 5 * tenPU, youThereDataHashMapLactThreshold);
            }
        }
    }

    function messageHook() {
        if (!state.disableAutoPause) return;
        const listOfMessages = new Set();

        const playerElm = document.querySelector('#player') || 0;
        try {
            const playerData = playerElm && (insp(playerElm).__data || playerElm.__data || 0);
            const response = playerData.playerResponse_ || playerData.playerResponse;
            if (response && response.messages) listOfMessages.add(response.messages);
        } catch (e) {}

        const playerApi = playerElm && (insp(playerElm).playerApi_ || playerElm.playerApi_ || insp(playerElm).playerApi || playerElm.playerApi || 0);
        if (playerApi && typeof playerApi.getPlayerResponse === 'function') {
            try {
                const response = playerApi.getPlayerResponse();
                if (response && response.messages) listOfMessages.add(response.messages);
            } catch (e) {}
        }

        const moviePlayerElm = document.querySelector('#movie_player') || 0;
        const moviePlayerApi = moviePlayerElm && (insp(moviePlayerElm).getPlayerResponse ? insp(moviePlayerElm) : moviePlayerElm);
        if (moviePlayerApi && typeof moviePlayerApi.getPlayerResponse === 'function') {
            try {
                const response = moviePlayerApi.getPlayerResponse();
                if (response && response.messages) listOfMessages.add(response.messages);
            } catch (e) {}
        }

        const youThereDataSet = new Set();
        for (const messages of listOfMessages) {
            if (messages && messages.length > 0) {
                for (const message of messages) {
                    if (message && message.youThereRenderer) {
                        try {
                            const youThereData = message.youThereRenderer.configData.youThereData;
                            if (youThereData) youThereDataSet.add(youThereData);
                        } catch (e) {}
                        break;
                    }
                }
            }
        }

        for (const youThereData of youThereDataSet) {
            hookYouThereData(youThereData);
        }
    }

    function onPlayerStateChange(evtValue) {
        if (!state.disableAutoPause) return;
        if (evtValue == 1 || evtValue == 3) {
            const tid = psChangeRid = (psChangeRid & 1073741823) + 1;
            requestAnimationFrame(() => {
                if (tid !== psChangeRid) return;
                messageHook();
            });
        }
    }

    function messagesRunner() {
        if (!state.disableAutoPause) return;
        messageHook();

        const playerElm = document.querySelector('#player') || 0;
        const playerApi = insp(playerElm).playerApi_ || playerElm.playerApi_ || insp(playerElm).playerApi || playerElm.playerApi || 0;
        if (playerApi && typeof playerApi === 'object') {
            if (typeof playerApi[autoPauseSymbol] === 'undefined' && typeof playerApi.getPlayerState === 'function') {
                playerApi[autoPauseSymbol] = playerApi.getPlayerState;
                playerApi.getPlayerState = function () {
                    const res = this[autoPauseSymbol](...arguments);
                    if (state.disableAutoPause && (res == 1 || res == 3)) {
                        try {
                            messageHook();
                        } catch (e) {}
                    }
                    return res;
                };
            }
            if ('removeEventListener' in playerApi && 'addEventListener' in playerApi) {
                playerApi.removeEventListener('onStateChange', onPlayerStateChange, false);
                playerApi.addEventListener('onStateChange', onPlayerStateChange, false);
            }
        }

        // 双重保险：如果页面已经弹出 ytmusic-you-there-renderer 确认框，自动点击确认并恢复播放
        const youTherePopup = document.querySelector('ytmusic-you-there-renderer');
        if (youTherePopup) {
            const btn = youTherePopup.querySelector('yt-button-shape button, tp-yt-paper-button, button');
            if (btn) btn.click();
            const dialog = youTherePopup.closest('tp-yt-paper-dialog');
            if (dialog && typeof dialog.close === 'function') dialog.close();
        }
    }

    async function canplayHandlerAsync() {
        const tid = messagesRunnerRid = (messagesRunnerRid & 1073741823) + 1;
        await SafePromise.resolve(0);
        if (tid !== messagesRunnerRid) return;
        messagesRunner();

        await new SafePromise(r => setTimeout(r, 3200));
        if (tid !== messagesRunnerRid) return;
        messagesRunner();

        await new SafePromise(r => setTimeout(r, 5400));
        if (tid !== messagesRunnerRid) return;
        messagesRunner();
    }

    document.addEventListener('canplay', (evt) => {
        if (! evt.target || evt.target.nodeName !== 'VIDEO') return;
        canplayHandlerAsync();
    }, true);

    // =========================================================================
    // 5. 新增整合模块 B：无感跳过广告与移除推广弹窗引擎 (AdBlocker & Ad Skipper - 源自 gv3dev 并针对 YTM 安全优化)
    // =========================================================================
    let manualPause = false;
    let wasAdPlaying = false;
    let savedMutedBeforeAd = false;
    let savedPlaybackRateBeforeAd = 1;

    try {
        if (!('playing' in HTMLMediaElement.prototype)) {
            Object.defineProperty(HTMLMediaElement.prototype, 'playing', {
                configurable: true,
                get: function () {
                    return !!(this.currentTime > 0 && !this.paused && !this.ended && this.readyState > 2);
                }
            });
        }
    } catch (e) {}

    document.addEventListener('keydown', (event) => {
        if (event.code === 'Space') {
            manualPause = true;
        }
    }, true);

    document.addEventListener('play', () => {
        manualPause = false;
    }, true);

    document.addEventListener('pause', () => {
        if (!wasAdPlaying) {
            manualPause = true;
        }
    }, true);

    function resumeVideoIfPausedByEnforcement() {
        const video = document.querySelector('video');
        if (video && !video.playing && !manualPause && video.currentTime < 1) {
            video.play().catch(() => {});
        }
    }

    function simulateNativeClick(element) {
        if (!element) return;
        try {
            const rect = element.getBoundingClientRect();
            const eventInit = {
                bubbles: true,
                cancelable: true,
                view: window,
                clientX: rect.left + rect.width / 2,
                clientY: rect.top + rect.height / 2,
                button: 0
            };
            element.dispatchEvent(new MouseEvent('mousedown', eventInit));
            element.dispatchEvent(new MouseEvent('mouseup', eventInit));
            element.dispatchEvent(new MouseEvent('click', eventInit));
        } catch (e) {}
    }

    function simulateNativeTouch(element) {
        if (!element || typeof Touch === 'undefined' || typeof TouchEvent === 'undefined') return;
        try {
            const touchPoint = new Touch({
                identifier: Date.now(),
                target: element,
                clientX: 12,
                clientY: 34,
                radiusX: 56,
                radiusY: 78,
                rotationAngle: 0,
                force: 1
            });
            element.dispatchEvent(new TouchEvent('touchstart', {
                bubbles: true,
                cancelable: true,
                view: window,
                touches: [touchPoint],
                targetTouches: [touchPoint],
                changedTouches: [touchPoint]
            }));
            element.dispatchEvent(new TouchEvent('touchend', {
                bubbles: true,
                cancelable: true,
                view: window,
                touches: [],
                targetTouches: [],
                changedTouches: [touchPoint]
            }));
        } catch (e) {}
    }

    const AD_MANIP_RULES = [
        { selector: 'tp-yt-paper-dialog:has(#feedback.ytd-enforcement-message-view-model)', action: 'remove-resume' },
        { selector: '.ytp-ad-overlay-close-button', action: 'click' },
        { selector: '.ytp-ad-message-container', action: 'hide' },
        { selector: '.style-scope.ytd-companion-slot-renderer', action: 'remove' },
        { selector: '#masthead-ad', action: 'remove' },
        { selector: 'ytd-ad-slot-renderer', action: 'remove' },
        { selector: 'ytd-player-legacy-desktop-watch-ads-renderer', action: 'hide' },
        { selector: '.ytp-ad-player-overlay-layout', action: 'hide' },
        { selector: 'ytd-in-feed-ad-layout-renderer', action: 'remove' },
        { selector: "ytd-engagement-panel-section-list-renderer[target-id='engagement-panel-ads']", action: 'hide' },
        { selector: "ytd-popup-container:has(a[href*='/premium'])", action: 'hide' },
        { selector: 'yt-mealbar-promo-renderer, ytmusic-mealbar-promo-renderer', action: 'hide' }
    ];

    function runAdBlockCycle() {
        if (!state.enableAdBlock) return;
        try {
            // 1. 清理推广横幅、贴片广告容器与反广告拦截警告窗
            for (let i = 0; i < AD_MANIP_RULES.length; i++) {
                const { selector, action } = AD_MANIP_RULES[i];
                const elements = document.querySelectorAll(selector);
                for (let j = 0; j < elements.length; j++) {
                    const el = elements[j];
                    if (!el || el.style.display === 'none') continue;
                    if (action === 'remove') {
                        el.remove();
                    } else if (action === 'hide') {
                        el.style.display = 'none';
                    } else if (action === 'click') {
                        el.click();
                    } else if (action === 'remove-resume') {
                        el.remove();
                        resumeVideoIfPausedByEnforcement();
                    }
                }
            }

            // 2. 检测当前是否正在播放音频/视频流广告
            const videoStream = document.querySelector('video');
            const moviePlayer = document.getElementById('movie_player');
            const adModule = document.querySelector('.video-ads.ytp-ad-module');
            const adShowingPlayer = document.querySelector('.ad-showing, .ad-interrupting, .ytp-exp-ppp-update.ad-created.ad-showing.ad-interrupting');
            const isAdActive = Boolean(
                (moviePlayer && (moviePlayer.classList.contains('ad-showing') || moviePlayer.classList.contains('ad-interrupting'))) ||
                adShowingPlayer ||
                (adModule && adModule.childElementCount > 0)
            );

            if (videoStream) {
                if (isAdActive) {
                    if (!wasAdPlaying) {
                        wasAdPlaying = true;
                        savedMutedBeforeAd = videoStream.muted;
                        savedPlaybackRateBeforeAd = (videoStream.playbackRate && videoStream.playbackRate <= 4) ? videoStream.playbackRate : 1;
                    }
                    videoStream.muted = true;
                    videoStream.playbackRate = 16;
                    if (!isNaN(videoStream.duration) && isFinite(videoStream.duration) &&
                        !isNaN(videoStream.currentTime) && isFinite(videoStream.currentTime) &&
                        videoStream.duration > 0) {
                        videoStream.currentTime = videoStream.duration;
                    }
                } else if (wasAdPlaying) {
                    // 广告结束，立即恢复用户原本的静音状态与正常播放倍速（仅在广告刚结束时触发一次，绝不干扰正常听歌）
                    wasAdPlaying = false;
                    videoStream.muted = savedMutedBeforeAd;
                    videoStream.playbackRate = savedPlaybackRateBeforeAd || 1;
                }
            }

            // 3. 自动触发跳过广告按钮
            const skipAdButton = document.querySelector(
                '.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-ad-skip-button-slot button'
            );
            if (skipAdButton) {
                skipAdButton.click();
                simulateNativeClick(skipAdButton);
                simulateNativeTouch(skipAdButton);
            }
        } catch (e) {}
    }

    setInterval(runAdBlockCycle, 50);

    // =========================================================================
    // 6. WebAudio 5 段专业图形均衡器 (EQ) 引擎
    // =========================================================================
    let audioCtx, audioSource, preampNode;
    let eqFilters = [];
    let isAudioInited = false;

    function initAudioEngine() {
        const video = document.querySelector('video');
        if (!video || isAudioInited) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContextClass();
            audioSource = audioCtx.createMediaElementSource(video);

            preampNode = audioCtx.createGain();
            preampNode.gain.value = state.preamp;

            eqFilters = EQ_FREQS.map((freq, idx) => {
                const filter = audioCtx.createBiquadFilter();
                if (idx === 0) {
                    filter.type = 'lowshelf';
                } else if (idx === EQ_FREQS.length - 1) {
                    filter.type = 'highshelf';
                } else {
                    filter.type = 'peaking';
                    filter.Q.value = 1.2;
                }
                filter.frequency.value = freq;
                filter.gain.value = Number(state.eqGains[idx]) || 0;
                return filter;
            });

            audioSource.connect(preampNode);
            let prevNode = preampNode;
            eqFilters.forEach((f) => {
                prevNode.connect(f);
                prevNode = f;
            });
            prevNode.connect(audioCtx.destination);

            isAudioInited = true;
        } catch (e) {}
    }

    function syncAudioEngine() {
        initAudioEngine();
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        if (preampNode) {
            preampNode.gain.value = state.preamp;
        }
        eqFilters.forEach((f, idx) => {
            f.gain.value = Number(state.eqGains[idx]) || 0;
        });
    }

    // =========================================================================
    // 7. 原生 CSS 变量级主题引擎 + 5 大 UI Bug 彻底修复
    // =========================================================================
    /**
     * 精准检测当前是否打开了「歌曲播放页 (ytmusic-player-page)」
     * 解决 BUG 2：进入歌曲播放页面时 UI 依然是透明、且底层音乐人背景图穿透的问题
     */
    function isPlayerPageOpen() {
        const appLayout = document.querySelector('ytmusic-app-layout');
        if (appLayout) {
            if (appLayout.hasAttribute('player-page-open')) return true;
            const uiState = appLayout.getAttribute('player-ui-state') || '';
            if (uiState === 'PLAYER_PAGE_OPEN' || uiState === 'FULLSCREEN') return true;
        }
        const playerPage = document.querySelector('ytmusic-player-page');
        if (playerPage) {
            if (playerPage.hasAttribute('player-page-open') || playerPage.hasAttribute('opened')) return true;
            const style = window.getComputedStyle(playerPage);
            if (style.display !== 'none' && style.visibility !== 'hidden' && parseFloat(style.opacity || '1') > 0.1) {
                const rect = playerPage.getBoundingClientRect();
                // 当播放页展开时，其顶部位于导航栏下方 (约 64px)，收起时被 translate3d 移出屏幕底部
                if (rect.height > 200 && rect.top < window.innerHeight * 0.45 && rect.bottom > 250) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * 同步音乐人沉浸式头部大图、处理播放页状态与透明顶栏点击穿透
     * 解决 BUG 1 (透明时顶栏/侧边栏按钮失效) & BUG 2 (进入歌曲播放页面时 UI 依然透明)
     */
    function syncImmersiveArtistHeaderDOM() {
        const t = getActiveThemeObject();
        const isLight = t.mode === 'light';
        const playerOpen = isPlayerPageOpen();
        const appLayout = document.querySelector('ytmusic-app-layout');
        const isScrolled = Boolean(
            (appLayout && (appLayout.hasAttribute('content-scrolled') || appLayout.classList.contains('content-scrolled'))) ||
            window.scrollY > 20
        );

        let hasVisibleImmersive = false;

        // A. 处理音乐人主页沉浸式大图头部 (ytmusic-immersive-header-renderer / ytmusic-visual-header-renderer)
        // 核心原则：严格保持 <ytmusic-fullbleed-thumbnail-renderer> 原生的 z-index: -1 背景层定位，
        // 绝不将其提升到 z-index: 0，也绝不给内容容器设置 pointer-events: none，保证页面所有按钮与歌曲 100% 原生可交互！
        const immersiveHeaders = document.querySelectorAll(
            'ytmusic-immersive-header-renderer, ytmusic-visual-header-renderer'
        );

        immersiveHeaders.forEach((header) => {
            if (header.offsetParent !== null) {
                hasVisibleImmersive = true;
            }

            const thumb = header.querySelector('ytmusic-fullbleed-thumbnail-renderer');
            const gradContainer = header.querySelector('.gradient-container');
            const contentWrapper = header.querySelector('.content-container-wrapper');
            const contentContainer = header.querySelector('.content-container');

            if (thumb) {
                thumb.style.removeProperty('position');
                thumb.style.removeProperty('z-index');
                const oldOverlay = thumb.querySelector('.ytm-pro-immersive-overlay');
                if (oldOverlay) oldOverlay.remove();
            }

            // 彻底清理之前版本可能残留在内容容器上的 pointer-events / position / z-index 属性，恢复 100% 原生点击交互
            if (contentWrapper) {
                contentWrapper.style.removeProperty('position');
                contentWrapper.style.removeProperty('z-index');
                contentWrapper.style.removeProperty('pointer-events');
            }
            if (contentContainer) {
                contentContainer.style.removeProperty('position');
                contentContainer.style.removeProperty('z-index');
                contentContainer.style.removeProperty('pointer-events');
            }
            if (gradContainer) {
                gradContainer.style.removeProperty('pointer-events');
            }

            if (state.theme === 'default') {
                if (thumb) {
                    thumb.style.removeProperty('visibility');
                    thumb.style.removeProperty('opacity');
                    thumb.style.removeProperty('-webkit-mask-image');
                    thumb.style.removeProperty('mask-image');
                    const mask = (thumb.shadowRoot && thumb.shadowRoot.querySelector('.image-mask')) || thumb.querySelector('.image-mask');
                    if (mask) {
                        mask.style.removeProperty('background');
                        mask.style.removeProperty('display');
                    }
                }
                if (gradContainer) {
                    gradContainer.style.removeProperty('background');
                    gradContainer.style.removeProperty('background-image');
                }
                if (contentWrapper) {
                    contentWrapper.style.removeProperty('background');
                    contentWrapper.style.removeProperty('background-image');
                }
                return;
            }

            if (gradContainer) {
                gradContainer.style.setProperty('background', 'transparent', 'important');
                gradContainer.style.setProperty('background-image', 'none', 'important');
            }
            if (contentWrapper) {
                contentWrapper.style.setProperty('background', 'transparent', 'important');
                contentWrapper.style.setProperty('background-image', 'none', 'important');
            }

            if (thumb) {
                if (playerOpen) {
                    thumb.style.setProperty('visibility', 'hidden', 'important');
                    thumb.style.setProperty('opacity', '0', 'important');
                } else {
                    thumb.style.setProperty('visibility', 'visible', 'important');
                    thumb.style.setProperty('opacity', '1', 'important');
                }

                const innerMask = (thumb.shadowRoot && thumb.shadowRoot.querySelector('.image-mask')) || thumb.querySelector('.image-mask');
                if (innerMask) {
                    innerMask.style.setProperty('background', 'transparent', 'important');
                    innerMask.style.setProperty('display', 'none', 'important');
                }

                const alphaMask = isLight
                    ? 'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.96) 22%, rgba(0,0,0,0.88) 50%, rgba(0,0,0,0.36) 76%, rgba(0,0,0,0.06) 91%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%)'
                    : 'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.76) 24%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.22) 78%, rgba(0,0,0,0.04) 92%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%)';

                thumb.style.setProperty('-webkit-mask-image', alphaMask, 'important');
                thumb.style.setProperty('mask-image', alphaMask, 'important');
            }
        });

        // B. 处理首页顶部氛围背景图
        // 保持其原生 z-index: -1（绝不设为 0，防止盖住首页的标签按钮和歌曲卡片！），
        // 夜间模式降低不透明度与亮度以对齐原版质感；日间模式提亮并降低不透明度，消除灰暗感！
        const homeAlphaMask = isLight
            ? 'linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.48) 28%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.04) 84%, rgba(0,0,0,0) 100%)'
            : 'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 30%, rgba(0,0,0,0.28) 65%, rgba(0,0,0,0.05) 88%, rgba(0,0,0,0) 100%)';

        const homeBgThumbs = document.querySelectorAll(
            'ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *)'
        );

        homeBgThumbs.forEach((homeThumb) => {
            homeThumb.style.removeProperty('z-index');
            const img = (homeThumb.shadowRoot && homeThumb.shadowRoot.querySelector('img')) || homeThumb.querySelector('img');
            const hasValidImg = Boolean(img && (img.getAttribute('src') || img.currentSrc));
            if (homeThumb.offsetParent !== null && hasValidImg) {
                hasVisibleImmersive = true;
            }

            if (state.theme === 'default') {
                homeThumb.style.removeProperty('visibility');
                homeThumb.style.removeProperty('opacity');
                homeThumb.style.removeProperty('-webkit-mask-image');
                homeThumb.style.removeProperty('mask-image');
                if (img) {
                    img.style.removeProperty('filter');
                    img.style.removeProperty('opacity');
                }
                const innerMask = (homeThumb.shadowRoot && homeThumb.shadowRoot.querySelector('.image-mask')) || homeThumb.querySelector('.image-mask');
                if (innerMask) {
                    innerMask.style.removeProperty('background');
                    innerMask.style.removeProperty('display');
                }
                return;
            }

            if (playerOpen) {
                homeThumb.style.setProperty('visibility', 'hidden', 'important');
                homeThumb.style.setProperty('opacity', '0', 'important');
            } else {
                homeThumb.style.setProperty('visibility', 'visible', 'important');
                homeThumb.style.setProperty('opacity', isLight ? '0.32' : '0.68', 'important');
            }

            if (img) {
                img.style.setProperty('opacity', '1', 'important');
                img.style.setProperty('visibility', 'visible', 'important');
                img.style.setProperty(
                    'filter',
                    isLight ? 'brightness(2.15) contrast(0.88) saturate(1.25)' : 'brightness(0.72) contrast(1.05)',
                    'important'
                );
            }

            const innerMask = (homeThumb.shadowRoot && homeThumb.shadowRoot.querySelector('.image-mask')) || homeThumb.querySelector('.image-mask');
            if (innerMask) {
                innerMask.style.setProperty('background', 'transparent', 'important');
                innerMask.style.setProperty('display', 'none', 'important');
            }

            homeThumb.style.setProperty('-webkit-mask-image', homeAlphaMask, 'important');
            homeThumb.style.setProperty('mask-image', homeAlphaMask, 'important');
        });

        const homeGradEls = document.querySelectorAll('.background-gradient.ytmusic-browse-response');
        homeGradEls.forEach((gradEl) => {
            gradEl.style.removeProperty('z-index');
            if (state.theme === 'default') {
                gradEl.style.removeProperty('background');
                gradEl.style.removeProperty('background-image');
                return;
            }
            gradEl.style.setProperty('background', 'transparent', 'important');
            gradEl.style.setProperty('background-image', 'none', 'important');
        });

        const shouldUseTransparentChrome = hasVisibleImmersive && !playerOpen && !isScrolled;
        document.documentElement.classList.toggle('ytm-pro-has-immersive', shouldUseTransparentChrome);
        document.documentElement.classList.toggle('ytm-pro-player-open', playerOpen);
    }

    function clearInlineThemeStyles(el) {
        if (!el || !el.style) return;
        el.style.removeProperty('background');
        el.style.removeProperty('background-color');
        el.style.removeProperty('color');
        el.style.removeProperty('fill');
        el.style.removeProperty('border');
        el.style.removeProperty('border-radius');
        el.style.removeProperty('box-shadow');
        el.style.removeProperty('opacity');
        if (el.tagName === 'YT-TOUCH-FEEDBACK-SHAPE') {
            el.style.removeProperty('display');
        }
    }

    function styleThemeElementsInDOM() {
        const t = getActiveThemeObject();
        const isLight = t.mode === 'light';
        syncImmersiveArtistHeaderDOM();

        // 1. 区分「亮色主按钮 (随机播放/合辑)」与「暗色次级胶囊按钮 (已订阅/新建播放列表/更多)」，复刻原版「亮、亮、暗」层次感
        const pillButtons = document.querySelectorAll(
            'ytmusic-guide-renderer yt-button-shape button, ' +
            'ytmusic-guide-renderer yt-button-shape a, ' +
            'ytmusic-guide-renderer tp-yt-paper-button, ' +
            'ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape button, ' +
            'ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape a, ' +
            'ytmusic-carousel-shelf-basic-header-renderer .more-button tp-yt-paper-button, ' +
            'ytmusic-immersive-header-renderer yt-button-shape button, ' +
            'ytmusic-immersive-header-renderer yt-button-shape a, ' +
            'ytmusic-immersive-header-renderer ytmusic-subscribe-button-renderer tp-yt-paper-button, ' +
            'ytmusic-visual-header-renderer yt-button-shape button, ' +
            'ytmusic-visual-header-renderer yt-button-shape a, ' +
            'ytmusic-data-bound-header-renderer yt-button-shape button, ' +
            'ytmusic-data-bound-header-renderer yt-button-shape a, ' +
            'ytmusic-responsive-header-renderer yt-button-shape button, ' +
            'ytmusic-responsive-header-renderer yt-button-shape a, ' +
            'ytmusic-detail-header-renderer yt-button-shape button, ' +
            'ytmusic-detail-header-renderer yt-button-shape a, ' +
            'ytmusic-card-shelf-renderer yt-button-shape button, ' +
            'ytmusic-card-shelf-renderer yt-button-shape a, ' +
            'ytmusic-card-shelf-renderer tp-yt-paper-button, ' +
            'ytmusic-immersive-carousel-shelf-renderer yt-button-shape button, ' +
            'ytmusic-immersive-carousel-shelf-renderer yt-button-shape a, ' +
            'ytmusic-immersive-carousel-shelf-renderer tp-yt-paper-button, ' +
            'yt-button-shape .yt-spec-button-shape-next--filled, ' +
            'yt-button-shape .yt-spec-button-shape-next--tonal, ' +
            'yt-button-shape .yt-spec-button-shape-next--outline'
        );

        pillButtons.forEach((btn) => {
            // 切换回原版主题时：彻底清除按钮自身及所有子节点的残留内联颜色与背景！
            if (state.theme === 'default') {
                clearInlineThemeStyles(btn);
                btn.querySelectorAll('*').forEach(clearInlineThemeStyles);
                return;
            }

            if (btn.closest('ytmusic-menu-renderer') || btn.closest('ytmusic-sort-filter-button-renderer') || btn.closest('ytmusic-player-bar')) {
                return;
            }

            // 判断是否为「随机播放 / 合辑」等主高亮实心按钮 (原版亮色按钮)
            const isPrimaryBrightBtn = Boolean(
                btn.classList.contains('yt-spec-button-shape-next--filled') ||
                (
                    (btn.closest('ytmusic-immersive-header-renderer') || btn.closest('ytmusic-visual-header-renderer') || btn.closest('ytmusic-data-bound-header-renderer')) &&
                    !btn.closest('ytmusic-subscribe-button-renderer') &&
                    !btn.closest('ytmusic-toggle-button-renderer') &&
                    !btn.classList.contains('yt-spec-button-shape-next--outline') &&
                    !btn.classList.contains('yt-spec-button-shape-next--tonal')
                )
            );

            let btnBg, btnFg, btnBorder;
            if (isPrimaryBrightBtn) {
                // 主按钮（如「随机播放」、「合辑」）：保持明亮高对比度，形成「亮、亮、暗」视觉层次
                if (isLight) {
                    btnBg = '#ffffff';
                    btnFg = t.textPrimary;
                    btnBorder = `1.5px solid ${t.accent}`;
                } else {
                    btnBg = t.textPrimary;
                    btnFg = t.bgPrimary;
                    btnBorder = `1.5px solid ${t.textPrimary}`;
                }
            } else {
                // 次级按钮（如「已订阅」、「+ 新建播放列表」、「更多」）：使用深色/柔和表面色
                btnBg = t.bgSurface;
                btnFg = t.textPrimary;
                btnBorder = `1.5px solid ${t.border}`;
            }

            btn.style.setProperty('background', btnBg, 'important');
            btn.style.setProperty('background-color', btnBg, 'important');
            btn.style.setProperty('color', btnFg, 'important');
            btn.style.setProperty('border', btnBorder, 'important');
            btn.style.setProperty('border-radius', '999px', 'important');

            btn.querySelectorAll('*').forEach((child) => {
                if (child.tagName === 'YT-TOUCH-FEEDBACK-SHAPE') {
                    child.style.setProperty('display', 'none', 'important');
                } else {
                    child.style.setProperty('color', btnFg, 'important');
                    child.style.setProperty('fill', btnFg, 'important');
                }
            });
        });

        // 2. 处理无气泡按钮（如歌单排序按钮、三点菜单按钮），并在切换回原版主题时彻底清理子元素内联样式
        const flatButtons = document.querySelectorAll(
            'ytmusic-sort-filter-button-renderer, ' +
            'ytmusic-sort-filter-button-renderer button, ' +
            'button.ytmusic-sort-filter-button-renderer, ' +
            'ytmusic-menu-renderer tp-yt-paper-icon-button, ' +
            'ytmusic-menu-renderer yt-button-shape button'
        );

        flatButtons.forEach((el) => {
            if (state.theme === 'default') {
                clearInlineThemeStyles(el);
                el.querySelectorAll('*').forEach(clearInlineThemeStyles);
                return;
            }
            el.style.setProperty('background', 'transparent', 'important');
            el.style.setProperty('background-color', 'transparent', 'important');
            el.style.setProperty('border', 'none', 'important');
            el.style.setProperty('box-shadow', 'none', 'important');

            const inOverlay = Boolean(el.closest('ytmusic-item-thumbnail-overlay-renderer'));
            const targetColor = inOverlay ? '#ffffff' : t.textPrimary;
            el.style.setProperty('color', targetColor, 'important');
            el.querySelectorAll('*').forEach((child) => {
                child.style.setProperty('color', targetColor, 'important');
                child.style.setProperty('fill', targetColor, 'important');
            });
        });

        // 3. 修复右上角头像设置菜单 (ytd-multi-page-menu-renderer)、歌单排序下拉菜单与右键菜单在日间/自定义主题下的配色
        const dropdownMenus = document.querySelectorAll(
            'ytd-multi-page-menu-renderer, ' +
            'ytd-active-account-header-renderer, ' +
            'yt-multi-page-menu-section-renderer, ' +
            'ytmusic-multi-select-menu-renderer, ' +
            'ytmusic-menu-popup-renderer, ' +
            'tp-yt-paper-listbox#items, ' +
            '#contentWrapper.tp-yt-iron-dropdown > *'
        );

        dropdownMenus.forEach((menu) => {
            if (state.theme === 'default') {
                clearInlineThemeStyles(menu);
                menu.querySelectorAll('*').forEach(clearInlineThemeStyles);
                return;
            }
            menu.style.setProperty('background', t.bgSecondary, 'important');
            menu.style.setProperty('background-color', t.bgSecondary, 'important');
            menu.style.setProperty('color', t.textPrimary, 'important');
            if (menu.tagName === 'YTD-MULTI-PAGE-MENU-RENDERER' || menu.tagName === 'YTMUSIC-MULTI-SELECT-MENU-RENDERER' || menu.tagName === 'YTMUSIC-MENU-POPUP-RENDERER') {
                menu.style.setProperty('border', `1px solid ${t.border}`, 'important');
                menu.style.setProperty('border-radius', '12px', 'important');
            }

            menu.querySelectorAll(
                '#container, #header, #sections, ' +
                'ytd-active-account-header-renderer, ' +
                'yt-multi-page-menu-section-renderer, ' +
                'ytd-compact-link-renderer, ' +
                'ytd-toggle-theme-compact-link-renderer, ' +
                'ytmusic-multi-select-menu-item-renderer, ' +
                'ytmusic-menu-service-item-renderer, ' +
                'ytmusic-menu-navigation-item-renderer, ' +
                'ytmusic-toggle-menu-service-item-renderer, ' +
                'ytmusic-dropdown-item-renderer, ' +
                'tp-yt-paper-item, tp-yt-paper-icon-item, ' +
                'button, yt-formatted-string, span, label, yt-icon, tp-yt-iron-icon'
            ).forEach((item) => {
                if (item.id === 'manage-account' || item.closest('#manage-account')) {
                    item.style.setProperty('color', t.accent, 'important');
                    return;
                }
                if (item.id === 'container' || item.id === 'header' || item.id === 'sections' ||
                    item.tagName === 'YTD-ACTIVE-ACCOUNT-HEADER-RENDERER' ||
                    item.tagName === 'YT-MULTI-PAGE-MENU-SECTION-RENDERER') {
                    item.style.setProperty('background', t.bgSecondary, 'important');
                    item.style.setProperty('background-color', t.bgSecondary, 'important');
                }
                item.style.setProperty('color', t.textPrimary, 'important');
                if (item.tagName === 'YT-ICON' || item.tagName === 'TP-YT-IRON-ICON') {
                    item.style.setProperty('fill', t.textPrimary, 'important');
                }
            });
        });

        // 4. 轮播区标题右侧的【左右翻页圆形箭头按钮】
        const arrowBtns = document.querySelectorAll(
            'tp-yt-paper-icon-button.previous-items-button, ' +
            'tp-yt-paper-icon-button.next-items-button, ' +
            '.previous-items-button.ytmusic-carousel, ' +
            '.next-items-button.ytmusic-carousel'
        );

        arrowBtns.forEach((arrow) => {
            if (state.theme === 'default') {
                clearInlineThemeStyles(arrow);
                if (arrow.shadowRoot) {
                    arrow.shadowRoot.querySelectorAll('*').forEach(clearInlineThemeStyles);
                }
                arrow.querySelectorAll('*').forEach(clearInlineThemeStyles);
                return;
            }
            const isDisabled = arrow.hasAttribute('disabled') || arrow.getAttribute('aria-disabled') === 'true';
            arrow.style.setProperty('background', t.bgSurface, 'important');
            arrow.style.setProperty('background-color', t.bgSurface, 'important');
            arrow.style.setProperty('border', `1.5px solid ${t.border}`, 'important');
            arrow.style.setProperty('border-radius', '50%', 'important');
            arrow.style.setProperty('color', t.textPrimary, 'important');
            arrow.style.setProperty('opacity', isDisabled ? '0.45' : '1', 'important');

            if (arrow.shadowRoot) {
                const innerBtn = arrow.shadowRoot.querySelector('button, #icon');
                if (innerBtn) {
                    innerBtn.style.setProperty('color', t.textPrimary, 'important');
                    innerBtn.style.setProperty('fill', t.textPrimary, 'important');
                }
            }
            arrow.querySelectorAll('*').forEach((child) => {
                child.style.setProperty('color', t.textPrimary, 'important');
                child.style.setProperty('fill', t.textPrimary, 'important');
            });
        });

        // 5. 修复网页自带「设置」中 tp-yt-paper-toggle-button 关闭（灭掉）后在日间模式下看不清的问题
        const nativeToggles = document.querySelectorAll('tp-yt-paper-toggle-button');
        nativeToggles.forEach((toggle) => {
            const bar = (toggle.shadowRoot && toggle.shadowRoot.querySelector('#toggleBar, .toggle-bar')) || toggle.querySelector('#toggleBar, .toggle-bar');
            const btn = (toggle.shadowRoot && toggle.shadowRoot.querySelector('#toggleButton, .toggle-button')) || toggle.querySelector('#toggleButton, .toggle-button');
            if (state.theme === 'default') {
                if (bar) clearInlineThemeStyles(bar);
                if (btn) clearInlineThemeStyles(btn);
                return;
            }
            const isChecked = toggle.hasAttribute('checked') || toggle.getAttribute('aria-pressed') === 'true';
            if (bar) {
                bar.style.setProperty('background-color', isChecked ? t.accent : (isLight ? '#94a3b8' : 'rgba(255, 255, 255, 0.32)'), 'important');
                bar.style.setProperty('opacity', isChecked ? '0.85' : '1', 'important');
                bar.style.setProperty('border', isChecked ? 'none' : `1px solid ${isLight ? '#64748b' : 'rgba(255,255,255,0.4)'}`, 'important');
            }
            if (btn) {
                btn.style.setProperty('background-color', isChecked ? t.accent : '#ffffff', 'important');
                btn.style.setProperty('box-shadow', '0 1px 4px rgba(0, 0, 0, 0.38)', 'important');
                btn.style.setProperty('border', isChecked ? `2px solid #ffffff` : (isLight ? '1.5px solid #64748b' : 'none'), 'important');
            }
        });

        // 6. 基于 v6.7 与 v6.8 差异分析，彻底修复搜索结果大卡片 (ytmusic-card-shelf-renderer) 与我的频道电台卡片样式：
        // 原因对比：
        // - 在 v6.7 中，.main-card-container 被设为 t.bgSecondary，成功将卡片左半区变为浅色，但因为 .undercard-container、.card-content-container、.backdrop-container 被设为 transparent，导致右半区与右侧菜单区露出黑底（形成左白右黑）；
        // - 在 v6.8 中，把 .main-card-container 也改成了 transparent，同时 .card-content-container / .backdrop-container 仍被 CSS 强制为 transparent，导致整张卡片彻底退回黑灰渐变！
        // 终极方案：
        // 将外层容器 (outerCardBox / .backdrop-container / .card-content-container) 与内层左右分栏 (.main-card-container / .undercard-container / .menu) 全部统一设为 t.bgSecondary 实心主题卡片色，
        // 内层分栏取消独立圆角 (border-radius: 0)，仅由最外层容器统一裁剪 16px 圆角与边框，实现 100% 严丝合缝的浅色/主题色整卡！
        const specialCards = document.querySelectorAll(
            'ytmusic-card-shelf-renderer, ' +
            'ytmusic-immersive-carousel-shelf-renderer, ' +
            'ytmusic-statement-banner-renderer'
        );

        specialCards.forEach((card) => {
            if (state.theme === 'default') {
                clearInlineThemeStyles(card);
                card.querySelectorAll('*').forEach((el) => {
                    clearInlineThemeStyles(el);
                    el.style.removeProperty('background-image');
                    el.style.removeProperty('filter');
                    el.style.removeProperty('display');
                    el.style.removeProperty('visibility');
                    if (el.shadowRoot) {
                        el.shadowRoot.querySelectorAll('*').forEach((sEl) => {
                            clearInlineThemeStyles(sEl);
                            sEl.style.removeProperty('background-image');
                            sEl.style.removeProperty('display');
                            sEl.style.removeProperty('visibility');
                        });
                    }
                });
                return;
            }

            const mainCard = card.querySelector('.main-card-container');
            const outerCardBox = (mainCard && mainCard.parentElement && mainCard.parentElement !== card)
                ? mainCard.parentElement
                : (card.querySelector('.backdrop-container, .card-content-container, .card-container, .content-wrapper, .container') || card);

            // 1) 最外层完整卡片容器：统一主题卡片背景 + 16px 圆角 + 边框 + 溢出裁剪
            outerCardBox.style.setProperty('background', t.bgSecondary, 'important');
            outerCardBox.style.setProperty('background-color', t.bgSecondary, 'important');
            outerCardBox.style.setProperty('background-image', 'none', 'important');
            outerCardBox.style.setProperty('border', `1.5px solid ${t.border}`, 'important');
            outerCardBox.style.setProperty('border-radius', '16px', 'important');
            outerCardBox.style.setProperty('box-shadow', isLight ? '0 4px 16px rgba(0, 0, 0, 0.05)' : '0 6px 20px rgba(0, 0, 0, 0.22)', 'important');
            outerCardBox.style.setProperty('overflow', 'hidden', 'important');

            // 2) 左半区 (.main-card-container) 与右半区 (.undercard-container) 及右侧三点菜单区：
            // 同步使用完全相同的 t.bgSecondary 背景色，且 border-radius: 0，彻底消除「一半白一半黑」与黑底透出！
            if (mainCard) {
                mainCard.style.setProperty('background', t.bgSecondary, 'important');
                mainCard.style.setProperty('background-color', t.bgSecondary, 'important');
                mainCard.style.setProperty('background-image', 'none', 'important');
                mainCard.style.setProperty('border', 'none', 'important');
                mainCard.style.setProperty('border-radius', '0', 'important');
                mainCard.style.setProperty('box-shadow', 'none', 'important');
            }

            const underCard = card.querySelector('.undercard-container');
            if (underCard) {
                underCard.style.setProperty('background', t.bgSecondary, 'important');
                underCard.style.setProperty('background-color', t.bgSecondary, 'important');
                underCard.style.setProperty('background-image', 'none', 'important');
                underCard.style.setProperty('border-left', `1px solid ${t.border}`, 'important');
                underCard.style.setProperty('border-radius', '0', 'important');
                underCard.style.setProperty('box-shadow', 'none', 'important');
            }

            // 3) 隐藏卡片内部自带的纯黑背景渐变组件
            card.querySelectorAll(
                'ytmusic-background-overlay-renderer, .background-overlay, ' +
                'ytmusic-fullbleed-thumbnail-renderer, .image-mask, .linear-gradient, .radial-gradient, ' +
                '.background-gradient, .overlay, .gradient-overlay'
            ).forEach((overlayEl) => {
                if (overlayEl.closest('ytmusic-thumbnail-renderer') || overlayEl.closest('ytmusic-item-thumbnail-overlay-renderer')) {
                    return;
                }
                overlayEl.style.setProperty('display', 'none', 'important');
                overlayEl.style.setProperty('opacity', '0', 'important');
                overlayEl.style.setProperty('visibility', 'hidden', 'important');
                overlayEl.style.setProperty('background', 'transparent', 'important');
                overlayEl.style.setProperty('background-image', 'none', 'important');
            });

            // 4) 确保卡片内的主标题、副标题、歌手链接清晰可读
            card.querySelectorAll('.title, .header-title, .card-title').forEach((tEl) => {
                tEl.style.setProperty('color', t.textPrimary, 'important');
                tEl.querySelectorAll('*').forEach((c) => c.style.setProperty('color', t.textPrimary, 'important'));
            });
            card.querySelectorAll('.subtitle, .description').forEach((sEl) => {
                sEl.style.setProperty('color', t.textSecondary, 'important');
                sEl.querySelectorAll('*').forEach((c) => c.style.setProperty('color', t.textSecondary, 'important'));
            });
        });
    }

    function applyThemeVariables() {
        const t = getActiveThemeObject();
        const root = document.documentElement;

        root.style.setProperty('--ytm-pro-accent', t.accent);
        root.style.setProperty('--ytm-pro-accent-soft', t.accentSoft);
        root.style.setProperty('--ytm-pro-bg-primary', t.bgPrimary);
        root.style.setProperty('--ytm-pro-bg-secondary', t.bgSecondary);
        root.style.setProperty('--ytm-pro-bg-surface', t.bgSurface);
        root.style.setProperty('--ytm-pro-bg-glass', t.bgGlass);
        root.style.setProperty('--ytm-pro-text-primary', t.textPrimary);
        root.style.setProperty('--ytm-pro-text-secondary', t.textSecondary);
        root.style.setProperty('--ytm-pro-border', t.border);
        root.style.setProperty('--ytm-pro-c1', t.c1);
        root.style.setProperty('--ytm-pro-c2', t.c2);

        if (state.theme !== 'default') {
            root.style.setProperty('--ytmusic-color-black1', t.bgSecondary);
            root.style.setProperty('--ytmusic-color-black2', t.bgSecondary);
            root.style.setProperty('--ytmusic-color-black3', t.bgPrimary);
            root.style.setProperty('--ytmusic-color-black4', t.bgPrimary);
            root.style.setProperty('--ytmusic-color-blackpure', t.bgPrimary);
            root.style.setProperty('--ytmusic-background', t.bgPrimary);
            root.style.setProperty('--ytmusic-brand-background-solid', t.bgSecondary);
            root.style.setProperty('--yt-spec-menu-background', t.bgSecondary);
            root.style.setProperty('--yt-spec-raised-background', t.bgSecondary);
            root.style.setProperty('--yt-spec-brand-background-solid', t.bgSecondary);
            root.style.setProperty('--yt-spec-brand-background-primary', t.bgSecondary);
            root.style.setProperty('--yt-spec-brand-background-secondary', t.bgPrimary);
            root.style.setProperty('--yt-spec-general-background-a', t.bgPrimary);
            root.style.setProperty('--yt-spec-general-background-b', t.bgSecondary);
        } else {
            root.style.removeProperty('--ytmusic-color-black1');
            root.style.removeProperty('--ytmusic-color-black2');
            root.style.removeProperty('--ytmusic-color-black3');
            root.style.removeProperty('--ytmusic-color-black4');
            root.style.removeProperty('--ytmusic-color-blackpure');
            root.style.removeProperty('--ytmusic-background');
            root.style.removeProperty('--ytmusic-brand-background-solid');
            root.style.removeProperty('--yt-spec-menu-background');
            root.style.removeProperty('--yt-spec-raised-background');
            root.style.removeProperty('--yt-spec-brand-background-solid');
            root.style.removeProperty('--yt-spec-brand-background-primary');
            root.style.removeProperty('--yt-spec-brand-background-secondary');
            root.style.removeProperty('--yt-spec-general-background-a');
            root.style.removeProperty('--yt-spec-general-background-b');
        }

        if (t.mode === 'light') {
            root.style.setProperty('--yt-spec-text-primary', t.textPrimary);
            root.style.setProperty('--yt-spec-text-secondary', t.textSecondary);
            root.style.setProperty('--yt-spec-text-primary-inverse', t.bgPrimary);
            root.style.setProperty('--yt-spec-icon-active-other', t.textPrimary);
            root.style.setProperty('--yt-spec-icon-inactive', t.textSecondary);
            root.style.setProperty('--yt-spec-icon-disabled', '#64748b');
            root.style.setProperty('--yt-spec-badge-chip-background', t.bgSurface);
            root.style.setProperty('--yt-spec-button-chip-background-hover', t.accentSoft);
            root.style.setProperty('--yt-spec-10-percent-layer', t.border);
            root.style.setProperty('--yt-spec-outline', t.border);
            root.style.setProperty('--ytmusic-color-white1', t.textPrimary);
            root.style.setProperty('--ytmusic-color-grey1', t.textSecondary);
            root.style.setProperty('--ytmusic-color-grey2', t.textSecondary);
        } else {
            root.style.removeProperty('--yt-spec-text-primary');
            root.style.removeProperty('--yt-spec-text-secondary');
            root.style.removeProperty('--yt-spec-text-primary-inverse');
            root.style.removeProperty('--yt-spec-icon-active-other');
            root.style.removeProperty('--yt-spec-icon-inactive');
            root.style.removeProperty('--yt-spec-icon-disabled');
            root.style.removeProperty('--yt-spec-badge-chip-background');
            root.style.removeProperty('--yt-spec-button-chip-background-hover');
            root.style.removeProperty('--yt-spec-10-percent-layer');
            root.style.removeProperty('--yt-spec-outline');
            root.style.removeProperty('--ytmusic-color-white1');
            root.style.removeProperty('--ytmusic-color-grey1');
            root.style.removeProperty('--ytmusic-color-grey2');
        }

        root.classList.toggle('ytm-pro-modern-ui', state.modernUI);
        root.classList.toggle('ytm-pro-custom-theme', state.theme !== 'default');
        root.classList.toggle('ytm-pro-light-mode', t.mode === 'light');
        root.classList.toggle('ytm-pro-adblock-enabled', state.enableAdBlock);
        root.classList.toggle('ytm-pro-hide-fab', !state.showFab);

        styleThemeElementsInDOM();
    }

    function injectGlobalStyles() {
        let style = document.getElementById('ytm-pro4-styles');
        if (!style) {
            style = document.createElement('style');
            style.id = 'ytm-pro4-styles';
            (document.head || document.documentElement).appendChild(style);
        }

        style.textContent = `
            :root {
                --ytm-pro-accent: #a855f7;
                --ytm-pro-accent-soft: rgba(168, 85, 247, 0.22);
                --ytm-pro-bg-primary: #0b0813;
                --ytm-pro-bg-secondary: #130e21;
                --ytm-pro-bg-surface: #1f1735;
                --ytm-pro-bg-glass: rgba(19, 14, 33, 0.92);
                --ytm-pro-text-primary: #f5f3ff;
                --ytm-pro-text-secondary: #c4b5fd;
                --ytm-pro-border: rgba(168, 85, 247, 0.22);
                --ytm-pro-c1: #130f24;
                --ytm-pro-c2: #a855f7;
            }

            /* =================================================================
               0. 广告容器与弹窗静音隐藏 (AdBlocker CSS)
               ================================================================= */
            html.ytm-pro-adblock-enabled ytd-rich-item-renderer:has(ytd-ad-slot-renderer),
            html.ytm-pro-adblock-enabled #player-ads,
            html.ytm-pro-adblock-enabled #panels:has(ytd-ads-engagement-panel-content-renderer),
            html.ytm-pro-adblock-enabled ytd-ad-slot-renderer,
            html.ytm-pro-adblock-enabled #masthead-ad,
            html.ytm-pro-adblock-enabled ytd-reel-video-renderer:has(ytd-ad-slot-renderer),
            html.ytm-pro-adblock-enabled tp-yt-paper-dialog:has(#feedback.ytd-enforcement-message-view-model),
            html.ytm-pro-adblock-enabled .yt-mealbar-promo-renderer,
            html.ytm-pro-adblock-enabled ytmusic-mealbar-promo-renderer,
            html.ytm-pro-adblock-enabled .ytp-ad-overlay-container,
            html.ytm-pro-adblock-enabled .ytp-ad-message-container {
                visibility: hidden !important;
                display: none !important;
                height: 0 !important;
                margin: 0 !important;
                padding: 0 !important;
            }

            /* =================================================================
               1. 修复 BUG 5：鼠标悬停歌曲封面时保留原图、自然变暗 (rgba(0,0,0,0.48)) + 缩放动效 + 白色播放/菜单图标
               为什么此前悬停时封面会消失变成纯色块？
               因为 YTM 原生将封面遮罩 #background.ytmusic-item-thumbnail-overlay-renderer 的背景色设为了 var(--ytmusic-color-blackpure) / var(--ytmusic-background)，
               而日间主题下这两个变量被改成了浅色背景且不透明度为 1，导致鼠标一指上去就用纯白/浅绿实心色块把封面彻底盖住了！
               ================================================================= */
            ytmusic-item-thumbnail-overlay-renderer,
            ytmusic-item-thumbnail-overlay-renderer #background,
            .background.ytmusic-item-thumbnail-overlay-renderer {
                background: rgba(0, 0, 0, 0.45) !important;
                background-color: rgba(0, 0, 0, 0.45) !important;
                background-image: none !important;
                transition: opacity 0.22s ease !important;
            }

            /* 非悬停且非播放状态时隐藏封面半透明黑底遮罩 */
            ytmusic-two-row-item-renderer:not(:hover) ytmusic-item-thumbnail-overlay-renderer:not([play-button-state="playing"]):not([play-button-state="loading"]),
            ytmusic-two-row-item-renderer:not(:hover) ytmusic-item-thumbnail-overlay-renderer:not([play-button-state="playing"]):not([play-button-state="loading"]) #background,
            ytmusic-responsive-list-item-renderer:not(:hover) ytmusic-item-thumbnail-overlay-renderer:not([play-button-state="playing"]):not([play-button-state="loading"]) #background {
                opacity: 0 !important;
            }

            /* 悬停或正在播放时，呈现原版柔和变暗遮罩，绝不遮盖底层封面图像 */
            ytmusic-two-row-item-renderer:hover ytmusic-item-thumbnail-overlay-renderer,
            ytmusic-two-row-item-renderer:hover ytmusic-item-thumbnail-overlay-renderer #background,
            ytmusic-responsive-list-item-renderer:hover ytmusic-item-thumbnail-overlay-renderer,
            ytmusic-responsive-list-item-renderer:hover ytmusic-item-thumbnail-overlay-renderer #background {
                opacity: 1 !important;
                background: rgba(0, 0, 0, 0.46) !important;
                background-color: rgba(0, 0, 0, 0.46) !important;
            }

            /* 确保任何状态下歌曲封面图片本身始终 100% 可见，悬停时微缩放 + 丝滑过渡 */
            ytmusic-thumbnail-renderer img,
            ytmusic-two-row-item-renderer ytmusic-thumbnail-renderer img,
            ytmusic-responsive-list-item-renderer ytmusic-thumbnail-renderer img {
                opacity: 1 !important;
                visibility: visible !important;
                transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), filter 0.24s ease !important;
            }

            ytmusic-two-row-item-renderer:hover ytmusic-thumbnail-renderer img {
                transform: scale(1.04) !important;
            }

            /* 播放小三角默认隐藏，悬停或播放时优雅浮现 */
            ytmusic-play-button-renderer.ytmusic-item-thumbnail-overlay-renderer,
            ytmusic-two-row-item-renderer ytmusic-play-button-renderer,
            ytmusic-responsive-list-item-renderer ytmusic-play-button-renderer,
            ytmusic-list-item-renderer ytmusic-play-button-renderer {
                opacity: 0 !important;
                transform: scale(0.86) !important;
                transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1) !important;
                --ytmusic-play-button-icon-color: #ffffff !important;
            }

            ytmusic-two-row-item-renderer:hover ytmusic-play-button-renderer,
            ytmusic-responsive-list-item-renderer:hover ytmusic-play-button-renderer,
            ytmusic-list-item-renderer:hover ytmusic-play-button-renderer,
            ytmusic-thumbnail-renderer:hover ytmusic-play-button-renderer,
            ytmusic-play-button-renderer:hover,
            ytmusic-play-button-renderer[state="playing"],
            ytmusic-play-button-renderer[state="loading"] {
                opacity: 1 !important;
                transform: scale(1) !important;
            }

            /* 保持封面遮罩上的播放三角与右上角三点菜单图标为纯净白色（无多余气泡框） */
            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer ytmusic-play-button-renderer,
            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer ytmusic-play-button-renderer .content-wrapper,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer .menu tp-yt-paper-icon-button,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer .menu yt-button-shape button {
                background: transparent !important;
                background-color: transparent !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer yt-icon,
            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer tp-yt-iron-icon,
            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer svg,
            html.ytm-pro-custom-theme ytmusic-play-button-renderer .icon.ytmusic-play-button-renderer,
            html.ytm-pro-custom-theme ytmusic-play-button-renderer yt-icon,
            html.ytm-pro-custom-theme ytmusic-play-button-renderer tp-yt-iron-icon,
            html.ytm-pro-custom-theme ytmusic-play-button-renderer svg,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer:hover .menu yt-icon,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer:hover .menu tp-yt-iron-icon,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer:hover .menu svg {
                color: #ffffff !important;
                fill: #ffffff !important;
                filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45)) !important;
            }

            /* =================================================================
               2. 主页面背景、歌曲播放页不透明隔离与首页/音乐人背景大图融合
               核心设计：
               - 将主题底色设置在最底层 html / body / ytmusic-app 上；
               - 中间层容器 (ytmusic-app-layout / #browse-page / ytmusic-immersive-header-renderer) 保持 background: transparent；
               - 背景大图组件 <ytmusic-fullbleed-thumbnail-renderer> 保持其原生的 z-index: -1，
                 这样它既能直接显示在 ytmusic-app 主题底色之上，又天然位于所有按钮、芯片、歌曲列表之下，绝不拦截任何鼠标交互！
               ================================================================= */
            html.ytm-pro-custom-theme,
            html.ytm-pro-custom-theme body,
            html.ytm-pro-custom-theme ytmusic-app,
            html.ytm-pro-custom-theme ytmusic-player-page,
            html.ytm-pro-custom-theme ytmusic-search-page {
                background: var(--ytm-pro-bg-primary) !important;
                background-color: var(--ytm-pro-bg-primary) !important;
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-app-layout,
            html.ytm-pro-custom-theme #browse-page,
            html.ytm-pro-custom-theme ytmusic-browse-response,
            html.ytm-pro-custom-theme ytmusic-section-list-renderer,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer {
                background: transparent !important;
                background-color: transparent !important;
            }

            /* 清除原版写死的纯黑渐变遮罩层，改用 mask-image 让背景大图自己渐隐融入任意主题底色 */
            html.ytm-pro-custom-theme .background-gradient.ytmusic-browse-response,
            html.ytm-pro-custom-theme .background-gradient.ytmusic-immersive-carousel-shelf-renderer,
            html.ytm-pro-custom-theme ytmusic-background-overlay-renderer,
            html.ytm-pro-custom-theme ytmusic-fullbleed-thumbnail-renderer .image-mask,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer .gradient-container,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer .gradient-container,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer .content-container-wrapper,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer .content-container-wrapper,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer .content-container,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer .content-container {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-fullbleed-thumbnail-renderer {
                background: transparent !important;
                pointer-events: none !important;
            }

            /* 当打开歌曲播放页面时，隐藏底层的全屏背景图，防止在顶栏/侧栏透出 */
            html.ytm-pro-custom-theme.ytm-pro-player-open ytmusic-fullbleed-thumbnail-renderer,
            html.ytm-pro-custom-theme ytmusic-app-layout[player-page-open] ytmusic-fullbleed-thumbnail-renderer {
                visibility: hidden !important;
                opacity: 0 !important;
            }

            /* --- A. 音乐人主页大图 (ytmusic-immersive-header-renderer) 日夜渐隐与亮度控制 --- */
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-immersive-header-renderer ytmusic-fullbleed-thumbnail-renderer,
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-visual-header-renderer ytmusic-fullbleed-thumbnail-renderer {
                -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.76) 24%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.22) 78%, rgba(0,0,0,0.04) 92%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%) !important;
                mask-image: linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.76) 24%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.22) 78%, rgba(0,0,0,0.04) 92%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%) !important;
            }

            html.ytm-pro-light-mode ytmusic-immersive-header-renderer ytmusic-fullbleed-thumbnail-renderer,
            html.ytm-pro-light-mode ytmusic-visual-header-renderer ytmusic-fullbleed-thumbnail-renderer {
                -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.96) 22%, rgba(0,0,0,0.88) 50%, rgba(0,0,0,0.36) 76%, rgba(0,0,0,0.06) 91%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%) !important;
                mask-image: linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.96) 22%, rgba(0,0,0,0.88) 50%, rgba(0,0,0,0.36) 76%, rgba(0,0,0,0.06) 91%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%) !important;
            }

            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-immersive-header-renderer ytmusic-fullbleed-thumbnail-renderer img,
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-visual-header-renderer ytmusic-fullbleed-thumbnail-renderer img {
                filter: brightness(0.68) contrast(1.04) !important;
            }

            html.ytm-pro-light-mode ytmusic-immersive-header-renderer ytmusic-fullbleed-thumbnail-renderer img,
            html.ytm-pro-light-mode ytmusic-visual-header-renderer ytmusic-fullbleed-thumbnail-renderer img {
                filter: brightness(1.03) saturate(1.04) !important;
            }

            /* --- B. 首页顶部氛围图 (ytmusic-browse-response) 日夜渐隐与亮度控制 ---
               夜间模式：适度压暗至与原版一致的深邃质感；
               日间模式：大幅提亮暗色调背景图并降低不透明度至 0.32，保持日间主题明亮通透、绝不发灰变暗！ */
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *) {
                opacity: 0.68 !important;
                -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 30%, rgba(0,0,0,0.28) 65%, rgba(0,0,0,0.05) 88%, rgba(0,0,0,0) 100%) !important;
                mask-image: linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 30%, rgba(0,0,0,0.28) 65%, rgba(0,0,0,0.05) 88%, rgba(0,0,0,0) 100%) !important;
            }

            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *) img {
                filter: brightness(0.72) contrast(1.05) !important;
            }

            html.ytm-pro-light-mode ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *) {
                opacity: 0.32 !important;
                -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.48) 28%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.04) 84%, rgba(0,0,0,0) 100%) !important;
                mask-image: linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.48) 28%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.04) 84%, rgba(0,0,0,0) 100%) !important;
            }

            html.ytm-pro-light-mode ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *) img {
                filter: brightness(2.15) contrast(0.88) saturate(1.25) !important;
            }

            /* --- 常规页面（以及歌曲播放页打开时、或已向下滚动后）的顶栏与侧边栏实心毛玻璃样式 --- */
            html.ytm-pro-custom-theme ytmusic-nav-bar,
            html.ytm-pro-custom-theme #nav-bar-background.ytmusic-app-layout,
            html.ytm-pro-custom-theme .center-content.ytmusic-nav-bar,
            html.ytm-pro-custom-theme ytmusic-guide-renderer,
            html.ytm-pro-custom-theme #guide-wrapper.ytmusic-app-layout,
            html.ytm-pro-custom-theme #mini-guide-background.ytmusic-app-layout,
            html.ytm-pro-custom-theme #contentContainer.tp-yt-app-drawer {
                background: var(--ytm-pro-bg-glass) !important;
                background-color: var(--ytm-pro-bg-glass) !important;
                backdrop-filter: blur(22px) saturate(180%) !important;
                -webkit-backdrop-filter: blur(22px) saturate(180%) !important;
                border-color: var(--ytm-pro-border) !important;
                transition: background 0.22s ease, border-color 0.22s ease !important;
            }

            /* 修复 BUG 1：确保顶栏与左侧导航栏始终拥有高优先级层级与 pointer-events: auto，透明时所有按钮 100% 可点击 */
            ytmusic-nav-bar,
            #guide-wrapper.ytmusic-app-layout,
            #mini-guide.ytmusic-app-layout,
            ytmusic-guide-renderer {
                z-index: 100 !important;
                pointer-events: auto !important;
            }

            #nav-bar-background.ytmusic-app-layout,
            #nav-bar-divider.ytmusic-app-layout,
            #mini-guide-background.ytmusic-app-layout {
                pointer-events: none !important;
            }

            /* 仅当处于音乐人主页、未打开播放页 (:not(.ytm-pro-player-open):not([player-page-open])) 且未滚动 (:not([content-scrolled])) 时，顶栏和侧边栏才透明 */
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) ytmusic-nav-bar,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #nav-bar-background.ytmusic-app-layout,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #nav-bar-divider.ytmusic-app-layout,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) .center-content.ytmusic-nav-bar,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) ytmusic-guide-renderer,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #guide-wrapper.ytmusic-app-layout,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #mini-guide,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #mini-guide-background.ytmusic-app-layout {
                background: transparent !important;
                background-color: transparent !important;
                border-color: transparent !important;
                box-shadow: none !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }

            /* 确保外层 <ytmusic-search-box> 宿主节点在任何状态下均无边框、无背景、无直角方框 */
            html.ytm-pro-custom-theme ytmusic-search-box,
            html.ytm-pro-custom-theme ytmusic-search-box:not([opened]) .search-container.ytmusic-search-box {
                background: transparent !important;
                background-color: transparent !important;
                border: none !important;
                box-shadow: none !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }

            /* 夜间模式下未滚动时的半透明深色磨砂胶囊搜索框（仅作用于内部圆角 .search-box） */
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode).ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]) ytmusic-search-box:not([opened]) .search-box.ytmusic-search-box {
                background: rgba(15, 15, 22, 0.48) !important;
                background-color: rgba(15, 15, 22, 0.48) !important;
                backdrop-filter: blur(14px) !important;
                -webkit-backdrop-filter: blur(14px) !important;
                border: 1px solid rgba(255, 255, 255, 0.18) !important;
                border-radius: 999px !important;
                box-shadow: none !important;
            }

            /* 日间模式下未滚动时的半透明浅色磨砂胶囊搜索框（仅作用于内部圆角 .search-box） */
            html.ytm-pro-light-mode.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]) ytmusic-search-box:not([opened]) .search-box.ytmusic-search-box {
                background: rgba(255, 255, 255, 0.68) !important;
                background-color: rgba(255, 255, 255, 0.68) !important;
                backdrop-filter: blur(14px) !important;
                -webkit-backdrop-filter: blur(14px) !important;
                border: 1px solid rgba(0, 0, 0, 0.14) !important;
                border-radius: 999px !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-player-bar,
            html.ytm-pro-custom-theme #player-bar-background.ytmusic-app-layout,
            html.ytm-pro-custom-theme ytmusic-player-expanding-menu {
                background: var(--ytm-pro-bg-glass) !important;
                background-color: var(--ytm-pro-bg-glass) !important;
                backdrop-filter: blur(24px) saturate(180%) !important;
                -webkit-backdrop-filter: blur(24px) saturate(180%) !important;
                border-top: 1px solid var(--ytm-pro-border) !important;
            }

            /* 进度条与选中强调色 */
            html.ytm-pro-custom-theme #progress-bar.ytmusic-player-bar,
            html.ytm-pro-custom-theme .volume-slider.ytmusic-player-bar,
            html.ytm-pro-custom-theme .expand-volume-slider.ytmusic-player-bar {
                --paper-slider-active-color: var(--ytm-pro-accent) !important;
                --paper-slider-knob-color: var(--ytm-pro-accent) !important;
                --paper-slider-knob-start-color: var(--ytm-pro-accent) !important;
                --paper-slider-knob-start-border-color: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-custom-theme #primaryProgress.tp-yt-paper-progress {
                background-color: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-custom-theme tp-yt-paper-tab.iron-selected,
            html.ytm-pro-custom-theme ytmusic-guide-entry-renderer[active] .title.ytmusic-guide-entry-renderer,
            html.ytm-pro-custom-theme ytmusic-guide-entry-renderer[active] tp-yt-iron-icon,
            html.ytm-pro-custom-theme ytmusic-guide-entry-renderer[active] yt-icon {
                color: var(--ytm-pro-accent) !important;
                fill: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-custom-theme tp-yt-paper-tabs {
                --paper-tabs-selection-bar-color: var(--ytm-pro-accent) !important;
            }

            /* =================================================================
               3. 修复 BUG 4：仅对原版带胶囊的按钮应用气泡，严格保持「排序」与普通图标按钮无气泡
               ================================================================= */
            html.ytm-pro-custom-theme ytmusic-chip-cloud-chip-renderer a,
            html.ytm-pro-custom-theme ytmusic-chip-cloud-chip-renderer button,
            html.ytm-pro-custom-theme a.ytmusic-content-update-chip,
            html.ytm-pro-custom-theme ytmusic-navigation-button-renderer button,
            html.ytm-pro-custom-theme ytmusic-guide-renderer yt-button-shape button,
            html.ytm-pro-custom-theme ytmusic-guide-renderer yt-button-shape a,
            html.ytm-pro-custom-theme ytmusic-guide-renderer tp-yt-paper-button,
            html.ytm-pro-custom-theme ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape button,
            html.ytm-pro-custom-theme ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape a,
            html.ytm-pro-custom-theme ytmusic-carousel-shelf-basic-header-renderer .more-button tp-yt-paper-button,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer yt-button-shape button:not(ytmusic-menu-renderer *),
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer yt-button-shape a:not(ytmusic-menu-renderer *),
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer ytmusic-subscribe-button-renderer tp-yt-paper-button,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer yt-button-shape button:not(ytmusic-menu-renderer *),
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer yt-button-shape a:not(ytmusic-menu-renderer *),
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--filled,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--tonal,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--outline {
                background: var(--ytm-pro-bg-surface) !important;
                background-color: var(--ytm-pro-bg-surface) !important;
                color: var(--ytm-pro-text-primary) !important;
                border: 1.5px solid var(--ytm-pro-border) !important;
                border-radius: 999px !important;
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05) !important;
                transition: all 0.18s ease !important;
            }

            /* 严格保持歌单「排序」按钮、底部播放栏按钮、三点菜单按钮、纯文本按钮【无气泡】 */
            html.ytm-pro-custom-theme ytmusic-sort-filter-button-renderer,
            html.ytm-pro-custom-theme button.ytmusic-sort-filter-button-renderer,
            html.ytm-pro-custom-theme ytmusic-menu-renderer tp-yt-paper-icon-button,
            html.ytm-pro-custom-theme ytmusic-menu-renderer yt-button-shape button,
            html.ytm-pro-custom-theme yt-button-shape button.yt-spec-button-shape-next--text,
            html.ytm-pro-custom-theme yt-button-shape button.yt-spec-button-shape-next--icon-only-default,
            html.ytm-pro-custom-theme ytmusic-player-bar yt-button-shape button,
            html.ytm-pro-custom-theme ytmusic-player-bar tp-yt-paper-button,
            html.ytm-pro-custom-theme ytmusic-player-bar tp-yt-paper-icon-button {
                background: transparent !important;
                background-color: transparent !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-sort-filter-button-renderer,
            html.ytm-pro-custom-theme button.ytmusic-sort-filter-button-renderer,
            html.ytm-pro-custom-theme button.ytmusic-sort-filter-button-renderer *,
            html.ytm-pro-custom-theme yt-button-shape button,
            html.ytm-pro-custom-theme yt-button-shape a.yt-spec-button-shape-next,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next__button-text-content,
            html.ytm-pro-custom-theme yt-button-shape yt-formatted-string,
            html.ytm-pro-custom-theme yt-button-shape span,
            html.ytm-pro-custom-theme yt-button-shape yt-icon,
            html.ytm-pro-custom-theme yt-button-shape svg,
            html.ytm-pro-custom-theme tp-yt-paper-button,
            html.ytm-pro-custom-theme tp-yt-paper-button yt-formatted-string {
                color: var(--ytm-pro-text-primary) !important;
                fill: currentColor !important;
            }

            /* 仅针对轮播区右侧的【左右翻页圆形箭头按钮】(.previous-items-button / .next-items-button) */
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.previous-items-button,
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.next-items-button,
            html.ytm-pro-custom-theme .previous-items-button.ytmusic-carousel,
            html.ytm-pro-custom-theme .next-items-button.ytmusic-carousel {
                background: var(--ytm-pro-bg-surface) !important;
                background-color: var(--ytm-pro-bg-surface) !important;
                color: var(--ytm-pro-text-primary) !important;
                border: 1.5px solid var(--ytm-pro-border) !important;
                border-radius: 50% !important;
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06) !important;
                opacity: 1 !important;
            }

            html.ytm-pro-custom-theme tp-yt-paper-icon-button.previous-items-button[disabled],
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.next-items-button[disabled],
            html.ytm-pro-custom-theme .previous-items-button.ytmusic-carousel[disabled],
            html.ytm-pro-custom-theme .next-items-button.ytmusic-carousel[disabled] {
                opacity: 0.45 !important;
                background: var(--ytm-pro-bg-surface) !important;
                border: 1.5px solid var(--ytm-pro-border) !important;
            }

            /* 胶囊按钮悬停态 */
            html.ytm-pro-custom-theme ytmusic-chip-cloud-chip-renderer:hover a,
            html.ytm-pro-custom-theme ytmusic-chip-cloud-chip-renderer[is-selected] a,
            html.ytm-pro-custom-theme ytmusic-navigation-button-renderer:hover button,
            html.ytm-pro-custom-theme ytmusic-guide-renderer yt-button-shape button:hover,
            html.ytm-pro-custom-theme ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape button:hover,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--filled:hover,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--tonal:hover,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--outline:hover,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer yt-button-shape a:hover,
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.previous-items-button:not([disabled]):hover,
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.next-items-button:not([disabled]):hover {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
                border-color: var(--ytm-pro-accent) !important;
                color: var(--ytm-pro-accent) !important;
            }

            /* =================================================================
               4. 日间模式 (Light Mode) 与排序下拉菜单、弹出框文字对比度全方位适配
               ================================================================= */
            html.ytm-pro-light-mode {
                --ytmusic-text-primary: var(--ytm-pro-text-primary) !important;
                --ytmusic-text-secondary: var(--ytm-pro-text-secondary) !important;
                --ytmusic-text-disabled: #64748b !important;
                --ytmusic-divider: var(--ytm-pro-border) !important;
                --iron-icon-fill-color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-light-mode yt-touch-feedback-shape,
            html.ytm-pro-light-mode .yt-spec-touch-feedback-shape__hover,
            html.ytm-pro-light-mode .yt-spec-touch-feedback-shape__fill {
                display: none !important;
            }

            /* 主标题、歌名、导航栏文字 */
            html.ytm-pro-light-mode yt-formatted-string,
            html.ytm-pro-light-mode .title,
            html.ytm-pro-light-mode .song-title,
            html.ytm-pro-light-mode .title.ytmusic-player-bar,
            html.ytm-pro-light-mode .title.ytmusic-carousel-shelf-basic-header-renderer,
            html.ytm-pro-light-mode .title.ytmusic-immersive-header-renderer,
            html.ytm-pro-light-mode .title.ytmusic-header-renderer,
            html.ytm-pro-light-mode .tab-content.tp-yt-paper-tab,
            html.ytm-pro-light-mode .yt-core-attributed-string {
                color: var(--ytm-pro-text-primary) !important;
            }

            /* 副标题、歌手名、底部播放栏歌手链接 */
            html.ytm-pro-light-mode .subtitle,
            html.ytm-pro-light-mode .byline,
            html.ytm-pro-light-mode .byline.ytmusic-player-bar,
            html.ytm-pro-light-mode .byline.ytmusic-player-bar a,
            html.ytm-pro-light-mode .byline.ytmusic-player-bar yt-formatted-string,
            html.ytm-pro-light-mode .content-info-wrapper.ytmusic-player-bar .byline,
            html.ytm-pro-light-mode .content-info-wrapper.ytmusic-player-bar a.yt-simple-endpoint,
            html.ytm-pro-light-mode ytmusic-two-row-item-renderer .subtitle,
            html.ytm-pro-light-mode ytmusic-two-row-item-renderer .subtitle a,
            html.ytm-pro-light-mode ytmusic-two-row-item-renderer .subtitle yt-formatted-string,
            html.ytm-pro-light-mode .secondary-flex-columns yt-formatted-string,
            html.ytm-pro-light-mode .secondary-flex-columns a,
            html.ytm-pro-light-mode .fixed-columns yt-formatted-string,
            html.ytm-pro-light-mode .time-info.ytmusic-player-bar,
            html.ytm-pro-light-mode .strapline.ytmusic-carousel-shelf-basic-header-renderer,
            html.ytm-pro-light-mode .description.ytmusic-immersive-header-renderer {
                color: var(--ytm-pro-text-secondary) !important;
            }

            /* 全站常规 SVG 图标深色化（排除封面悬浮遮罩内的白色图标） */
            html.ytm-pro-light-mode yt-icon:not(ytmusic-item-thumbnail-overlay-renderer *):not(ytmusic-play-button-renderer *),
            html.ytm-pro-light-mode .yt-icon-shape:not(ytmusic-item-thumbnail-overlay-renderer *):not(ytmusic-play-button-renderer *),
            html.ytm-pro-light-mode tp-yt-iron-icon:not(ytmusic-item-thumbnail-overlay-renderer *):not(ytmusic-play-button-renderer *),
            html.ytm-pro-light-mode tp-yt-paper-icon-button:not(ytmusic-item-thumbnail-overlay-renderer *),
            html.ytm-pro-light-mode button.yt-icon-button:not(ytmusic-item-thumbnail-overlay-renderer *) {
                color: var(--ytm-pro-text-primary) !important;
                fill: var(--ytm-pro-text-primary) !important;
            }

            /* 修复日间模式下搜索框点开后出现多余直角阴影框的问题 */
            html.ytm-pro-light-mode ytmusic-search-box {
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box:not([opened]) .search-container.ytmusic-search-box {
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box:not([opened]) .search-box.ytmusic-search-box {
                background: var(--ytm-pro-bg-secondary) !important;
                border: 1px solid var(--ytm-pro-border) !important;
                border-radius: 999px !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box[opened] .search-container.ytmusic-search-box {
                background: var(--ytm-pro-bg-secondary) !important;
                border: 1px solid var(--ytm-pro-border) !important;
                border-radius: 16px !important;
                overflow: hidden !important;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14) !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box[opened] .search-box.ytmusic-search-box {
                background: var(--ytm-pro-bg-secondary) !important;
                border: none !important;
                border-bottom: 1px solid var(--ytm-pro-border) !important;
                border-radius: 0 !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box input,
            html.ytm-pro-light-mode ytmusic-search-box #input {
                color: var(--ytm-pro-text-primary) !important;
                caret-color: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box input::placeholder,
            html.ytm-pro-light-mode ytmusic-search-box #input::placeholder {
                color: var(--ytm-pro-text-secondary) !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box[opened] #suggestions,
            html.ytm-pro-light-mode ytmusic-search-suggestion {
                background: var(--ytm-pro-bg-secondary) !important;
                color: var(--ytm-pro-text-primary) !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-suggestion:hover {
                background: var(--ytm-pro-accent-soft) !important;
            }

            /* 修复头像设置小菜单 (ytd-multi-page-menu-renderer)、歌单「排序」下拉菜单与右键菜单在所有主题下的背景与字体对比度 */
            html.ytm-pro-custom-theme ytd-multi-page-menu-renderer,
            html.ytm-pro-custom-theme #container.ytd-multi-page-menu-renderer,
            html.ytm-pro-custom-theme #header.ytd-multi-page-menu-renderer,
            html.ytm-pro-custom-theme #sections.ytd-multi-page-menu-renderer,
            html.ytm-pro-custom-theme ytd-active-account-header-renderer,
            html.ytm-pro-custom-theme yt-multi-page-menu-section-renderer,
            html.ytm-pro-custom-theme ytd-compact-link-renderer,
            html.ytm-pro-custom-theme ytd-toggle-theme-compact-link-renderer,
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-renderer,
            html.ytm-pro-custom-theme #items.ytmusic-multi-select-menu-renderer,
            html.ytm-pro-custom-theme ytmusic-menu-popup-renderer,
            html.ytm-pro-custom-theme tp-yt-paper-listbox,
            html.ytm-pro-custom-theme #items.ytmusic-menu-popup-renderer,
            html.ytm-pro-custom-theme .dropdown-content.ytmusic-dropdown-renderer,
            html.ytm-pro-custom-theme ytmusic-dropdown-item-renderer,
            html.ytm-pro-custom-theme #contentWrapper.tp-yt-iron-dropdown > *,
            html.ytm-pro-custom-theme ytmusic-dialog #content.ytmusic-dialog > * {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                color: var(--ytm-pro-text-primary) !important;
                border-color: var(--ytm-pro-border) !important;
            }

            html.ytm-pro-custom-theme ytd-multi-page-menu-renderer *,
            html.ytm-pro-custom-theme ytd-active-account-header-renderer *,
            html.ytm-pro-custom-theme ytd-compact-link-renderer *,
            html.ytm-pro-custom-theme ytd-toggle-theme-compact-link-renderer * {
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytd-active-account-header-renderer #manage-account,
            html.ytm-pro-custom-theme ytd-active-account-header-renderer #manage-account * {
                color: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-custom-theme ytd-compact-link-renderer:hover,
            html.ytm-pro-custom-theme ytd-compact-link-renderer tp-yt-paper-item:hover,
            html.ytm-pro-custom-theme ytd-toggle-theme-compact-link-renderer:hover {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
            }

            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer,
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer *,
            html.ytm-pro-custom-theme ytmusic-menu-navigation-item-renderer,
            html.ytm-pro-custom-theme ytmusic-menu-navigation-item-renderer *,
            html.ytm-pro-custom-theme ytmusic-menu-service-item-renderer,
            html.ytm-pro-custom-theme ytmusic-menu-service-item-renderer *,
            html.ytm-pro-custom-theme ytmusic-toggle-menu-service-item-renderer,
            html.ytm-pro-custom-theme ytmusic-toggle-menu-service-item-renderer *,
            html.ytm-pro-custom-theme ytmusic-dropdown-item-renderer,
            html.ytm-pro-custom-theme ytmusic-dropdown-item-renderer * {
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer[selected],
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer[is-selected],
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer.iron-selected,
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer:hover,
            html.ytm-pro-custom-theme ytmusic-menu-navigation-item-renderer:hover,
            html.ytm-pro-custom-theme ytmusic-menu-service-item-renderer:hover,
            html.ytm-pro-custom-theme ytmusic-toggle-menu-service-item-renderer:hover,
            html.ytm-pro-custom-theme ytmusic-dropdown-item-renderer:hover {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
            }

            /* =================================================================
               4.5 全站多页面 UI 统一适配（搜索结果页、我的频道、探索页、专辑/歌单详情页、播放队列与弹窗）
               ================================================================= */

            /* A. 搜索结果页顶部标签栏与向下滚动吸顶横栏
               修复 v6.7/v6.8 回归问题：未吸顶的 ytmusic-header-renderer 与 ytmusic-chip-cloud-renderer（如首页上方的心情标签栏）必须保持完全透明，绝不画出实心矩形色块！ */
            html.ytm-pro-custom-theme ytmusic-header-renderer:not([is-stuck]),
            html.ytm-pro-custom-theme ytmusic-header-renderer:not([is-stuck]) .header.ytmusic-header-renderer,
            html.ytm-pro-custom-theme ytmusic-chip-cloud-renderer:not([is-stuck]),
            html.ytm-pro-custom-theme ytmusic-chip-cloud-renderer:not([is-stuck]) .container.ytmusic-chip-cloud-renderer {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-tabs,
            html.ytm-pro-custom-theme ytmusic-tabs.stuck,
            html.ytm-pro-custom-theme ytmusic-tabs[stuck],
            html.ytm-pro-custom-theme .tab-container.ytmusic-tabs,
            html.ytm-pro-custom-theme #tabs.ytmusic-tabbed-search-results-renderer,
            html.ytm-pro-custom-theme ytmusic-header-renderer[is-stuck],
            html.ytm-pro-custom-theme ytmusic-header-renderer[is-stuck] .header.ytmusic-header-renderer,
            html.ytm-pro-custom-theme ytmusic-chip-cloud-renderer[is-stuck],
            html.ytm-pro-custom-theme ytmusic-chip-cloud-renderer[is-stuck] .container.ytmusic-chip-cloud-renderer {
                background: var(--ytm-pro-bg-primary) !important;
                background-color: var(--ytm-pro-bg-primary) !important;
                background-image: none !important;
                border-bottom-color: var(--ytm-pro-border) !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-tabs .tab.ytmusic-tabs,
            html.ytm-pro-custom-theme tp-yt-paper-tab {
                color: var(--ytm-pro-text-secondary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-tabs .tab.selected.ytmusic-tabs,
            html.ytm-pro-custom-theme tp-yt-paper-tab.iron-selected,
            html.ytm-pro-custom-theme tp-yt-paper-tab.iron-selected .tab-content {
                color: var(--ytm-pro-accent) !important;
                font-weight: 600 !important;
            }

            html.ytm-pro-custom-theme ytmusic-tabs .tab.selected.ytmusic-tabs {
                border-bottom-color: var(--ytm-pro-accent) !important;
            }

            /* B. 搜索结果「最佳匹配」大卡片 (ytmusic-card-shelf-renderer) 与我的频道「个性化电台」横幅 (ytmusic-immersive-carousel-shelf-renderer)
               外层容器统一 16px 圆角边框，内层 .main-card-container 与 .undercard-container 同步使用 var(--ytm-pro-bg-secondary) 且无独立圆角，彻底消除左白右黑或黑灰渐变！ */
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .backdrop-container,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .card-container,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .card-content-container,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .container,
            html.ytm-pro-custom-theme ytmusic-statement-banner-renderer {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                background-image: none !important;
                border: 1.5px solid var(--ytm-pro-border) !important;
                border-radius: 16px !important;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05) !important;
                overflow: hidden !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .main-card-container,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .undercard-container,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .content-wrapper {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                background-image: none !important;
                border: none !important;
                border-radius: 0 !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .undercard-container {
                border-left: 1px solid var(--ytm-pro-border) !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .overlay,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .linear-gradient,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .radial-gradient,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .image-mask,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .background-gradient,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .background-gradient,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .linear-gradient,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .radial-gradient,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .image-mask {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
            }

            /* 彻底隐藏卡片内部自带的纯黑渐变遮罩组件 ytmusic-background-overlay-renderer 与背景层 */
            html.ytm-pro-custom-theme ytmusic-background-overlay-renderer,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer ytmusic-background-overlay-renderer,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer ytmusic-background-overlay-renderer,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer ytmusic-fullbleed-thumbnail-renderer,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer ytmusic-fullbleed-thumbnail-renderer {
                display: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .title,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .header-title,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .title,
            html.ytm-pro-custom-theme ytmusic-data-bound-header-renderer .title {
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .subtitle,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .subtitle *,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .subtitle,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .description,
            html.ytm-pro-custom-theme ytmusic-data-bound-header-renderer .subtitle,
            html.ytm-pro-custom-theme ytmusic-data-bound-header-renderer .subscriber-count {
                color: var(--ytm-pro-text-secondary) !important;
            }

            /* C. 探索页导航块 (新发行 / 排行榜 / 心情和流派)、专辑与歌单详情页头部 */
            html.ytm-pro-custom-theme ytmusic-navigation-button-renderer button {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                border: 1px solid var(--ytm-pro-border) !important;
                border-radius: 12px !important;
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-navigation-button-renderer button * {
                color: var(--ytm-pro-text-primary) !important;
                fill: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-responsive-header-renderer,
            html.ytm-pro-custom-theme ytmusic-detail-header-renderer,
            html.ytm-pro-custom-theme ytmusic-editable-playlist-detail-header-renderer,
            html.ytm-pro-custom-theme ytmusic-data-bound-header-renderer,
            html.ytm-pro-custom-theme ytmusic-two-column-browse-results-renderer {
                background: transparent !important;
                background-color: transparent !important;
            }

            /* D. 播放页右侧队列 (接下来播放 / 歌词 / 相关内容) 与正在播放高亮行 */
            html.ytm-pro-custom-theme ytmusic-player-queue-item {
                border-radius: 10px !important;
                border-bottom: 1px solid var(--ytm-pro-border) !important;
            }

            html.ytm-pro-custom-theme ytmusic-player-queue-item[selected],
            html.ytm-pro-custom-theme ytmusic-player-queue-item[play-button-state="playing"],
            html.ytm-pro-custom-theme ytmusic-player-queue-item:hover {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
            }

            html.ytm-pro-custom-theme ytmusic-tab-renderer,
            html.ytm-pro-custom-theme ytmusic-Queue-header-renderer,
            html.ytm-pro-custom-theme .autoplay.ytmusic-tab-renderer {
                background: transparent !important;
                color: var(--ytm-pro-text-primary) !important;
            }

            /* E. 全站弹窗 (新建歌单、添加到播放列表、设置弹窗、底部提示条 Toast) */
            html.ytm-pro-custom-theme tp-yt-paper-dialog,
            html.ytm-pro-custom-theme ytmusic-dialog,
            html.ytm-pro-custom-theme ytmusic-add-to-playlist-renderer,
            html.ytm-pro-custom-theme ytmusic-new-playlist-service-form-renderer,
            html.ytm-pro-custom-theme ytmusic-settings-page,
            html.ytm-pro-custom-theme tp-yt-paper-toast {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                color: var(--ytm-pro-text-primary) !important;
                border: 1px solid var(--ytm-pro-border) !important;
                border-radius: 16px !important;
            }

            html.ytm-pro-custom-theme tp-yt-paper-dialog *,
            html.ytm-pro-custom-theme ytmusic-add-to-playlist-renderer *,
            html.ytm-pro-custom-theme ytmusic-new-playlist-service-form-renderer *,
            html.ytm-pro-custom-theme tp-yt-paper-toast * {
                color: var(--ytm-pro-text-primary) !important;
            }

            /* 底部播放栏未加载缓冲轨道 */
            html.ytm-pro-light-mode #progressContainer.tp-yt-paper-progress {
                background: rgba(0, 0, 0, 0.12) !important;
            }
            html.ytm-pro-light-mode #secondaryProgress.tp-yt-paper-progress {
                background: rgba(0, 0, 0, 0.22) !important;
            }

            html.ytm-pro-light-mode ytmusic-logo img.logo {
                filter: invert(0.88) hue-rotate(180deg) !important;
            }

            /* =================================================================
               5. 修复 BUG 3：现代圆角去除外层容器背景与阴影边框，透明边缘图片绝不产生多余外框
               ================================================================= */
            html.ytm-pro-custom-theme ytmusic-thumbnail-renderer,
            html.ytm-pro-custom-theme yt-img-shadow,
            html.ytm-pro-custom-theme #song-image.ytmusic-player,
            html.ytm-pro-custom-theme #song-image.ytmusic-player yt-img-shadow,
            html.ytm-pro-custom-theme #song-media-window.ytmusic-player,
            html.ytm-pro-custom-theme ytmusic-player {
                background: transparent !important;
                background-color: transparent !important;
                box-shadow: none !important;
                border: none !important;
            }

            html.ytm-pro-modern-ui ytmusic-thumbnail-renderer,
            html.ytm-pro-modern-ui ytmusic-thumbnail-renderer img,
            html.ytm-pro-modern-ui a.image-wrapper.ytmusic-two-row-item-renderer,
            html.ytm-pro-modern-ui .image-wrapper.ytmusic-two-row-item-renderer,
            html.ytm-pro-modern-ui #song-image.ytmusic-player,
            html.ytm-pro-modern-ui #song-image.ytmusic-player img,
            html.ytm-pro-modern-ui .image.ytmusic-two-row-item-renderer {
                border-radius: 12px !important;
                overflow: hidden !important;
                background: transparent !important;
                background-color: transparent !important;
                box-shadow: none !important;
                border: none !important;
            }

            /* 修复鼠标指向视频/歌曲时变暗遮罩变成方角的问题：让遮罩层与缩略图保持完全一致的圆角裁剪 */
            html.ytm-pro-modern-ui ytmusic-item-thumbnail-overlay-renderer,
            html.ytm-pro-modern-ui ytmusic-item-thumbnail-overlay-renderer #background,
            html.ytm-pro-modern-ui .background.ytmusic-item-thumbnail-overlay-renderer {
                border-radius: 12px !important;
                overflow: hidden !important;
            }

            html.ytm-pro-modern-ui ytmusic-responsive-list-item-renderer {
                border-radius: 10px !important;
                margin: 2px 0 !important;
                transition: background-color 0.18s ease !important;
            }

            html.ytm-pro-modern-ui ytmusic-responsive-list-item-renderer:hover {
                background-color: var(--ytm-pro-accent-soft) !important;
            }

            /* =================================================================
               6. 悬浮球 (FAB) 与控制面板样式
               ================================================================= */
            #ytm-pro-fab {
                position: fixed;
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: linear-gradient(135deg, var(--ytm-pro-c1) 0%, var(--ytm-pro-accent) 100%);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35), 0 0 0 1.5px rgba(255, 255, 255, 0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: grab;
                z-index: 2147483646;
                user-select: none;
                transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, opacity 0.2s ease;
                opacity: 0.9;
            }

            #ytm-pro-fab:active {
                cursor: grabbing;
            }

            #ytm-pro-fab:hover {
                transform: scale(1.08);
                opacity: 1;
            }

            #ytm-pro-fab.active {
                transform: rotate(90deg) scale(1.05);
                opacity: 1;
            }

            #ytm-pro-fab svg {
                width: 21px;
                height: 21px;
                fill: #ffffff;
                pointer-events: none;
                filter: drop-shadow(0 1px 3px rgba(0,0,0,0.45));
            }

            #ytm-pro-panel {
                position: fixed;
                width: 320px;
                max-height: calc(100vh - 24px);
                overflow-y: auto;
                overscroll-behavior: contain;
                touch-action: pan-y;
                box-sizing: border-box;
                background: rgba(18, 18, 24, 0.94);
                backdrop-filter: blur(26px) saturate(180%);
                -webkit-backdrop-filter: blur(26px) saturate(180%);
                border: 1px solid rgba(255, 255, 255, 0.14);
                border-radius: 18px;
                padding: 15px 16px;
                color: #f3f4f6;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
                z-index: 2147483645;
                opacity: 0;
                transform: scale(0.95);
                pointer-events: none;
                transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
                user-select: none;
            }

            #ytm-pro-panel::-webkit-scrollbar {
                width: 4px;
            }
            #ytm-pro-panel::-webkit-scrollbar-thumb {
                background: rgba(255,255,255,0.2);
                border-radius: 4px;
            }

            #ytm-pro-panel.open {
                opacity: 1;
                transform: scale(1);
                pointer-events: auto;
            }

            .ytm-pro-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 10px;
                padding-bottom: 8px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            }

            .ytm-pro-title {
                font-size: 13.5px;
                font-weight: 700;
                color: #ffffff;
                letter-spacing: 0.3px;
            }

            .ytm-pro-badge {
                font-size: 10px;
                font-weight: 600;
                padding: 2px 7px;
                border-radius: 99px;
                background: var(--ytm-pro-accent-soft);
                color: #ffffff;
                border: 1px solid var(--ytm-pro-accent);
            }

            .ytm-pro-section-title {
                font-size: 11px;
                font-weight: 600;
                color: #9ca3af;
                margin: 9px 0 6px 0;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }

            /* --- 纯图标拼色主题球网格 (无文字) --- */
            .ytm-pro-swatches {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                padding: 4px 2px;
            }

            .ytm-pro-swatch {
                width: 24px;
                height: 24px;
                border-radius: 50%;
                cursor: pointer;
                position: relative;
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35), inset 0 0 0 1px rgba(255, 255, 255, 0.25);
                transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
                flex-shrink: 0;
            }

            .ytm-pro-swatch:hover {
                transform: scale(1.16);
            }

            .ytm-pro-swatch.active {
                transform: scale(1.18);
                box-shadow: 0 0 0 2px #121218, 0 0 0 4px var(--ytm-pro-accent);
            }

            /* 自定义调色盘展开栏 */
            .ytm-pro-custom-picker {
                display: none;
                align-items: center;
                justify-content: space-between;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
                padding: 6px 10px;
                margin-top: 8px;
                font-size: 11.5px;
            }

            .ytm-pro-custom-picker.show {
                display: flex;
            }

            .ytm-pro-color-item {
                display: flex;
                align-items: center;
                gap: 6px;
                color: #d1d5db;
            }

            .ytm-pro-color-item input[type="color"] {
                -webkit-appearance: none;
                border: none;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                cursor: pointer;
                background: none;
                padding: 0;
            }

            .ytm-pro-color-item input[type="color"]::-webkit-color-swatch-wrapper {
                padding: 0;
            }

            .ytm-pro-color-item input[type="color"]::-webkit-color-swatch {
                border: 1px solid rgba(255,255,255,0.3);
                border-radius: 50%;
            }

            /* --- 专业均衡器 (Equalizer) 样式 --- */
            .ytm-pro-eq-presets {
                display: flex;
                gap: 5px;
                margin-bottom: 7px;
                flex-wrap: wrap;
            }

            .ytm-pro-eq-chip {
                padding: 3px 8px;
                border-radius: 8px;
                font-size: 11px;
                background: rgba(255, 255, 255, 0.06);
                color: #d1d5db;
                border: 1px solid rgba(255, 255, 255, 0.08);
                cursor: pointer;
                transition: all 0.15s ease;
            }

            .ytm-pro-eq-chip:hover {
                background: rgba(255, 255, 255, 0.12);
            }

            .ytm-pro-eq-chip.active {
                background: var(--ytm-pro-accent-soft);
                color: #ffffff;
                border-color: var(--ytm-pro-accent);
                font-weight: 600;
            }

            .ytm-pro-eq-rack {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: rgba(0, 0, 0, 0.28);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 12px;
                padding: 9px 12px 7px 12px;
            }

            .ytm-pro-eq-band {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
            }

            .ytm-pro-eq-val {
                font-size: 10px;
                color: #e5e7eb;
                font-variant-numeric: tabular-nums;
                height: 12px;
            }

            .ytm-pro-eq-slider-wrap {
                height: 74px;
                width: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .ytm-pro-eq-slider {
                -webkit-appearance: none;
                width: 68px;
                height: 4px;
                background: rgba(255, 255, 255, 0.16);
                border-radius: 4px;
                transform: rotate(-90deg);
                cursor: pointer;
            }

            .ytm-pro-eq-slider::-webkit-slider-thumb {
                -webkit-appearance: none;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: var(--ytm-pro-accent);
                box-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
            }

            .ytm-pro-eq-freq {
                font-size: 10px;
                color: #9ca3af;
            }

            /* 前置音量增益滑块 */
            .ytm-pro-preamp-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-top: 6px;
                font-size: 11.5px;
                color: #d1d5db;
            }

            .ytm-pro-preamp-slider {
                flex: 1;
                margin: 0 10px;
                -webkit-appearance: none;
                height: 4px;
                background: rgba(255, 255, 255, 0.15);
                border-radius: 4px;
                cursor: pointer;
            }

            .ytm-pro-preamp-slider::-webkit-slider-thumb {
                -webkit-appearance: none;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: var(--ytm-pro-accent);
            }

            /* 开关行 */
            .ytm-pro-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 4.5px 0;
                font-size: 12px;
                color: #e5e7eb;
            }

            .ytm-pro-switch {
                position: relative;
                width: 36px;
                height: 20px;
                background: rgba(100, 116, 139, 0.42);
                border: 1px solid rgba(100, 116, 139, 0.55);
                box-sizing: border-box;
                border-radius: 99px;
                cursor: pointer;
                transition: background 0.2s ease, border-color 0.2s ease;
                flex-shrink: 0;
            }

            .ytm-pro-switch.checked {
                border-color: var(--ytm-pro-accent);
            }

            /* 原生设置开关 tp-yt-paper-toggle-button 未选中状态在日间模式下的清晰对比度 */
            html.ytm-pro-custom-theme tp-yt-paper-toggle-button {
                --paper-toggle-button-checked-bar-color: var(--ytm-pro-accent) !important;
                --paper-toggle-button-checked-button-color: var(--ytm-pro-accent) !important;
                --paper-toggle-button-unchecked-bar-color: #94a3b8 !important;
                --paper-toggle-button-unchecked-button-color: #ffffff !important;
            }

            .ytm-pro-switch.checked {
                background: var(--ytm-pro-accent);
            }

            .ytm-pro-switch::after {
                content: '';
                position: absolute;
                top: 2px;
                left: 2px;
                width: 14px;
                height: 14px;
                background: #ffffff;
                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
                border-radius: 50%;
                transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
            }

            .ytm-pro-switch.checked::after {
                transform: translateX(16px);
            }

            /* 修复原生「设置」弹窗左侧选中项在日间模式下的深灰黑底看不清问题 */
            html.ytm-pro-custom-theme ytmusic-settings-page tp-yt-paper-item.category-menu-item.iron-selected,
            html.ytm-pro-custom-theme ytmusic-settings-page tp-yt-paper-item.category-menu-item.ytm-pro-active-tab {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
                color: var(--ytm-pro-accent) !important;
                font-weight: 600 !important;
            }

            html.ytm-pro-custom-theme ytmusic-settings-page tp-yt-paper-item.category-menu-item {
                color: var(--ytm-pro-text-primary) !important;
                border-radius: 8px !important;
                margin: 2px 6px !important;
            }

            /* 隐藏悬浮球状态 */
            html.ytm-pro-hide-fab #ytm-pro-fab,
            html.ytm-pro-hide-fab #ytm-pro-panel {
                display: none !important;
            }

            /* 原生「设置 -> ✨ 增强套件」内嵌面板样式 */
            #ytm-pro-native-settings-pane {
                padding: 18px 24px 28px 24px;
                color: var(--ytm-pro-text-primary, #ffffff);
                font-family: Roboto, Noto Naskh Arabic UI, Arial, sans-serif;
                box-sizing: border-box;
                width: 100%;
            }

            .ytm-pro-ns-group-title {
                font-size: 12px;
                font-weight: 600;
                color: var(--ytm-pro-accent, #a855f7);
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin: 18px 0 8px 0;
            }

            .ytm-pro-ns-group-title:first-child {
                margin-top: 0;
            }

            .ytm-pro-ns-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 13px 0;
                border-bottom: 1px solid var(--ytm-pro-border, rgba(255,255,255,0.12));
                gap: 16px;
            }

            .ytm-pro-ns-item-info {
                display: flex;
                flex-direction: column;
                gap: 3px;
            }

            .ytm-pro-ns-item-title {
                font-size: 14px;
                font-weight: 500;
                color: var(--ytm-pro-text-primary, #ffffff);
            }

            .ytm-pro-ns-item-desc {
                font-size: 12px;
                color: var(--ytm-pro-text-secondary, #9ca3af);
            }

            .ytm-pro-ns-btn {
                padding: 6px 14px;
                border-radius: 999px;
                font-size: 12px;
                font-weight: 600;
                cursor: pointer;
                background: var(--ytm-pro-bg-surface, #1f1735);
                color: var(--ytm-pro-text-primary, #ffffff);
                border: 1px solid var(--ytm-pro-border, rgba(255,255,255,0.2));
                transition: all 0.15s ease;
            }

            .ytm-pro-ns-btn:hover {
                background: var(--ytm-pro-accent-soft);
                border-color: var(--ytm-pro-accent);
                color: var(--ytm-pro-accent);
            }

            /* 底部缓存状态栏 */
            .ytm-pro-footer {
                margin-top: 8px;
                padding-top: 8px;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 11px;
                color: #9ca3af;
            }

            .ytm-pro-clear-btn {
                padding: 3px 9px;
                border-radius: 7px;
                background: rgba(239, 68, 68, 0.16);
                color: #fca5a5;
                border: 1px solid rgba(239, 68, 68, 0.3);
                cursor: pointer;
                font-size: 10.5px;
                font-weight: 600;
            }

            .ytm-pro-clear-btn:hover {
                background: rgba(239, 68, 68, 0.3);
                color: #ffffff;
            }
        `;
        applyThemeVariables();
    }

    // =========================================================================
    // 8. 构建悬浮球与控制面板 (含严格屏幕边缘碰撞停止机制)
    // =========================================================================
    function updateStatsUI() {
        const storedMB = (cacheStats.totalStoredBytes / (1024 * 1024)).toFixed(1);
        const savedMB = (cacheStats.savedBytes / (1024 * 1024)).toFixed(1);
        const text = `缓存 ${storedMB}MB · 已省 ${savedMB}MB`;
        const statsEl = document.getElementById('ytm-pro-cache-stats');
        if (statsEl) statsEl.textContent = text;
        const nsStatsEl = document.getElementById('ytm-pro-ns-cache-stats');
        if (nsStatsEl) nsStatsEl.textContent = `当前已缓存音频 ${storedMB} MB · 累计节省流量 ${savedMB} MB（上限 500 MB）`;
    }

    function syncAllSettingsUI() {
        document.querySelectorAll('.ytm-pro-switch[data-setting-key]').forEach((sw) => {
            const key = sw.dataset.settingKey;
            if (key in state) {
                sw.classList.toggle('checked', Boolean(state[key]));
            }
        });
        document.querySelectorAll('.ytm-pro-swatch[data-theme-key]').forEach((dot) => {
            dot.classList.toggle('active', dot.dataset.themeKey === state.theme);
        });
        document.querySelectorAll('.ytm-pro-custom-picker').forEach((picker) => {
            picker.classList.toggle('show', state.theme === 'custom');
        });
        updateStatsUI();
    }

    function createToggleRow(label, key, onChange) {
        const row = document.createElement('div');
        row.className = 'ytm-pro-row';

        const text = document.createElement('span');
        text.textContent = label;

        const sw = document.createElement('div');
        sw.className = 'ytm-pro-switch' + (state[key] ? ' checked' : '');
        sw.dataset.settingKey = key;
        sw.onclick = (e) => {
            e.stopPropagation();
            state[key] = !state[key];
            Config.set(key.replace(/([A-Z])/g, '-$1').toLowerCase(), state[key]);
            syncAllSettingsUI();
            if (onChange) onChange(state[key]);
        };

        row.append(text, sw);
        return row;
    }

    function injectFloatingUI() {
        if (!document.body) return;

        // Collapse stale/duplicate nodes and keep both UI elements directly under body.
        const fabs = Array.from(document.querySelectorAll('#ytm-pro-fab'));
        const panels = Array.from(document.querySelectorAll('#ytm-pro-panel'));
        const existingFab = fabs[0];
        const existingPanel = panels[0];
        fabs.slice(1).forEach((el) => el.remove());
        panels.slice(1).forEach((el) => el.remove());
        if (existingFab && existingPanel) {
            if (existingFab.parentElement !== document.body) document.body.appendChild(existingFab);
            if (existingPanel.parentElement !== document.body) document.body.appendChild(existingPanel);
            return;
        }
        if (existingFab) existingFab.remove();
        if (existingPanel) existingPanel.remove();

        ['ytm-ultimate-control-bar'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.remove();
        });

        const fab = document.createElement('div');
        fab.id = 'ytm-pro-fab';
        const fabSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        fabSvg.setAttribute('viewBox', '0 0 24 24');
        const fabPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        fabPath.setAttribute('d', 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z');
        fabSvg.appendChild(fabPath);
        fab.appendChild(fabSvg);

        const panel = document.createElement('div');
        panel.id = 'ytm-pro-panel';

        const stopProp = (e) => e.stopPropagation();
        panel.addEventListener('mousedown', stopProp);
        panel.addEventListener('click', stopProp);
        panel.addEventListener('wheel', stopProp, { passive: true });
        panel.addEventListener('touchmove', stopProp, { passive: true });

        const header = document.createElement('div');
        header.className = 'ytm-pro-header';
        const headerTitle = document.createElement('span');
        headerTitle.className = 'ytm-pro-title';
        headerTitle.textContent = 'YTM 终极控制中心';
        const headerBadge = document.createElement('span');
        headerBadge.className = 'ytm-pro-badge';
        headerBadge.textContent = 'Opus · 免打扰 · 无缝循环';
        header.append(headerTitle, headerBadge);
        panel.appendChild(header);

        // --- A. 纯图标拼色主题选择区 ---
        const themeTitle = document.createElement('div');
        themeTitle.className = 'ytm-pro-section-title';
        const themeTitleSpan = document.createElement('span');
        themeTitleSpan.textContent = '主题配色';
        themeTitle.appendChild(themeTitleSpan);
        panel.appendChild(themeTitle);

        const swatchBar = document.createElement('div');
        swatchBar.className = 'ytm-pro-swatches';

        const customPickerRow = document.createElement('div');
        customPickerRow.className = 'ytm-pro-custom-picker' + (state.theme === 'custom' ? ' show' : '');

        Object.entries(THEMES).forEach(([key, t]) => {
            const dot = document.createElement('div');
            dot.className = 'ytm-pro-swatch' + (state.theme === key ? ' active' : '');
            dot.dataset.themeKey = key;
            dot.style.background = `linear-gradient(135deg, ${t.c1} 50%, ${t.c2} 50%)`;
            dot.onclick = () => {
                state.theme = key;
                Config.set('theme', key);
                swatchBar.querySelectorAll('.ytm-pro-swatch').forEach(s => s.classList.toggle('active', s.dataset.themeKey === key));
                customPickerRow.classList.remove('show');
                applyThemeVariables();
                clampPanelAndFabPosition();
            };
            swatchBar.appendChild(dot);
        });

        const customDot = document.createElement('div');
        customDot.className = 'ytm-pro-swatch' + (state.theme === 'custom' ? ' active' : '');
        customDot.dataset.themeKey = 'custom';
        customDot.style.background = 'conic-gradient(#f43f5e, #f59e0b, #10b981, #06b6d4, #6366f1, #a855f7, #f43f5e)';
        customDot.onclick = () => {
            state.theme = 'custom';
            Config.set('theme', 'custom');
            swatchBar.querySelectorAll('.ytm-pro-swatch').forEach(s => s.classList.toggle('active', s.dataset.themeKey === 'custom'));
            customPickerRow.classList.add('show');
            applyThemeVariables();
            clampPanelAndFabPosition();
        };
        swatchBar.appendChild(customDot);
        panel.appendChild(swatchBar);

        const bgLabel = document.createElement('label');
        bgLabel.className = 'ytm-pro-color-item';
        const bgSpan = document.createElement('span');
        bgSpan.textContent = '背景';
        const bgColorInput = document.createElement('input');
        bgColorInput.type = 'color';
        bgColorInput.id = 'ytm-pro-col-bg';
        bgColorInput.value = state.customPrimary;
        bgLabel.append(bgSpan, bgColorInput);

        const accLabel = document.createElement('label');
        accLabel.className = 'ytm-pro-color-item';
        const accSpan = document.createElement('span');
        accSpan.textContent = '强调色';
        const accColorInput = document.createElement('input');
        accColorInput.type = 'color';
        accColorInput.id = 'ytm-pro-col-acc';
        accColorInput.value = state.customAccent;
        accLabel.append(accSpan, accColorInput);

        customPickerRow.append(bgLabel, accLabel);
        panel.appendChild(customPickerRow);

        const bgInput = customPickerRow.querySelector('#ytm-pro-col-bg');
        const accInput = customPickerRow.querySelector('#ytm-pro-col-acc');
        bgInput.oninput = (e) => {
            state.customPrimary = e.target.value;
            Config.set('custom-bg', state.customPrimary);
            applyThemeVariables();
        };
        accInput.oninput = (e) => {
            state.customAccent = e.target.value;
            Config.set('custom-accent', state.customAccent);
            applyThemeVariables();
        };

        // --- B. 5 段图形均衡器 (Equalizer) 与预设方案 ---
        const eqTitle = document.createElement('div');
        eqTitle.className = 'ytm-pro-section-title';
        const eqTitleSpan = document.createElement('span');
        eqTitleSpan.textContent = '均衡器音效 (EQ)';
        eqTitle.appendChild(eqTitleSpan);
        panel.appendChild(eqTitle);

        const presetRow = document.createElement('div');
        presetRow.className = 'ytm-pro-eq-presets';

        const eqSliderEls = [];
        const eqValEls = [];

        function applyEqPreset(presetKey) {
            const preset = EQ_PRESETS[presetKey];
            if (!preset) return;
            state.eqPreset = presetKey;
            state.eqGains = [...preset.gains];
            Config.set('eq-preset', presetKey);
            Config.set('eq-gains', state.eqGains);

            presetRow.querySelectorAll('.ytm-pro-eq-chip').forEach(c => {
                c.classList.toggle('active', c.dataset.preset === presetKey);
            });

            state.eqGains.forEach((g, idx) => {
                if (eqSliderEls[idx]) eqSliderEls[idx].value = g;
                if (eqValEls[idx]) eqValEls[idx].textContent = (g > 0 ? `+${g}` : `${g}`);
            });

            syncAudioEngine();
        }

        Object.entries(EQ_PRESETS).forEach(([key, p]) => {
            const chip = document.createElement('div');
            chip.className = 'ytm-pro-eq-chip' + (state.eqPreset === key ? ' active' : '');
            chip.dataset.preset = key;
            chip.textContent = p.name;
            chip.onclick = () => applyEqPreset(key);
            presetRow.appendChild(chip);
        });
        panel.appendChild(presetRow);

        const eqRack = document.createElement('div');
        eqRack.className = 'ytm-pro-eq-rack';

        EQ_FREQS.forEach((freq, idx) => {
            const band = document.createElement('div');
            band.className = 'ytm-pro-eq-band';

            const valSpan = document.createElement('span');
            valSpan.className = 'ytm-pro-eq-val';
            const initGain = Number(state.eqGains[idx]) || 0;
            valSpan.textContent = initGain > 0 ? `+${initGain}` : `${initGain}`;
            eqValEls.push(valSpan);

            const sliderWrap = document.createElement('div');
            sliderWrap.className = 'ytm-pro-eq-slider-wrap';

            const slider = document.createElement('input');
            slider.type = 'range';
            slider.className = 'ytm-pro-eq-slider';
            slider.min = -12;
            slider.max = 12;
            slider.step = 1;
            slider.value = initGain;
            eqSliderEls.push(slider);

            slider.oninput = (e) => {
                const v = parseInt(e.target.value, 10);
                state.eqGains[idx] = v;
                state.eqPreset = 'custom';
                Config.set('eq-preset', 'custom');
                Config.set('eq-gains', state.eqGains);
                valSpan.textContent = v > 0 ? `+${v}` : `${v}`;
                presetRow.querySelectorAll('.ytm-pro-eq-chip').forEach(c => c.classList.remove('active'));
                syncAudioEngine();
            };

            sliderWrap.appendChild(slider);

            const freqSpan = document.createElement('span');
            freqSpan.className = 'ytm-pro-eq-freq';
            freqSpan.textContent = EQ_LABELS[idx];

            band.append(valSpan, sliderWrap, freqSpan);
            eqRack.appendChild(band);
        });
        panel.appendChild(eqRack);

        // 前置音量增益滑块
        const preampRow = document.createElement('div');
        preampRow.className = 'ytm-pro-preamp-row';
        const preampLbl = document.createElement('span');
        preampLbl.textContent = '音量增益';
        const preampSlider = document.createElement('input');
        preampSlider.type = 'range';
        preampSlider.className = 'ytm-pro-preamp-slider';
        preampSlider.min = 1.0;
        preampSlider.max = 4.0;
        preampSlider.step = 0.1;
        preampSlider.value = state.preamp;
        const preampVal = document.createElement('span');
        preampVal.textContent = `${state.preamp.toFixed(1)}x`;
        preampSlider.oninput = (e) => {
            const v = parseFloat(e.target.value);
            state.preamp = v;
            Config.set('preamp', v);
            preampVal.textContent = `${v.toFixed(1)}x`;
            syncAudioEngine();
        };
        preampRow.append(preampLbl, preampSlider, preampVal);
        panel.appendChild(preampRow);

        // --- C. 功能开关区 ---
        const featTitle = document.createElement('div');
        featTitle.className = 'ytm-pro-section-title';
        featTitle.textContent = '播放增强与界面设置';
        panel.appendChild(featTitle);

        panel.appendChild(createToggleRow('显示桌面悬浮球 (可在网页设置中重开)', 'showFab', () => {
            applyThemeVariables();
        }));
        panel.appendChild(createToggleRow('禁止自动暂停询问 (不间断播放)', 'disableAutoPause', (val) => {
            if (val) messagesRunner();
        }));
        panel.appendChild(createToggleRow('自动跳过广告与移除推广弹窗', 'enableAdBlock', () => applyThemeVariables()));
        panel.appendChild(createToggleRow('现代圆角与悬停动效', 'modernUI', () => applyThemeVariables()));
        panel.appendChild(createToggleRow('本地缓存最近播放歌曲', 'enableCache'));
        panel.appendChild(createToggleRow('强制 Opus 高码率音质', 'forceOpus'));

        const footer = document.createElement('div');
        footer.className = 'ytm-pro-footer';
        const statsSpan = document.createElement('span');
        statsSpan.id = 'ytm-pro-cache-stats';
        statsSpan.textContent = '缓存 0.0MB · 已省 0.0MB';
        const clearBtn = document.createElement('button');
        clearBtn.className = 'ytm-pro-clear-btn';
        clearBtn.textContent = '清空缓存';
        clearBtn.onclick = () => clearAllAudioCache();
        footer.append(statsSpan, clearBtn);
        panel.appendChild(footer);

        document.body.append(fab, panel);

        // =====================================================================
        // 严格边界碰撞约束：悬浮球与悬浮面板底端/四边接触屏幕边缘时立即停止，绝不超出屏幕
        // =====================================================================
        const EDGE_MARGIN = 14;
        const FAB_SIZE = 44;

        // 实时计算页面核心 UI 安全区域（自动避开顶部导航栏、左侧导航栏、底部播放条与右侧滚动条）
        function getSafeUIBounds() {
            const navBar = document.querySelector('ytmusic-nav-bar');
            const playerBar = document.querySelector('ytmusic-player-bar');
            const miniGuide = document.querySelector('#mini-guide');
            const guideWrapper = document.querySelector('#guide-wrapper');

            let safeTop = EDGE_MARGIN;
            if (navBar) {
                const navRect = navBar.getBoundingClientRect();
                if (navRect.bottom > 0 && navRect.bottom < 120) {
                    safeTop = Math.max(EDGE_MARGIN, Math.ceil(navRect.bottom + 10));
                }
            }

            let safeBottom = window.innerHeight - EDGE_MARGIN;
            if (playerBar) {
                const barRect = playerBar.getBoundingClientRect();
                if (barRect.height > 0 && barRect.top < window.innerHeight) {
                    safeBottom = Math.min(safeBottom, Math.floor(barRect.top - 10));
                }
            }

            let safeLeft = EDGE_MARGIN;
            const activeGuide = (guideWrapper && guideWrapper.offsetWidth > 0) ? guideWrapper : miniGuide;
            if (activeGuide) {
                const gRect = activeGuide.getBoundingClientRect();
                if (gRect.right > 0 && gRect.right < 300) {
                    safeLeft = Math.max(EDGE_MARGIN, Math.ceil(gRect.right + 10));
                }
            }

            const safeRight = window.innerWidth - 18;
            return { safeTop, safeBottom, safeLeft, safeRight };
        }

        function setFabPositionClamped(x, y) {
            const { safeTop, safeBottom, safeLeft, safeRight } = getSafeUIBounds();
            const maxX = Math.max(safeLeft, safeRight - FAB_SIZE);
            const maxY = Math.max(safeTop, safeBottom - FAB_SIZE);
            const clampedX = Math.max(safeLeft, Math.min(maxX, x));
            const clampedY = Math.max(safeTop, Math.min(maxY, y));
            fab.style.left = `${clampedX}px`;
            fab.style.top = `${clampedY}px`;
            fab.style.right = 'auto';
            fab.style.bottom = 'auto';
            state.fabX = clampedX;
            state.fabY = clampedY;
        }

        function clampPanelAndFabPosition() {
            const { safeTop, safeBottom, safeLeft, safeRight } = getSafeUIBounds();
            const initX = state.fabX >= 0 ? state.fabX : (safeRight - FAB_SIZE - 8);
            const initY = state.fabY >= 0 ? state.fabY : Math.round((safeTop + safeBottom - FAB_SIZE) * 0.42);
            setFabPositionClamped(initX, initY);

            // 动态限制悬浮窗最大高度，确保绝不压住顶部搜索栏或底部播放控制条
            const availableHeight = Math.max(260, safeBottom - safeTop);
            panel.style.maxHeight = `${availableHeight}px`;

            const fabRect = fab.getBoundingClientRect();
            const panelWidth = panel.offsetWidth || 320;
            const panelHeight = Math.min(panel.offsetHeight || 440, availableHeight);

            // 优先将悬浮窗放置在悬浮球的【左侧或右侧 12px 处】，确保悬浮球绝不遮挡面板内部的按钮（如 ACG 按钮）！
            const isFabOnRightHalf = (fabRect.left + fabRect.width / 2) >= (window.innerWidth / 2);
            let targetLeft;
            if (isFabOnRightHalf) {
                targetLeft = fabRect.left - panelWidth - 12;
                if (targetLeft < safeLeft) {
                    targetLeft = Math.max(safeLeft, safeRight - panelWidth);
                }
            } else {
                targetLeft = fabRect.right + 12;
                if (targetLeft + panelWidth > safeRight) {
                    targetLeft = Math.max(safeLeft, safeRight - panelWidth);
                }
            }

            // 垂直方向跟随悬浮球居中展开，并严格钳制在 [safeTop, safeBottom - panelHeight] 安全区内，自动避开顶栏与底部播放栏
            let targetTop = Math.round(fabRect.top + (fabRect.height / 2) - (panelHeight / 2));
            const maxPanelTop = Math.max(safeTop, safeBottom - panelHeight);
            targetTop = Math.max(safeTop, Math.min(maxPanelTop, targetTop));

            panel.style.left = `${targetLeft}px`;
            panel.style.top = `${targetTop}px`;
            panel.style.right = 'auto';
            panel.style.bottom = 'auto';
        }

        clampPanelAndFabPosition();

        let isDragging = false;
        let hasMoved = false;
        let startX = 0, startY = 0, origLeft = 0, origTop = 0;

        fab.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            isDragging = true;
            hasMoved = false;
            startX = e.clientX;
            startY = e.clientY;
            const rect = fab.getBoundingClientRect();
            origLeft = rect.left;
            origTop = rect.top;
            e.preventDefault();
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
                hasMoved = true;
                setFabPositionClamped(origLeft + dx, origTop + dy);
                if (panel.classList.contains('open')) {
                    clampPanelAndFabPosition();
                }
            }
        });

        window.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            if (hasMoved) {
                Config.set('fab-x', state.fabX);
                Config.set('fab-y', state.fabY);
            }
        });

        window.addEventListener('resize', () => {
            clampPanelAndFabPosition();
        });

        const setPanelOpen = (open) => {
            panel.classList.toggle('open', open);
            fab.classList.toggle('active', open);
            if (open) {
                clampPanelAndFabPosition();
                updateStatsUI();
            }
        };

        fab.addEventListener('click', (e) => {
            e.stopPropagation();
            if (hasMoved) return;
            setPanelOpen(!panel.classList.contains('open'));
        });

        document.addEventListener('click', () => {
            if (panel.classList.contains('open')) setPanelOpen(false);
        });

        updateStatsUI();
    }

    // =========================================================================
    // 8.5 注入网页自带「设置 (ytmusic-settings-page)」专属菜单页 (✨ 增强套件)
    // =========================================================================
    function createNativeSettingToggleItem(titleText, descText, key, onChange) {
        const item = document.createElement('div');
        item.className = 'ytm-pro-ns-item';

        const info = document.createElement('div');
        info.className = 'ytm-pro-ns-item-info';

        const title = document.createElement('div');
        title.className = 'ytm-pro-ns-item-title';
        title.textContent = titleText;

        const desc = document.createElement('div');
        desc.className = 'ytm-pro-ns-item-desc';
        desc.textContent = descText;

        info.append(title, desc);

        const sw = document.createElement('div');
        sw.className = 'ytm-pro-switch' + (state[key] ? ' checked' : '');
        sw.dataset.settingKey = key;
        sw.onclick = (e) => {
            e.stopPropagation();
            state[key] = !state[key];
            Config.set(key.replace(/([A-Z])/g, '-$1').toLowerCase(), state[key]);
            syncAllSettingsUI();
            if (onChange) onChange(state[key]);
        };

        item.append(info, sw);
        return item;
    }

    function injectNativeSettingsIntegration() {
        const settingsPage = document.querySelector('ytmusic-settings-page');
        if (!settingsPage) return;

        const categoryMenu = settingsPage.querySelector('#category-menu, tp-yt-paper-listbox.category-menu, tp-yt-paper-listbox');
        const categoryRenderer = settingsPage.querySelector('ytmusic-setting-category-collection-renderer');
        if (!categoryMenu || !categoryRenderer || !categoryRenderer.parentElement) return;

        const contentHost = categoryRenderer.parentElement;

        // 1. 注入右侧设置内容面板 #ytm-pro-native-settings-pane
        let customPane = contentHost.querySelector('#ytm-pro-native-settings-pane');
        if (!customPane) {
            customPane = document.createElement('div');
            customPane.id = 'ytm-pro-native-settings-pane';
            customPane.style.display = 'none';

            // --- 分组 1：悬浮球与主题外观 ---
            const g1 = document.createElement('div');
            g1.className = 'ytm-pro-ns-group-title';
            g1.textContent = '悬浮球与主题配色';
            customPane.appendChild(g1);

            customPane.appendChild(createNativeSettingToggleItem(
                '显示桌面悬浮球图标',
                '关闭后将隐藏页面上的悬浮球，你随时可以在当前「设置 → ✨ 增强套件」中重新开启或调整所有功能',
                'showFab',
                () => applyThemeVariables()
            ));

            // 重置悬浮球位置行
            const posItem = document.createElement('div');
            posItem.className = 'ytm-pro-ns-item';
            const posInfo = document.createElement('div');
            posInfo.className = 'ytm-pro-ns-item-info';
            const posTitle = document.createElement('div');
            posTitle.className = 'ytm-pro-ns-item-title';
            posTitle.textContent = '悬浮球位置管理';
            const posDesc = document.createElement('div');
            posDesc.className = 'ytm-pro-ns-item-desc';
            posDesc.textContent = '将桌面悬浮球恢复至右侧默认安全位置，或立即展开悬浮调音面板';
            posInfo.append(posTitle, posDesc);

            const posBtnGroup = document.createElement('div');
            posBtnGroup.style.display = 'flex';
            posBtnGroup.style.gap = '8px';

            const resetPosBtn = document.createElement('button');
            resetPosBtn.className = 'ytm-pro-ns-btn';
            resetPosBtn.textContent = '重置位置';
            resetPosBtn.onclick = () => {
                state.fabX = -1;
                state.fabY = -1;
                Config.set('fab-x', -1);
                Config.set('fab-y', -1);
                state.showFab = true;
                Config.set('show-fab', true);
                applyThemeVariables();
                syncAllSettingsUI();
                window.dispatchEvent(new Event('resize'));
            };

            posBtnGroup.appendChild(resetPosBtn);
            posItem.append(posInfo, posBtnGroup);
            customPane.appendChild(posItem);

            // 主题配色选择行
            const themeItem = document.createElement('div');
            themeItem.className = 'ytm-pro-ns-item';
            themeItem.style.flexDirection = 'column';
            themeItem.style.alignItems = 'stretch';

            const themeTop = document.createElement('div');
            themeTop.style.display = 'flex';
            themeTop.style.alignItems = 'center';
            themeTop.style.justifyContent = 'space-between';

            const themeInfo = document.createElement('div');
            themeInfo.className = 'ytm-pro-ns-item-info';
            const themeLbl = document.createElement('div');
            themeLbl.className = 'ytm-pro-ns-item-title';
            themeLbl.textContent = '全局日夜主题色板';
            const themeSub = document.createElement('div');
            themeSub.className = 'ytm-pro-ns-item-desc';
            themeSub.textContent = '支持 5 款暗黑主题、4 款高对比度日间主题与自定义调色盘';
            themeInfo.append(themeLbl, themeSub);

            const nsSwatchBar = document.createElement('div');
            nsSwatchBar.className = 'ytm-pro-swatches';
            nsSwatchBar.style.gap = '8px';

            const nsCustomPicker = document.createElement('div');
            nsCustomPicker.className = 'ytm-pro-custom-picker' + (state.theme === 'custom' ? ' show' : '');

            Object.entries(THEMES).forEach(([key, t]) => {
                const dot = document.createElement('div');
                dot.className = 'ytm-pro-swatch' + (state.theme === key ? ' active' : '');
                dot.dataset.themeKey = key;
                dot.style.background = `linear-gradient(135deg, ${t.c1} 50%, ${t.c2} 50%)`;
                dot.onclick = () => {
                    state.theme = key;
                    Config.set('theme', key);
                    syncAllSettingsUI();
                    applyThemeVariables();
                };
                nsSwatchBar.appendChild(dot);
            });

            const nsCustomDot = document.createElement('div');
            nsCustomDot.className = 'ytm-pro-swatch' + (state.theme === 'custom' ? ' active' : '');
            nsCustomDot.dataset.themeKey = 'custom';
            nsCustomDot.style.background = 'conic-gradient(#f43f5e, #f59e0b, #10b981, #06b6d4, #6366f1, #a855f7, #f43f5e)';
            nsCustomDot.onclick = () => {
                state.theme = 'custom';
                Config.set('theme', 'custom');
                syncAllSettingsUI();
                applyThemeVariables();
            };
            nsSwatchBar.appendChild(nsCustomDot);

            themeTop.append(themeInfo, nsSwatchBar);

            const bgLabel = document.createElement('label');
            bgLabel.className = 'ytm-pro-color-item';
            const bgSpan = document.createElement('span');
            bgSpan.textContent = '自定义背景色';
            const bgColorInput = document.createElement('input');
            bgColorInput.type = 'color';
            bgColorInput.value = state.customPrimary;
            bgColorInput.oninput = (e) => {
                state.customPrimary = e.target.value;
                Config.set('custom-bg', state.customPrimary);
                applyThemeVariables();
            };
            bgLabel.append(bgSpan, bgColorInput);

            const accLabel = document.createElement('label');
            accLabel.className = 'ytm-pro-color-item';
            const accSpan = document.createElement('span');
            accSpan.textContent = '自定义强调色';
            const accColorInput = document.createElement('input');
            accColorInput.type = 'color';
            accColorInput.value = state.customAccent;
            accColorInput.oninput = (e) => {
                state.customAccent = e.target.value;
                Config.set('custom-accent', state.customAccent);
                applyThemeVariables();
            };
            accLabel.append(accSpan, accColorInput);

            nsCustomPicker.append(bgLabel, accLabel);
            themeItem.append(themeTop, nsCustomPicker);
            customPane.appendChild(themeItem);

            // --- 分组 2：播放增强与自动化 ---
            const g2 = document.createElement('div');
            g2.className = 'ytm-pro-ns-group-title';
            g2.textContent = '播放增强与免打扰';
            customPane.appendChild(g2);

            customPane.appendChild(createNativeSettingToggleItem(
                '禁止自动暂停询问 (Disable AutoPause)',
                '彻底屏蔽「视频已暂停。是否继续观看？」弹窗，支持全天候后台不间断听歌',
                'disableAutoPause',
                (val) => { if (val) messagesRunner(); }
            ));

            customPane.appendChild(createNativeSettingToggleItem(
                '自动跳过广告与移除推广弹窗 (Ad Skipper)',
                '自动静音加速跳过音频/视频贴片广告，并隐藏页面推广横幅与反拦截提示',
                'enableAdBlock',
                () => applyThemeVariables()
            ));

            customPane.appendChild(createNativeSettingToggleItem(
                '现代圆角与封面悬停动效',
                '为专辑封面与歌单列表启用柔和圆角及鼠标悬停变暗缩放动效',
                'modernUI',
                () => applyThemeVariables()
            ));

            customPane.appendChild(createNativeSettingToggleItem(
                '强制 Opus 高码率音质',
                '屏蔽 AAC 低码率音频流，优先请求 WebM/Opus (251) 高解析度音频流',
                'forceOpus'
            ));

            // --- 分组 3：本地缓存管理 ---
            const g3 = document.createElement('div');
            g3.className = 'ytm-pro-ns-group-title';
            g3.textContent = '本地音频缓存 (IndexedDB)';
            customPane.appendChild(g3);

            customPane.appendChild(createNativeSettingToggleItem(
                '本地缓存最近播放歌曲',
                '将已播放的音频分片缓存在本地浏览器 IndexedDB 中，单曲循环或重播时零流量秒加载',
                'enableCache'
            ));

            const cacheManageItem = document.createElement('div');
            cacheManageItem.className = 'ytm-pro-ns-item';
            const cacheInfo = document.createElement('div');
            cacheInfo.className = 'ytm-pro-ns-item-info';
            const cacheTitle = document.createElement('div');
            cacheTitle.className = 'ytm-pro-ns-item-title';
            cacheTitle.textContent = '缓存空间占用与清理';
            const cacheDesc = document.createElement('div');
            cacheDesc.className = 'ytm-pro-ns-item-desc';
            cacheDesc.id = 'ytm-pro-ns-cache-stats';
            cacheDesc.textContent = '当前已缓存音频 0.0 MB · 累计节省流量 0.0 MB（上限 500 MB）';
            cacheInfo.append(cacheTitle, cacheDesc);

            const nsClearBtn = document.createElement('button');
            nsClearBtn.className = 'ytm-pro-ns-btn';
            nsClearBtn.textContent = '清空本地缓存';
            nsClearBtn.onclick = () => clearAllAudioCache();

            cacheManageItem.append(cacheInfo, nsClearBtn);
            customPane.appendChild(cacheManageItem);

            contentHost.appendChild(customPane);
        }

        // 2. 在左侧分类菜单注入「✨ 增强套件」入口项
        let menuTab = categoryMenu.querySelector('#ytm-pro-settings-menu-item');
        if (!menuTab) {
            menuTab = document.createElement('tp-yt-paper-item');
            menuTab.id = 'ytm-pro-settings-menu-item';
            menuTab.className = 'category-menu-item style-scope ytmusic-settings-page';
            menuTab.setAttribute('role', 'option');
            menuTab.setAttribute('tabindex', '0');
            menuTab.style.cursor = 'pointer';
            menuTab.textContent = '✨ 增强套件';

            menuTab.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();

                // 取消原生分类选中态，激活「✨ 增强套件」选中态
                categoryMenu.querySelectorAll('tp-yt-paper-item.category-menu-item').forEach((item) => {
                    if (item !== menuTab) {
                        item.classList.remove('iron-selected');
                        item.removeAttribute('aria-selected');
                    }
                });
                menuTab.classList.add('iron-selected', 'ytm-pro-active-tab');

                categoryRenderer.style.display = 'none';
                customPane.style.display = 'block';
                syncAllSettingsUI();
                styleThemeElementsInDOM();
            }, true);

            // 点击左侧任何原生分类项时，自动切回原生设置内容面板
            categoryMenu.addEventListener('click', (e) => {
                const clickedNativeItem = e.target && e.target.closest('tp-yt-paper-item.category-menu-item:not(#ytm-pro-settings-menu-item)');
                if (clickedNativeItem) {
                    menuTab.classList.remove('iron-selected', 'ytm-pro-active-tab');
                    customPane.style.display = 'none';
                    categoryRenderer.style.display = '';
                }
            }, true);

            categoryMenu.appendChild(menuTab);
        }
    }

    // =========================================================================
    // 9. 全局初始化与监听
    // =========================================================================
    let styleDebounceTimer = null;
    function tick() {
        if (!document.getElementById('ytm-pro4-styles')) {
            injectGlobalStyles();
        }
        document.querySelectorAll('video').forEach(bindVideoEvents);
        syncVideoLoopState();
        injectFloatingUI();
        injectNativeSettingsIntegration();

        clearTimeout(styleDebounceTimer);
        styleDebounceTimer = setTimeout(() => {
            styleThemeElementsInDOM();
            injectNativeSettingsIntegration();
            messagesRunner();
        }, 60);
    }

    const observer = new MutationObserver(() => {
        tick();
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['player-page-open', 'player-ui-state', 'content-scrolled', 'opened', 'repeat-mode', 'state']
    });

    window.addEventListener('scroll', () => {
        syncImmersiveArtistHeaderDOM();
    }, { passive: true });

    window.addEventListener('yt-navigate-finish', () => {
        setTimeout(() => {
            styleThemeElementsInDOM();
            messagesRunner();
        }, 80);
    });

    document.addEventListener('mousedown', () => {
        syncAudioEngine();
        if (navigator.storage && navigator.storage.persist) {
            navigator.storage.persist().catch(() => {});
        }
    }, { once: true });

    openCacheDB().catch(() => {});

    if (document.readyState !== 'loading') {
        injectGlobalStyles();
        tick();
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            injectGlobalStyles();
            tick();
        });
    }

    console.log(`${LOG_PREFIX} 终极增强套件 v7.0 已加载`);
})();