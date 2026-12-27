// ==UserScript==
// @name         efem360 YouTube Abone Kanal Vurgulayıcı
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Abone olunan YouTube kanallarını kanal kimliği, kullanıcı adı ve kanal adına göre takip eder ve sayfadaki bağlantıları yeşil renkle vurgular.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @noframes
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_info
// @connect      gist.github.com
// @connect      gist.githubusercontent.com
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';


    'use strict';
    const UPDATE_CHECK_URL =
          'https://gist.github.com/nagomisan753/19c24d5da4671a5a70dd4e1891a43cb6/raw/Youtube_Subscribed_Checker.user.js';


    // ============================================================
    // 設定
    // ============================================================
    const CONFIG = {
        // 自動同期の間隔。6時間ごと。
        SYNC_INTERVAL_MS: 6 * 60 * 60 * 1000,

        // 自動同期のチェック間隔。1時間ごと。
        PERIODIC_CHECK_MS: 60 * 60 * 1000,

        // 同期の絶対的な上限時間。
        FEED_TIMEOUT_MS: 10 * 60 * 1000,

        // 新しい一意チャンネルが増えない状態が何tick続いたら中断するか。
        // 1tick = 1.2秒なので、30なら約36秒。（読み込みが遅い場合に早まって中断しないよう長めにする）
        STALL_TICKS: 30,

        // 「続きを読み込む要素」が無い状態で、新規取得が何tick止まったら
        // 一覧の末尾に到達したと判断して完了にするか。8なら約10秒。
        END_CONFIRM_TICKS: 8,

        // 同期完了時に、保存済みデータを今回の取得結果へ整理（登録解除済み・重複の除去）する際の安全装置。
        // 今回の取得件数が保存済み件数のこの割合未満なら、整理せず従来どおり追加のみにする。
        PRUNE_GUARD_RATIO: 0.7,

        SCAN_DEBOUNCE_MS: 120,
        CHANNEL_PAGE_RETRY_MS: 700,
        CHANNEL_PAGE_MAX_RETRIES: 60,

        STYLE_ATTR: 'data-nagomi-yt-sub-styled',
        RECORDS_KEY: 'yt_sub_channel_records_v2',
        LEGACY_NAMES_KEY: 'yt_sub_name_list',
        LAST_SYNC_KEY: 'yt_last_sync_time',
        KNOWN_COUNT_KEY: 'yt_known_total_count',
        SYNC_COMPLETE_KEY: 'yt_last_sync_complete'
    };

    const state = {
        syncing: false,
        notify: false,
        syncTotalEstimate: 0,
        scanTimer: null,
        observer: null,
        channelObserver: null,
        channelRetryTimer: null,
        channelRetryCount: 0,
        lastUrl: location.href,
        records: new Map(),
        handleIndex: new Map(),
        nameIndex: new Map(),
        styled: new Set(),
        lastRecordsSignature: '',
        authoritative: false,
        started: false
    };

    // ============================================================
    // 共通ユーティリティ
    // ============================================================
    function log(...args) {
        console.log('[YT登録状態]', ...args);
    }

    function warn(...args) {
        console.warn('[YT登録状態]', ...args);
    }

    // ============================================================
    // 画面表示（トースト・進捗）
    // 【v6.10】ブラウザ差対策
    //  - Shadow DOM内に描画し、ページ側CSSやブラウザの要素非表示ルールの影響を受けにくくする
    //  - 要素が外されたら自動で付け直す（YouTubeのDOM入れ替え対策）
    //  - 重要なスタイルはinline + !importantで指定
    //  - それでも非表示だと判定した場合は、タブのタイトルに進捗を代替表示する
    // ============================================================
    const ui = {
        host: null,
        toastEl: null,
        boxEl: null,
        parts: null,
        toastTimer: null,
        boxTimer: null,
        titleBackup: null,
        hiddenWarned: false
    };

    function setImportant(el, props) {
        for (const key of Object.keys(props)) {
            el.style.setProperty(key, props[key], 'important');
        }
    }

    function ensureUi() {
        try {
            const parent = document.body || document.documentElement;

            if (!parent) return false;

            if (ui.host) {
                // YouTube側の描画更新などで外された場合は付け直す
                if (!ui.host.isConnected) parent.appendChild(ui.host);
                return true;
            }

            const host = document.createElement('div');
            host.id = 'nagomi-yt-ui-host';

            setImportant(host, {
                'position': 'fixed',
                'right': '16px',
                'bottom': '16px',
                'z-index': '2147483647',
                'display': 'flex',
                'flex-direction': 'column',
                'align-items': 'flex-end',
                'gap': '8px',
                'margin': '0',
                'padding': '0',
                'border': '0',
                'background': 'none',
                'opacity': '1',
                'visibility': 'visible',
                'transform': 'none',
                'pointer-events': 'none',
                'max-width': '360px'
            });

            let root = host;

            try {
                root = host.attachShadow({ mode: 'open' });
            } catch (_) {
                root = host;
            }

            // --- トースト ---
            const toastEl = document.createElement('div');
            toastEl.style.cssText =
                'display:none;background:#202124;color:#fff;padding:10px 14px;border-radius:8px;' +
                'font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.4);max-width:340px;' +
                'line-height:1.4;font-family:Arial,sans-serif;box-sizing:border-box;';

            // --- 進捗ボックス ---
            const boxEl = document.createElement('div');
            boxEl.style.cssText =
                'display:none;width:230px;box-sizing:border-box;background:#202124;color:#fff;' +
                'padding:12px 14px;border-radius:9px;box-shadow:0 2px 10px rgba(0,0,0,.45);' +
                'font-family:Arial,sans-serif;';

            const labelEl = document.createElement('div');
            labelEl.style.cssText = 'font-size:12px;opacity:.9;margin-bottom:5px;';

            const countEl = document.createElement('div');
            countEl.style.cssText =
                'font-size:23px;font-weight:bold;letter-spacing:.4px;line-height:1.25;' +
                'margin-bottom:7px;font-variant-numeric:tabular-nums;';

            const barOuter = document.createElement('div');
            barOuter.style.cssText =
                'height:7px;background:#5f6368;border-radius:4px;overflow:hidden;';

            const barInner = document.createElement('div');
            barInner.style.cssText =
                'height:100%;width:0%;border-radius:4px;' +
                'transition:width .25s ease,background-color .25s ease;';

            const detailEl = document.createElement('div');
            detailEl.style.cssText =
                'font-size:11px;opacity:.8;margin-top:6px;font-variant-numeric:tabular-nums;';

            barOuter.appendChild(barInner);
            boxEl.appendChild(labelEl);
            boxEl.appendChild(countEl);
            boxEl.appendChild(barOuter);
            boxEl.appendChild(detailEl);

            root.appendChild(toastEl);
            root.appendChild(boxEl);

            parent.appendChild(host);

            ui.host = host;
            ui.toastEl = toastEl;
            ui.boxEl = boxEl;
            ui.parts = { labelEl, countEl, barInner, detailEl };

            return true;
        } catch (e) {
            warn('画面表示の準備に失敗:', e);
            return false;
        }
    }

    // 表示領域が実際に見える状態かどうか確認する
    function isUiVisible() {
        try {
            if (!ui.host || !ui.host.isConnected) return false;

            const rect = ui.host.getBoundingClientRect();
            const style = getComputedStyle(ui.host);

            return rect.width > 0 &&
                rect.height > 0 &&
                style.display !== 'none' &&
                style.visibility !== 'hidden' &&
                Number(style.opacity) > 0;
        } catch (_) {
            return false;
        }
    }

    // 画面表示が隠された場合の代替として、タブのタイトルに進捗を出す
    function setTitleProgress(text) {
        try {
            if (ui.titleBackup === null) ui.titleBackup = document.title;
            document.title = `${text} ${ui.titleBackup}`;
        } catch (_) {}
    }

    function restoreTitle() {
        try {
            if (ui.titleBackup !== null) {
                document.title = ui.titleBackup;
                ui.titleBackup = null;
            }
        } catch (_) {}
    }

    function showToast(message, duration = 4000) {
        try {
            if (!ensureUi()) return;

            ui.toastEl.textContent = message;
            ui.toastEl.style.display = 'block';

            if (ui.toastTimer) {
                clearTimeout(ui.toastTimer);
                ui.toastTimer = null;
            }

            if (duration > 0) {
                ui.toastTimer = setTimeout(() => {
                    ui.toastEl.style.display = 'none';
                    ui.toastTimer = null;
                }, duration);
            }
        } catch (e) {
            warn('トースト表示に失敗:', e);
        }
    }

    function showProgress(current, total, label, options = {}) {
        try {
            const safeCurrent = Math.max(0, Number(current) || 0);
            const estimate = Math.max(0, Number(total) || 0);
            const max = estimate > 0 ? Math.max(estimate, safeCurrent) : 0;
            const percent = max > 0 ? Math.min(100, safeCurrent / max * 100) : 0;

            const countText = max > 0
                ? `${safeCurrent.toLocaleString()}/${max.toLocaleString()}`
                : `${safeCurrent.toLocaleString()}/?`;

            let detailText;

            if (options.done) {
                detailText = `取得完了 · ${safeCurrent.toLocaleString()} 件`;
            } else if (options.error) {
                detailText = `取得済み ${safeCurrent.toLocaleString()} 件 · 完了を確認できませんでした`;
            } else if (estimate > 0 && safeCurrent >= estimate) {
                detailText = `目安 ${estimate.toLocaleString()} 件に到達 · 追加取得を確認中`;
            } else if (estimate > 0) {
                detailText = `取得済み ${safeCurrent.toLocaleString()} 件 · 目安 ${estimate.toLocaleString()} 件`;
            } else {
                detailText = `取得済み ${safeCurrent.toLocaleString()} 件 · 最大数は確認中`;
            }

            if (ensureUi()) {
                const parts = ui.parts;

                parts.labelEl.textContent = label;
                parts.countEl.textContent = countText;
                parts.detailEl.textContent = detailText;

                const barPercent = options.done ? 100 : Math.min(99, percent);

                parts.barInner.style.width = `${barPercent}%`;
                parts.barInner.style.background =
                    options.error ? '#ea4335' :
                    (options.done ? '#34a853' : '#4285f4');

                ui.boxEl.style.display = 'block';
            }

            // 見えていない場合はタブのタイトルに代替表示する
            if (isUiVisible()) {
                restoreTitle();
            } else {
                if (!ui.hiddenWarned) {
                    ui.hiddenWarned = true;
                    warn('進捗表示が非表示になっているため、タブのタイトルに進捗を表示します。');
                }

                setTitleProgress(`[${countText}]`);
            }

            if (ui.boxTimer) {
                clearTimeout(ui.boxTimer);
                ui.boxTimer = null;
            }

            if (options.hideAfter > 0) {
                ui.boxTimer = setTimeout(() => {
                    if (ui.boxEl) ui.boxEl.style.display = 'none';
                    restoreTitle();
                    ui.boxTimer = null;
                }, options.hideAfter);
            }
        } catch (e) {
            warn('進捗表示の更新に失敗:', e);
        }
    }

    function normalizeText(value) {
        return String(value || '').replace(/\s+/g, ' ').trim();
    }

    function normalizeHandle(value) {
        if (!value) return '';

        let s = String(value).trim();

        try {
            s = decodeURIComponent(s);
        } catch (_) {}

        // 全角/半角や合成文字の違い、不可視文字の混入があっても同じハンドルとして扱う
        s = s.normalize('NFKC').replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '');

        if (s.startsWith('/')) s = s.slice(1);
        if (s.startsWith('@')) s = s.slice(1);

        return s.toLowerCase();
    }

    // 表示名の照合用キーを作る。
    // 日本語など英数字以外の名前でも、全角/半角・合成文字・不可視文字・空白の違いで取りこぼさないようにする。
    function makeNameKey(value) {
        return String(value || '')
            .normalize('NFKC')
            .replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase();
    }

    function channelIdFromUrl(value) {
        if (!value) return '';

        try {
            const url = new URL(value, location.origin);
            const match = url.pathname.match(/^\/channel\/(UC[a-zA-Z0-9_-]{20,})/);
            return match ? match[1] : '';
        } catch (_) {
            return '';
        }
    }

    function handleFromUrl(value) {
        if (!value) return '';

        try {
            const url = new URL(value, location.origin);
            const match = url.pathname.match(/^\/@([^/?#]+)/);
            return match ? normalizeHandle(match[1]) : '';
        } catch (_) {
            return '';
        }
    }

    function isDirectChannelLink(link) {
        if (!link) return false;

        const href = link.getAttribute('href') || '';

        try {
            const path = new URL(href, location.origin).pathname;

            return /^\/@[^/]+\/?$/.test(path) ||
                /^\/channel\/UC[a-zA-Z0-9_-]{20,}\/?$/.test(path) ||
                /^\/c\/[^/]+\/?$/.test(path) ||
                /^\/user\/[^/]+\/?$/.test(path);
        } catch (_) {
            return false;
        }
    }

    // 一覧ページの ytd-channel-renderer 1件分から、ハンドル・チャンネルID・表示名を取り出す。
    // 構造: a#main-link (href="/@ハンドル") > #info > ytd-channel-name#channel-title > yt-formatted-string#text (表示名)
    function extractChannelFromRenderer(node) {
        if (!node) return null;

        const link = node.querySelector(
            'a#main-link, a.channel-link, a[href*="/channel/"], a[href*="/@"]'
        );

        const href = link ? (link.getAttribute('href') || '') : '';

        // 外側の ytd-channel-name より先に、内側の表示名(#text)を優先する
        const nameNode =
            node.querySelector('ytd-channel-name #text') ||
            node.querySelector('#channel-title #text') ||
            node.querySelector('.yt-lockup-metadata-view-model__title') ||
            node.querySelector('ytd-channel-name');

        const rec = {
            id: channelIdFromUrl(href),
            handle: handleFromUrl(href),
            name: normalizeText(nameNode && nameNode.textContent),
            updatedAt: Date.now()
        };

        return (rec.id || rec.handle) ? rec : null;
    }

    // リンク内に表示名(ytd-channel-name #text)があればそれを、無ければリンク全体の文字を返す。
    // 一覧ページの a#main-link は登録者数などまで含むため、全体の文字では名前照合できない。
    function getLinkDisplayName(link) {
        const nameNode = link.querySelector('ytd-channel-name #text');

        return normalizeText((nameNode || link).textContent);
    }

    function isWatchPage() {
        return location.pathname === '/watch' || location.pathname.startsWith('/watch/');
    }

    function isChannelPage() {
        return /^\/(?:@[^/]+|channel\/|c\/|user\/)/.test(location.pathname);
    }

    function safeGet(key, fallback) {
        try {
            const value = GM_getValue(key, fallback);
            return value == null ? fallback : value;
        } catch (e) {
            warn('保存データの読み込みに失敗:', key, e);
            return fallback;
        }
    }

    // ============================================================
    // YouTubeのJSONデータからチャンネル情報を抽出
    // ============================================================
    function simpleText(value) {
        if (typeof value === 'string') return normalizeText(value);
        if (!value || typeof value !== 'object') return '';
        if (typeof value.simpleText === 'string') return normalizeText(value.simpleText);
        if (Array.isArray(value.runs)) {
            return normalizeText(value.runs.map(x => x && x.text || '').join(''));
        }
        return '';
    }

    function recordFromRenderer(renderer) {
        if (!renderer || typeof renderer !== 'object') return null;

        const endpoint = renderer.navigationEndpoint && renderer.navigationEndpoint.browseEndpoint;
        const id = normalizeText(
            renderer.channelId ||
            renderer.externalId ||
            (endpoint && endpoint.browseId)
        );

        const title = simpleText(
            renderer.title ||
            renderer.shortBylineText ||
            renderer.longBylineText
        );

        let handle = '';

        const url = renderer.navigationEndpoint &&
            renderer.navigationEndpoint.commandMetadata &&
            renderer.navigationEndpoint.commandMetadata.webCommandMetadata &&
            renderer.navigationEndpoint.commandMetadata.webCommandMetadata.url;

        handle = handleFromUrl(url);

        // URLが /channel/UC... 形式のときでも、canonicalBaseUrl に @ハンドルが入っていることがある
        if (!handle && endpoint && endpoint.canonicalBaseUrl) {
            handle = handleFromUrl(endpoint.canonicalBaseUrl);
        }

        if (!handle && renderer.vanityChannelUrl) {
            handle = handleFromUrl(renderer.vanityChannelUrl);
        }

        // チャンネル一覧では、登録者数の欄に「@ハンドル」が入っていることがある
        if (!handle) {
            for (const field of [renderer.subscriberCountText, renderer.videoCountText]) {
                const text = simpleText(field);

                if (/^@\S+$/.test(text)) {
                    handle = normalizeHandle(text);
                    break;
                }
            }
        }

        if (!id && !handle) return null;

        return {
            id,
            name: title,
            handle,
            updatedAt: Date.now()
        };
    }

    function recordFromLockup(lockup) {
        if (!lockup || typeof lockup !== 'object') return null;

        const contentId = normalizeText(lockup.contentId);

        if (!/^UC[a-zA-Z0-9_-]{22}$/.test(contentId)) return null;

        const meta = lockup.metadata && lockup.metadata.lockupMetadataViewModel;
        const title = meta && meta.title && typeof meta.title.content === 'string'
            ? normalizeText(meta.title.content)
            : '';

        let handle = '';

        try {
            const cmd = lockup.rendererContext &&
                lockup.rendererContext.commandContext &&
                lockup.rendererContext.commandContext.onTap &&
                lockup.rendererContext.commandContext.onTap.innertubeCommand;

            const base = cmd && (
                (cmd.browseEndpoint && cmd.browseEndpoint.canonicalBaseUrl) ||
                (cmd.commandMetadata &&
                    cmd.commandMetadata.webCommandMetadata &&
                    cmd.commandMetadata.webCommandMetadata.url)
            );

            handle = handleFromUrl(base);
        } catch (_) {}

        return {
            id: contentId,
            name: title,
            handle,
            updatedAt: Date.now()
        };
    }

    function collectRecordsDeep(root) {
        const found = [];
        const visited = new Set();
        const stack = [root];

        while (stack.length) {
            const value = stack.pop();

            if (!value || typeof value !== 'object' || visited.has(value)) continue;
            visited.add(value);

            const directRenderer = recordFromRenderer(value);
            if (directRenderer) found.push(directRenderer);

            const directLockup = recordFromLockup(value);
            if (directLockup) found.push(directLockup);

            for (const key of ['channelRenderer', 'gridChannelRenderer']) {
                const renderer = value[key];

                if (renderer && typeof renderer === 'object') {
                    const rec = recordFromRenderer(renderer);
                    if (rec) found.push(rec);
                }
            }

            if (value.lockupViewModel && typeof value.lockupViewModel === 'object') {
                const rec = recordFromLockup(value.lockupViewModel);
                if (rec) found.push(rec);
            }

            if (Array.isArray(value)) {
                for (const item of value) stack.push(item);
            } else {
                for (const child of Object.values(value)) {
                    if (child && typeof child === 'object') stack.push(child);
                }
            }
        }

        return found;
    }

    function extractJsonObjects(text) {
        const results = [];
        const marker = /"(?:channelRenderer|gridChannelRenderer|lockupViewModel)"\s*:\s*\{/g;
        let match;

        while ((match = marker.exec(text)) !== null) {
            const start = text.indexOf('{', match.index);
            let depth = 0;
            let inString = false;
            let escaped = false;

            for (let i = start; i < text.length; i++) {
                const ch = text[i];

                if (inString) {
                    if (escaped) escaped = false;
                    else if (ch === '\\') escaped = true;
                    else if (ch === '"') inString = false;
                    continue;
                }

                if (ch === '"') inString = true;
                else if (ch === '{') depth++;
                else if (ch === '}') {
                    depth--;

                    if (depth === 0) {
                        try {
                            results.push(JSON.parse(text.slice(start, i + 1)));
                        } catch (_) {}

                        marker.lastIndex = i + 1;
                        break;
                    }
                }
            }
        }

        return results;
    }

    function extractRecordsFromHtml(html) {
        const records = [];

        if (typeof html !== 'string' || !html) return records;

        try {
            const scriptPattern = /<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi;
            let match;

            while ((match = scriptPattern.exec(html)) !== null) {
                const content = match[1] || '';

                if (!content.includes('channelRenderer') &&
                    !content.includes('gridChannelRenderer') &&
                    !content.includes('lockupViewModel')) {
                    continue;
                }

                for (const obj of extractJsonObjects(content)) {
                    records.push(...collectRecordsDeep(obj));
                }
            }
        } catch (e) {
            warn('HTML内JSON解析に失敗:', e);
        }

        return records;
    }

    // ============================================================
    // 登録リストの読み書き・索引
    // ============================================================
    function loadRecords() {
        const raw = safeGet(CONFIG.RECORDS_KEY, []);
        const list = Array.isArray(raw) ? raw : Object.values(raw || {});

        state.records.clear();

        for (const item of list) {
            if (!item || typeof item !== 'object') continue;

            const id = normalizeText(item.id);
            const handle = normalizeHandle(item.handle);
            const name = normalizeText(item.name);

            if (!id && !handle) continue;

            const key = id || `@${handle}`;

            state.records.set(key, {
                id,
                handle,
                name,
                updatedAt: Number(item.updatedAt) || 0
            });
        }

        cleanupDuplicateRecords();
        rebuildIndexes();

        state.authoritative = !!safeGet(CONFIG.SYNC_COMPLETE_KEY, false);
    }

    // 保存済みデータ内の重複レコードを統合する。
    // 1. チャンネルIDが一致
    // 2. ハンドルが一致し、片方だけIDを持つ
    // 3. 名前が一意で、ID付きレコードとハンドルのみレコードが対応
    function cleanupDuplicateRecords() {
        const idKeyByHandle = new Map();
        const idKeysByName = new Map();

        for (const [key, rec] of state.records) {
            if (rec.id && rec.handle) {
                idKeyByHandle.set(rec.handle, key);
            }

            if (rec.id && rec.name) {
                const nameKey = makeNameKey(rec.name);

                if (!idKeysByName.has(nameKey)) {
                    idKeysByName.set(nameKey, []);
                }

                idKeysByName.get(nameKey).push(key);
            }
        }

        for (const [key, rec] of Array.from(state.records)) {
            if (rec.id) continue;

            let mainKey = '';

            if (rec.handle && idKeyByHandle.has(rec.handle)) {
                mainKey = idKeyByHandle.get(rec.handle);
            }

            if (!mainKey && rec.name) {
                const candidates = idKeysByName.get(makeNameKey(rec.name)) || [];

                if (candidates.length === 1) {
                    mainKey = candidates[0];
                }
            }

            if (!mainKey || mainKey === key) continue;

            const main = state.records.get(mainKey);
            if (!main) continue;

            if (!main.handle && rec.handle) main.handle = rec.handle;
            if (!main.name && rec.name) main.name = rec.name;

            state.records.delete(key);
        }
    }

    function rebuildIndexes() {
        state.handleIndex.clear();
        state.nameIndex.clear();

        for (const rec of state.records.values()) {
            if (rec.handle) state.handleIndex.set(rec.handle, rec);

            if (rec.name) {
                const key = makeNameKey(rec.name);

                if (!state.nameIndex.has(key)) state.nameIndex.set(key, []);
                state.nameIndex.get(key).push(rec);
            }
        }

        state.lastRecordsSignature =
            `${state.records.size}:${Array.from(state.records.keys()).sort().join('|')}`;
    }

    function saveRecords() {
        const list = Array.from(state.records.values());

        GM_setValue(CONFIG.RECORDS_KEY, list);

        if (state.authoritative) {
            const names = Array.from(new Set(list.map(x => x.name).filter(Boolean)));
            GM_setValue(CONFIG.LEGACY_NAMES_KEY, names);
        }

        GM_setValue(CONFIG.KNOWN_COUNT_KEY, list.length);
        rebuildIndexes();
    }

    // ============================================================
    // 重複しないマージ処理
    // ============================================================
    function mergeRecords(items) {
        let changed = false;

        const handleToKey = new Map();
        const idKeysByName = new Map();

        for (const [key, rec] of state.records) {
            if (rec.handle) handleToKey.set(rec.handle, key);

            if (rec.id && rec.name) {
                const nameKey = makeNameKey(rec.name);

                if (!idKeysByName.has(nameKey)) {
                    idKeysByName.set(nameKey, []);
                }

                idKeysByName.get(nameKey).push(key);
            }
        }

        for (const item of items || []) {
            if (!item) continue;

            const id = normalizeText(item.id);
            const handle = normalizeHandle(item.handle);
            const name = normalizeText(item.name);

            if (!id && !handle) continue;

            let key = id || '';

            // ハンドルのみでも、同じハンドルのID付き既存レコードへ統合する
            if (!key && handle) {
                const existingKey = handleToKey.get(handle);

                if (existingKey && !existingKey.startsWith('@')) {
                    key = existingKey;
                }
            }

            // ハンドルが不明でも、一意な名前のID付き既存レコードへ統合する
            if (!key && name) {
                const candidates = idKeysByName.get(makeNameKey(name)) || [];

                if (candidates.length === 1) {
                    key = candidates[0];
                }
            }

            if (!key) key = `@${handle}`;

            const before = state.records.get(key) || {};

            const next = {
                id: id || before.id || '',
                handle: handle || before.handle || '',
                name: name || before.name || '',
                updatedAt: Date.now()
            };

            state.records.set(key, next);

            // 同じチャンネルが @handle キーにも残っていたら統合して削除
            if (next.id && next.handle) {
                const handleKey = `@${next.handle}`;
                const duplicate = state.records.get(handleKey);

                if (duplicate && handleKey !== key) {
                    if (!next.name && duplicate.name) next.name = duplicate.name;
                    state.records.delete(handleKey);
                    state.records.set(key, next);
                }

                handleToKey.set(next.handle, key);
            }

            if (!before ||
                before.id !== next.id ||
                before.handle !== next.handle ||
                before.name !== next.name) {
                changed = true;
            }
        }

        if (changed) {
            saveRecords();
            scheduleScan();
        }

        return changed;
    }

    function getLegacyNames() {
        const value = safeGet(CONFIG.LEGACY_NAMES_KEY, []);
        return Array.isArray(value)
            ? value.map(normalizeText).filter(Boolean)
            : [];
    }

    function resolveRecordForLink(link) {
        const href = link.getAttribute('href') || '';
        const id = channelIdFromUrl(href);
        const handle = handleFromUrl(href);

        // 【v6.17修正】IDやハンドルが一致しなくても、すぐに「未登録」と決めつけない。
        // 保存データ側にハンドル（またはID）が無いチャンネルは、下の名前照合で拾えるようにする。
        if (id && state.records.has(id)) return state.records.get(id);
        if (handle && state.handleIndex.has(handle)) return state.handleIndex.get(handle);

        const renderer = link.closest(
            'ytd-channel-renderer, ytd-grid-channel-renderer, ytd-rich-item-renderer, ' +
            'ytd-video-renderer, ytd-compact-video-renderer, ytd-reel-item-renderer'
        );

        if (renderer) {
            const rendererId = normalizeText(
                renderer.getAttribute('channel-id') || renderer.dataset.channelId
            );

            if (rendererId && state.records.has(rendererId)) {
                return state.records.get(rendererId);
            }

            const inner = renderer.querySelector('a[href*="/channel/"], a[href*="/@"]');

            if (inner && inner !== link) {
                const innerId = channelIdFromUrl(inner.getAttribute('href'));

                if (innerId && state.records.has(innerId)) {
                    return state.records.get(innerId);
                }

                const innerHandle = handleFromUrl(inner.getAttribute('href'));

                if (innerHandle && state.handleIndex.has(innerHandle)) {
                    return state.handleIndex.get(innerHandle);
                }
            }
        }

        const name = makeNameKey(getLinkDisplayName(link));

        if (name) {
            let matches = state.nameIndex.get(name) || [];

            // リンクにハンドルがあるのに保存側が別のハンドルを持っているなら別チャンネル。
            // （同名の未登録チャンネルを誤って緑にしないため、情報が欠けている側だけを名前で補う）
            if (handle) matches = matches.filter(x => !x.handle);
            if (id) matches = matches.filter(x => !x.id);

            if (matches.length === 1) return matches[0];

            const legacy = getLegacyNames().filter(x => makeNameKey(x) === name);

            if (legacy.length === 1 && matches.length === 0 && !id && !handle) {
                return { legacyName: legacy[0] };
            }
        }

        return null;
    }

    // ============================================================
    // 色表示
    // ============================================================
    function styleTargetForLink(link) {
        return link;
    }

    function applyStyle(element) {
        if (!element || !element.isConnected) return;

        if (!element.hasAttribute(CONFIG.STYLE_ATTR)) {
            element.dataset.nagomiYtOldBg = element.style.getPropertyValue('background-color');
            element.dataset.nagomiYtOldColor = element.style.getPropertyValue('color');
            element.dataset.nagomiYtOldRadius = element.style.getPropertyValue('border-radius');
            element.dataset.nagomiYtOldPadding = element.style.getPropertyValue('padding');
            element.dataset.nagomiYtOldWeight = element.style.getPropertyValue('font-weight');
        }

        element.style.setProperty('background-color', '#e6ffed', 'important');
        element.style.setProperty('border-radius', '4px', 'important');
        element.style.setProperty('padding', '2px 6px', 'important');
        element.style.setProperty('color', '#1b5e20', 'important');
        element.style.setProperty('font-weight', 'bold', 'important');
        element.setAttribute(CONFIG.STYLE_ATTR, '1');
        state.styled.add(element);
    }

    function restoreProperty(element, property, dataKey) {
        const old = element.dataset[dataKey];

        if (old) element.style.setProperty(property, old);
        else element.style.removeProperty(property);

        delete element.dataset[dataKey];
    }

    function removeStyle(element) {
        if (!element) return;

        restoreProperty(element, 'background-color', 'nagomiYtOldBg');
        restoreProperty(element, 'color', 'nagomiYtOldColor');
        restoreProperty(element, 'border-radius', 'nagomiYtOldRadius');
        restoreProperty(element, 'padding', 'nagomiYtOldPadding');
        restoreProperty(element, 'font-weight', 'nagomiYtOldWeight');

        element.removeAttribute(CONFIG.STYLE_ATTR);
        state.styled.delete(element);
    }

    function scheduleScan() {
        if (state.scanTimer) clearTimeout(state.scanTimer);
        state.scanTimer = setTimeout(scanPage, CONFIG.SCAN_DEBOUNCE_MS);
    }

    function scanPage() {
        state.scanTimer = null;

        if (isWatchPage()) {
            for (const element of Array.from(state.styled)) removeStyle(element);
            return;
        }

        if (!state.records.size && !getLegacyNames().length) return;

        const links = document.querySelectorAll(
            'a[href*="/channel/"], a[href*="/@"], a[href*="/c/"], a[href*="/user/"]'
        );

        const currentlyMatched = new Set();

        for (const link of links) {
            if (!link.isConnected) continue;
            if (!isDirectChannelLink(link)) continue;

            if (link.closest(
                'ytd-guide-renderer, #guide, #sections, ytd-mini-guide-renderer, ytd-searchbox, #masthead'
            )) continue;

            const record = resolveRecordForLink(link);

            if (!record) continue;

            const target = styleTargetForLink(link);
            if (!target) continue;

            currentlyMatched.add(target);

            if (!target.hasAttribute(CONFIG.STYLE_ATTR)) applyStyle(target);
        }

        for (const element of Array.from(state.styled)) {
            if (!element.isConnected || !currentlyMatched.has(element)) removeStyle(element);
        }
    }

    // ============================================================
    // 現在開いているチャンネルページの登録状態検出
    // ============================================================
    function getCurrentChannelInfo() {
        const id = channelIdFromUrl(location.href) ||
            normalizeText(document.querySelector('meta[itemprop="channelId"]')?.content) ||
            normalizeText(
                document.querySelector('meta[property="og:url"]')?.content &&
                channelIdFromUrl(document.querySelector('meta[property="og:url"]')?.content)
            );

        const handle = handleFromUrl(location.href);

        const nameNode = document.querySelector(
            'ytd-channel-name #text, #channel-header-container #text, ' +
            '#inner-header-container #text, yt-dynamic-text-view-model .yt-core-attributed-string'
        );

        const name = normalizeText(nameNode?.textContent) ||
            normalizeText(document.querySelector('meta[property="og:title"]')?.content)
                .replace(/\s*-\s*YouTube\s*$/, '');

        return { id, handle, name };
    }

    function findSubscribeState() {
        const buttons = document.querySelectorAll(
            'ytd-subscribe-button-renderer button, ' +
            'yt-subscribe-button-view-model button, ' +
            'button[aria-label]'
        );

        for (const button of buttons) {
            const text = normalizeText(button.textContent).toLocaleLowerCase();
            const aria = normalizeText(button.getAttribute('aria-label')).toLocaleLowerCase();
            const combined = `${text} ${aria}`;

            if (/登録済み|チャンネル登録済み|subscribed|unsubscribe/.test(combined)) {
                return true;
            }

            if (/チャンネル登録|登録する|subscribe/.test(combined) &&
                !/subscribed|unsubscribe/.test(combined)) {
                return false;
            }
        }

        return null;
    }

    function checkCurrentChannel() {
        if (!isChannelPage()) return;

        const info = getCurrentChannelInfo();
        const subscribed = findSubscribeState();

        if (subscribed === null) return;

        if (subscribed) {
            const existing = info.id
                ? state.records.get(info.id)
                : (info.handle ? state.handleIndex.get(info.handle) : null);

            if (!existing ||
                (info.name && existing.name !== info.name) ||
                (info.id && !existing.id)) {
                mergeRecords([info]);
                log('登録済み状態を検出して保存:', info);
            }
        } else {
            let key = info.id;

            if (!key && info.handle) {
                const rec = state.handleIndex.get(info.handle);

                if (rec) key = rec.id || `@${rec.handle}`;
            }

            if (key && state.records.has(key)) {
                state.records.delete(key);
                saveRecords();
                scheduleScan();
                log('登録解除状態を検出してリストから削除:', info);
            }
        }
    }

    function startChannelPageMonitor() {
        if (state.channelRetryTimer) clearInterval(state.channelRetryTimer);

        if (state.channelObserver) {
            state.channelObserver.disconnect();
            state.channelObserver = null;
        }

        if (!isChannelPage()) return;

        state.channelRetryCount = 0;

        state.channelRetryTimer = setInterval(() => {
            state.channelRetryCount++;
            checkCurrentChannel();

            if (state.channelRetryCount >= CONFIG.CHANNEL_PAGE_MAX_RETRIES) {
                clearInterval(state.channelRetryTimer);
                state.channelRetryTimer = null;
            }
        }, CONFIG.CHANNEL_PAGE_RETRY_MS);

        const root = document.querySelector('#page-manager') || document.body;

        state.channelObserver = new MutationObserver(() => checkCurrentChannel());
        state.channelObserver.observe(root, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['aria-label']
        });

        checkCurrentChannel();
    }

    // ============================================================
    // 登録チャンネル同期
    // ============================================================
    async function fetchInitialRecords() {
        try {
            const response = await fetch('/feed/channels', {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Accept': 'text/html,application/xhtml+xml,application/xml'
                }
            });

            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const html = await response.text();
            const records = extractRecordsFromHtml(html);

            if (records.length) {
                mergeRecords(records);
                log('第1段階: マージ後の保存チャンネル数:', state.records.size, '件');
            } else {
                warn('第1段階: チャンネル情報を抽出できませんでした。既存データは保持します。');
            }

            return { count: records.length, html };
        } catch (e) {
            warn('第1段階の取得に失敗:', e);
            return { count: 0, html: '' };
        }
    }

    // ============================================================
    // 【v6.12】InnerTube API によるページ単位の全件取得
    // 画面スクロールに頼らず、「続きのトークン」をたどって取得する。
    // トークンが無くなった時点が確実な末尾なので、完了判定が正確になる。
    // ============================================================
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

    // text[startIndex] が '{' であることを前提に、対応する '}' までの文字列を返す（文字列内の括弧は無視）
    function extractBalancedObject(text, startIndex) {
        let depth = 0;
        let inString = false;
        let escaped = false;

        for (let i = startIndex; i < text.length; i++) {
            const ch = text[i];

            if (inString) {
                if (escaped) escaped = false;
                else if (ch === '\\') escaped = true;
                else if (ch === '"') inString = false;
                continue;
            }

            if (ch === '"') inString = true;
            else if (ch === '{') depth++;
            else if (ch === '}') {
                depth--;

                if (depth === 0) return text.slice(startIndex, i + 1);
            }
        }

        return '';
    }

    // markerRegex は「{」で終わるパターンを渡す。見つかった位置のJSONオブジェクトを返す。
    function parseJsonAfterMarker(text, markerRegex) {
        const match = markerRegex.exec(text);

        if (!match) return null;

        const start = match.index + match[0].length - 1;
        const json = extractBalancedObject(text, start);

        if (!json) return null;

        try {
            return JSON.parse(json);
        } catch (_) {
            return null;
        }
    }

    function extractInnertubeInit(html) {
        const apiKeyMatch = /"INNERTUBE_API_KEY"\s*:\s*"([^"]+)"/.exec(html);

        return {
            apiKey: apiKeyMatch ? apiKeyMatch[1] : '',
            context: parseJsonAfterMarker(html, /"INNERTUBE_CONTEXT"\s*:\s*\{/),
            initialData: parseJsonAfterMarker(html, /ytInitialData["']?\]?\s*=\s*\{/)
        };
    }

    // continuationItemRenderer の中から、続きのトークン(continuationCommand.token)を探す。
    // 新しい形式では commandExecutorCommand の中に入れ子になっていることがあるため、深く探索する。
    function tokensInside(obj) {
        const found = [];
        const visited = new Set();
        const stack = [obj];

        while (stack.length) {
            const value = stack.pop();

            if (!value || typeof value !== 'object' || visited.has(value)) continue;
            visited.add(value);

            const command = value.continuationCommand;

            if (command && typeof command.token === 'string' && command.token) {
                found.push(command.token);
            }

            if (Array.isArray(value)) {
                for (const child of value) stack.push(child);
            } else {
                for (const child of Object.values(value)) {
                    if (child && typeof child === 'object') stack.push(child);
                }
            }
        }

        return found;
    }

    // 続きのトークンを探す。
    // 本命: continuationItemRenderer 内のトークン（新旧形式）。
    // 本命が1つも見つからない場合は、データ内のあらゆる continuationCommand.token を対象にする（形式が違っていた場合の保険）。
    function collectContinuationTokens(root) {
        const main = new Set();
        const all = new Set();
        const visited = new Set();
        const stack = [root];

        while (stack.length) {
            const value = stack.pop();

            if (!value || typeof value !== 'object' || visited.has(value)) continue;
            visited.add(value);

            // 現行形式: continuationItemRenderer
            if (value.continuationItemRenderer && typeof value.continuationItemRenderer === 'object') {
                for (const token of tokensInside(value.continuationItemRenderer)) {
                    main.add(token);
                    all.add(token);
                }
            }

            // 形式を問わず、continuationCommand.token は全て保険として控えておく
            const command = value.continuationCommand;

            if (command && typeof command.token === 'string' && command.token) {
                all.add(command.token);
            }

            // 旧形式: nextContinuationData / reloadContinuationData
            for (const key of ['nextContinuationData', 'reloadContinuationData']) {
                const data = value[key];

                if (data && typeof data.continuation === 'string' && data.continuation) {
                    main.add(data.continuation);
                    all.add(data.continuation);
                }
            }

            if (Array.isArray(value)) {
                for (const child of value) stack.push(child);
            } else {
                for (const child of Object.values(value)) {
                    if (child && typeof child === 'object') stack.push(child);
                }
            }
        }

        return Array.from(main.size ? main : all);
    }

    // キー名が pattern に一致する場所のパスを返す（診断用）
    function findKeyPaths(root, pattern, limit = 30) {
        const results = [];
        const visited = new Set();
        const stack = [{ value: root, path: '$' }];

        while (stack.length && results.length < limit) {
            const { value, path } = stack.pop();

            if (!value || typeof value !== 'object' || visited.has(value)) continue;
            visited.add(value);

            if (Array.isArray(value)) {
                value.forEach((child, index) => {
                    if (child && typeof child === 'object') {
                        stack.push({ value: child, path: `${path}[${index}]` });
                    }
                });
            } else {
                for (const [key, child] of Object.entries(value)) {
                    if (pattern.test(key)) results.push(`${path}.${key}`);

                    if (child && typeof child === 'object') {
                        stack.push({ value: child, path: `${path}.${key}` });
                    }
                }
            }
        }

        return results;
    }

    function getCookieValue(name) {
        const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));

        if (!match) return '';

        try {
            return decodeURIComponent(match[1]);
        } catch (_) {
            return match[1];
        }
    }

    async function sha1Hex(text) {
        const buffer = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));

        return Array.from(new Uint8Array(buffer))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }

    // YouTubeのログイン済みリクエストに付く認証ヘッダーを作る
    async function buildAuthorizationHeader() {
        const sapisid = getCookieValue('SAPISID') || getCookieValue('__Secure-3PAPISID');

        if (!sapisid) return '';

        const timestamp = Math.floor(Date.now() / 1000);
        const hash = await sha1Hex(`${timestamp} ${sapisid} ${location.origin}`);

        return `SAPISIDHASH ${timestamp}_${hash}`;
    }

    async function requestBrowseContinuation(init, token) {
        const client = (init.context && init.context.client) || {};

        const headers = {
            'Content-Type': 'application/json',
            'X-Goog-AuthUser': '0',
            'X-Origin': location.origin,
            'X-Youtube-Client-Name': '1'
        };

        if (client.clientVersion) headers['X-Youtube-Client-Version'] = client.clientVersion;

        const auth = await buildAuthorizationHeader();

        if (auth) headers['Authorization'] = auth;

        const response = await fetch(
            `/youtubei/v1/browse?key=${encodeURIComponent(init.apiKey)}&prettyPrint=false`,
            {
                method: 'POST',
                credentials: 'include',
                headers,
                body: JSON.stringify({ context: init.context, continuation: token })
            }
        );

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        return await response.json();
    }

    // 戻り値: { ok: true, completed: true, certain: true, count, reason, records } または { ok: false, reason }
    async function syncByApi(html) {
        const init = extractInnertubeInit(html);

        if (!init.apiKey || !init.context || !init.initialData) {
            return { ok: false, reason: 'APIの初期情報を取得できませんでした' };
        }

        const seen = new Map();

        const addAll = items => {
            for (const item of items || []) {
                if (!item) continue;

                const id = normalizeText(item.id);
                const handle = normalizeHandle(item.handle);

                if (!id && !handle) continue;

                const key = id || `@${handle}`;
                const old = seen.get(key) || {};

                seen.set(key, {
                    id: id || old.id || '',
                    handle: handle || old.handle || '',
                    name: normalizeText(item.name) || old.name || '',
                    updatedAt: Date.now()
                });
            }
        };

        addAll(collectRecordsDeep(init.initialData));

        const queue = collectContinuationTokens(init.initialData);

        if (!queue.length) {
            const continuationPaths = findKeyPaths(init.initialData, /continuation/i, 30);

            log('API診断: 続きのトークンなし', {
                initialRecords: seen.size,
                estimate: state.syncTotalEstimate,
                continuationKeyCount: continuationPaths.length,
                continuationKeys: continuationPaths.map(x => x.slice(-110))
            });

            // 初期データに「continuation」に関する項目が一切無い場合は、
            // 続きのページが存在しない = 初期データに全件が含まれていると判断する。
            const looksComplete =
                continuationPaths.length === 0 &&
                seen.size > 0 &&
                (state.syncTotalEstimate <= 0 || seen.size >= state.syncTotalEstimate * 0.5);

            if (looksComplete) {
                mergeRecords(Array.from(seen.values()));
                log(`初期データに全件が含まれていました: 一意チャンネル ${seen.size} 件`);

                return {
                    ok: true,
                    completed: true,
                    certain: true,
                    count: seen.size,
                    reason: '初期データに全件が含まれていました',
                    records: Array.from(seen.values())
                };
            }

            return { ok: false, reason: '続きのトークンが見つかりませんでした' };
        }

        const usedTokens = new Set();
        let pages = 0;

        while (queue.length) {
            const token = queue.shift();

            if (usedTokens.has(token)) continue;
            usedTokens.add(token);

            pages++;

            if (pages > 300) {
                return { ok: false, reason: 'ページ数が多すぎるため中止しました' };
            }

            let data;

            try {
                data = await requestBrowseContinuation(init, token);
            } catch (e) {
                // 途中までの取得分は保存しておく
                mergeRecords(Array.from(seen.values()));
                return { ok: false, reason: `API取得エラー（${e && e.message ? e.message : e}）` };
            }

            addAll(collectRecordsDeep(data));

            for (const next of collectContinuationTokens(data)) {
                if (!usedTokens.has(next)) queue.push(next);
            }

            mergeRecords(Array.from(seen.values()));

            showProgress(seen.size, state.syncTotalEstimate, '登録チャンネルを取得中…（高速取得）');
            log(`API取得: ${pages} ページ目まで完了 / 一意チャンネル ${seen.size} 件 / 残りトークン ${queue.length}`);

            await sleep(150);
        }

        // 続きのトークンが無くなった = 確実な末尾
        if (pages === 0 || seen.size === 0) {
            return { ok: false, reason: 'APIから取得できた件数が0件でした' };
        }

        return {
            ok: true,
            completed: true,
            certain: true,
            count: seen.size,
            reason: '全ページ取得',
            records: Array.from(seen.values())
        };
    }

    function syncByIframe() {
        return new Promise(resolve => {
            const iframe = document.createElement('iframe');

            iframe.style.cssText =
                'position:fixed;left:0;top:0;width:1280px;height:900px;border:0;' +
                'opacity:0;pointer-events:none;z-index:-1;';
            iframe.setAttribute('aria-hidden', 'true');
            iframe.tabIndex = -1;
            iframe.src = 'https://www.youtube.com/feed/channels';
            document.body.appendChild(iframe);

            const startedAt = Date.now();
            let busy = false;
            let ticks = 0;
            let loaded = false;
            let needsMerge = false;

            // 新しい一意チャンネルが増えない状態が続いた場合の中断用
            let stallTicks = 0;
            let lastProgressCount = 0;

            // チャンネルIDが分かっているレコード
            const seenById = new Map();

            // ハンドルで管理するレコード。
            // チャンネルIDが判明したら、同じオブジェクトが seenById 側へ移る。
            const seenByHandle = new Map();

            // 同名チャンネルが1件だけのときに限り、名前でも統合できるようにする
            const seenByName = new Map();

            const nameIndexAdd = rec => {
                if (!rec.name) return;

                const key = makeNameKey(rec.name);

                if (!seenByName.has(key)) seenByName.set(key, []);

                const arr = seenByName.get(key);

                if (!arr.includes(rec)) arr.push(rec);
            };

            const nameIndexRemove = rec => {
                if (!rec.name) return;

                const key = makeNameKey(rec.name);
                const arr = seenByName.get(key);

                if (!arr) return;

                const index = arr.indexOf(rec);

                if (index !== -1) arr.splice(index, 1);

                if (!arr.length) seenByName.delete(key);
            };

            const addOne = item => {
                if (!item) return;

                const id = normalizeText(item.id);
                const handle = normalizeHandle(item.handle);
                const name = normalizeText(item.name);

                if (!id && !handle) return;

                // チャンネルIDが分かっている場合は、必ずIDキーで管理する
                if (id) {
                    let rec = seenById.get(id);

                    if (!rec) {
                        rec = {
                            id,
                            handle: '',
                            name: '',
                            updatedAt: Date.now()
                        };

                        seenById.set(id, rec);
                    }

                    if (handle) {
                        const old = seenByHandle.get(handle);

                        // 以前はハンドルのみで保持していた場合は、ID付きレコードへ統合
                        if (old && old !== rec && !old.id) {
                            rec.name = rec.name || old.name;
                            nameIndexRemove(old);
                            seenByHandle.delete(handle);
                        }

                        rec.handle = rec.handle || handle;
                        seenByHandle.set(handle, rec);
                    }

                    if (!rec.name && name) {
                        rec.name = name;
                        nameIndexAdd(rec);
                    }

                    needsMerge = true;
                    return;
                }

                // ハンドルのみのデータ
                let rec = seenByHandle.get(handle);

                // すでに同じハンドルのID付きレコードがあるなら、そこへ統合
                if (rec && rec.id) {
                    if (!rec.name && name) {
                        rec.name = name;
                        nameIndexAdd(rec);
                    }

                    return;
                }

                if (!rec) {
                    rec = {
                        id: '',
                        handle,
                        name: '',
                        updatedAt: Date.now()
                    };

                    seenByHandle.set(handle, rec);
                }

                if (!rec.name && name) {
                    rec.name = name;
                    nameIndexAdd(rec);
                }

                // 同名のID付きレコードが一意に存在する場合だけ統合する。
                // 同名チャンネルが複数ある場合は誤統合を避けるため触らない。
                if (rec.name) {
                    const candidates =
                        (seenByName.get(makeNameKey(rec.name)) || [])
                            .filter(x => x.id);

                    if (candidates.length === 1) {
                        const main = candidates[0];

                        main.handle = main.handle || rec.handle;
                        main.name = main.name || rec.name;

                        nameIndexRemove(rec);
                        seenByHandle.delete(rec.handle);
                        seenByHandle.set(rec.handle, main);
                    }
                }

                needsMerge = true;
            };

            const getUniqueCount = () => {
                let count = seenById.size;

                for (const rec of seenByHandle.values()) {
                    if (!rec.id) count++;
                }

                return count;
            };

            const getFinalRecords = () => {
                const result = Array.from(seenById.values());

                for (const rec of seenByHandle.values()) {
                    if (!rec.id) result.push(rec);
                }

                return result;
            };

            const mergeIfChanged = source => {
                if (!needsMerge) return;

                const before = state.records.size;
                mergeRecords(getFinalRecords());

                const added = Math.max(0, state.records.size - before);

                if (added) {
                    log(`${source}: 新規 ${added} 件 / 今回確認 ${getUniqueCount()} 件`);
                }

                needsMerge = false;
            };

            const readDocument = doc => {
                if (!doc || !doc.body) return 0;

                const items = [];

                const nodes = doc.querySelectorAll(
                    'ytd-channel-renderer, ytd-grid-channel-renderer, yt-lockup-view-model'
                );

                for (const node of nodes) {
                    const rec = extractChannelFromRenderer(node);

                    if (rec) items.push(rec);
                }

                const mainRoot = doc.querySelector('ytd-browse');

                if (mainRoot) {
                    for (const a of mainRoot.querySelectorAll('a[href]')) {
                        if (!isDirectChannelLink(a)) continue;

                        const href = a.getAttribute('href') || '';
                        const id = channelIdFromUrl(href);
                        const handle = handleFromUrl(href);

                        if (id || handle) {
                            items.push({
                                id,
                                handle,
                                name: '',
                                updatedAt: Date.now()
                            });
                        }
                    }
                }

                for (const item of items) addOne(item);

                mergeIfChanged('一覧読み取り');

                return nodes.length;
            };

            const timer = setInterval(() => {
                if (busy) return;
                busy = true;

                try {
                    ticks++;

                    if (Date.now() - startedAt > CONFIG.FEED_TIMEOUT_MS) {
                        finish(false, '時間切れ');
                        return;
                    }

                    const doc = iframe.contentDocument;
                    const win = iframe.contentWindow;

                    if (!doc || !doc.body || !win) return;

                    if (!loaded && (doc.readyState === 'interactive' || doc.readyState === 'complete')) {
                        loaded = true;
                        log('登録チャンネル一覧ページを読み込みました。');

                        try {
                            const scripts = Array.from(doc.scripts || []);

                            for (const script of scripts) {
                                const content = script.textContent || '';

                                if (!content.includes('channelRenderer') &&
                                    !content.includes('gridChannelRenderer')) {
                                    continue;
                                }

                                const parsed = [];

                                for (const obj of extractJsonObjects(content)) {
                                    const direct = recordFromRenderer(obj);

                                    if (direct) parsed.push(direct);

                                    parsed.push(...collectRecordsDeep(obj));
                                }

                                for (const item of parsed) addOne(item);

                                mergeIfChanged('初期データ解析');
                            }
                        } catch (e) {
                            warn('初期JSON解析中のエラー:', e);
                        }

                        try {
                            if (win.ytInitialData) {
                                const parsed = collectRecordsDeep(win.ytInitialData);

                                for (const item of parsed) addOne(item);

                                mergeIfChanged('ytInitialData解析');
                            }
                        } catch (_) {}
                    }

                    const nodeCount = readDocument(doc);

                    const scrollRoot =
                        doc.scrollingElement || doc.documentElement || doc.body;

                    const height = Math.max(
                        scrollRoot.scrollHeight || 0,
                        doc.body.scrollHeight || 0
                    );

                    const viewport = Math.max(win.innerHeight || 0, 600);
                    const currentY = win.scrollY || scrollRoot.scrollTop || 0;
                    const atBottom = currentY + viewport >= height - 80;
                    const uniqueCount = getUniqueCount();

                    // 「続きを読み込む要素」が残っているか（残っていれば、まだ末尾ではない）
                    const hasContinuation = !!doc.querySelector('ytd-continuation-item-renderer');
                    const pageHidden = document.hidden;

                    // 新規取得が止まっている時間を数える。
                    // タブが非表示の間はYouTubeの読み込みが止まるため、数えない。
                    if (uniqueCount > lastProgressCount) {
                        stallTicks = 0;
                        lastProgressCount = uniqueCount;
                    } else if (!pageHidden) {
                        stallTicks++;
                    }

                    // 完了判定1: 最下部で、続きの読み込み要素が無く、新規取得が止まっている → 末尾に到達
                    if (ticks >= 8 && uniqueCount > 0 && atBottom && !hasContinuation &&
                        stallTicks >= CONFIG.END_CONFIRM_TICKS) {
                        log(`一覧の末尾に到達: 表示中 ${nodeCount} 件 / 一意チャンネル ${uniqueCount} 件`);
                        finish(true, '一覧の末尾に到達');
                        return;
                    }

                    // 完了判定2 / 中断: 長時間新規取得がない
                    if (ticks >= 8 && stallTicks >= CONFIG.STALL_TICKS) {
                        if (uniqueCount > 0) {
                            // 続きの読み込み要素が残っていても、長時間まったく増えない場合は、
                            // これ以上読み込めない（末尾）と判断して完了扱いにする。
                            log(`追加読み込みが停止したため、末尾と判断します。表示中 ${nodeCount} 件 / 一意 ${uniqueCount} 件 / 続き要素 ${hasContinuation ? 'あり' : 'なし'}`);
                            finish(true, '末尾と判断（追加読み込みが停止）');
                        } else {
                            log(`新規チャンネルを検出できません。同期を中断します。表示中 ${nodeCount} 件 / 一意 ${uniqueCount} 件`);
                            log('診断情報:', {
                                hasContinuation,
                                atBottom,
                                scrollY: Math.round(currentY),
                                height,
                                viewport,
                                pageHidden,
                                estimate: state.syncTotalEstimate,
                                continuationElement: (doc.querySelector('ytd-continuation-item-renderer')?.outerHTML || '').slice(0, 300)
                            });
                            finish(false, '追加取得なし');
                        }

                        return;
                    }

                    let progressLabel = '登録チャンネルを取得中…';

                    if (pageHidden) progressLabel = '待機中（このタブを表示してください）';
                    else if (stallTicks >= 3) progressLabel = '追加読み込みを待っています…';

                    showProgress(uniqueCount, state.syncTotalEstimate, progressLabel);

                    if (!atBottom) {
                        win.scrollBy(0, Math.max(500, Math.floor(viewport * 0.75)));
                    } else if (stallTicks > 0 && stallTicks % 3 === 0) {
                        // 最下部で読み込みが止まっている場合は、少し上へ戻してから再度下へ送り、読み込みを促す
                        win.scrollBy(0, -800);
                    } else {
                        win.scrollBy(0, 400);
                    }

                    if (ticks % 5 === 0) {
                        log(`同期中: 表示中 ${nodeCount} 件 / 一意チャンネル ${uniqueCount} 件`);
                    }
                } catch (e) {
                    warn('iframe同期中のエラー:', e);
                    finish(false, '読み取りエラー');
                } finally {
                    busy = false;
                }
            }, 1200);

            function finish(completed, reason) {
                clearInterval(timer);

                if (iframe.parentNode) iframe.parentNode.removeChild(iframe);

                const finalRecords = getFinalRecords();

                mergeRecords(finalRecords);

                if (completed) {
                    log(`同期完了: 一意チャンネル ${finalRecords.length} 件。終了理由: ${reason}`);
                } else {
                    warn(`同期未完了: ${reason}。既存リストは保持します。今回確認できた ${finalRecords.length} 件は追加保存済みです。`);
                }

                resolve({
                    completed,
                    count: finalRecords.length,
                    reason,
                    certain: completed && reason === '一覧の末尾に到達',
                    records: finalRecords
                });
            }
        });
    }

    // 同期が完了したとき、保存データを今回取得できた一覧に合わせて整理する。
    // 登録解除したチャンネルや、古い版で保存された重複データが残り続けないようにする。
    function pruneRecordsToSynced(finalRecords) {
        try {
            if (!Array.isArray(finalRecords) || !finalRecords.length) return;

            const before = state.records.size;

            if (finalRecords.length < before * CONFIG.PRUNE_GUARD_RATIO) {
                warn(`今回の取得件数(${finalRecords.length})が保存済み(${before})より大幅に少ないため、不要データの整理は行いません。`);
                return;
            }

            const next = new Map();

            for (const rec of finalRecords) {
                const id = normalizeText(rec.id);
                const handle = normalizeHandle(rec.handle);

                if (!id && !handle) continue;

                const key = id || `@${handle}`;
                const old = state.records.get(key) || {};

                next.set(key, {
                    id,
                    handle: handle || old.handle || '',
                    name: normalizeText(rec.name) || old.name || '',
                    updatedAt: Date.now()
                });
            }

            state.records.clear();

            for (const [key, value] of next) state.records.set(key, value);

            if (before !== state.records.size) {
                log(`整理: 保存件数 ${before} → ${state.records.size}（登録解除済み・重複分を除去）`);
            }
        } catch (e) {
            warn('保存データの整理に失敗:', e);
        }
    }

    async function masterSync(force = false) {
        if (state.syncing) {
            warn('同期は既に実行中です。');

            if (force) {
                showToast('すでに同期中です。しばらくお待ちください。', 3000);
            }

            return;
        }

        state.syncing = true;
        state.notify = true;

        try {
            const lastSync = Number(safeGet(CONFIG.LAST_SYNC_KEY, 0)) || 0;
            const knownTotal = Number(safeGet(CONFIG.KNOWN_COUNT_KEY, 0)) || 0;
            const wasComplete = !!safeGet(CONFIG.SYNC_COMPLETE_KEY, false);

            log('登録チャンネル同期を開始します。');

            state.syncTotalEstimate = knownTotal;

            showProgress(0, knownTotal, '登録チャンネルを取得中…');

            const previousAuthoritative = state.authoritative;
            state.authoritative = false;

            const initial = await fetchInitialRecords();

            state.authoritative = previousAuthoritative;

            if (!force &&
                wasComplete &&
                knownTotal > 0 &&
                state.records.size >= knownTotal &&
                Date.now() - lastSync < CONFIG.SYNC_INTERVAL_MS) {
                log('前回の同期が有効なため、全件再取得を省略しました。');
                showProgress(
                    state.records.size,
                    state.records.size,
                    '前回の同期が有効です',
                    { done: true, hideAfter: 3000 }
                );
                return;
            }

            state.authoritative = false;
            GM_setValue(CONFIG.SYNC_COMPLETE_KEY, false);

            // まずAPI方式（確実な末尾判定）を試し、使えない場合のみ従来のスクロール方式に切り替える
            let result = null;

            if (initial && initial.html) {
                try {
                    const api = await syncByApi(initial.html);

                    if (api.ok) {
                        result = api;
                    } else {
                        warn('API方式を使えないため、画面読み込み方式に切り替えます:', api.reason);
                    }
                } catch (e) {
                    warn('API方式でエラーが発生したため、画面読み込み方式に切り替えます:', e);
                }
            }

            if (!result) result = await syncByIframe();

            if (result.completed && result.count > 0) {
                GM_setValue(CONFIG.LAST_SYNC_KEY, Date.now());
                GM_setValue(CONFIG.SYNC_COMPLETE_KEY, true);
                state.authoritative = true;
                // 末尾まで確実に取得できた場合だけ、登録解除済み・重複データを整理する
                if (result.certain) pruneRecordsToSynced(result.records);
                saveRecords();

                // 末尾を確実に確認できた場合は整理後の保存件数、そうでなければ今回の取得件数を次回の目安にする
                GM_setValue(CONFIG.KNOWN_COUNT_KEY, result.certain ? state.records.size : result.count);

                showProgress(
                    result.count,
                    result.count,
                    result.certain ? '同期完了' : '同期完了（末尾の確認はできませんでした）',
                    { done: true, hideAfter: 6000 }
                );
            } else {
                GM_setValue(CONFIG.SYNC_COMPLETE_KEY, false);
                warn('全件取得を確認できませんでした。取得済みの情報は保持しています。');

                showProgress(
                    result.count,
                    state.syncTotalEstimate,
                    `未完了（${result.reason}）`,
                    { error: true, hideAfter: 15000 }
                );
            }
        } finally {
            state.syncing = false;
            state.notify = false;
            scheduleScan();
        }
    }

    function periodicSyncCheck() {
        const last = Number(safeGet(CONFIG.LAST_SYNC_KEY, 0)) || 0;

        if (!state.syncing && Date.now() - last >= CONFIG.SYNC_INTERVAL_MS) {
            masterSync(false);
        }
    }

    // ============================================================
    // メニュー・互換関数
    // ============================================================
    window.showList = function () {
        const list = Array.from(state.records.values())
            .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

        console.group(`[YouTube登録チャンネル] ${list.length}件`);

        list.forEach((item, index) => {
            console.log(
                `${index + 1}. ${item.name || '(名前不明)'} | ${item.id || ''} | ` +
                `${item.handle ? '@' + item.handle : ''}`
            );
        });

        console.groupEnd();

        return `合計 ${list.length} 件`;
    };

    window.resetList = async function () {
        if (state.syncing) return '同期中のため実行できません';

        if (!confirm('保存されている登録チャンネル情報をリセットして再取得しますか？')) {
            return 'キャンセルしました';
        }

        state.records.clear();
        saveRecords();

        GM_setValue(CONFIG.LAST_SYNC_KEY, 0);
        GM_setValue(CONFIG.KNOWN_COUNT_KEY, 0);
        GM_setValue(CONFIG.SYNC_COMPLETE_KEY, false);

        scheduleScan();
        await masterSync(true);

        return 'リセットおよび再同期処理が終了しました';
    };

    if (typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('🔄 今すぐ同期実行', () => masterSync(true));

        GM_registerMenuCommand('📋 登録チャンネル一覧を表示', () => {
            const count = state.records.size;

            window.showList();
            alert(`保存されている登録チャンネル数: ${count} 件\n詳細はコンソール（F12）を確認してください。`);
        });

        GM_registerMenuCommand('🗑️ 登録リストをリセット＆再同期', () => window.resetList());
    }

    // ============================================================
    // ページ遷移・DOM監視
    // ============================================================
    function onPageChanged() {
        if (location.href === state.lastUrl) return;

        state.lastUrl = location.href;

        for (const element of Array.from(state.styled)) removeStyle(element);

        scheduleScan();
        startChannelPageMonitor();
    }

    function startMainObserver() {
        if (state.observer) state.observer.disconnect();

        state.observer = new MutationObserver(() => {
            scheduleScan();

            if (isChannelPage()) checkCurrentChannel();
        });

        state.observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

    function start() {
        if (state.started) return;
        state.started = true;

        loadRecords();
        log('起動しました。保存済みチャンネル:', state.records.size, '件');

        window.addEventListener('yt-navigate-finish', onPageChanged);
        window.addEventListener('popstate', onPageChanged);

        startMainObserver();
        startChannelPageMonitor();
        scheduleScan();
        setInterval(periodicSyncCheck, CONFIG.PERIODIC_CHECK_MS);

        // 起動直後の自動同期は行わない。
        // 自動同期は、前回同期から SYNC_INTERVAL_MS 以上経過した後の
        // periodicSyncCheck でのみ実行される。
    }

    if (typeof GM_addValueChangeListener === 'function') {
        GM_addValueChangeListener(CONFIG.RECORDS_KEY, (_name, _oldValue, newValue, remote) => {
            if (!remote) return;

            loadRecords();
            scheduleScan();
            log('別タブから登録リストが更新されました。');
        });

        GM_addValueChangeListener(CONFIG.LEGACY_NAMES_KEY, (_name, _oldValue, _newValue, remote) => {
            if (remote) scheduleScan();
        });
    }

    start();

    // ============================================================
    // アップデート通知機能
    // ============================================================

    // 通知の表示を試す最大回数
    const MAX_ATTEMPTS = 5;

    // ============================================================
    // 状態
    // ============================================================
    let noticeHost = null;            // 現在表示中の通知（独自タグ）
    let menuCommandRegistered = false;
    let latestVersionCache = null;
    let dismissed = false;            // ユーザーがクリックして閉じたか
    let retryTimer = null;            // 表示確認・再試行用タイマー
    let hideTimer = null;             // 自動消去用タイマー

    // ============================================================
    // バージョン比較
    // ============================================================
    const parseVersion = str => {
        const parts = String(str).trim().split('.');

        const nums = parts.map(p => {
            return /^\d+$/.test(p) ? parseInt(p, 10) : NaN;
        });

        if (nums.length === 0 || nums.some(n => Number.isNaN(n))) {
            return null;
        }

        return nums;
    };

    const compareVersions = (a, b) => {
        const va = parseVersion(a);
        const vb = parseVersion(b);

        if (!va || !vb) return 0;

        const length = Math.max(va.length, vb.length);

        for (let i = 0; i < length; i++) {
            const na = va[i] ?? 0;
            const nb = vb[i] ?? 0;

            if (na > nb) return 1;
            if (na < nb) return -1;
        }

        return 0;
    };

    // ============================================================
    // 更新ページを開く
    // ============================================================
    const triggerUpdate = url => {
        try {
            if (url) {
                window.open(url, '_blank');
            }
        } catch (e) {
            console.error('[UpdateCheck] 更新処理エラー:', e);
        }
    };

    // ============================================================
    // タイマーをすべて破棄する
    // （新しい表示要求が来たとき、前回のタイマーが新しい通知を消さないようにする）
    // ============================================================
    const clearTimers = () => {
        if (retryTimer) {
            clearTimeout(retryTimer);
            retryTimer = null;
        }

        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
    };

    // ============================================================
    // 通知を消す（タイマーは触らない）
    // ============================================================
    const hideNotice = () => {
        if (noticeHost) {
            noticeHost.remove();
            noticeHost = null;
        }
    };

    // ============================================================
    // 通知のhostを作る（毎回新規）
    //   ・divではなく独自タグを使う（広告ブロックの汎用ルールに当たりにくくする）
    //   ・位置や表示の指定は CSSOM の !important と Shadow DOM の :host !important の両方で行う
    //     （CSPでstyleタグが効かない場合でもCSSOM側で効く）
    // ============================================================
    const createNoticeHost = latestVersion => {
        const host = document.createElement('nagomi-update-notice');

        // CSSOMでの指定（CSPの影響を受けない）
        const hostStyles = {
            'position': 'fixed',
            'right': '16px',
            'bottom': '16px',
            'z-index': '2147483647',
            'display': 'block',
            'visibility': 'visible',
            'opacity': '1',
            'transform': 'none',
            'margin': '0',
            'padding': '0',
            'border': '0',
            'background': 'none',
            'max-width': '360px',
            'pointer-events': 'none'
        };

        Object.keys(hostStyles).forEach(key => {
            host.style.setProperty(key, hostStyles[key], 'important');
        });

        let root = null;

        try {
            root = host.attachShadow({ mode: 'open' });
        } catch (e) {
            root = null;
        }

        // Shadow DOM内の :host 指定（内側のimportantは外側のimportantにも勝つ）
        if (root) {
            try {
                const style = document.createElement('style');
                style.textContent =
                    ':host{' +
                    'position:fixed !important;' +
                    'right:16px !important;' +
                    'bottom:16px !important;' +
                    'z-index:2147483647 !important;' +
                    'display:block !important;' +
                    'visibility:visible !important;' +
                    'opacity:1 !important;' +
                    'transform:none !important;' +
                    'pointer-events:none !important;' +
                    '}';
                root.appendChild(style);
            } catch (e) {
                console.warn('[UpdateCheck] style追加に失敗:', e);
            }
        }

        const notice = document.createElement('div');

        notice.style.cssText = [
            'pointer-events:auto',
            'background:#5865f2',
            'color:#fff',
            'padding:12px 16px',
            'border-radius:8px',
            'box-shadow:0 4px 12px rgba(0,0,0,0.3)',
            'font-size:14px',
            'cursor:pointer',
            'user-select:none',
            'font-family:Arial, sans-serif',
            'box-sizing:border-box'
        ].join(';');

        const message = document.createElement('div');
        message.textContent =
            `新しいバージョン (v${latestVersion}) が利用可能です！`;

        const action = document.createElement('div');
        action.style.cssText =
            'font-size:12px; text-decoration:underline;';
        action.textContent = 'クリックして更新';

        notice.appendChild(message);
        notice.appendChild(action);

        notice.addEventListener('click', () => {
            dismissed = true;
            clearTimers();
            hideNotice();
            triggerUpdate(UPDATE_CHECK_URL);
        });

        (root || host).appendChild(notice);

        return host;
    };

    // ============================================================
    // hostをページに追加する
    // （試行回数が偶数ならbody、奇数ならdocumentElementに追加して追加先を切り替える）
    // ============================================================
    const appendHost = (host, attempt) => {
        const target = (attempt % 2 === 0)
            ? (document.body || document.documentElement)
            : (document.documentElement || document.body);

        if (!target) return false;

        try {
            target.appendChild(host);
            return true;
        } catch (e) {
            console.error('[UpdateCheck] host追加に失敗:', e);
            return false;
        }
    };

    // ============================================================
    // 隠れているかを判定する（隠れていれば理由の情報を返す / 見えていれば null）
    // ============================================================
    const getHiddenReason = host => {
        if (!host || !host.isConnected) {
            return { removed: true };
        }

        const style = getComputedStyle(host);
        const rect = host.getBoundingClientRect();

        const info = {
            display: style.display,
            visibility: style.visibility,
            opacity: style.opacity,
            width: Math.round(rect.width),
            height: Math.round(rect.height)
        };

        const hidden =
            style.display === 'none' ||
            style.visibility === 'hidden' ||
            Number(style.opacity) === 0 ||
            rect.width === 0 ||
            rect.height === 0;

        return hidden ? info : null;
    };

    // ============================================================
    // 通知を“確実に”出す（再試行込み）
    // ============================================================
    const showNoticeWithRetry = (latestVersion, attempt = 0) => {
        // 新しい表示要求のときは、前回のタイマーを全部破棄する
        if (attempt === 0) {
            clearTimers();
        }

        if (attempt >= MAX_ATTEMPTS) {
            console.warn('[UpdateCheck] 通知の表示に失敗しました');
            return;
        }

        // 前回の通知を消して、新しく作る
        hideNotice();

        const host = createNoticeHost(latestVersion);
        noticeHost = host;

        const retry = () => {
            retryTimer = setTimeout(() => {
                showNoticeWithRetry(latestVersion, attempt + 1);
            }, 500);
        };

        if (!appendHost(host, attempt)) {
            retry();
            return;
        }

        // 追加後に少し待ってから、本当に見えているか確認する
        retryTimer = setTimeout(() => {
            const reason = getHiddenReason(host);

            if (reason) {
                console.log(
                    '[UpdateCheck] notice hidden/removed (attempt ' + attempt + '):',
                    JSON.stringify(reason)
                );

                retry();
                return;
            }

            console.log('[UpdateCheck] notice visible:', latestVersion);

            // 5秒後に消す（今表示している通知だけを対象にする）
            hideTimer = setTimeout(() => {
                if (noticeHost === host) {
                    hideNotice();
                    console.log('[UpdateCheck] auto hide after 5s');
                }
            }, 5000);
        }, 300);
    };

    // ============================================================
    // 自動通知は“表示が落ち着いてから”出す
    // ============================================================
    const showUpdateNoticeWhenReady = latestVersion => {
        latestVersionCache = latestVersion;

        const tryShow = () => {
            // YouTubeの読み込みが完全に落ち着いてから出す
            if (
                document.readyState === 'complete' &&
                document.body &&
                document.body.children.length > 0
            ) {
                setTimeout(() => {
                    showNoticeWithRetry(latestVersion);
                }, 2000);
            } else {
                setTimeout(tryShow, 300);
            }
        };

        tryShow();
    };

    // ============================================================
    // YouTubeの遷移後にもう一度出す
    // （閉じた後・表示中は出さない）
    // ============================================================
    const setupYouTubeReadyListener = () => {
        window.addEventListener('yt-navigate-finish', () => {
            if (!latestVersionCache || dismissed) return;

            setTimeout(() => {
                if (dismissed) return;
                if (noticeHost && noticeHost.isConnected) return;

                showNoticeWithRetry(latestVersionCache);
            }, 2000);
        });
    };

    // ============================================================
    // Tampermonkeyメニュー
    // ============================================================
    const addUpdateMenuCommand = latestVersion => {
        if (
            typeof GM_registerMenuCommand === 'function' &&
            !menuCommandRegistered
        ) {
            GM_registerMenuCommand(
                `🔄 更新 Ver: ${latestVersion}`,
                () => {
                    dismissed = false;
                    showNoticeWithRetry(latestVersion);
                }
            );

            menuCommandRegistered = true;
        }
    };

    // ============================================================
    // Tampermonkey通知（保険）
    // ============================================================
    const showTampermonkeyNotification = latestVersion => {
        if (typeof GM_notification !== 'function') return;

        GM_notification({
            title: 'Userscript Update',
            text: `新しいバージョン v${latestVersion} が利用可能です`,
            onclick: () => {
                triggerUpdate(UPDATE_CHECK_URL);
            }
        });
    };

    // ============================================================
    // 更新確認
    // ============================================================
    const executeScriptUpdateCheck = () => {
        const updateUrl = UPDATE_CHECK_URL;

        if (!updateUrl) return;

        const currentVersion = GM_info?.script?.version;

        if (!currentVersion) return;

        const cacheBustUrl =
            updateUrl +
            (updateUrl.includes('?') ? '&' : '?') +
            't=' + Date.now();

        GM_xmlhttpRequest({
            method: 'GET',
            url: cacheBustUrl,

            headers: {
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            },

            timeout: 10000,

            onload: response => {
                console.log(
                    '[UpdateCheck] onload:',
                    response.status,
                    response.finalUrl
                );

                if (response.status !== 200) return;

                const match =
                    response.responseText.match(/@version\s+([0-9.]+)/);

                if (!match) {
                    console.warn('[UpdateCheck] version not found');
                    return;
                }

                const latestVersion = match[1];
                const isNewer =
                    compareVersions(latestVersion, currentVersion) > 0;

                console.log(
                    '[UpdateCheck] current:',
                    currentVersion,
                    'latest:',
                    latestVersion,
                    'isNewer:',
                    isNewer
                );

                if (isNewer) {
                    showUpdateNoticeWhenReady(latestVersion);
                    addUpdateMenuCommand(latestVersion);
                    showTampermonkeyNotification(latestVersion);
                }
            },

            onerror: response => {
                console.error('[UpdateCheck] onerror:', response);
            },

            ontimeout: () => {
                console.error('[UpdateCheck] ontimeout');
            }
        });
    };

    // ============================================================
    // 起動
    // ============================================================
    console.log('[UpdateCheck] script started:', location.href);
    console.log('[UpdateCheck] GM_info:', GM_info?.script?.version);

    setupYouTubeReadyListener();

    executeScriptUpdateCheck();
})();