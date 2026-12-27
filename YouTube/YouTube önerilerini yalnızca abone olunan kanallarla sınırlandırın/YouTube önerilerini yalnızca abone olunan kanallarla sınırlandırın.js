// ==UserScript==
// @name         efem360 YouTube Önerileri Yanlızca Abone Olunan Kanallarla Kısıtlayın
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube önerilerini yalnızca abone olunan kanallarla sınırlar, abonelikleri senkronize eder ve özel kanal filtreleri sunar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube%20%C3%B6nerilerini%20yaln%C4%B1zca%20abone%20olunan%20kanallarla%20s%C4%B1n%C4%B1rland%C4%B1r%C4%B1n
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        *://*.youtube.com/*
// @match        *://*.youtube-nocookie.com/*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @run-at       document-idle
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube%20%C3%B6nerilerini%20yaln%C4%B1zca%20abone%20olunan%20kanallarla%20s%C4%B1n%C4%B1rland%C4%B1r%C4%B1n/YouTube%20%C3%B6nerilerini%20yaln%C4%B1zca%20abone%20olunan%20kanallarla%20s%C4%B1n%C4%B1rland%C4%B1r%C4%B1n.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube%20%C3%B6nerilerini%20yaln%C4%B1zca%20abone%20olunan%20kanallarla%20s%C4%B1n%C4%B1rland%C4%B1r%C4%B1n/YouTube%20%C3%B6nerilerini%20yaln%C4%B1zca%20abone%20olunan%20kanallarla%20s%C4%B1n%C4%B1rland%C4%B1r%C4%B1n.js
// ==/UserScript==

(function() {
    'use strict';

    const SYSTEM_HUB_IDS = new Set([
        'UC-9-kyTW8ZkZNDHQJ6FgpwQ',
        'UCOpNcN46UbXVtpKMrmU4Abg',
        'UC4R8DWoMoI7CAwX8_LjQHig',
        'UCYfdidRxbB8Qhf0Nx7ioOYw',
        'UCEgdi0XIXXZ-qJOFPf4JSKw',
        'UCtFRv9O2AHqOZjjynzrv-xg',
        'UCrpQ4p1Ql_hG8rKXIKM1MOQ'
    ]);

    let subsOnly = GM_getValue('yt_subs_only_mode', false);
    let subMap = new Map();
    let ucToKey = new Map();
    let handleToKey = new Map();
    let exactNameSet = new Set();
    let subscribedVideoIds = new Set();
    let syncing = false;
    let filterTimeout = null;
    let autoFillAttempts = 0;
    let lastAutoFillTime = 0;
    let lastSidebarItemCount = 0;
    let sidebarContinuationAttempts = 0;

    function parseChannelParts(href) {
        const res = { ucId: '', handle: '', legacy: '' };
        if (!href || typeof href !== 'string') return res;
        let m = href.match(/\/channel\/(UC[a-zA-Z0-9_-]{22})/);
        if (m) res.ucId = m[1];
        m = href.match(/(\/@[^\/?#&"']+)/);
        if (m) {
            try {
                res.handle = decodeURIComponent(m[1]).toLowerCase();
            } catch (e) {
                res.handle = m[1].toLowerCase();
            }
        }
        m = href.match(/(\/(?:c|user)\/[^\/?#&"']+)/);
        if (m) {
            try {
                res.legacy = decodeURIComponent(m[1]).toLowerCase();
            } catch (e) {
                res.legacy = m[1].toLowerCase();
            }
        }
        return res;
    }

    function getTransliterations(str) {
        if (!str || typeof str !== 'string') return [];
        const map = {
            'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo',
            'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
            'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
            'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch',
            'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya',
            'і': 'i', 'ї': 'yi', 'є': 'ye', 'ґ': 'g'
        };
        const s = str.toLowerCase();
        let primary = '';
        let alt = '';
        for (let i = 0; i < s.length; i++) {
            const ch = s[i];
            if (map[ch] !== undefined) {
                primary += map[ch];
                if (ch === 'и') alt += 'y';
                else if (ch === 'ы') alt += 'i';
                else if (ch === 'х') alt += 'h';
                else alt += map[ch];
            } else {
                primary += ch;
                alt += ch;
            }
        }
        const out = [primary];
        if (alt !== primary) out.push(alt);
        return out;
    }

    function normalizeName(raw) {
        if (!raw || typeof raw !== 'string') return '';
        return raw
            .replace(/\s*[•·]\s*[\d.,]+\s*(?:views|просмотров|visualizaciones|vues|Aufrufe|watching|зрителей).*$/i, '')
            .replace(/[\r\n\t]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase();
    }

    function rebuildIndexes() {
        ucToKey.clear();
        handleToKey.clear();
        exactNameSet.clear();

        subMap.forEach((entry, key) => {
            if (entry.ucId) ucToKey.set(entry.ucId, key);
            if (entry.handle) handleToKey.set(entry.handle, key);
            if (entry.legacy) handleToKey.set(entry.legacy, key);
            if (entry.name) {
                const norm = normalizeName(entry.name);
                if (norm && norm.length >= 2) {
                    exactNameSet.add(norm);
                    const compact = norm.replace(/\s+/g, '');
                    if (compact.length >= 4) exactNameSet.add(compact);
                    const trans = getTransliterations(norm);
                    for (let i = 0; i < trans.length; i++) {
                        if (trans[i].length >= 2) exactNameSet.add(trans[i]);
                        const tCompact = trans[i].replace(/[^a-z0-9]/g, '');
                        if (tCompact.length >= 4) exactNameSet.add(tCompact);
                    }
                }
            }
        });
    }

    function saveSubs() {
        GM_setValue('yt_subs_db_v3', Array.from(subMap.values()));
        updateUI();
    }

    function upsertSub(raw) {
        const ucId = (raw.ucId && /^UC[a-zA-Z0-9_-]{22}$/.test(raw.ucId)) ? raw.ucId : '';
        const handle = (raw.handle && raw.handle.startsWith('/@')) ? raw.handle.toLowerCase() : '';
        const legacy = (raw.legacy && (raw.legacy.startsWith('/c/') || raw.legacy.startsWith('/user/'))) ? raw.legacy.toLowerCase() : '';
        const name = (raw.name && typeof raw.name === 'string') ? raw.name.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim() : '';

        if (!ucId && !handle && !legacy) return false;

        let existingKey = (ucId && ucToKey.get(ucId)) || (handle && handleToKey.get(handle)) || (legacy && handleToKey.get(legacy)) || '';

        if (existingKey && subMap.has(existingKey)) {
            const entry = subMap.get(existingKey);
            let changed = false;
            if (ucId && !entry.ucId) {
                entry.ucId = ucId;
                changed = true;
            }
            if (handle && !entry.handle) {
                entry.handle = handle;
                changed = true;
            }
            if (legacy && !entry.legacy) {
                entry.legacy = legacy;
                changed = true;
            }
            if (name && name.length > 1 && (!entry.name || entry.name.startsWith('@'))) {
                entry.name = name;
                changed = true;
            }
            if (changed) {
                const preferredKey = entry.ucId || entry.handle || entry.legacy;
                if (preferredKey !== existingKey) {
                    subMap.delete(existingKey);
                    subMap.set(preferredKey, entry);
                }
                rebuildIndexes();
            }
            return changed;
        }

        const newKey = ucId || handle || legacy;
        subMap.set(newKey, { ucId, handle, legacy, name });
        rebuildIndexes();
        return true;
    }

    function removeSubByParts(parts, name) {
        const key = (parts.ucId && ucToKey.get(parts.ucId)) ||
                    (parts.handle && handleToKey.get(parts.handle)) ||
                    (parts.legacy && handleToKey.get(parts.legacy));
        if (key && subMap.has(key)) {
            subMap.delete(key);
            rebuildIndexes();
            saveSubs();
            return;
        }
        if (name) {
            const norm = normalizeName(name);
            for (const [k, entry] of subMap.entries()) {
                if (entry.name && normalizeName(entry.name) === norm) {
                    subMap.delete(k);
                    rebuildIndexes();
                    saveSubs();
                    return;
                }
            }
        }
    }

    function loadSubs() {
        const v3 = GM_getValue('yt_subs_db_v3', null);
        if (Array.isArray(v3) && v3.length > 0) {
            v3.forEach(item => {
                if (item && typeof item === 'object') upsertSub(item);
            });
            return;
        }
        const legacyList = GM_getValue('yt_subs_list', []);
        if (Array.isArray(legacyList) && legacyList.length > 0) {
            legacyList.forEach(id => {
                if (typeof id === 'string') {
                    upsertSub(parseChannelParts(id));
                }
            });
            if (subMap.size > 0) saveSubs();
        }
    }

    loadSubs();

    function isNameSubscribed(candidate) {
        const norm = normalizeName(candidate);
        if (!norm) return false;
        if (exactNameSet.has(norm)) return true;
        if (norm.startsWith('@') && handleToKey.has('/' + norm)) return true;

        const compact = norm.replace(/\s+/g, '');
        if (compact.length >= 4 && exactNameSet.has(compact)) return true;

        const strippedCollab = norm.replace(/\s+(?:and|и)\s+\d+\s+(?:more|ещё|других).*$/i, '').trim();
        if (strippedCollab !== norm && exactNameSet.has(strippedCollab)) return true;

        const parts = strippedCollab.split(/\s+(?:and|и|&)\s+|\s*,\s*/i);
        if (parts.length > 1) {
            for (let i = 0; i < parts.length; i++) {
                const p = parts[i].trim();
                if (p && exactNameSet.has(p)) return true;
            }
        }
        return false;
    }

    function extractTextFromRuns(obj) {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        if (typeof obj.simpleText === 'string') return obj.simpleText;
        if (Array.isArray(obj.runs)) {
            return obj.runs.map(r => (r && r.text) || '').join('');
        }
        if (typeof obj.content === 'string') return obj.content;
        return '';
    }

    function collectChannelInfoFromObject(root, maxDepth) {
        const info = { ucIds: [], handles: [], legacies: [], names: [] };
        if (!root || typeof root !== 'object') return info;
        const visited = new WeakSet();

        function walk(obj, depth) {
            if (!obj || typeof obj !== 'object' || depth > maxDepth) return;
            if (visited.has(obj)) return;
            visited.add(obj);

            if (Array.isArray(obj)) {
                for (let i = 0; i < obj.length; i++) {
                    walk(obj[i], depth + 1);
                }
                return;
            }

            if (typeof obj.channelId === 'string' && /^UC[a-zA-Z0-9_-]{22}$/.test(obj.channelId)) {
                info.ucIds.push(obj.channelId);
            }
            if (typeof obj.browseId === 'string' && /^UC[a-zA-Z0-9_-]{22}$/.test(obj.browseId)) {
                info.ucIds.push(obj.browseId);
            }
            if (typeof obj.canonicalBaseUrl === 'string') {
                const p = parseChannelParts(obj.canonicalBaseUrl);
                if (p.ucId) info.ucIds.push(p.ucId);
                if (p.handle) info.handles.push(p.handle);
                if (p.legacy) info.legacies.push(p.legacy);
            }
            if (typeof obj.url === 'string' && (obj.url.includes('/@') || obj.url.includes('/channel/') || obj.url.includes('/c/') || obj.url.includes('/user/'))) {
                const p = parseChannelParts(obj.url);
                if (p.ucId) info.ucIds.push(p.ucId);
                if (p.handle) info.handles.push(p.handle);
                if (p.legacy) info.legacies.push(p.legacy);
            }

            const bylineKeys = ['ownerText', 'shortBylineText', 'longBylineText'];
            for (let i = 0; i < bylineKeys.length; i++) {
                const bk = bylineKeys[i];
                if (obj[bk]) {
                    const txt = extractTextFromRuns(obj[bk]);
                    if (txt) info.names.push(txt);
                }
            }

            const keys = Object.keys(obj);
            for (let i = 0; i < keys.length; i++) {
                const k = keys[i];
                if (k === 'parent' || k === 'ownerDocument' || k === 'window' || k === '__dataHost' || k === 'inst') continue;
                const val = obj[k];
                if (val && typeof val === 'object') {
                    walk(val, depth + 1);
                }
            }
        }

        walk(root, 0);
        return info;
    }

    function getVideoId(item) {
        const a = item.querySelector('a[href*="/watch?v="], a[href*="v="], a[href*="/shorts/"]');
        if (!a) return '';
        const href = a.getAttribute('href') || a.href || '';
        let m = href.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
        if (m) return m[1];
        m = href.match(/\/shorts\/([a-zA-Z0-9_-]{11})/);
        return m ? m[1] : '';
    }

    function indexSubscribedVideosFromPayload(root) {
        if (!root || typeof root !== 'object') return;
        const visited = new WeakSet();

        function walk(obj, depth) {
            if (!obj || typeof obj !== 'object' || depth > 12) return;
            if (visited.has(obj)) return;
            visited.add(obj);

            if (Array.isArray(obj)) {
                for (let i = 0; i < obj.length; i++) walk(obj[i], depth + 1);
                return;
            }

            let vid = '';
            if (typeof obj.videoId === 'string' && obj.videoId.length === 11) vid = obj.videoId;
            else if (typeof obj.contentId === 'string' && obj.contentId.length === 11) vid = obj.contentId;
            else if (obj.watchEndpoint && typeof obj.watchEndpoint.videoId === 'string') vid = obj.watchEndpoint.videoId;

            if (vid && vid.length === 11) {
                const cInfo = collectChannelInfoFromObject(obj, 6);
                let matched = false;
                for (let i = 0; i < cInfo.ucIds.length; i++) {
                    if (ucToKey.has(cInfo.ucIds[i])) { matched = true; break; }
                }
                if (!matched) {
                    for (let i = 0; i < cInfo.handles.length; i++) {
                        if (handleToKey.has(cInfo.handles[i])) { matched = true; break; }
                    }
                }
                if (!matched) {
                    for (let i = 0; i < cInfo.legacies.length; i++) {
                        if (handleToKey.has(cInfo.legacies[i])) { matched = true; break; }
                    }
                }
                if (matched) subscribedVideoIds.add(vid);
            }

            const keys = Object.keys(obj);
            for (let i = 0; i < keys.length; i++) {
                const val = obj[keys[i]];
                if (val && typeof val === 'object') walk(val, depth + 1);
            }
        }

        walk(root, 0);
    }

    function scrapeChannelsFromBrowsePayload(root) {
        if (!root || typeof root !== 'object') return 0;
        let added = 0;
        const visited = new WeakSet();

        function walk(obj, depth) {
            if (!obj || typeof obj !== 'object' || depth > 14) return;
            if (visited.has(obj)) return;
            visited.add(obj);

            if (Array.isArray(obj)) {
                for (let i = 0; i < obj.length; i++) walk(obj[i], depth + 1);
                return;
            }

            const renderer = obj.channelRenderer || obj.gridChannelRenderer;
            if (renderer && typeof renderer === 'object') {
                const ucId = renderer.channelId || (renderer.navigationEndpoint && renderer.navigationEndpoint.browseEndpoint && renderer.navigationEndpoint.browseEndpoint.browseId) || '';
                const canonUrl = (renderer.navigationEndpoint && renderer.navigationEndpoint.browseEndpoint && renderer.navigationEndpoint.browseEndpoint.canonicalBaseUrl) || '';
                const parts = parseChannelParts(canonUrl);
                const title = extractTextFromRuns(renderer.title);
                if (upsertSub({
                    ucId: ucId || parts.ucId,
                    handle: parts.handle,
                    legacy: parts.legacy,
                    name: title
                })) {
                    added++;
                }
            }

            const keys = Object.keys(obj);
            for (let i = 0; i < keys.length; i++) {
                const val = obj[keys[i]];
                if (val && typeof val === 'object') walk(val, depth + 1);
            }
        }

        walk(root, 0);
        return added;
    }

    function scanWatchPageData() {
        const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
        if (win && win.ytInitialData) {
            indexSubscribedVideosFromPayload(win.ytInitialData);
        }
    }

    const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    if (win && win.fetch) {
        const origFetch = win.fetch;
        win.fetch = async function(...args) {
            const response = await origFetch.apply(this, args);
            try {
                const url = args[0] ? (typeof args[0] === 'string' ? args[0] : args[0].url) : '';
                if (url && (url.includes('/youtubei/v1/next') || url.includes('/youtubei/v1/player'))) {
                    const clone = response.clone();
                    clone.json().then(data => {
                        indexSubscribedVideosFromPayload(data);
                        scheduleFilter();
                    }).catch(() => {});
                } else if (url && url.includes('/youtubei/v1/browse') && window.location.pathname.startsWith('/feed/channels')) {
                    const clone = response.clone();
                    clone.json().then(data => {
                        if (scrapeChannelsFromBrowsePayload(data) > 0) saveSubs();
                    }).catch(() => {});
                }
            } catch (e) {}
            return response;
        };
    }

    if (typeof XMLHttpRequest !== 'undefined') {
        const origOpen = XMLHttpRequest.prototype.open;
        const origSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.open = function(method, url) {
            this._ytUrl = url;
            return origOpen.apply(this, arguments);
        };
        XMLHttpRequest.prototype.send = function() {
            this.addEventListener('load', () => {
                try {
                    if (!this._ytUrl) return;
                    if (this._ytUrl.includes('/youtubei/v1/next') || this._ytUrl.includes('/youtubei/v1/player')) {
                        const data = JSON.parse(this.responseText);
                        indexSubscribedVideosFromPayload(data);
                        scheduleFilter();
                    } else if (this._ytUrl.includes('/youtubei/v1/browse') && window.location.pathname.startsWith('/feed/channels')) {
                        const data = JSON.parse(this.responseText);
                        if (scrapeChannelsFromBrowsePayload(data) > 0) saveSubs();
                    }
                } catch (e) {}
            });
            return origSend.apply(this, arguments);
        };
    }

    function evaluateItem(item) {
        const vid = getVideoId(item);
        if (vid && subscribedVideoIds.has(vid)) return 'subscribed';

        let hasAnyIdentifier = false;

        const links = item.querySelectorAll('a[href]');
        for (let i = 0; i < links.length; i++) {
            const href = links[i].getAttribute('href') || links[i].href || '';
            if (!href || href.startsWith('/watch') || href.startsWith('/shorts') || href.startsWith('/hashtag')) continue;
            const p = parseChannelParts(href);
            if (p.ucId || p.handle || p.legacy) {
                hasAnyIdentifier = true;
                if (p.ucId && ucToKey.has(p.ucId)) return 'subscribed';
                if (p.handle && handleToKey.has(p.handle)) return 'subscribed';
                if (p.legacy && handleToKey.has(p.legacy)) return 'subscribed';
            }
        }

        const dataTargets = [item.data, item.__data && item.__data.data];
        const vmNodes = item.querySelectorAll('yt-lockup-view-model, yt-lockup-metadata-view-model, yt-content-metadata-view-model, ytd-rich-grid-media, ytd-video-meta-block');
        for (let i = 0; i < vmNodes.length; i++) {
            if (vmNodes[i].data) dataTargets.push(vmNodes[i].data);
            if (vmNodes[i].__data && vmNodes[i].__data.data) dataTargets.push(vmNodes[i].__data.data);
        }

        for (let i = 0; i < dataTargets.length; i++) {
            if (!dataTargets[i]) continue;
            const cInfo = collectChannelInfoFromObject(dataTargets[i], 6);
            if (cInfo.ucIds.length > 0 || cInfo.handles.length > 0 || cInfo.legacies.length > 0 || cInfo.names.length > 0) {
                hasAnyIdentifier = true;
            }
            for (let j = 0; j < cInfo.ucIds.length; j++) {
                if (ucToKey.has(cInfo.ucIds[j])) return 'subscribed';
            }
            for (let j = 0; j < cInfo.handles.length; j++) {
                if (handleToKey.has(cInfo.handles[j])) return 'subscribed';
            }
            for (let j = 0; j < cInfo.legacies.length; j++) {
                if (handleToKey.has(cInfo.legacies[j])) return 'subscribed';
            }
            for (let j = 0; j < cInfo.names.length; j++) {
                if (isNameSubscribed(cInfo.names[j])) return 'subscribed';
            }
        }

        const nameSelectors = [
            'ytd-channel-name #text',
            '#channel-name #text',
            '#byline',
            '.ytp-videowall-still-info-author',
            'yt-content-metadata-view-model [class*="metadata-row"]:first-of-type span',
            'yt-content-metadata-view-model .yt-content-metadata-view-model__metadata-row:first-child span'
        ];
        const nameEls = item.querySelectorAll(nameSelectors.join(', '));
        for (let i = 0; i < nameEls.length; i++) {
            const txt = (nameEls[i].textContent || '').trim();
            if (txt) {
                hasAnyIdentifier = true;
                if (isNameSubscribed(txt)) return 'subscribed';
            }
        }

        const avatar = item.querySelector('.yt-lockup-metadata-view-model__avatar [aria-label], yt-avatar-shape [aria-label], [aria-label*="channel" i], [aria-label*="канал" i]');
        if (avatar) {
            const label = avatar.getAttribute('aria-label') || '';
            const cleaned = label
                .replace(/^Go to channel\s+/i, '')
                .replace(/\s+channel$/i, '')
                .replace(/^Tap to watch live,\s+/i, '')
                .replace(/^Перейти на канал\s+/i, '')
                .replace(/\s+канал$/i, '')
                .trim();
            if (cleaned) {
                hasAnyIdentifier = true;
                if (isNameSubscribed(cleaned)) return 'subscribed';
            }
        }

        return hasAnyIdentifier ? 'unsubscribed' : 'pending';
    }

    function scrapeSubscriptions() {
        let changed = false;

        if (window.location.pathname.startsWith('/feed/channels')) {
            const activeBrowse = document.querySelector('ytd-browse[page-subtype="channels"]:not([hidden])') || document;
            const channelNodes = activeBrowse.querySelectorAll('ytd-channel-renderer, ytd-grid-channel-renderer');

            channelNodes.forEach(node => {
                let ucId = '';
                let handle = '';
                let legacy = '';
                let name = '';

                const link = node.querySelector('a#main-link, a[href*="/@"], a[href*="/channel/"], a[href*="/c/"], a[href*="/user/"]');
                if (link) {
                    const p = parseChannelParts(link.getAttribute('href') || link.href || '');
                    ucId = p.ucId;
                    handle = p.handle;
                    legacy = p.legacy;
                }

                const titleEl = node.querySelector('#channel-title, ytd-channel-name #text, #text.ytd-channel-name');
                if (titleEl && titleEl.textContent) {
                    name = titleEl.textContent.trim();
                }

                const nodeData = node.data || (node.__data && node.__data.data);
                if (nodeData && typeof nodeData === 'object') {
                    if (nodeData.channelId && /^UC[a-zA-Z0-9_-]{22}$/.test(nodeData.channelId)) {
                        ucId = nodeData.channelId;
                    }
                    if (nodeData.navigationEndpoint && nodeData.navigationEndpoint.browseEndpoint) {
                        const be = nodeData.navigationEndpoint.browseEndpoint;
                        if (be.browseId && /^UC[a-zA-Z0-9_-]{22}$/.test(be.browseId)) ucId = be.browseId;
                        if (be.canonicalBaseUrl) {
                            const bp = parseChannelParts(be.canonicalBaseUrl);
                            if (bp.handle) handle = bp.handle;
                            if (bp.legacy) legacy = bp.legacy;
                        }
                    }
                    const dTitle = extractTextFromRuns(nodeData.title);
                    if (dTitle) name = dTitle;
                }

                if (upsertSub({ ucId, handle, legacy, name })) {
                    changed = true;
                }
            });

            if (channelNodes.length === 0) {
                const winObj = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
                if (winObj && winObj.ytInitialData) {
                    if (scrapeChannelsFromBrowsePayload(winObj.ytInitialData) > 0) changed = true;
                }
            }
        }

        const guideSections = document.querySelectorAll('ytd-guide-section-renderer');
        guideSections.forEach(sec => {
            const hasChannelsHeader = sec.querySelector('a#endpoint[href="/feed/channels"], ytd-guide-collapsible-entry-renderer');
            if (!hasChannelsHeader) return;
            sec.querySelectorAll('ytd-guide-entry-renderer a#endpoint').forEach(a => {
                const href = a.getAttribute('href') || a.href || '';
                if (!href || href === '/feed/channels') return;
                const p = parseChannelParts(href);
                if (p.ucId || p.handle || p.legacy) {
                    const title = a.getAttribute('title') || (a.querySelector('.title') && a.querySelector('.title').textContent) || '';
                    if (upsertSub({ ucId: p.ucId, handle: p.handle, legacy: p.legacy, name: title })) {
                        changed = true;
                    }
                }
            });
        });

        const path = window.location.pathname;
        if (path === '/watch') {
            const ownerContainer = document.querySelector('ytd-watch-metadata #owner, ytd-video-owner-renderer');
            if (ownerContainer) {
                const ownerLink = ownerContainer.querySelector('#channel-name a, a[href*="/@"], a[href*="/channel/"]');
                const subBtn = ownerContainer.querySelector('ytd-subscribe-button-renderer, yt-subscribe-button-view-model');
                if (ownerLink && subBtn) {
                    const btnText = (subBtn.textContent || '').trim();
                    const isSubbed = subBtn.hasAttribute('subscribed') ||
                                     /^(?:Subscribed|Вы подписаны|Отписаться)$/i.test(btnText) ||
                                     btnText.includes('Subscribed') ||
                                     btnText.includes('Вы подписаны');
                    const isUnsubbed = !subBtn.hasAttribute('subscribed') &&
                                       /^(?:Subscribe|Подписаться)$/i.test(btnText);
                    const p = parseChannelParts(ownerLink.getAttribute('href') || ownerLink.href || '');
                    const ownerName = (ownerLink.textContent || '').trim();
                    if (isSubbed && (p.ucId || p.handle || p.legacy)) {
                        if (upsertSub({ ucId: p.ucId, handle: p.handle, legacy: p.legacy, name: ownerName })) {
                            changed = true;
                        }
                    } else if (isUnsubbed && (p.ucId || p.handle || p.legacy)) {
                        removeSubByParts(p, ownerName);
                    }
                }
            }
        }

        if (changed) saveSubs();
    }

    function autoScrollSync() {
        if (syncing) return;
        syncing = true;
        updateUI();

        window.scrollTo(0, 0);

        let stableChecks = 0;
        let prevHeight = 0;
        let ticks = 0;

        const loop = setInterval(() => {
            ticks++;
            scrapeSubscriptions();

            const activeBrowse = document.querySelector('ytd-browse[page-subtype="channels"]:not([hidden])');
            const renderedCount = activeBrowse ? activeBrowse.querySelectorAll('ytd-channel-renderer, ytd-grid-channel-renderer').length : 0;

            if (renderedCount === 0 && ticks < 16) {
                return;
            }

            const scrollEl = document.scrollingElement || document.documentElement || document.body;
            const h = scrollEl ? scrollEl.scrollHeight : 0;
            const currentScroll = window.scrollY || window.pageYOffset || 0;

            window.scrollBy(0, Math.max(window.innerHeight * 1.8, 900));

            if (currentScroll + window.innerHeight >= h - 180) {
                window.scrollTo(0, h);
                const continuation = activeBrowse ? activeBrowse.querySelector('ytd-continuation-item-renderer') : document.querySelector('ytd-continuation-item-renderer');
                const spinner = activeBrowse ? activeBrowse.querySelector('tp-yt-paper-spinner[active], .yt-spinner') : null;

                if (h === prevHeight && !continuation && !spinner) {
                    stableChecks++;
                } else {
                    stableChecks = 0;
                    prevHeight = h;
                }

                if (stableChecks >= 4 || ticks >= 150) {
                    clearInterval(loop);
                    window.scrollTo(0, 0);
                    setTimeout(() => {
                        scrapeSubscriptions();
                        saveSubs();
                        GM_setValue('yt_auto_sync', false);
                        const returnUrl = GM_getValue('yt_sync_return_url', 'https://www.youtube.com/');
                        GM_setValue('yt_sync_return_url', 'https://www.youtube.com/');
                        syncing = false;
                        updateUI();
                        window.location.href = returnUrl || 'https://www.youtube.com/';
                    }, 400);
                }
            } else {
                prevHeight = h;
            }
        }, 550);
    }

    function shouldFilterCurrentPage() {
        const path = window.location.pathname;
        if (path === '/' || path === '') return true;
        if (path === '/watch') return true;
        if (path === '/gaming' || path === '/podcasts' || path === '/feed/explore' || path === '/feed/trending') return true;
        const m = path.match(/^\/channel\/(UC[a-zA-Z0-9_-]{22})/);
        if (m && SYSTEM_HUB_IDS.has(m[1])) return true;
        return false;
    }

    function getActiveBrowseRoot() {
        const active = document.querySelector('ytd-page-manager > ytd-browse:not([hidden])');
        return active || document;
    }

    function resetAllHiddenElements() {
        document.querySelectorAll('[data-yt-subs-filtered]').forEach(el => {
            el.style.display = '';
            el.removeAttribute('data-yt-subs-filtered');
        });
        const notice = document.getElementById('yt-subs-empty-sidebar');
        if (notice) notice.style.display = 'none';
    }

    function setItemVisibility(item, hide) {
        if (hide) {
            if (item.style.display !== 'none') item.style.display = 'none';
            item.setAttribute('data-yt-subs-filtered', '1');
        } else {
            if (item.style.display === 'none' && item.hasAttribute('data-yt-subs-filtered')) {
                item.style.display = '';
            }
            item.removeAttribute('data-yt-subs-filtered');
        }
    }

    function applyFilter() {
        if (!subsOnly || !shouldFilterCurrentPage()) {
            resetAllHiddenElements();
            return;
        }

        const path = window.location.pathname;

        if (path === '/watch') {
            scanWatchPageData();

            const relatedContainer = document.querySelector(
                '#secondary #related #items, ' +
                '#related #items, ' +
                'ytd-watch-next-secondary-results-renderer #items, ' +
                '#secondary #items, ' +
                '#related'
            );

            const watchItems = document.querySelectorAll(
                '#secondary ytd-compact-video-renderer, #related ytd-compact-video-renderer, ' +
                '#secondary ytd-compact-playlist-renderer, #related ytd-compact-playlist-renderer, ' +
                '#secondary ytd-compact-radio-renderer, #related ytd-compact-radio-renderer, ' +
                '#secondary ytd-compact-movie-renderer, #related ytd-compact-movie-renderer, ' +
                '#secondary ytd-shelf-renderer, #related ytd-shelf-renderer, ' +
                '#secondary ytd-reel-shelf-renderer, #related ytd-reel-shelf-renderer, ' +
                '#secondary ytd-rich-item-renderer, #related ytd-rich-item-renderer, ' +
                '#secondary yt-lockup-view-model:not(ytd-compact-video-renderer yt-lockup-view-model):not(ytd-rich-item-renderer yt-lockup-view-model), ' +
                '#related yt-lockup-view-model:not(ytd-compact-video-renderer yt-lockup-view-model):not(ytd-rich-item-renderer yt-lockup-view-model)'
            );

            let visibleSubsCount = 0;

            watchItems.forEach(item => {
                const tag = item.tagName.toLowerCase();
                if (tag === 'ytd-shelf-renderer' || tag === 'ytd-reel-shelf-renderer') {
                    setItemVisibility(item, true);
                    return;
                }
                const status = evaluateItem(item);
                if (status === 'subscribed') {
                    setItemVisibility(item, false);
                    visibleSubsCount++;
                } else if (status === 'unsubscribed') {
                    setItemVisibility(item, true);
                } else {
                    setItemVisibility(item, false);
                }
            });

            document.querySelectorAll('.ytp-videowall-still').forEach(still => {
                const status = evaluateItem(still);
                setItemVisibility(still, status === 'unsubscribed');
            });

            const autonav = document.querySelector('.ytp-autonav-endscreen-upnext-container');
            if (autonav) {
                const status = evaluateItem(autonav);
                setItemVisibility(autonav, status === 'unsubscribed');
            }

            if (window.location.search.includes('list=RD')) {
                document.querySelectorAll('ytd-playlist-panel-renderer ytd-playlist-panel-video-renderer').forEach(pItem => {
                    const status = evaluateItem(pItem);
                    setItemVisibility(pItem, status === 'unsubscribed');
                });
            }

            if (watchItems.length !== lastSidebarItemCount) {
                lastSidebarItemCount = watchItems.length;
                if (visibleSubsCount === 0) {
                    sidebarContinuationAttempts++;
                } else {
                    sidebarContinuationAttempts = 0;
                }
            }

            const continuation = document.querySelector(
                '#secondary ytd-continuation-item-renderer, ' +
                '#related ytd-continuation-item-renderer, ' +
                'ytd-watch-next-secondary-results-renderer ytd-continuation-item-renderer'
            );

            if (continuation) {
                if (visibleSubsCount > 0) {
                    if (continuation.style.display !== '') continuation.style.display = '';
                } else if (watchItems.length > 0 && sidebarContinuationAttempts >= 3) {
                    if (continuation.style.display !== 'none') continuation.style.display = 'none';
                }
            }

            let notice = document.getElementById('yt-subs-empty-sidebar');
            if (visibleSubsCount === 0 && watchItems.length > 0 && sidebarContinuationAttempts >= 3) {
                if (!notice && relatedContainer) {
                    notice = document.createElement('div');
                    notice.id = 'yt-subs-empty-sidebar';
                    notice.style.cssText = 'padding: 16px; text-align: center; color: var(--yt-spec-text-secondary, #aaa); font-size: 13px; font-family: Roboto, Arial, sans-serif;';
                    notice.innerHTML = '<p style="margin-bottom: 8px;">No subscribed channels in recent recommendations.</p><button id="yt-subs-load-more-btn" style="padding: 6px 14px; border-radius: 18px; border: 1px solid #555; background: transparent; color: var(--yt-spec-text-primary, #fff); cursor: pointer; font-size: 12px;">Load More</button>';
                    relatedContainer.appendChild(notice);
                    const btn = notice.querySelector('#yt-subs-load-more-btn');
                    if (btn) {
                        btn.onclick = () => {
                            sidebarContinuationAttempts = 0;
                            if (continuation) continuation.style.display = '';
                            notice.style.display = 'none';
                        };
                    }
                }
                if (notice) notice.style.display = '';
            } else if (notice) {
                notice.style.display = 'none';
            }
            return;
        }

        const browseRoot = getActiveBrowseRoot();
        const feedItems = browseRoot.querySelectorAll(
            'ytd-rich-item-renderer, ytd-rich-section-renderer, ' +
            'ytd-grid-video-renderer, ytd-video-renderer, ytd-reel-shelf-renderer, ' +
            'yt-lockup-view-model:not(ytd-rich-item-renderer yt-lockup-view-model):not(ytd-grid-video-renderer yt-lockup-view-model):not(ytd-video-renderer yt-lockup-view-model), ' +
            'ytm-rich-item-renderer, ytm-video-with-context-renderer'
        );

        let visibleFeedCount = 0;

        feedItems.forEach(item => {
            const tag = item.tagName.toLowerCase();
            if (tag === 'ytd-rich-section-renderer' || tag === 'ytd-reel-shelf-renderer') {
                setItemVisibility(item, true);
                return;
            }
            const status = evaluateItem(item);
            if (status === 'subscribed') {
                setItemVisibility(item, false);
                visibleFeedCount++;
            } else if (status === 'unsubscribed') {
                setItemVisibility(item, true);
            } else {
                setItemVisibility(item, false);
            }
        });

        if (feedItems.length > 0 && visibleFeedCount < 6 && autoFillAttempts < 5 && subMap.size > 0) {
            const now = Date.now();
            const cont = browseRoot.querySelector('ytd-continuation-item-renderer');
            const scrollEl = document.scrollingElement || document.documentElement;
            if (cont && scrollEl && scrollEl.scrollHeight <= window.innerHeight + 120 && now - lastAutoFillTime > 1200) {
                lastAutoFillTime = now;
                autoFillAttempts++;
                cont.scrollIntoView({ behavior: 'auto', block: 'end' });
                setTimeout(() => window.scrollTo(0, 0), 150);
            }
        }
    }

    function scheduleFilter() {
        if (filterTimeout) return;
        filterTimeout = setTimeout(() => {
            filterTimeout = null;
            applyFilter();
        }, 80);
    }

    function createButtons() {
        if (document.getElementById('yt-subs-toggle-container')) return;

        const mastheadEnd = document.querySelector('#end.ytd-masthead') ||
                            document.querySelector('ytd-masthead #end') ||
                            document.querySelector('#masthead #end') ||
                            document.querySelector('#end');
        if (!mastheadEnd) return;

        const container = document.createElement('div');
        container.id = 'yt-subs-toggle-container';
        container.style.cssText = 'display: flex; align-items: center; gap: 8px; margin-right: 12px;';

        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'yt-subs-toggle-btn';
        toggleBtn.style.cssText = 'padding: 6px 12px; border-radius: 18px; border: none; cursor: pointer; font-size: 13px; font-weight: 500; font-family: Roboto, Arial, sans-serif; transition: background 0.2s, color 0.2s; white-space: nowrap;';

        toggleBtn.onclick = () => {
            subsOnly = !subsOnly;
            GM_setValue('yt_subs_only_mode', subsOnly);
            autoFillAttempts = 0;
            scrapeSubscriptions();
            updateUI();
            applyFilter();
        };

        const syncBtn = document.createElement('button');
        syncBtn.id = 'yt-subs-sync-btn';
        syncBtn.style.cssText = 'padding: 6px 10px; border-radius: 18px; border: 1px solid #555; background: transparent; color: var(--yt-spec-text-primary, #fff); cursor: pointer; font-size: 12px; font-family: Roboto, Arial, sans-serif; white-space: nowrap;';

        syncBtn.onclick = () => {
            if (!window.location.pathname.startsWith('/feed/channels')) {
                GM_setValue('yt_sync_return_url', window.location.href);
            }
            subMap.clear();
            rebuildIndexes();
            subscribedVideoIds.clear();
            saveSubs();
            GM_setValue('yt_auto_sync', true);
            if (window.location.pathname.startsWith('/feed/channels')) {
                autoScrollSync();
            } else {
                window.location.href = 'https://www.youtube.com/feed/channels';
            }
        };

        container.appendChild(toggleBtn);
        container.appendChild(syncBtn);
        mastheadEnd.prepend(container);
        updateUI();
    }

    function updateUI() {
        const toggleBtn = document.getElementById('yt-subs-toggle-btn');
        if (!toggleBtn) return;

        const count = subMap.size;
        if (subsOnly) {
            toggleBtn.innerText = 'Subs: ON (' + count + ')';
            toggleBtn.style.backgroundColor = '#2ba640';
            toggleBtn.style.color = '#ffffff';
        } else {
            toggleBtn.innerText = 'Subs: OFF (' + count + ')';
            toggleBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            toggleBtn.style.color = 'var(--yt-spec-text-primary, #fff)';
        }

        const syncBtn = document.getElementById('yt-subs-sync-btn');
        if (syncBtn) {
            syncBtn.innerText = syncing || GM_getValue('yt_auto_sync', false) ? 'Syncing (' + count + ')...' : '↻ Sync Subs';
        }
    }

    const observer = new MutationObserver(() => {
        createButtons();
        if (window.location.pathname.startsWith('/feed/channels')) {
            scrapeSubscriptions();
            if (GM_getValue('yt_auto_sync', false) && !syncing) {
                autoScrollSync();
            }
        }
        scheduleFilter();
    });

    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
        createButtons();
    } else {
        window.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, subtree: true });
            createButtons();
        });
    }

    document.addEventListener('click', (e) => {
        if (e.target && e.target.closest('yt-chip-cloud-chip-renderer, ytd-feed-filter-chip-bar-renderer')) {
            autoFillAttempts = 0;
            sidebarContinuationAttempts = 0;
            setTimeout(applyFilter, 200);
        }
    }, true);

    window.addEventListener('yt-navigate-finish', () => {
        sidebarContinuationAttempts = 0;
        lastSidebarItemCount = 0;
        autoFillAttempts = 0;
        subscribedVideoIds.clear();
        scanWatchPageData();
        const notice = document.getElementById('yt-subs-empty-sidebar');
        if (notice) notice.style.display = 'none';
        createButtons();
        if (window.location.pathname.startsWith('/feed/channels')) {
            scrapeSubscriptions();
            if (GM_getValue('yt_auto_sync', false) && !syncing) {
                autoScrollSync();
            }
        }
        applyFilter();
    });

    window.addEventListener('scroll', () => {
        if (sidebarContinuationAttempts >= 3) {
            sidebarContinuationAttempts = 0;
            const c = document.querySelector(
                '#secondary ytd-continuation-item-renderer, ' +
                '#related ytd-continuation-item-renderer, ' +
                'ytd-watch-next-secondary-results-renderer ytd-continuation-item-renderer'
            );
            if (c && c.style.display === 'none') {
                c.style.display = '';
            }
        }
    }, { passive: true });

    setInterval(() => {
        createButtons();
        if (window.location.pathname.startsWith('/feed/channels')) {
            scrapeSubscriptions();
            if (GM_getValue('yt_auto_sync', false) && !syncing) {
                autoScrollSync();
            }
        }
        applyFilter();
    }, 900);
})();
