// ==UserScript==
// @name         efem360 YouTube Otomatik Özetleyici
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube izleme sayfasında Soru/Ask panelini otomatik açar, seçilen dilde özet istemi gönderir ve kısayollarla panel/sohbet kontrolü sunar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        *://www.youtube.com/*
// @match        *://youtube.com/*
// @match        *://m.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js
// @run-at       document-idle
// @noframes
// ==/UserScript==

// youtu.be needs no @match: it redirect-navigates to www.youtube.com/watch,
// which is already covered.
//
// Hotkeys:
//   Alt+S        turn auto summarize on/off
//   Alt+R        run now (same as clicking the status pill; ignores playlist "once")
//   Alt+X        close the Ask panel
//   Alt+C        hide/show live chat (YouTube's own control)
//   Alt+Shift+C  hide/show live chat for this video only
//   Alt+P        custom prompt (empty = auto)
//   Alt+O        playlist mode: every video / once per list
//   Alt+H        print diagnostics to the console
//   Alt+Q        remove the first queue item (no confirmation)
//
// Runs never scroll the page, and the Ask input / chat buttons never keep
// focus, so player shortcuts (L/J/K, Space) keep working.

(function() {
    'use strict';
    if (window.__ytAutoSumLoaded) return;
    window.__ytAutoSumLoaded = true;
    if (document.prerendering) {
        const bootOnActive = () => { if (!window.__ytAutoSumBooted) { window.__ytAutoSumBooted = true; boot(); } };
        document.addEventListener('prerenderingchange', () => setTimeout(bootOnActive, 800), { once: true });
        document.addEventListener('visibilitychange', () => { if (!document.prerendering) setTimeout(bootOnActive, 800); });
        setTimeout(() => { if (!document.prerendering) bootOnActive(); }, 10000);
        return;
    }
    boot();

    function boot() {
        if (window.__ytAutoSumBooted) return;
        window.__ytAutoSumBooted = true;
        const VERSION = '0.19';
        const KEY = 'yt-auto-summarize-enabled';
        const LABEL_KEY = 'yt-auto-summarize-labels';
        const PROMPT_KEY = 'yt-auto-summarize-prompt';
        const PLAYLIST_KEY = 'yt-auto-summarize-playlist';
        const CHAT_KEY = 'yt-auto-summarize-hide-chat';
        const PILL_ID = 'yt-auto-sum-pill';
        const PILL_LIVE_ID = 'yt-auto-sum-live';
        const CHAT_CSS_ID = 'yt-auto-sum-chat-css';
        const CHAT_HIDDEN_CLASS = 'yt-auto-sum-chat-hidden';
        const TIMING = { ask: 8000, ready: 5000, sum: 8000, input: 10000, send: 6000, done: 8000, video: 15000, actions: 5000, close: 3000, menu: 2000, queue: 2500 };
        // Single source of truth for DOM hooks: YouTube renames these freely.
        const SEL = {
            askScope: 'ytd-watch-metadata,#actions,ytd-menu-renderer,ytd-watch-flexy,ytd-engagement-panel-section-list-renderer',
            ask: 'button,ytd-button-renderer,[role="button"],yt-button-shape,chip-shape',
            panel: ['ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ask"]',
                'ytd-engagement-panel-section-list-renderer[target-id="PAyouchat"]'],
            panelMarkers: '.ytwYouChatChipsDataChip,.chatInputViewModelChatInput',
            ext: '[id*="vidiq" i],[class*="vidiq" i],[data-vidiq],[id*="tubebuddy" i],[class*="tubebuddy" i]',
            official: 'ytd-watch-metadata,#actions,ytd-menu-renderer,ytd-engagement-panel-section-list-renderer',
            commentScope: 'ytd-comments,#comments,ytd-live-chat-frame',
            composer: 'textarea.chatInputViewModelChatInput'
        };
        const HOTKEYS = new Set(['KeyS', 'KeyR', 'KeyX', 'KeyC', 'KeyP', 'KeyO', 'KeyH', 'KeyQ']);

        // ---- multilingual labels (best effort; loose roots cover the rest) ----
        // Labels: English + Japanese exact forms. Other locales are covered by
        // generic roots, learned labels, and English fallback prompts.
        const ASK = ['Soru', 'Soru sor', 'Soru sorun', 'Yapay zekaya sor',
            'Yapay zekâya sor', 'Yapay zekaya sorun', 'Yapay zekâya sorun',
            'Ask', 'Ask AI', 'Ask a question', '質問する'];
        const SUMMARIZE = ['Summarize the video', 'Summarize this video', 'Summarize',
            'Videoyu özetle', 'Bu videoyu özetle', 'Videonun özetini çıkar',
            'Video özeti', 'Kısa özet oluştur', 'Özetle', 'Özet oluştur',
            '動画を要約', '動画を要約して', 'この動画を要約して', '動画の要約', '要約する'];
        const SUM_ROOTS = ['summar', '要約', 'resumen', 'resuma', 'resumir', 'résumer', 'resumer',
            'resume el', 'resume este', 'zusammenfass', 'samenvat', 'riassum', 'podsum',
            'streszczenie', 'souhrn', 'shrnutí', 'rezumat', 'кратк', 'содержан', 'ozet',
            'ringkas', '요약', '总结', '摘要', '總結', '概述', 'สรุป', 'tom tat', 'tóm lược',
            'перескаж', 'коротко', 'opsumme', 'opsummer', 'rezuma', 'shrn', 'zhrn',
            'συνοψε', 'סכם', 'foglald',
            'ملخص', 'خلاصة', 'सारांश', 'संक्षेप', 'περίληψη', 'σύνοψη', 'תקציר', 'סיכום',
            'összefoglaló', 'összegzés', 'sammanfattning', 'sammanfatta', 'sammenfat',
            'sammendrag', 'oppsummer', 'tiivistelmä', 'yhteenveto', 'zhrnutie',
            'обобщение', 'sažetak'];
        // Prompt follows the page language without a translation table:
        // Japanese UI gets Japanese; English UI gets English; anything else gets
        // an English prompt asking for a response in the page language
        // (resolved via Intl.DisplayNames, no table needed).
        const PROMPTS = {
            ja: 'この動画を要約して',
            en: 'Summarize this video',
            tr: 'Bu videoyu Türkçe olarak özetle. Ana noktaları, önemli ayrıntıları ve varsa sonuçları kısa ve anlaşılır maddeler halinde açıkla.'
        };
        const SEND_LABELS = ['send', '送信', '投稿', 'enviar', 'envoyer', 'senden', 'invia', 'verzenden',
            'wyślij', 'отправить', 'gönder', 'إرسال', 'भेजें', 'kirim', 'ส่ง', 'gửi', '보내기', '发送', '發送',
            'skicka', 'lähetä', 'odeslat', 'odeslať', 'trimite', 'надіслати', 'изпрати',
            'pošalji', 'envia', 'küldés', 'αποστολή', 'שליחה'];

        const store = {
            get(k) { try { return localStorage.getItem(k || KEY); } catch { return null; } },
            set(k, v) { try { if (v === undefined) { v = k; k = KEY; } localStorage.setItem(k, v); } catch {} }
        };
        let enabled = store.get() !== '0';
        let lastKey = '';
        let pendingKey = '';
        let processing = false;
        let runningKey = '';
        let retryInfo = {};
        let lastUrl = '';
        let pill = null;
        let idleTicks = 0;

        const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f\u3099-\u309a\u1ab0-\u1aff\u1dc0-\u1dff\u20d0-\u20ff\ufe20-\ufe2f]/g, '')
            .trim().replace(/\s+/g, ' ').toLowerCase();
        const dbg = (...a) => { try { console.log('[Auto Summarize]', ...a); } catch {} };
        const SUM_NORMS = SUM_ROOTS.map(norm);
        const SEND_NORMS = SEND_LABELS.map(norm);
        const visible = el => {
            if (!el || !el.isConnected) return false;
            try {
                const r = el.getBoundingClientRect();
                if (r.width <= 0 || r.height <= 0) return false;
                const cs = getComputedStyle(el);
                return cs.visibility !== 'hidden' && cs.display !== 'none';
            } catch { return false; }
        };
        const labelTexts = el => {
            const values = [];
            const add = value => {
                const normalized = norm(value);
                if (normalized && !values.includes(normalized)) values.push(normalized);
            };
            try {
                add(el.getAttribute?.('aria-label'));
                add(el.getAttribute?.('title'));
                add(el.getAttribute?.('data-tooltip-text'));
                add(el.querySelector?.('yt-formatted-string')?.textContent);
                add(el.textContent);
                // Polymer buttons can expose their accessible name inside a shadow root.
                const inner = el.shadowRoot?.querySelector?.('button, [role="button"]');
                add(inner?.getAttribute?.('aria-label'));
                add(inner?.getAttribute?.('title'));
                add(inner?.textContent);
            } catch {}
            return values;
        };
        const labelOf = el => labelTexts(el)[0] || '';
        const matchList = (el, list) => labelTexts(el).some(label =>
            list.some(value => label === norm(value)));
        // Official Ask button first, document-wide fallback (extensions excluded)
        function isThirdParty(el) {
            try {
                if (el.matches?.(SEL.ext)) return true;
                if (el.closest?.('iframe')) return true;
                const nearest = el.closest?.(SEL.ext + ',' + SEL.official);
                if (!nearest) return false;
                return nearest.matches?.(SEL.ext) === true;
            } catch { return false; }
        }
        const isOwn = el => { try { return !!el.closest?.('#' + PILL_ID); } catch { return false; } };
        const usable = el => !isOwn(el) && !isThirdParty(el) && visible(el)
            && !el.disabled && el.getAttribute?.('aria-disabled') !== 'true';
        const inScope = (el, scope) => { try { return !!el.closest?.(scope); } catch { return false; } };
        const clickable = el => {
            if (!el) return null;
            if (el.tagName === 'BUTTON' || el.tagName === 'A') return el;
            return el.querySelector?.('button,a') || el;
        };
        // Realistic mouse sequence without el.click(): dispatching click AND
        // calling el.click() fires twice, which cancels out toggle buttons.
        // Pointer/mouse fields mimic a real primary press (some handlers ignore
        // isPrimary:false or buttons:0 events).
        // Single activation: synthetic press events for stateful handlers,
        // then one el.click() for the activation behavior (default action).
        // (Dispatching click AND calling el.click() fires twice and cancels toggles.)
        // Synthetic activation does not need the element on screen. Scrolling
        // it into view (as 0.16.1 did) nudged the page down on every run, so
        // the viewport is now left exactly where the user put it. The few
        // helpers that do need a scroll (lazy rendering) restore it via
        // keepViewport().
        const viewportPos = () => ({ x: window.scrollX, y: window.scrollY });
        function keepViewport(pos) {
            if (!pos) return;
            try {
                if (window.scrollX === pos.x && window.scrollY === pos.y) return;
                // "instant" matters: a page with scroll-behavior:smooth would
                // otherwise animate the restore and still visibly move.
                window.scrollTo({ left: pos.x, top: pos.y, behavior: 'instant' });
            } catch {
                try { window.scrollTo(pos.x, pos.y); } catch {}
            }
        }
        function fireClick(el) {
            if (!el) return;
            if (el.disabled || el.getAttribute?.('aria-disabled') === 'true') return;
            const view = window;
            try {
                el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, composed: true, view, pointerId: 1, isPrimary: true, buttons: 1, button: 0 }));
                el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, view, button: 0, buttons: 1 }));
                el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, composed: true, view, pointerId: 1, isPrimary: true, buttons: 0, button: 0 }));
                el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, composed: true, view, button: 0, buttons: 0 }));
                el.click();
            } catch {}
        }
        function deepAll(root, sel, out = []) {
            try {
                root.querySelectorAll?.(sel).forEach(e => out.push(e));
                root.querySelectorAll?.('*').forEach(e => {
                    if (e.shadowRoot) deepAll(e.shadowRoot, sel, out);
                    if (e.tagName === 'IFRAME' && !isExcludedIframe(e)) {
                        try { if (e.contentDocument) deepAll(e.contentDocument, sel, out); } catch {}
                    }
                });
            } catch {}
            return out;
        }
        function isExcludedIframe(el) {
            try {
                const cls = typeof el.className === 'string' ? el.className : (el.className?.baseVal || '');
                const hay = `${el.src || ''} ${el.id || ''} ${el.name || ''} ${cls || ''}`.toLowerCase();
                return hay.includes('vidiq') || hay.includes('tubebuddy');
            } catch { return false; }
        }

        // ---- Ask ----
        // Prefer the deepest match (a container can match via descendant text
        // and resolve to the wrong inner button)
        function deepest(els) {
            let best = null, depth = -1;
            for (const el of els) {
                let d = 0;
                try { let n = el; while ((n = n.parentElement)) d++; } catch {}
                if (d >= depth) { depth = d; best = el; }
            }
            return best;
        }
        // `accept` (optional) filters candidates — the close path uses it to
        // reject matches inside the open panel, which are not real toggles.
        function findAsk(accept) {
            const ok = el => usable(el) && !inScope(el, SEL.commentScope) && (!accept || accept(el));
            const scoped = [...document.querySelectorAll(SEL.askScope)]
                .flatMap(r => [r, ...r.querySelectorAll(SEL.ask)]);
            const vis = scoped.filter(ok);
            return deepest(vis.filter(el => matchList(el, ASK)))
                || deepest(vis.filter(matchAskLoose))
                || deepest([...document.querySelectorAll(SEL.ask)].filter(el => ok(el) && matchList(el, ASK)))
                || null;
        }
        function matchAskLoose(el) {
            return labelTexts(el).some(label => {
                if (!label || label.length > 80 || label.startsWith('#')) return false;
                if (label.includes('質問')) return true;
                if (/(^|[^a-z])ask([^a-z]|$)/.test(label)) return true;
                return /(?:yapay zekaya|soruya)\s+sor(?:u)?(?:\s+(?:sor|sorun))?/.test(label)
                    || /\bsoru\s+sor(?:un)?\b/.test(label);
            });
        }
        async function revealHiddenAsk() {
            // Reveal is only a hint for lazy renderers. Do nothing when a usable
            // Ask is already present. The scroll is performed and undone in the
            // same task (no rAF), so it works in hidden tabs too and the whole
            // run can never be stranded on a frame that never comes.
            if (findAsk()) return false;
            try {
                const cands = [...document.querySelectorAll(SEL.ask)]
                    .filter(el => !isOwn(el) && !isThirdParty(el) && !visible(el) && matchList(el, ASK));
                if (!cands.length) return false;
                const target = cands[0];
                // display:none has no box: scrolling cannot reveal it, and
                // scrollIntoView would be a no-op anyway.
                if (!target.getClientRects().length) return false;
                const pos = viewportPos();
                target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
                // Force the layout read lazy renderers wait for, then restore in
                // the same task: the move is never painted.
                void document.documentElement.offsetHeight;
                keepViewport(pos);
                await new Promise(r => setTimeout(r, 600));
                return visible(target);
            } catch { return false; }
        }

        // ---- panel / chat ----
        function askPanel() {
            for (const sel of SEL.panel) {
                const p = document.querySelector(sel);
                if (p) return p;
            }
            const m = document.querySelector(SEL.panelMarkers);
            return m?.closest('ytd-engagement-panel-section-list-renderer') || null;
        }
        // The element exposes visibility as a live property; reading it (not
        // just the attribute) keeps us in sync with YouTube's own state after
        // a forced close.
        const panelVisibility = p => {
            if (!p) return null;
            try {
                if (typeof p.visibility === 'string') return p.visibility;
            } catch {}
            try { return p.getAttribute('visibility'); } catch { return null; }
        };
        const panelOpen = () => {
            const p = askPanel();
            const v = panelVisibility(p);
            return !!p && v != null && v !== 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN';
        };
        // Close button inside the panel (fallback when Ask toggle does not close it).
        const CLOSE_LABELS = ['close', '閉じる', '关闭', '關閉', 'fermer', 'cerrar', 'schließen',
            'fechar', 'chiudi', 'sluiten', 'zamknij', 'закрыть', 'kapat', '닫기', 'إغلاق',
            'बंद करें', 'tutup', 'ปิด', 'đóng'];
        const CLOSE_NORMS = CLOSE_LABELS.map(norm);
        function findPanelCloser() {
            const panel = askPanel();
            if (!panel) return null;
            const btns = deepAll(panel, 'button,[role="button"]')
                .filter(el => !isOwn(el) && !isThirdParty(el) && visible(el)
                    && !el.disabled && el.getAttribute?.('aria-disabled') !== 'true');
            return btns.find(el => CLOSE_NORMS.includes(norm(el.getAttribute?.('aria-label'))))
                || btns.find(el => CLOSE_NORMS.includes(labelOf(el)))
                || btns.find(el => /(^|[^a-z])close([^a-z]|$)|閉じる|关闭|關閉/.test(norm(el.getAttribute?.('aria-label') || '')))
                || null;
        }
        // Close the Ask panel: panel close button, Escape, Ask toggle,
        // then direct state set as the last resort. Each step is verified,
        // and waits happen only after an action was taken.
        // Order is deliberate: the panel's own close control is authoritative
        // and closes in one shot, while a *second* click on the Ask toggle
        // usually does nothing — that mismatch used to stall Alt+X for the
        // whole timeout before any fallback ran. Escape is tried next because
        // it can only close the panel, never reopen it.
        async function closeAskPanel() {
            if (!panelOpen()) { disarmFocusGuard(); setStatus('Closed', '#616161'); return true; }
            setStatus('Closing', '#1565c0');
            const closedSoon = () => waitFor(() => !panelOpen() ? true : null, TIMING.close);
            const closer = findPanelCloser();
            if (closer) {
                dbg('close via panel button');
                fireClick(clickable(closer));
                if (await closedSoon()) return doneClose();
            } else {
                dbg('no panel close button');
            }
            if (!panelOpen()) return doneClose();
            dbg('close via Escape');
            try {
                const o = { bubbles: true, cancelable: true, composed: true, view: window };
                document.dispatchEvent(new KeyboardEvent('keydown', { ...o, key: 'Escape', code: 'Escape', keyCode: 27 }));
                document.dispatchEvent(new KeyboardEvent('keyup', { ...o, key: 'Escape', code: 'Escape', keyCode: 27 }));
            } catch {}
            if (await closedSoon()) return doneClose();
            if (!panelOpen()) return doneClose();
            // Only an Ask control outside the panel is a real toggle: while the
            // panel is open, in-panel matches (e.g. an "Ask ..." chip in the
            // panel) are not toggles and clicking them is a no-op.
            const ask = findAsk(el => !withinPanel(el, askPanel()));
            if (ask) {
                dbg('close via Ask toggle');
                fireClick(clickable(ask));
                if (await closedSoon()) return doneClose();
            }
            if (!panelOpen()) return doneClose();
            // Last resort: drive YouTube's own visibility state. Setting the
            // property (not only the attribute) keeps the element's internal
            // state in sync — an attribute-only override leaves the page
            // convinced the panel is still open, and the next open can stamp
            // another composer into it.
            dbg('close via state override');
            try {
                const p = askPanel();
                if (p) {
                    // Two independent writes: a throwing property assignment
                    // must not stop the attribute fallback from running.
                    try { p.visibility = 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN'; } catch {}
                    try {
                        if (p.getAttribute('visibility') !== 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN') {
                            p.setAttribute('visibility', 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN');
                        }
                    } catch {}
                }
            } catch {}
            await new Promise(r => setTimeout(r, 500));
            if (panelOpen()) {
                dbg('panel not closed'); setStatus('Close failed', '#c62828', true); return false;
            }
            await new Promise(r => setTimeout(r, 1500));
            if (!panelOpen()) { dbg('panel force-closed'); disarmFocusGuard(); releaseFocus(); setStatus('Closed (forced)', '#616161'); return true; }
            dbg('panel not closed'); setStatus('Close failed', '#c62828', true); return false;
        }
        function doneClose() {
            dbg('panel closed');
            disarmFocusGuard();
            releaseFocus();
            setStatus('Closed', '#616161');
            return true;
        }
        // ---- composer duplicates ----
        // Long autoplay runs can leave old Ask composers stacked in the panel
        // (each open/close cycle risks one more). They still render and eat the
        // answer area, so collapse every composer but the newest. Hiding rather
        // than removing keeps YouTube's own nodes (and state) intact.
        const composerHost = el => {
            try { return el.closest('yt-chat-input-view-model') || el.parentElement || el; }
            catch { return el; }
        };
        // Pair each composer textarea with the block that owns it: the host can
        // be a zero-box wrapper, so visibility is judged on the textarea.
        function composerPairs(panel) {
            if (!panel) return [];
            const pairs = [];
            try {
                panel.querySelectorAll(SEL.composer).forEach(ta => {
                    const host = composerHost(ta);
                    if (host && !pairs.some(p => p.host === host)) pairs.push({ host, ta });
                });
            } catch {}
            return pairs;
        }
        // The exact inline display the page had is remembered per host, so
        // restoring puts back YouTube's own value (and priority) instead of
        // blanking a style the page set itself.
        const prevDisplay = new WeakMap();
        function hideComposerHost(host, hide) {
            if (!host) return;
            if (hide) {
                try {
                    if (!prevDisplay.has(host)) {
                        prevDisplay.set(host, {
                            value: host.style.getPropertyValue('display'),
                            priority: host.style.getPropertyPriority('display')
                        });
                    }
                    host.setAttribute('data-yt-auto-sum-hide', '1');
                } catch {}
                try { host.style.setProperty('display', 'none', 'important'); } catch {}
                return;
            }
            let prev = null;
            try { prev = prevDisplay.get(host) || null; } catch {}
            try {
                host.removeAttribute('data-yt-auto-sum-hide');
                prevDisplay.delete(host);
                if (prev && prev.value) host.style.setProperty('display', prev.value, prev.priority || '');
                else host.style.removeProperty('display');
            } catch {}
        }
        const markedHidden = host => {
            try { return !!host && host.getAttribute('data-yt-auto-sum-hide') === '1'; } catch { return false; }
        };
        let dupComposerCount = 0;
        function healDuplicateComposers(panel) {
            if (!panel) return 0;
            const pairs = composerPairs(panel);
            const vis = pairs.filter(p => visible(p.ta));
            if (!vis.length && pairs.length) {
                // Nothing left visible: YouTube re-rendered onto a node we
                // collapsed. Give the newest one back instead of leaving the
                // panel impossible to type into — but only if we hid it. A
                // composer YouTube hides itself must be left alone, otherwise
                // this fights the page on every tick and strips its display.
                const last = pairs[pairs.length - 1];
                if (markedHidden(last.host)) hideComposerHost(last.host, false);
                return 0;
            }
            if (vis.length < 2) { dupComposerCount = 0; return 0; }
            const keepPair = vis[vis.length - 1];
            const keep = keepPair.host;
            const active = deepActive();
            const hidden = [];
            for (const p of vis) {
                if (p.host === keep) continue;
                // Never touch the composer the user is working in: hiding it
                // would blur a focused input (the next keystroke then goes to
                // the player) or discard a half-typed prompt.
                try { if (active && p.host.contains(active)) continue; } catch {}
                if (inputText(p.ta)) continue;
                hideComposerHost(p.host, true);
                hidden.push(p.host);
            }
            // Never leave the panel untypeable. findChatInput can fall back to
            // an unrelated text input, so verify the composer we kept itself.
            if (!visible(keepPair.ta)) {
                for (const h of hidden) hideComposerHost(h, false);
                dupComposerCount = 0;
                return 0;
            }
            if (hidden.length !== dupComposerCount) {
                dupComposerCount = hidden.length;
                dbg(`duplicate composers: ${vis.length} visible, collapsed ${hidden.length}`);
            }
            return hidden.length;
        }
        function findChatInput(panel) {
            if (!panel) return null;
            const cands = deepAll(panel, 'textarea,input[type="text"],input:not([type]),div[contenteditable="true"],div[role="textbox"]');
            const ok = el => {
                if (isOwn(el) || isThirdParty(el)) return false;
                if (el.disabled || el.getAttribute?.('aria-disabled') === 'true') return false;
                if (el.tagName === 'INPUT' && ['hidden', 'checkbox', 'radio', 'button', 'submit'].includes(el.type)) return false;
                return visible(el);
            };
            // Prefer the official input; when YouTube left duplicates stacked,
            // the newest (last) one is the live composer.
            const official = cands.filter(el => {
                try {
                    const cls = (el.className?.baseVal ?? el.className ?? '').toString();
                    return cls.includes('chatInputViewModelChatInput') && ok(el);
                } catch { return false; }
            });
            if (official.length) return official[official.length - 1];
            for (const el of cands) {
                if (ok(el)) return el;
            }
            return null;
        }
        function findSendButton(panel) {
            if (!panel) return null;
            const btns = deepAll(panel, 'button,[role="button"]')
                .filter(el => !isOwn(el) && !isThirdParty(el) && visible(el));
            return btns.find(el => SEND_NORMS.includes(norm(el.getAttribute?.('aria-label'))))
                || btns.find(el => SEND_NORMS.includes(labelOf(el)))
                || null;
        }
        const inputText = input => {
            if (!input) return '';
            if (input.isContentEditable || input.getAttribute?.('role') === 'textbox') return (input.textContent || '').trim();
            return (input.value || '').trim();
        };
        // Whitespace-insensitive text comparison: rich inputs may normalize
        // what we wrote (nbsp, trailing <br>), and only real extra characters
        // mean somebody typed into the box.
        const sameText = (a, b) => norm(a) === norm(b);
        function setInputText(input, text) {
            // NOTE: no focus() here — focusing steals YouTube shortcuts (e.g. J/K).
            try {
                if (input.isContentEditable || input.getAttribute?.('role') === 'textbox') {
                    input.textContent = text;
                    input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, data: text }));
                } else {
                    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value')?.set;
                    try { if (setter) setter.call(input, text); else input.value = text; }
                    catch { try { input.value = text; } catch {} }
                    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
                }
            } catch {}
        }

        // ---- focus guard ----
        // document.activeElement stops at the shadow host, so walk down to the
        // element that really holds focus (the Ask input may live in a shadow
        // root), and test containment the same way back up.
        function deepActive() {
            let el = document.activeElement;
            try { while (el && el.shadowRoot && el.shadowRoot.activeElement) el = el.shadowRoot.activeElement; } catch {}
            return el;
        }
        function withinPanel(el, panel) {
            if (!el || !panel) return false;
            try {
                let n = el;
                while (n) {
                    if (panel.contains(n)) return true;
                    const root = n.getRootNode?.();
                    if (!root || root === document || !root.host) return false;
                    n = root.host;
                }
            } catch {}
            return false;
        }

        // Release focus taken inside the Ask panel so page shortcuts keep working.
        function releaseFocus() {
            try {
                const a = deepActive();
                const p = askPanel();
                if (a && p && withinPanel(a, p)) a.blur();
            } catch {}
        }

        // YouTube focuses the Ask chat input when the panel opens (and again
        // when a reply lands). While an auto-opened panel is up that steals the
        // page's keyboard shortcuts: pressing L to skip 10s types "l" into the
        // prompt box, and the Enter that follows would post it. So programmatic
        // focus inside the panel is dropped again for as long as the guard is
        // armed — from the moment a run opens the panel until that panel is
        // gone. It is released when the panel closes (however it was closed),
        // when the user presses inside the panel to type, or when the user
        // reaches the panel with Tab.
        let focusGuard = false;
        let focusGuardSawOpen = false;
        let focusGuardHits = 0;
        let focusGuardWindow = 0;
        let focusGuardQuietUntil = 0;
        let panelTabAt = 0;
        const armFocusGuard = () => {
            focusGuard = true;
            focusGuardSawOpen = false;
            focusGuardHits = 0;
            focusGuardWindow = 0;
            focusGuardQuietUntil = 0;
        };
        const disarmFocusGuard = () => { focusGuard = false; };
        function guardPanelFocus() {
            if (!focusGuard) return;
            if (Date.now() < focusGuardQuietUntil) return;
            try {
                const p = askPanel();
                if (!p) return;
                const a = deepActive();
                if (!a || a === document.body || !withinPanel(a, p)) return;
                // Tab focus means the user wants to type: hand the panel back.
                if (Date.now() - panelTabAt < 200) { disarmFocusGuard(); return; }
                // Safety valve: never get into a refocus fight with the page.
                // A burst makes the guard go quiet for a few seconds instead of
                // switching itself off for good, so it comes back by itself.
                const now = Date.now();
                if (now - focusGuardWindow > 1000) { focusGuardWindow = now; focusGuardHits = 0; }
                if (++focusGuardHits > 3) {
                    dbg('focus guard backing off (page keeps refocusing)');
                    focusGuardQuietUntil = now + 5000;
                    focusGuardHits = 0;
                    return;
                }
                a.blur();
            } catch {}
        }
        // Release the guard as soon as the panel it was armed for is gone.
        // Watching the state (instead of the close paths we happen to own)
        // covers panels closed by Escape, by YouTube itself, or by the Ask
        // toggle in the actions bar. The panel must have been seen open first,
        // so the short gap before it appears cannot disarm the guard early.
        function focusGuardTick() {
            if (!focusGuard) return;
            if (panelOpen()) { focusGuardSawOpen = true; return; }
            if (focusGuardSawOpen) disarmFocusGuard();
        }
        document.addEventListener('focusin', guardPanelFocus, true);
        // Hand the panel back only on genuine interaction *with the panel*:
        // a real press inside it (typing on purpose) or Tab (keyboard users).
        // Synthetic presses from our own fireClick are not trusted, and presses
        // outside the panel (player, seek bar, page scroll) must not disarm.
        const pressedInPanel = e => {
            if (!e.isTrusted) return false;
            const p = askPanel();
            if (!p) return false;
            const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
            return path.some(n => withinPanel(n, p));
        };
        document.addEventListener('pointerdown', e => { if (pressedInPanel(e)) disarmFocusGuard(); }, true);
        document.addEventListener('keydown', e => { if (e.isTrusted && e.key === 'Tab') panelTabAt = Date.now(); }, true);

        // ---- summarize chips (+ learned labels) ----
        function learnedLabels() {
            try {
                const a = JSON.parse(store.get(LABEL_KEY) || '[]');
                return Array.isArray(a) ? a : [];
            } catch { return []; }
        }
        function learnLabel(label) {
            try {
                const l = norm(label);
                if (!l || l.length > 48) return false;
                const arr = learnedLabels();
                if (arr.includes(l)) return false;
                arr.unshift(l);
                store.set(LABEL_KEY, JSON.stringify(arr.slice(0, 10)));
                return true;
            } catch { return false; }
        }
        const isChipLike = el => {
            try {
                const tag = (el.tagName || '').toLowerCase();
                if (tag.includes('chip')) return true;
                const cls = (el.className?.baseVal ?? el.className ?? '').toString().toLowerCase();
                return cls.includes('chip') || !!el.closest?.('[class*="chip" i],chip-shape,yt-chip-cloud-chip-renderer');
            } catch { return false; }
        };
        function findSummarize() {
            const panel = askPanel();
            if (!panel) return null;
            const vis = [...panel.querySelectorAll('button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next')]
                .filter(el => !isOwn(el) && visible(el) && !isThirdParty(el)
                    && !el.disabled && el.getAttribute?.('aria-disabled') !== 'true');
            const learned = learnedLabels();
            const hit = deepest(vis.filter(el => matchList(el, SUMMARIZE)))
                || (learned.length ? deepest(vis.filter(el => isChipLike(el) && learned.some(t => labelOf(el) === t))) : null)
                || (() => {
                    // Turkish YouTube may render the summary action as a regular
                    // button rather than a chip. Search every visible panel control
                    // by its accessible name, title and visible text.
                    const loose = deepest(vis.filter(el => labelTexts(el).some(label =>
                        label.length <= 100 && SUM_NORMS.some(root => root.length >= 3 && label.includes(root)))));
                    if (loose && isChipLike(loose) && learnLabel(labelOf(loose)))
                        dbg('chip label learned:', norm(labelOf(loose)));
                    return loose;
                })()
                || null;
            return hit;
        }
        const panelChips = panel => {
            if (!panel) return [];
            return [...panel.querySelectorAll('button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next')]
                .filter(el => !isOwn(el) && visible(el) && !isThirdParty(el) && isChipLike(el)
                    && !el.disabled && el.getAttribute?.('aria-disabled') !== 'true');
        };

        // ---- waiting ----
        function waitFor(fn, timeout = 12000) {
            return new Promise(resolve => {
                const safe = () => { try { return fn(); } catch { return null; } };
                const hit = safe();
                if (hit) return resolve(hit);
                let done = false, pending = false;
                const finish = v => { if (!done) { done = true; obs.disconnect(); clearTimeout(timer); resolve(v); } };
                const obs = new MutationObserver(() => {
                    if (pending) return;
                    pending = true;
                    setTimeout(() => {
                        pending = false;
                        if (done) return;
                        const h = safe();
                        if (h) finish(h);
                    }, 200);
                });
                obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true });
                const timer = setTimeout(() => finish(safe()), timeout);
            });
        }
        const panelBodyLen = panel => { try { return (panel?.innerText || '').length; } catch { return 0; } };
        const countOcc = (panel, s) => {
            if (!panel || !s) return 0;
            try {
                let body = norm(panel.innerText);
                // Exclude the input text itself (may be our own draft)
                const v = norm(inputText(findChatInput(panel)));
                if (v) body = body.split(v).join('');
                return body.split(s).length - 1;
            } catch { return 0; }
        };
        function submitSignals(panel, base) {
            if (!panel || !base) return false;
            try {
                if (panelChips(panel).length < base.chips) return true;
                const cur = inputText(findChatInput(panel));
                if (cur && cur !== (base.typed ?? '')) return true;
                if (panelBodyLen(panel) - base.body > 120) return true;
                if (base.label && countOcc(panel, base.label) > base.occ) return true;
                return false;
            } catch { return false; }
        }
        function waitForSubmitted(base, timeout = TIMING.done) {
            const sig = () => { try { return submitSignals(askPanel(), base); } catch { return false; } };
            if (sig()) return Promise.resolve(true);
            return new Promise(resolve => {
                let done = false, pending = false;
                const finish = v => { if (!done) { done = true; obs.disconnect(); clearTimeout(timer); resolve(v); } };
                const obs = new MutationObserver(() => {
                    if (pending) return;
                    pending = true;
                    setTimeout(() => { pending = false; if (!done && sig()) finish(true); }, 200);
                });
                obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true });
                const timer = setTimeout(() => finish(sig()), timeout);
            });
        }

        // ---- submit ----
        // UI language priority: explicit YouTube setting (PREF hl) > page lang > browser.
        // NOTE: window.ytcfg HL exists but is invisible from the userscript sandbox.
        function uiLang() {
            try {
                const m = document.cookie.match(/(?:^|;\s*)PREF=([^;]*)/);
                if (m) {
                    const hl = m[1].match(/(?:^|[?&;])hl=([^&;]*)/);
                    if (hl && hl[1]) {
                        try { return decodeURIComponent(hl[1]).toLowerCase(); }
                        catch { return hl[1].toLowerCase(); }
                    }
                }
            } catch {}
            try {
                return (document.documentElement?.lang || navigator.language || 'en').toLowerCase();
            } catch { return 'en'; }
        }
        const customPrompt = () => {
            try { return (store.get(PROMPT_KEY) || '').trim().slice(0, 500); }
            catch { return ''; }
        };
        function promptText() {
            const custom = customPrompt();
            if (custom) return custom;
            const lang = uiLang();
            if (lang.startsWith('ja')) return PROMPTS.ja;
            if (lang.startsWith('tr')) return PROMPTS.tr;
            if (lang.startsWith('en')) return PROMPTS.en;
            const name = langName(lang);
            if (!name) return PROMPTS.en;
            return `${PROMPTS.en}. Please respond in ${name}.`;
        }
        function langName(lang) {
            try {
                const dn = new Intl.DisplayNames(['en'], { type: 'language' });
                let n = '';
                try { n = dn.of(lang) || ''; } catch {}
                if ((!n || n === lang) && /[-_]/.test(lang)) {
                    try { n = dn.of(lang.split(/[-_]/)[0]) || ''; } catch {}
                }
                return cleanLangName(n, lang.split(/[-_]/)[0]);
            } catch { return ''; }
        }
        // CLDR names only: reject code echoes like 'xx' or short lowercase codes.
        function cleanLangName(n, code) {
            const s = String(n || '').replace(/\s*\(.*?\)\s*/g, '').trim();
            if (!s) return '';
            if (s.toLowerCase() === String(code || '').toLowerCase()) return '';
            if (/^[a-z]{2,3}([-_][a-z0-9]+)?$/i.test(s)) return '';
            return s;
        }
        async function submitPrompt(text, base) {
            healDuplicateComposers(askPanel());
            const input = await waitFor(() => findChatInput(askPanel()), TIMING.input);
            if (!input) return false;
            try { if (base && submitSignals(askPanel(), base)) return 'skipped'; } catch {}
            setInputText(input, text);
            // Post nothing but our own prompt: a player shortcut pressed while
            // the box held focus (e.g. L) would otherwise ride along. Extra
            // characters are accidental by definition here, so re-setting is
            // safer than submitting them.
            if (!sameText(inputText(input), text)) {
                await new Promise(r => setTimeout(r, 150));
                if (!sameText(inputText(input), text)) setInputText(input, text);
                if (!sameText(inputText(input), text)) { dbg('input text is not ours, abort'); return false; }
            }
            const o = { bubbles: true, cancelable: true, composed: true, view: window };
            input.dispatchEvent(new KeyboardEvent('keydown', { ...o, key: 'Enter', code: 'Enter', keyCode: 13 }));
            input.dispatchEvent(new KeyboardEvent('keyup', { ...o, key: 'Enter', code: 'Enter', keyCode: 13 }));
            const send = await waitFor(() => {
                const p = askPanel();
                const s = p && findSendButton(p);
                return (s && !s.disabled && s.getAttribute?.('aria-disabled') !== 'true') ? s : null;
            }, TIMING.send);
            // Waiting for the send button left a window for stray typing, so
            // re-check before clicking: Enter may already have posted, and a
            // skipped click is harmless, unlike posting someone else's text.
            if (send && sameText(inputText(input), text)) fireClick(clickable(send));
            else if (!send) dbg('send button timeout');
            // Verify posting (ignore text we typed ourselves)
            const sent = await waitFor(() => submitDone(askPanel(), base) ? true : null, TIMING.done);
            return !!sent;
        }

        // Post verification for direct submits (ignore leftover input text)
        function submitDone(panel, base) {
            if (!panel) return false;
            try {
                if (panelChips(panel).length < (base?.chips ?? 0)) return true;
                if (panelBodyLen(panel) - (base?.body ?? 0) > 120) return true;
                if (base?.label && countOcc(panel, base.label) > base.occ) return true;
                const inp = findChatInput(panel);
                if (inp && !inputText(inp) && panelBodyLen(panel) > (base?.body ?? 0)) return true;
                return false;
            } catch { return false; }
        }

        // ---- status UI ----
        // Pill always leads with the feature state; activity is appended.
        // Every status auto-hides (failures get a longer read window) and the
        // pill is a real button so keyboard users can trigger the retry.
        let pillTimer = 0;
        let pillLive = null;
        function hidePill() {
            try { if (pill) pill.style.display = 'none'; } catch {}
        }
        function setStatus(activity, bg, sticky) {
            try {
                if (!pill || !pill.isConnected) {
                    if (!document.body) return;
                    pill = document.createElement('button');
                    pill.type = 'button';
                    pill.id = PILL_ID;
                    pill.title = `YouTube Auto Summarize v${VERSION} (Alt+S toggle, Alt+R run, Alt+X close, Alt+C chat, Alt+Shift+C this video, Alt+P prompt, Alt+O playlist, Alt+H diagnostics, Alt+Q queue, click to retry)`;
                    pill.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:99999;padding:6px 10px;border:0;border-radius:999px;font-family:inherit;font-size:12px;cursor:pointer;opacity:.92;color:#fff;display:none;';
                    pill.addEventListener('click', () => {
                        hidePill();
                        if (!enabled) return;
                        if (processing) setStatus('Busy', '#1565c0');
                        runNow();
                    });
                    document.body.appendChild(pill);
                }
                // Separate live region: a focusable button is not a reliable
                // announcement target, and text written while hidden is lost.
                if (!pillLive || !pillLive.isConnected) {
                    pillLive = document.createElement('div');
                    pillLive.id = PILL_LIVE_ID;
                    pillLive.setAttribute('aria-live', 'polite');
                    pillLive.setAttribute('aria-atomic', 'true');
                    pillLive.style.cssText = 'position:fixed;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;';
                    document.body.appendChild(pillLive);
                }
                pill.style.display = 'block';
                pill.textContent = `Auto Summarize: ${enabled ? 'ON' : 'OFF'}` + (activity ? ` — ${activity}` : '');
                pill.style.background = bg || '#616161';
                pillLive.textContent = pill.textContent;
                clearTimeout(pillTimer);
                // Nothing is allowed to sit on the page forever: failures keep
                // a longer read window, everything else disappears quickly.
                pillTimer = setTimeout(hidePill, sticky ? 8000 : 4000);
            } catch {}
        }
        // ---- live chat hiding (Alt+C / Alt+Shift+C) ----
        // On live watch pages the chat shares the right column with the Ask
        // panel. The saved state is re-applied on every SPA navigation.
        // Alt+Shift+C overrides it for the current video only; that override is
        // dropped when the video changes.
        //
        // Why drive YouTube's own control: hiding with CSS alone leaves the page
        // convinced the chat is still there, so entering fullscreen keeps an
        // empty column on the right and a smaller video. Clicking what the page
        // itself clicks (the × / hide chat control) updates that layout state.
        // The CSS class stays as the fallback for markup where no control can
        // be found, so nothing regresses on unfamiliar layouts.
        let tempChatHidden = null;
        const chatHidden = () => {
            try { return store.get(CHAT_KEY) === '1'; }
            catch { return false; }
        };
        const chatHiddenNow = () => tempChatHidden === null ? chatHidden() : tempChatHidden;
        function applyChatHiddenClass(hidden) {
            try { document.documentElement.classList.toggle(CHAT_HIDDEN_CLASS, hidden); } catch {}
        }
        function applyChatHidden() {
            // A manual "show" is authoritative until the next video: applying
            // the cloak here would hide the chat the user just opened (and the
            // watchdog would then keep it closed).
            if (chatUserOverride === 'shown') { applyChatHiddenClass(false); return; }
            syncChatCloak(false);
        }
        function installChatCss() {
            try {
                if (document.getElementById(CHAT_CSS_ID)) return;
                const st = document.createElement('style');
                st.id = CHAT_CSS_ID;
                // The :has() guard keeps an engagement panel that lives inside
                // the chat slot visible (layouts differ on where Ask opens).
                // If :has() is unsupported that rule is dropped and the frame
                // is still hidden by the rule above.
                st.textContent = `
html.${CHAT_HIDDEN_CLASS} ytd-live-chat-frame,
html.${CHAT_HIDDEN_CLASS} ytm-live-chat-frame { display: none !important; }
html.${CHAT_HIDDEN_CLASS} #chat-container:not(:has(ytd-engagement-panel-section-list-renderer)) { display: none !important; }
html.${CHAT_HIDDEN_CLASS} ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-live-chat"],
html.${CHAT_HIDDEN_CLASS} ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-live-chat-replay"] { display: none !important; }
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen] #chat,
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen] #chat-container,
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen] #panels:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])),
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen] #panels-full-bleed-container:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])) {
    display: none !important;
}
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen]:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])) #full-bleed-container,
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen]:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])) #primary,
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen]:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])) #player {
    max-width: 100% !important;
    width: 100% !important;
}`;
                (document.head || document.documentElement).appendChild(st);
            } catch {}
        }
        // Labels are compared after norm(), which decomposes voiced kana
        // (閉じる -> 閉しる) and strips the mark. Raw regexes therefore never
        // matched the Japanese "閉じる" × even though they listed it, so keep
        // normalized word lists. `label` is always norm() output.
        const CHAT_HIDE_WORDS = [
            'close', 'hide', 'collapse', 'minimize', 'minimise',
            'ausblenden', 'verbergen', 'schließen', 'schliessen',
            'masquer', 'fermer', 'ocultar', 'cerrar', 'esconder', 'fechar',
            'nascondi', 'chiudi', 'sluiten', 'verberg', 'ukryj', 'zamknij',
            'gizle', 'kapat', 'скрыть', 'закрыть', '숨기기', '닫기',
            'إخفاء', 'إغلاق', 'sembunyikan', 'tutup', 'ซ่อน', 'ปิด',
            'đóng', 'ẩn',
            '閉じる', '閉じ', '非表示', '最小化',
            '关闭', '關閉', '隐藏', '隱藏',
        ];
        const CHAT_SHOW_WORDS = [
            'show', 'open', 'expand', 'unfold',
            'anzeigen', 'einblenden', 'öffnen', 'afficher', 'ouvrir',
            'mostrar', 'abrir', 'exibir', 'mostra', 'apri',
            'tonen', 'weergeven', 'pokaz', 'otworz', 'goster',
            'показать', 'открыть', '표시', '보기', '열기',
            'إظهار', 'فتح', 'tampilkan', 'buka', 'แสดง', 'เปิด',
            'hiện', 'mở',
            '表示', '開く', '展開', '显示', '顯示', '展开',
        ];
        const CHAT_WORD_WORDS = [
            'chat', 'чат', 'チャット', '聊天', '채팅', 'الدردشة',
            'แชท', 'sohbet', 'czat',
        ];
        const CHAT_EXACT_WORDS = [
            'live chat', 'live-chat', 'livechat', 'chat',
            'chat en direct', 'chat en vivo',
            'ライブ チャット', 'チャット', '聊天', '채팅', 'الدردشة',
        ];
        // Authoritative close words, preferred over collapse/minimize.
        const CHAT_CLOSE_WORDS = [
            'close', 'hide', 'schließen', 'schliessen', 'masquer', 'fermer',
            'ocultar', 'cerrar', 'esconder', 'fechar', 'chiudi', 'sluiten',
            'ukryj', 'zamknij', 'kapat', 'закрыть', 'скрыть', '숨기기', '닫기',
            'إخفاء', 'إغلاق', 'sembunyikan', 'tutup', 'ซ่อน', 'ปิด', 'đóng', 'ẩn',
            '閉じる', '閉じ', '非表示', '关闭', '關閉', '隐藏', '隱藏',
        ];
        const wordsOf = list => list.map(norm).filter(Boolean);
        const CHAT_HIDE_NORMS = wordsOf(CHAT_HIDE_WORDS);
        const CHAT_SHOW_NORMS = wordsOf(CHAT_SHOW_WORDS);
        const CHAT_WORD_NORMS = wordsOf(CHAT_WORD_WORDS);
        const CHAT_EXACT_NORMS = wordsOf(CHAT_EXACT_WORDS);
        const CHAT_CLOSE_NORMS = wordsOf(CHAT_CLOSE_WORDS);
        const hasWord = (label, norms) => !!label && norms.some(w => label.includes(w));
        const chatHideLabel = label => hasWord(label, CHAT_HIDE_NORMS);
        const chatShowLabel = label => hasWord(label, CHAT_SHOW_NORMS);
        const chatWordLabel = label => hasWord(label, CHAT_WORD_NORMS);
        const chatExactLabel = label => CHAT_EXACT_NORMS.includes(label);
        const CHAT_FRAME_SEL = 'ytd-live-chat-frame, ytm-live-chat-frame';
        // Live chat panel ids contain "live-chat" (e.g.
        // engagement-panel-live-chat, -live-chat-replay). The Ask panel is also
        // a *chat*-named engagement panel ("PAyouchat"), so a loose
        // [target-id*="chat"] match would mistake it for the live chat and
        // close the summary panel instead. Both known Ask ids are excluded
        // individually: only one of them is what askPanel() happens to return.
        const CHAT_PANEL_ID_RE = /live[-_ ]?chat|engagement-panel-chat/;
        const ASK_PANEL_TARGETS = new Set(['engagement-panel-ask', 'payouchat']);
        const panelIdAt = el => {
            try {
                const p = el?.closest?.('ytd-engagement-panel-section-list-renderer[target-id]');
                return p ? (p.getAttribute('target-id') || '').toLowerCase() : '';
            } catch { return ''; }
        };
        const inAskPanel = (el, ask = askPanel()) => {
            try {
                if (ASK_PANEL_TARGETS.has(panelIdAt(el))) return true;
                return !!ask && withinPanel(el, ask);
            } catch { return false; }
        };
        function chatPanels() {
            const out = [];
            const replay = [];
            try {
                const ask = askPanel();
                for (const p of document.querySelectorAll('ytd-engagement-panel-section-list-renderer[target-id]')) {
                    const id = (p.getAttribute('target-id') || '').toLowerCase();
                    if (p === ask || ASK_PANEL_TARGETS.has(id)) continue;
                    if (!CHAT_PANEL_ID_RE.test(id)) continue;
                    // Keep replay last: restore/hide should prefer the live one.
                    (/replay/.test(id) ? replay : out).push(p);
                }
            } catch {}
            return [...out, ...replay];
        }
        const isReplayPanel = p => /replay/i.test(p?.getAttribute?.('target-id') || '');
        const chatPanelShown = p => {
            if (!p) return false;
            try {
                const v = panelVisibility(p);
                return v !== 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN'
                    && v !== 'ENGAGEMENT_PANEL_VISIBILITY_MINIMIZED'
                    && visible(p);
            } catch { return false; }
        };
        function chatPanelEl() {
            const panels = chatPanels();
            // Prefer the panel that is actually open: a fullscreen layout can
            // keep a hidden watch-page panel in the DOM, and choosing the
            // first match would then report "chat closed" while one is shown.
            return panels.find(chatPanelShown) || panels[0] || null;
        }
        // Our CSS class is a visual cloak, not YouTube's state. Measure (and
        // operate) with the class off for an instant: no paint happens in
        // between, so this neither flashes nor fights the fallback.
        function withoutChatCloak(fn) {
            const root = document.documentElement;
            const had = root.classList.contains(CHAT_HIDDEN_CLASS);
            if (had) root.classList.remove(CHAT_HIDDEN_CLASS);
            try { return fn(); } finally { if (had) root.classList.add(CHAT_HIDDEN_CLASS); }
        }
        // A collapsed chat still occupies a slim bar; the CSS fallback is needed
        // there even though the page already considers the chat "not open".
        function chatFrameVisible() {
            try {
                for (const el of document.querySelectorAll(CHAT_FRAME_SEL)) if (visible(el)) return true;
            } catch {}
            return false;
        }
        // One place decides whether the CSS cloak is needed: only while the
        // saved state is "hidden" AND the page itself is not already keeping the
        // chat closed (or a collapsed bar is still on screen). Measuring
        // `leftover` must ignore the cloak itself, otherwise an already-applied
        // class would always report "nothing left".
        //
        // `pageHidesChat` must mean "the page is positively hiding it" (our
        // click worked, or YouTube exposes its own reopen control). Merely not
        // rendered yet is NOT that: dropping the cloak there would flash the
        // chat until the next watchdog tick.
        function syncChatCloak(pageHidden) {
            const leftover = withoutChatCloak(chatFrameVisible);
            applyChatHiddenClass(chatHiddenNow() && (!!leftover || !pageHidden));
        }
        // "Open" as the page sees it: CSS-hidden chat still counts as open.
        function pageChatOpen() {
            return withoutChatCloak(() => {
                try {
                    for (const el of document.querySelectorAll(CHAT_FRAME_SEL)) {
                        try { if (el.collapsed) continue; } catch {}
                        if (el.hasAttribute?.('collapsed') || el.hidden) continue;
                        if (visible(el)) return true;
                    }
                } catch {}
                try {
                    return chatPanels().some(chatPanelShown);
                } catch {}
                return false;
            });
        }
        // The chat's own header (and the fullscreen engagement panel) hold the
        // hide control; once it is gone the page exposes a "show chat" control
        // in the player / watch layout instead.
        function findChatControl(hide) {
            const panel = chatPanelEl();
            const ask = askPanel();
            const roots = [];
            // `bare` = this subtree is unambiguously the chat itself, so a bare
            // "Close"/"閉じる" label is the chat's own ×. The generic
            // #chat-container also hosts other panels, so it needs the word.
            const add = (el, bare) => {
                if (!el || el === ask) return;
                if (ASK_PANEL_TARGETS.has(panelIdAt(el))) return;
                roots.push({ el, bare });
            };
            // 'container' = bare labels only when the candidate is not wrapped
            // in another engagement panel (Ask is filtered out separately).
            add(document.querySelector('#chat-container'), 'container');
            add(panel, true);
            add(document.querySelector('#panels-full-bleed-container'), 'container');
            add(document.querySelector('#panels'), 'container');
            add(document.querySelector('ytd-live-chat-frame'), true);
            add(document.querySelector('ytm-live-chat-frame'), true);
            if (!hide) {
                // Show controls live outside the chat container once it is gone.
                add(document.querySelector('#player'), false);
                add(document.querySelector('ytd-watch-flexy'), false);
            }
            const seen = new Set();
            let best = null, bestScore = 0;
            return withoutChatCloak(() => {
                for (const { el: root, bare } of roots) {
                    const sel = 'button, [role="button"], yt-icon-button, yt-button-renderer, ytd-button-renderer, ytd-toggle-button-renderer, yt-button-shape, tp-yt-paper-icon-button';
                    // Light DOM only: the chat iframe holds message/emoji
                    // controls with "Show …"/"Close" labels that are not the
                    // chat toggle, and the real header controls are outside it.
                    const nodes = [...root.querySelectorAll(sel)];
                    for (const el of nodes) {
                        // Do not mark as seen before the filters below: the
                        // same element can be reached first through
                        // #chat-container (where a bare "Close" is rejected)
                        // and then through the chat panel root (where it is
                        // the chat's own ×). Marking early loses that second
                        // chance and leaves fullscreen chat open.
                        if (seen.has(el)) continue;
                        // Never treat an Ask control as a chat control, even if
                        // the Ask panel shares the chat column. Checked per
                        // candidate by panel id, not just via askPanel().
                        if (inAskPanel(el, ask)) continue;
                        if (!usable(el)) continue;
                        const label = labelOf(el);
                        if (!label || label.length > 60) continue;
                        const hideFlag = chatHideLabel(label);
                        const showFlag = chatShowLabel(label);
                        const exactFlag = chatExactLabel(label);
                        // Show must not pick a hide/collapse label that also
                        // contains "表示" (e.g. "非表示").
                        if (!hide && hideFlag) continue;
                        const matches = hide ? hideFlag : (showFlag || exactFlag);
                        if (!matches) continue;
                        // Only a subtree that is unambiguously the chat accepts
                        // a bare "Close"/"閉じる". Elsewhere the label must
                        // name the chat, so a page "Close" or the emoji picker's
                        // "Show ..." is never clicked.
                        const bareOk = bare === true
                            || (bare === 'container' && (!panelIdAt(el) || CHAT_PANEL_ID_RE.test(panelIdAt(el))));
                        if (!bareOk && !chatWordLabel(label)) continue;
                        // Accepted: remember it so a second root cannot pick
                        // the same (possibly lower-scoring) element again.
                        seen.add(el);
                        // Prefer the authoritative close/show control over a
                        // generic collapse/minimize toggle (which can leave a
                        // slim chat bar around and keep the column reserved).
                        let score = 1;
                        if (hide) {
                            if (hasWord(label, CHAT_CLOSE_NORMS)) score += 2;
                            if (chatWordLabel(label)) score += 1;
                        } else if (showFlag) {
                            score += 2;
                        }
                        if (el.closest?.('ytd-engagement-panel-title-header-renderer')) score += 2;
                        // Prefer the element that actually activates on click.
                        if (el.tagName === 'BUTTON' || el.getAttribute?.('role') === 'button') score += 1;
                        if (score > bestScore) { bestScore = score; best = el; }
                    }
                }
                return best;
            });
        }
        function blurSoon(el) {
            // A focused × button turns Space into "press me again" (hiding or
            // showing chat) instead of play/pause. Release it after the click,
            // whether that click came from the script or from the user.
            setTimeout(() => {
                try {
                    const a = deepActive();
                    // Focus often sits on an inner button/host, not on `el`.
                    if (a && (a === el || withinPanel(a, el))) a.blur();
                    else el?.blur?.();
                } catch {}
            }, 0);
        }
        // Wrapper hosts (yt-icon-button / ytd-button-renderer) do not activate
        // when the host itself is clicked; descend to the real button.
        function chatClickTarget(el) {
            if (!el) return null;
            if (el.tagName === 'BUTTON' || el.tagName === 'A') return el;
            try {
                return el.shadowRoot?.querySelector('button, a')
                    || el.querySelector?.('button, a')
                    || el;
            } catch { return el; }
        }
        function dismissChatPanel() {
            // Direct state override for closing: ensures the fullscreen panel
            // and frame are hidden even if YouTube provides no usable button.
            try {
                for (const p of chatPanels()) {
                    try { p.visibility = 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN'; } catch {}
                    try {
                        if (p.getAttribute('visibility') !== 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN') {
                            p.setAttribute('visibility', 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN');
                        }
                    } catch {}
                }
                for (const f of document.querySelectorAll(CHAT_FRAME_SEL)) {
                    try { if (!f.collapsed) f.collapsed = true; } catch {}
                    try { f.setAttribute('collapsed', ''); } catch {}
                }
            } catch {}
        }
        function restoreChatPanel() {
            // Last resort for showing: the fullscreen chat panel and the
            // collapsed frame both expose their state, so flip it back.
            try {
                // Never open a chat *replay* panel as a substitute for the
                // live chat the user asked for.
                const p = chatPanels().find(x => !isReplayPanel(x)) || null;
                if (p) {
                    try { p.visibility = 'ENGAGEMENT_PANEL_VISIBILITY_EXPANDED'; } catch {}
                    try {
                        if (p.getAttribute('visibility') === 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN') {
                            p.setAttribute('visibility', 'ENGAGEMENT_PANEL_VISIBILITY_EXPANDED');
                        }
                    } catch {}
                }
                for (const f of document.querySelectorAll(CHAT_FRAME_SEL)) {
                    try { if (f.collapsed) f.collapsed = false; } catch {}
                    try { f.removeAttribute('collapsed'); } catch {}
                }
            } catch {}
        }
        // Click YouTube's control until the page agrees. Returns true when the
        // desired state is reached without the CSS fallback.
        async function driveChat(hide, attempts) {
            const reached = () => hide === !pageChatOpen();
            for (let i = 0; i < attempts; i++) {
                if (reached()) return true;
                // If the page removed its show control, a still-connected hide
                // control is usually the same toggle and reopens the panel.
                const el = findChatControl(hide)
                    || (!hide && chatLastHideControl?.isConnected ? chatLastHideControl : null);
                if (!el) {
                    if (hide) {
                        dismissChatPanel();
                        if (await waitFor(() => reached() ? true : null, 400)) return true;
                    }
                    break;
                }
                dbg(`chat ${hide ? 'hide' : 'show'} via`, labelOf(el));
                withoutChatCloak(() => fireClick(chatClickTarget(el)));
                blurSoon(el);
                // Give YouTube a moment to update its layout state (the whole
                // point of using the official control instead of CSS).
                if (await waitFor(() => reached() ? true : null, 1200)) {
                    if (hide) chatLastHideControl = el;
                    return true;
                }
                await new Promise(r => setTimeout(r, 200));
            }
            if (hide && !reached()) {
                dismissChatPanel();
            }
            return reached();
        }
        let chatReconcileUrl = '';
        let chatWatchAt = 0;
        let chatClosedByUs = false;
        let chatClosedAtUrl = '';
        let chatLastHideControl = null;
        let chatPress = null;
        // A genuine user click on the page's own chat control wins over the
        // saved state until the next navigation or Alt+C: automatic reconcile
        // must not undo what the user just did.
        let chatUserOverride = null;
        // How many times we have tried to re-show the chat on a fresh video.
        // YouTube sometimes mounts it late, so one attempt is not enough.
        let chatShowRetries = 0;
        // Every chat state change, manual or automatic, goes through one queue:
        // a late automatic hide must not undo the user's "show" (or vice versa).
        let chatQueue = Promise.resolve();
        function enqueueChat(fn) {
            const run = () => Promise.resolve().then(fn).catch(e => dbg('chat action failed', e));
            chatQueue = chatQueue.then(run, run);
            return chatQueue;
        }
        // One pending timer per delay: repeated fullscreen toggles must not
        // stack reconciles, but the early and late passes both survive.
        const chatTimers = new Map();
        function scheduleChatReconcile(force, delay = 1200) {
            const url = location.href;
            if (!force && chatReconcileUrl === url) return;
            chatReconcileUrl = url;
            chatWatchAt = 0;
            clearTimeout(chatTimers.get(delay));
            chatTimers.set(delay, setTimeout(() => {
                chatTimers.delete(delay);
                void reconcileChat();
            }, delay));
        }
        // Cheap "is there a chat area here at all" test: without this the
        // watchdog would scan the whole watch page every second on VODs where
        // the saved state happens to be "hidden".
        function chatAreaPresent() {
            try {
                return !!document.querySelector('#chat-container')
                    || !!document.querySelector(CHAT_FRAME_SEL)
                    || !!chatPanelEl()
                    || !!document.querySelector('ytd-watch-flexy[is-live]');
            } catch { return false; }
        }
        // Yield / show controls live outside the chat container, so searching
        // them is the expensive part; a short cache keeps the watchdog cheap.
        let chatShowProbe = { at: 0, el: null, url: '' };
        function chatShowControl() {
            const now = Date.now();
            const c = chatShowProbe;
            // Measure with the cloak off: our class hides the control, so a
            // cached element would look gone while it is merely covered.
            if (c.el && c.el.isConnected && c.url === location.href && now - c.at < 1000
                && withoutChatCloak(() => visible(c.el))) return c.el;
            const el = findChatControl(false);
            chatShowProbe = { at: now, el, url: location.href };
            return el;
        }
        // Whether this page has a live chat at all. A closed chat often loses
        // its frame/panel entirely and leaves only YouTube's own "show chat"
        // control, so that control counts too: otherwise Alt+C could never
        // reopen the chat again after a manual ×.
        function hasChatOnPage() {
            try {
                return !!document.querySelector(CHAT_FRAME_SEL) || !!chatPanelEl() || !!chatShowControl();
            } catch { return false; }
        }
        // The page itself is keeping the chat closed. Only a real show control
        // or a close we performed on *this* URL counts: an unrendered frame
        // must keep the CSS cloak, and a close from the previous video must
        // not leak into the next one.
        function pageHidesChat() {
            if (pageChatOpen()) return false;
            if (chatShowControl()) return true;
            // Closed through the page on *this* URL. A frame that is merely
            // not painted yet is covered by `chatFrameVisible()` inside
            // syncChatCloak, so no extra "frame exists" guard is needed; after
            // a navigation chatClosedAtUrl no longer matches and the cloak
            // stays until the new page proves its state.
            return chatClosedByUs && chatClosedAtUrl === keyOf(location.href);
        }
        function markChatClosedByUs(closed) {
            chatClosedByUs = closed;
            // Keyed like tempChatHidden: a `&t=` change on the same video must
            // not invalidate the proof that we closed the chat.
            chatClosedAtUrl = closed ? keyOf(location.href) : '';
        }
        // Bring the page back to the saved state after SPA navigation /
        // fullscreen changes, where YouTube rebuilds the chat and forgets it
        // was closed by us. The CSS cloak is re-derived on every exit path so
        // the page state and the fallback never disagree.
        function reconcileChat() {
            return enqueueChat(async () => {
                if (chatUserOverride !== null) return;
                if (!hasChatOnPage()) {
                    // The fresh page may not have mounted its chat yet. If the
                    // saved state says "shown" and we closed it on the previous
                    // video, keep retrying instead of leaving it closed.
                    if (!chatHiddenNow() && chatClosedByUs && chatShowRetries < 3) {
                        chatShowRetries += 1;
                        scheduleChatReconcile(true, 1800);
                    }
                    return;
                }
                if (chatHiddenNow()) {
                    if (pageChatOpen() && await driveChat(true, 1)) {
                        markChatClosedByUs(true);
                        dbg('chat hidden via page control');
                    }
                    syncChatCloak(pageHidesChat());
                    return;
                }
                // A per-video hide must not survive into the next video: reopen
                // only when we are the ones who closed it.
                if (!chatClosedByUs) { syncChatCloak(false); return; }
                if (!(await driveChat(false, 1))) restoreChatPanel();
                if (!pageChatOpen()) await waitFor(() => pageChatOpen() ? true : null, 800);
                if (pageChatOpen()) {
                    markChatClosedByUs(false);
                    chatShowRetries = 0;
                    dbg('chat restored after video change');
                } else if (chatShowRetries < 3) {
                    // The fresh page may not have mounted its chat yet: try
                    // again instead of leaving the previous video's hide.
                    chatShowRetries += 1;
                    scheduleChatReconcile(true, 1800);
                }
                syncChatCloak(false);
            });
        }
        // The first reconcile can run before YouTube renders the live chat. Keep
        // checking while the saved state says hidden, but back off when this
        // layout offers no control (the CSS fallback still applies).
        function chatWatchTick() {
            if (chatUserOverride !== null || !chatHiddenNow()) return;
            const now = Date.now();
            if (now < chatWatchAt) return;
            // Without a chat there is nothing to look at: poll slowly instead
            // of scanning the page on every heartbeat.
            if (!chatAreaPresent()) { chatWatchAt = now + 5000; return; }
            if (!hasChatOnPage()) { chatWatchAt = now + 2000; return; }
            chatWatchAt = now + 2000;
            void enqueueChat(async () => {
                if (chatUserOverride !== null || !chatHiddenNow()) return;
                let hid = false;
                if (pageChatOpen()) {
                    hid = await driveChat(true, 1);
                    if (hid) dbg('chat hidden via page control');
                    // The page refuses to close it: back off; CSS keeps it out
                    // of sight in the meantime.
                    else chatWatchAt = Date.now() + 60000;
                }
                if (pageHidesChat()) markChatClosedByUs(true);
                syncChatCloak(pageHidesChat());
                // Settled (hidden either by the page or by us): a slow recheck
                // is enough for late remounts.
                if (hid || !pageChatOpen()) chatWatchAt = Date.now() + 5000;
            });
        }
        function toggleLiveChat(temporary) {
            return enqueueChat(() => applyChatToggle(temporary));
        }
        async function applyChatToggle(temporary) {
            let detail = '';
            // Nothing to drive on this video: leave the saved preference alone.
            // Flipping it here would silently turn "hidden" on for the next
            // live stream just because Alt+C was pressed on a normal video.
            // The manual override is kept too: the user will return to the
            // live page where it still applies.
            if (!hasChatOnPage()) {
                // Keep any "we closed it" memory: it still applies to the live
                // page the user returns to.
                setStatus('Live chat (not on this page)', '#616161');
                return;
            }
            // A deliberate Alt+C supersedes whatever the page did by hand.
            chatUserOverride = null;
            // Decide from what is actually on screen, not from the saved flag:
            // a per-video override or a manual page toggle can make the saved
            // value point the opposite way, which would make Alt+C do nothing.
            const next = pageChatOpen() && !document.documentElement.classList.contains(CHAT_HIDDEN_CLASS);
            if (temporary) {
                // No reason to keep an override that matches the saved state.
                tempChatHidden = next === chatHidden() ? null : next;
                detail = ' (this video)';
            } else {
                tempChatHidden = null;
                try { store.set(CHAT_KEY, next ? '1' : '0'); } catch {}
            }
            chatShowRetries = 0;
            let official = false;
            try { official = await driveChat(next, 2); } catch {}
            if (!next) {
                if (!official) restoreChatPanel();
                // restoreChatPanel only writes state; YouTube applies it later.
                const shown = official || await waitFor(() => pageChatOpen() ? true : null, 800);
                markChatClosedByUs(!shown);
                if (shown) chatLastHideControl = null;
                syncChatCloak(false);
                // Never claim success while the chat is still hidden: the saved
                // preference says shown, but this page did not comply.
                setStatus(shown ? `Live chat shown${detail}` : 'Live chat show failed', shown ? '#616161' : '#c62828', !shown);
                return;
            }
            markChatClosedByUs(official);
            // The CSS class is the fallback, not a second layer on top of a
            // successful page action (that would hide YouTube's own "show chat"
            // entry point and keep the double state alive). A collapsed bar that
            // is still on screen is the exception: it has to go too.
            syncChatCloak(official);
            if (!official) dbg('chat hide: no usable page control, using CSS');
            // The CSS fallback covers frames and bars, but not a fullscreen
            // chat *panel*. Only that case is a real failure (measuring
            // pageChatOpen() here would also flag a successfully cloaked frame).
            if (!official && chatPanels().some(chatPanelShown)) {
                setStatus(`Live chat hide failed${detail}`, '#c62828', true);
                return;
            }
            setStatus(`Live chat hidden${detail}${official ? '' : ' (CSS fallback)'}`, '#616161');
        }
        // A real click inside the chat area (the page's ×, or its show control)
        // must not leave focus on that button: Space would re-activate it
        // instead of the player. This is the manual-click counterpart of Alt+C.
        // Label matching alone is not enough: YouTube's × is often a bare
        // "Close"/"閉じる", so any trusted click on a control inside the chat
        // area qualifies.
        // null = no user-visible change worth latching. Pure so the truth table
        // can be exercised from the tests.
        function chatLatchTarget(before, after, url, nowUrl) {
            if (url !== nowUrl || after === before) return null;
            return after ? 'shown' : 'hidden';
        }
        // Some YouTube toggles flip on pointerdown, which would make the state
        // captured at click time already the "after" value. Remember the state
        // before the press (only around the chat / player area).
        document.addEventListener('pointerdown', e => {
            if (!e.isTrusted) return;
            try {
                const near = !!e.target?.closest?.(`#chat-container, ${CHAT_FRAME_SEL}, #player, #secondary, #panels-full-bleed-container, #panels`);
                if (near) {
                    // A manual toggle may take a few hundred ms to show up in
                    // the DOM. Keep the watchdog from closing the chat the user
                    // just opened during the sampling window below.
                    chatWatchAt = Math.max(chatWatchAt, Date.now() + 2500);
                    chatPress = { open: pageChatOpen(), url: location.href, at: Date.now() };
                } else {
                    chatPress = null;
                }
            } catch { chatPress = null; }
        }, true);
        document.addEventListener('click', e => {
            if (!e.isTrusted) return;
            try {
                const btn = e.target?.closest?.('button, [role="button"], [role="menuitem"], yt-icon-button, yt-button-renderer, ytd-button-renderer, ytd-menu-service-item-renderer, tp-yt-paper-icon-button, tp-yt-paper-item, a');
                if (!btn) return;
                // Our own status pill mentions "live chat" but is not a control.
                if (isOwn(btn)) return;
                // The Ask panel can share #chat-container; never treat it as chat.
                if (inAskPanel(btn)) return;
                const panel = chatPanelEl();
                // composedPath covers shadow roots (closest does not cross them)
                // and still works when chatPanelEl() cannot resolve a panel.
                const inChat = !!(e.target.closest?.(`#chat-container, ${CHAT_FRAME_SEL}, #panels-full-bleed-container, #panels`)
                    || (panel && withinPanel(e.target, panel))
                    || (e.composedPath?.() || []).some(n => n?.matches?.(`#chat-container, ${CHAT_FRAME_SEL}, #panels-full-bleed-container, #panels`)));
                if (!inChat) {
                    // Video cards / queue items are links outside the player;
                    // their titles can mention chat ("How to show chat") and
                    // must not latch the watchdog off. Narrow on purpose: a
                    // mobile "show chat" control may itself be an <a>.
                    if (btn.matches?.('a[href]') && !btn.closest?.('#player')
                        && btn.closest?.('ytd-rich-item-renderer, ytd-compact-video-renderer, ytd-video-renderer, ytd-playlist-panel-video-renderer, ytd-grid-video-renderer, ytm-video-with-context-renderer, ytm-compact-video-renderer')) return;
                    const label = labelOf(btn);
                    if (label.length > 60) return;
                    // The player's toggle is often just "Live chat"/"チャット",
                    // so an exact label counts as a chat control too.
                    const named = chatWordLabel(label)
                        && (chatHideLabel(label) || chatShowLabel(label) || chatExactLabel(label));
                    if (!named) return;
                }
                // The user just changed the chat themselves: remember what they
                // chose so the automatic watchdog does not revert it moments
                // later. Only a real state change counts, so chat menu/filter
                // clicks do not latch the watchdog off. Cleared on navigation
                // and on the next Alt+C.
                const url = location.href;
                const pressed = chatPress;
                const before = pressed && pressed.url === url && Date.now() - pressed.at < 1000
                    ? pressed.open
                    : pageChatOpen();
                chatPress = null;
                // The page may reflect the change slowly (lazy frame mount), so
                // sample a few times and latch on the first real difference.
                // Missing it would let the watchdog close the chat the user
                // just opened.
                let latched = false;
                const sample = () => {
                    if (latched) return;
                    try {
                        const target = chatLatchTarget(before, pageChatOpen(), url, location.href);
                        if (!target) return;
                        latched = true;
                        chatUserOverride = target;
                        // A manual change is authoritative: drop the CSS cloak
                        // when the page now shows the chat, and re-derive it when
                        // the page closed it (leftover bars still get covered).
                        if (target === 'shown') applyChatHiddenClass(false);
                        else syncChatCloak(pageHidesChat());
                    } catch {}
                };
                for (const delay of [150, 400, 900, 1800]) setTimeout(sample, delay);
                blurSoon(btn);
            } catch {}
        }, true);

        // ---- diagnostics (Alt+H) ----
        // Read-only snapshot of every DOM hook the script depends on, for when
        // YouTube changes its markup. Console output + a global entry point.
        function collectDiagnostics() {
            const panel = askPanel();
            const input = findChatInput(panel);
            const ask = findAsk();
            const composers = composerPairs(panel).map((p, i) => {
                const cls = (p.ta.className?.baseVal ?? p.ta.className ?? '').toString();
                return {
                    index: i,
                    tag: p.ta.tagName.toLowerCase(),
                    official: cls.includes('chatInputViewModelChatInput'),
                    visible: visible(p.ta),
                    hiddenByScript: markedHidden(p.host),
                    chars: inputText(p.ta).length
                };
            });
            const data = {
                version: VERSION,
                href: location.href,
                enabled,
                processing,
                runningKey,
                pendingKey,
                lastKey,
                retry: { ...retryInfo },
                playlist: { mode: playlistMode(), lastList },
                chat: {
                    globalHidden: chatHidden(),
                    thisVideoOverride: tempChatHidden,
                    classApplied: document.documentElement.classList.contains(CHAT_HIDDEN_CLASS),
                    pageOpen: pageChatOpen(),
                    control: (() => {
                        const c = findChatControl(!chatHiddenNow());
                        return c ? labelOf(c) : null;
                    })()
                },
                panel: {
                    found: !!panel,
                    targetId: panel?.getAttribute('target-id') || null,
                    visibility: panelVisibility(panel),
                    open: panelOpen()
                },
                askButton: ask ? { tag: ask.tagName.toLowerCase(), label: labelOf(ask) } : null,
                input: input ? {
                    tag: input.tagName.toLowerCase(),
                    official: /chatInputViewModelChatInput/.test((input.className?.baseVal ?? input.className ?? '').toString()),
                    chars: inputText(input).length,
                    visible: visible(input)
                } : null,
                composers,
                queue: (() => {
                    const p = queuePanel();
                    const popups = visiblePopups();
                    return {
                        visible: !!p,
                        title: queueTitleText(p),
                        queueContext: isQueueContext(p),
                        listParam: listIdOf(location.href),
                        menuOpen: popups.length > 0,
                        menuLabels: popups.length ? queueMenuLabels(popups[popups.length - 1]) : []
                    };
                })(),
                chips: panelChips(panel).length,
                panelBodyChars: panelBodyLen(panel),
                language: uiLang(),
                prompt: promptText().slice(0, 120),
                focusGuard: {
                    armed: focusGuard,
                    sawOpen: focusGuardSawOpen,
                    hits: focusGuardHits,
                    quietUntil: focusGuardQuietUntil
                },
                doc: { hidden: document.hidden, prerendering: !!document.prerendering }
            };
            try {
                console.groupCollapsed(`[Auto Summarize] diagnostics v${VERSION}`);
                console.log(data);
                if (composers.length) console.table(composers);
                console.groupEnd();
            } catch {}
            return data;
        }
        try { window.__ytAutoSumDiagnostics = collectDiagnostics; } catch {}

        // ---- queue: remove the first item (Alt+Q) ----
        // Only YouTube's queue is touched. The queue is rendered by the same
        // panel as a saved playlist and, on current builds, its item menu says
        // "再生リストから削除" (the queue is a temporary playlist). That label is
        // therefore accepted only when the panel is known to be the queue:
        // no list= in the URL, or a queue title. Manual key, no confirmation.
        const QUEUE_PANEL_SEL = 'ytd-playlist-panel-renderer#playlist';
        const QUEUE_ITEM_SEL = 'ytd-playlist-panel-video-renderer';
        const QUEUE_REMOVE_LABELS = ['キューから削除', 'キューから削除する', 'キューから外す',
            'Remove from queue', 'Remove from Queue', 'Remove from the queue',
            'Aus der Warteschlange entfernen', 'Retirer de la file d\'attente',
            'Quitar de la cola', 'Rimuovi dalla coda', 'Verwijderen uit wachtrij',
            'Usuń z kolejki', 'Удалить из очереди', 'Kuyruktan kaldır', '큐에서 삭제',
            '从队列中移除', '從佇列中移除', 'Lös ut ur kön', 'Fjern fra køen', 'Poista jonosta'];
        const QUEUE_REMOVE_NORMS = QUEUE_REMOVE_LABELS.map(norm);
        const QUEUE_REMOVE_RE = /キュー.*(削除|外)|(remove|delete).*queue|queue.*(remove|delete)/;
        const QUEUE_TITLE_LABELS = ['キュー', 'Queue', 'Warteschlange', 'File d\'attente', 'Cola', 'Coda',
            'Wachtrij', 'Kolejka', 'Очередь', 'Kuyruk', '대기열', '队列', '佇列', 'Kö', 'Kø', 'Jono'];
        const QUEUE_TITLE_NORMS = QUEUE_TITLE_LABELS.map(norm);
        const QUEUE_PLAYLIST_REMOVE_LABELS = ['再生リストから削除', 'Remove from playlist', 'Remove from Playlist',
            'Aus der Playlist entfernen', 'Retirer de la playlist', 'Quitar de la lista de reproducción',
            'Rimuovi dalla playlist', 'Verwijderen uit afspeellijst', 'Usuń z playlisty',
            'Удалить из плейлиста', 'Oynatma listesinden kaldır', '재생목록에서 삭제',
            '从播放列表中移除', '從播放清單中移除'];
        const QUEUE_PLAYLIST_REMOVE_NORMS = QUEUE_PLAYLIST_REMOVE_LABELS.map(norm);
        const QUEUE_PLAYLIST_REMOVE_RE = /(再生リスト|プレイリスト).*削除|(remove|delete).*playlist|playlist.*(remove|delete)/;
        function queuePanel() {
            try {
                const p = document.querySelector(QUEUE_PANEL_SEL);
                return p && visible(p) ? p : null;
            } catch { return null; }
        }
        function queueTitleText(panel) {
            try {
                const el = panel?.querySelector('#header-description h3') || panel?.querySelector('#header-description');
                return norm(el?.textContent || '');
            } catch { return ''; }
        }
        function isQueueContext(panel) {
            if (!panel) return false;
            // A saved playlist / radio always carries list= in the URL; the
            // queue does not. The title check covers opening the queue while a
            // playlist video is playing. Exact match only: prefix matching on
            // short localized words ("Cola", "Ko") would be too loose.
            if (!listIdOf(location.href)) return true;
            const t = queueTitleText(panel);
            return QUEUE_TITLE_NORMS.includes(t);
        }
        function queueMenuItems(root) {
            return deepAll(root || document, 'ytd-menu-popup-renderer [role="menuitem"], ytd-menu-popup-renderer ytd-menu-service-item-renderer, ytd-menu-popup-renderer ytd-menu-navigation-item-renderer, tp-yt-iron-dropdown [role="menuitem"], [role="menuitem"]')
                .filter(el => !isOwn(el) && visible(el));
        }
        function queueMenuLabels(root) {
            try { return [...new Set(queueMenuItems(root).map(el => labelOf(el)).filter(Boolean))]; }
            catch { return []; }
        }
        function visiblePopups() {
            try {
                // Actual dropdowns only: a generic [role="menu"] can belong to
                // the Ask panel and must not block or be mistaken for the
                // item menu.
                return [...document.querySelectorAll('ytd-menu-popup-renderer, tp-yt-iron-dropdown')]
                    .filter(el => !isOwn(el) && visible(el));
            } catch { return []; }
        }
        function menuPopupOpen() {
            return visiblePopups().length > 0;
        }
        function queueMenuTarget(el) {
            try {
                if (!el) return el;
                // The node may already be the clickable item; do not descend
                // into an unrelated nested button in that case.
                if (el.matches?.('tp-yt-paper-item, a, button')) return el;
                return el.querySelector?.('tp-yt-paper-item, a, button')
                    || el.closest?.('tp-yt-paper-item,[role="menuitem"]')
                    || el;
            } catch { return el; }
        }
        function queueFirstMenuButton(item) {
            try {
                // Prefer the item's own menu; the button[aria-label] fallback is
                // separate so a non-menu button earlier in the DOM cannot win.
                // Visibility is not required: YouTube reveals the "..." button
                // on hover, and its click handler works while it is CSS-hidden.
                return item.querySelector('ytd-menu-renderer button, ytd-menu-renderer yt-icon-button, #menu button')
                    || item.querySelector('button[aria-label]');
            } catch { return null; }
        }
        function wakeQueueItem(item) {
            // Hovering/scroll-revealing a queue row is internal plumbing; the
            // page behind the queue panel must not move because of it.
            const pos = viewportPos();
            try {
                item.scrollIntoView({ block: 'nearest' });
                // Put the viewport back before anything is painted; the timers
                // below only cover late layout passes.
                keepViewport(pos);
                const o = { bubbles: true, cancelable: true, composed: true, view: window };
                item.dispatchEvent(new PointerEvent('pointerover', { ...o, pointerId: 1, isPrimary: true }));
                item.dispatchEvent(new PointerEvent('pointerenter', { ...o, pointerId: 1, isPrimary: true, bubbles: false }));
                item.dispatchEvent(new MouseEvent('mouseover', o));
                item.dispatchEvent(new MouseEvent('mouseenter', { ...o, bubbles: false }));
                item.dispatchEvent(new MouseEvent('mousemove', o));
            } catch {}
            finally {
                // Hidden tabs never fire rAF, so a timer is the safety net:
                // the menu still gets its frame before the page is restored.
                requestAnimationFrame(() => keepViewport(pos));
                setTimeout(() => keepViewport(pos), 50);
            }
        }
        function findQueueRemoveItem(root) {
            const items = queueMenuItems(root);
            const direct = items.find(el => QUEUE_REMOVE_NORMS.includes(labelOf(el)))
                || items.find(el => QUEUE_REMOVE_RE.test(labelOf(el)));
            if (direct) return direct;
            if (!isQueueContext(queuePanel())) return null;
            return items.find(el => QUEUE_PLAYLIST_REMOVE_NORMS.includes(labelOf(el)))
                || items.find(el => QUEUE_PLAYLIST_REMOVE_RE.test(labelOf(el)))
                || null;
        }
        let queueBusy = false;
        let queueLastAt = 0;
        // Only a menu this script opened for the chosen item may be used: a
        // menu the user opened for another item must never decide what gets
        // deleted (there is no confirmation).
        let queuePopup = null;
        let queuePopupItem = null;
        function clearQueuePopup() {
            queuePopup = null;
            queuePopupItem = null;
        }
        async function removeFirstQueueItem() {
            if (queueBusy) { setStatus('Queue: busy', '#1565c0'); return false; }
            // No confirmation by design, so a double-tap must not eat two.
            if (Date.now() - queueLastAt < 700) { setStatus('Queue: wait', '#ef6c00'); return false; }
            queueBusy = true;
            try {
                const panel = queuePanel();
                if (!panel) { dbg('queue panel not visible'); setStatus('Queue: not visible', '#ef6c00', true); return false; }
                const item = [...panel.querySelectorAll(QUEUE_ITEM_SEL)].find(visible);
                if (!item) { dbg('queue is empty'); setStatus('Queue: empty', '#ef6c00', true); return false; }
                const count = panel.querySelectorAll(QUEUE_ITEM_SEL).length;
                wakeQueueItem(item);
                const btn = queueFirstMenuButton(item);
                if (!btn) { dbg('queue item menu not found'); setStatus('Queue: no menu', '#c62828', true); return false; }
                setStatus('Queue: removing', '#1565c0');
                let popup = null;
                if (queuePopup && queuePopup.isConnected && visible(queuePopup) && queuePopupItem === item) {
                    popup = queuePopup;
                } else if (menuPopupOpen()) {
                    // Some other menu is already open (another item, share
                    // dialog, ...). Refuse instead of guessing.
                    dbg('another menu is open; close it first');
                    setStatus('Queue: close menu first', '#ef6c00', true);
                    return false;
                } else {
                    fireClick(clickable(btn));
                    popup = await waitFor(() => visiblePopups()[0] || null, TIMING.menu);
                    if (popup) {
                        queuePopup = popup;
                        queuePopupItem = item;
                    }
                }
                if (!popup) {
                    const q = isQueueContext(panel);
                    dbg('queue menu did not open', { isQueue: q, title: queueTitleText(panel) });
                    setStatus(q ? 'Queue: menu unknown' : 'Queue: not a queue', '#ef6c00', true);
                    return false;
                }
                const remove = await waitFor(() => findQueueRemoveItem(popup), TIMING.menu);
                if (!remove) {
                    // Leave the menu open: it is useful for a manual click and
                    // its labels are the next debugging clue. Never press
                    // Escape here (it would close the Ask panel too).
                    const q = isQueueContext(panel);
                    dbg('queue remove item not found', { isQueue: q, title: queueTitleText(panel), labels: queueMenuLabels(popup) });
                    setStatus(q ? 'Queue: menu unknown' : 'Queue: not a queue', '#ef6c00', true);
                    return false;
                }
                fireClick(queueMenuTarget(remove));
                const gone = await waitFor(() => {
                    const p = queuePanel();
                    if (!p) return true;
                    return p.querySelectorAll(QUEUE_ITEM_SEL).length < count ? true : null;
                }, TIMING.queue);
                if (!gone) { dbg('queue item did not disappear'); setStatus('Queue: not removed', '#c62828', true); return false; }
                clearQueuePopup();
                dbg('first queue item removed');
                queueLastAt = Date.now();
                setStatus('Queue: removed', '#2e7d32');
                return true;
            } finally {
                queueBusy = false;
            }
        }
        // Custom prompt (Alt+P): stored text wins over the auto prompt.
        // Empty clears it back to auto.
        function editCustomPrompt() {
            let cur = '';
            try { cur = store.get(PROMPT_KEY) || ''; } catch {}
            let next = null;
            try { next = window.prompt('Custom summarize prompt (empty = auto):', cur); } catch { return; }
            if (next === null) return;
            try { store.set(PROMPT_KEY, next.trim().slice(0, 500)); } catch {}
            setStatus(next.trim() ? `Prompt: custom` : 'Prompt: auto', '#616161');
        }
        // Playlist mode (Alt+O): 'each' summarizes every video, 'once' only the
        // first video of each list. Manual Alt+R bypasses 'once'.
        let bypassOnce = false;
        const playlistMode = () => {
            try { return store.get(PLAYLIST_KEY) === 'once' ? 'once' : 'each'; }
            catch { return 'each'; }
        };
        function togglePlaylistMode() {
            const next = playlistMode() === 'once' ? 'each' : 'once';
            try { store.set(PLAYLIST_KEY, next); } catch {}
            setStatus(`Playlist: ${next}`, '#616161');
        }
        const listIdOf = href => {
            try { return new URL(href).searchParams.get('list') || ''; } catch { return ''; }
        };
        let lastList = '';
        // Simple on/off toggle with no side effects.
        function toggle() {
            enabled = !enabled;
            store.set(enabled ? '1' : '0');
            setStatus('', '#616161');
        }
        // Manual run: same as pill click (reset state, run now).
        // Bypasses the runningKey guard so an explicit request is never dropped,
        // but dedupes while one is already queued.
        function runNow() {
            dbg('manual run');
            lastKey = ''; clearRetry();
            bypassOnce = true;
            if (processing) { if (!pendingKey) pendingKey = keyOf(location.href); return; }
            requestRun();
        }
        window.addEventListener('keydown', e => {
            if (!e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
            // Shift only means something for the per-video chat override.
            if (e.shiftKey && e.code !== 'KeyC') return;
            if (!HOTKEYS.has(e.code)) return;
            const t = e.target;
            if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
            e.preventDefault();
            if (e.code === 'KeyS') toggle();
            else if (e.code === 'KeyR') runNow();
            else if (e.code === 'KeyP') editCustomPrompt();
            else if (e.code === 'KeyO') togglePlaylistMode();
            else if (e.code === 'KeyC') void toggleLiveChat(e.shiftKey);
            else if (e.code === 'KeyH') { collectDiagnostics(); setStatus('Diagnostics in console', '#616161'); }
            else if (e.code === 'KeyQ') void removeFirstQueueItem().catch(() => {});
            else void closeAskPanel().catch(() => {});
        });
        // Background tabs throttle timers; re-check when visible again.
        document.addEventListener('visibilitychange', () => {
            if (!document.prerendering && document.visibilityState === 'visible') {
                idleTicks = 0;
                onUrlChange();
                requestRun();
            }
        });

        // ---- main flow ----
        const isWatchUrl = href => {
            try {
                const u = new URL(href, location.origin);
                return u.pathname === '/watch' || u.pathname === '/shorts' || u.pathname.startsWith('/shorts/');
            }
            catch { return (href || '').includes('/watch'); }
        };
        const keyOf = href => {
            try {
                const u = new URL(href);
                return u.searchParams.get('v') || u.pathname.split('/').filter(Boolean).pop() || href;
            } catch { return href; }
        };
        // A manual chat choice belongs to one video. Only a real video change
        // may drop it: `&t=` / queue parameters on the same id must not, or the
        // watchdog would undo a manual "show" moments later.
        function shouldResetChatOverride(prev, cur) {
            return keyOf(cur) !== keyOf(prev);
        }
        function scheduleRetry(key) {
            try {
                const now = Date.now();
                const info = retryInfo[key] || { count: 0, first: now };
                if (now - info.first > 60000) { info.count = 0; info.first = now; }
                info.count += 1;
                retryInfo[key] = info;
                if (info.count <= 2) {
                    const k = key;
                    setTimeout(() => {
                        try { if (keyOf(location.href) !== k) delete retryInfo[k]; } catch {}
                        requestRun();
                    }, 5000);
                    return true;
                }
            } catch {}
            return false;
        }
        function clearRetry(key) {
            try { delete retryInfo[key || keyOf(location.href)]; } catch {}
        }
        function requestRun() {
            if (!enabled) return;
            const k = keyOf(location.href);
            if (processing) {
                if (k !== lastKey && k !== runningKey) pendingKey = k;
                if (pendingKey) setStatus('Queued', '#1565c0');
                return;
            }
            void runAutoSummarize().catch(() => {});
        }
        const flexyVideoId = () => {
            try { return document.querySelector('ytd-watch-flexy')?.getAttribute('video-id') || null; }
            catch { return null; }
        };
        async function waitForVideoReady(vid) {
            if (!vid || !document.querySelector('ytd-watch-flexy')) return true;
            return !!(await waitFor(() => flexyVideoId() === vid ? true : null, TIMING.video));
        }
        const playerError = () => {
            try {
                const e = document.querySelector('ytd-player-error-message-renderer');
                return (e && visible(e)) ? (norm(e.textContent).slice(0, 80) || 'player error') : null;
            } catch { return null; }
        };
        // Logged-out users never get Ask. Used for an actionable status hint.
        function isLoggedIn() {
            try { return !!document.querySelector('button#avatar-btn'); }
            catch { return true; }
        }
        function askReady() {
            if (panelOpen()) return askPanel();
            if (findSummarize()) return askPanel();
            const p = askPanel();
            if (p && findChatInput(p)) return p;
            return null;
        }

        async function runAutoSummarize() {
            if (!enabled || processing) return;
            if (!isWatchUrl(location.href)) return;
            const key = keyOf(location.href);
            if (lastKey === key) return;
            // Manual runs (Alt+R / pill click) bypass it. Consumed immediately at
            // read so an early return cannot leak the flag into a later auto run.
            // (A failed manual run's auto-retry is the same key, which never
            // hits the once-skip since unclaimed lists aren't recorded.)
            const manual = bypassOnce;
            bypassOnce = false;
            const listId = listIdOf(location.href);
            let claimed = false;
            if (!manual && playlistMode() === 'once' && listId && lastList === listId) {
                dbg('playlist once, skip', key);
                setStatus('Playlist once, skipped', '#616161');
                lastKey = key;
                return;
            }
            processing = true;
            runningKey = key;
            try {
                dbg(`v${VERSION} start`, location.href);
                setStatus('Running', '#1565c0');
                if (!await waitForVideoReady(key)) {
                    dbg('video DOM not ready, retryable');
                    setStatus('Idle (retryable)', '#ef6c00');
                    if (!scheduleRetry(key)) lastKey = key;
                    return;
                }
                const perrBefore = playerError();
                setStatus('Waiting for buttons', '#1565c0');
                await waitFor(() => {
                    try {
                        const els = document.querySelectorAll('ytd-watch-metadata button,#actions button,ytd-watch-metadata [role="button"],#actions [role="button"]');
                        for (const el of els) { if (!isOwn(el) && !isThirdParty(el) && visible(el)) return true; }
                        return null;
                    } catch { return null; }
                }, TIMING.actions);
                const perrAfter = playerError();
                if (perrBefore && perrAfter) {
                    dbg('unplayable, skip', perrAfter);
                    setStatus('Unplayable, skipped', '#616161');
                    lastKey = key;
                    return;
                }
                if (!perrBefore && perrAfter) {
                    dbg('unplayable detected, retry');
                    setStatus('Idle (retryable)', '#ef6c00');
                    if (!scheduleRetry(key)) lastKey = key;
                    return;
                }
                // New video with the previous chat still open: close it fully
                // (verified) so the old summary cannot linger and block the new
                // post. A bare toggle is not enough — stale sessions survive it.
                if (panelOpen()) {
                    dbg('reset stale chat');
                    setStatus('Refreshing chat', '#1565c0');
                    await closeAskPanel().catch(() => false);
                    // Let the close animation settle before re-opening; an
                    // immediate toggle is a classic miss on the real site.
                    await new Promise(r => setTimeout(r, 800));
                }
                // Arm the focus guard right before the panel opens: that is
                // where YouTube focuses the chat input. It is re-armed here
                // (not earlier) because closing a stale chat disarms it.
                armFocusGuard();
                guardPanelFocus();
                // The entry point is a toggle, so clicking it while the panel
                // is open closes it instead. Never do that: it starts an
                // open/close churn, and every cycle risks one more stacked
                // composer. Reuse whatever is open.
                let opened = panelOpen() ? askPanel() : null;
                if (opened) dbg('panel still open, reusing it');
                else await revealHiddenAsk();
                let askSeen = false;
                for (let attempt = 1; attempt <= 3 && !opened; attempt++) {
                    // A late open from the previous click must not be toggled
                    // shut by the retry.
                    if (panelOpen()) { opened = askPanel(); break; }
                    const ask = await waitFor(findAsk, TIMING.ask);
                    if (!ask) { dbg('Ask not found, check retry'); break; }
                    askSeen = true;
                    dbg(`Ask found (try ${attempt})`, labelOf(ask));
                    fireClick(clickable(ask));
                    opened = await waitFor(askReady, TIMING.ready);
                    if (!opened) dbg(`panel not open (try ${attempt})`);
                }
                if (!opened) {
                    if (scheduleRetry(key)) {
                        dbg('panel not open, retry in 5s');
                        setStatus('Retrying', '#ef6c00');
                        return;
                    }
                    dbg('panel not open, give up');
                    if (askSeen) {
                        setStatus('Failed (panel)', '#c62828', true);
                    } else if (!isLoggedIn()) {
                        dbg('not logged in? Ask needs login');
                        setStatus('Login required?', '#c62828', true);
                    } else {
                        setStatus('No Ask button', '#ef6c00', true);
                    }
                    lastKey = key;
                    return;
                }
                const custom = customPrompt();
                // Custom posts first without waiting for chips; the chip path
                // (and its wait) is only a fallback for direct-post failures.
                let sum = null;
                if (!custom) {
                    sum = await waitFor(findSummarize, TIMING.sum);
                }
                const panel = askPanel();
                healDuplicateComposers(panel);
                const chipLabel = sum ? labelOf(sum) : '';
                const base = { chips: panelChips(panel).length, body: panelBodyLen(panel), label: chipLabel, occ: countOcc(panel, chipLabel), typed: inputText(findChatInput(panel)) };
                // A custom prompt replaces the default chip instead of following it.
                if (sum) { dbg('chip found:', chipLabel); fireClick(clickable(sum)); }
                else if (custom) { dbg('custom prompt, skip chip'); }
                // Custom mode clicks no chip, so nothing is in flight: one
                // synchronous check suffices and saves the full submit timeout.
                // Only the chip path waits for async submit signals.
                let submitted = false;
                try { submitted = submitSignals(panel, base); }
                catch { submitted = false; }
                if (!submitted && !custom) {
                    try { submitted = await waitForSubmitted(base); }
                    catch { submitted = false; }
                }
                if (submitted) { dbg('already submitted, skip'); releaseFocus(); setStatus('Done', '#2e7d32'); if (listId) lastList = listId; lastKey = key; return; }
                // Claiming the list only on verified outcomes (already submitted or
                // posted): a failed first video must not mark the playlist done.
                let ok = false;
                try { ok = await submitPrompt(promptText(), base); }
                catch { ok = false; }
                if (!ok && custom) {
                    // Direct post failed: fall back to the default chip, looked up
                    // fresh and reported explicitly (never a silent substitution).
                    dbg('custom post failed, fallback to chip');
                    const fb = await waitFor(findSummarize, TIMING.sum);
                    const fbBtn = fb ? clickable(fb) : null;
                    if (fbBtn) {
                        fireClick(fbBtn);
                        if (await waitForSubmitted(base)) {
                            dbg('chip fallback submitted');
                            releaseFocus();
                            setStatus('Posted (default chip)', '#ef6c00');
                            claimed = true;
                            if (listId) lastList = listId;
                            lastKey = key;
                            return;
                        }
                    }
                }
                if (ok === 'skipped' || ok === true) { dbg(ok === true ? 'prompt posted' : 'already submitted, skip'); releaseFocus(); setStatus(ok === true ? 'Posted' : 'Done', '#2e7d32'); claimed = true; }
                else { dbg('not posted'); setStatus('Post unverified', '#c62828', true); }
                if (listId && claimed) lastList = listId;
                lastKey = key;
            } catch (e) {
                // Never die silently: the caller swallows the rejection.
                dbg('run failed', e);
                setStatus('Error (see console)', '#c62828', true);
            } finally {
                processing = false;
                runningKey = '';
                // The guard lives exactly as long as the panel a run opened:
                // with nothing open there is no focus left to protect.
                if (!panelOpen()) disarmFocusGuard();
                // Queued re-run request (e.g. manual run, next video): re-resolve
                // the key from the current URL instead of comparing with the
                // just-finished key, which would always discard same-video requests.
                const pend = pendingKey;
                pendingKey = '';
                if (pend && enabled && isWatchUrl(location.href)) {
                    lastKey = '';
                    void runAutoSummarize().catch(() => {});
                }
            }
        }

        // ---- SPA navigation ----
        // @match now covers all YouTube pages so the script stays alive across
        // SPA transitions (home/channel <-> watch). YouTube swaps content via
        // history.pushState without a document reload, so Tampermonkey never
        // re-injects: a watch-only @match leaves later watch pages dead.
        // Central handler: leaving /watch resets per-video state so returning
        // to the same video re-runs instead of hitting the lastKey guard.
        let navTimer = 0;
        function onUrlChange() {
            const cur = location.href;
            if (cur === lastUrl) return;
            const prev = lastUrl;
            const wasWatch = isWatchUrl(prev);
            const isWatch = isWatchUrl(cur);
            lastUrl = cur;
            // A per-video chat override must not leak into the next video, but
            // a `&t=` style change on the same video must keep it.
            const resetChat = shouldResetChatOverride(prev, cur);
            if (resetChat && tempChatHidden !== null) tempChatHidden = null;
            // A manual chat choice only covers the video it was made on (same
            // key: keep it, otherwise the watchdog would undo a manual show).
            if (resetChat) {
                chatUserOverride = null;
                chatShowRetries = 0;
            }
            // The chat-hiding state outlives SPA transitions, so re-apply the
            // style and class after every detected URL change (both are cheap
            // and idempotent).
            installChatCss();
            applyChatHidden();
            scheduleChatReconcile(false);
            if (wasWatch && !isWatch) {
                // Fresh DOM on return: same-video revisit must not be skipped.
                lastKey = '';
                pendingKey = '';
            }
            clearTimeout(navTimer);
            navTimer = setTimeout(requestRun, isWatch ? 500 : 0);
        }
        function hookHistory() {
            try {
                for (const m of ['pushState', 'replaceState']) {
                    const orig = history[m];
                    if (orig && !orig.__ytAutoSumHooked) {
                        const wrapped = function (...args) {
                            const r = orig.apply(this, args);
                            onUrlChange();
                            return r;
                        };
                        wrapped.__ytAutoSumHooked = true;
                        history[m] = wrapped;
                    }
                }
            } catch {}
        }
        lastUrl = location.href;
        installChatCss();
        applyChatHidden();
        // Saved hidden state on a fresh page: close the chat through the page
        // once it has rendered, so fullscreen starts from the same state as a
        // manual ×.
        scheduleChatReconcile(false);
        setStatus('', enabled ? '#616161' : '#9e9e9e');
        hookHistory();
        // One heartbeat: URL changes plus the focus-guard release check.
        setInterval(() => {
            // Hidden tabs still auto-advance, but nothing needs 500ms
            // attention off-screen: poll navigation every 4th tick instead.
            if (document.hidden) {
                if (++idleTicks % 4) return;
            } else {
                idleTicks = 0;
            }
            onUrlChange();
            focusGuardTick();
            chatWatchTick();
            if (enabled && panelOpen()) healDuplicateComposers(askPanel());
        }, 500);
        window.addEventListener('yt-navigate-finish', onUrlChange);
        document.addEventListener('yt-navigate-finish', onUrlChange);
        window.addEventListener('popstate', onUrlChange);
        window.addEventListener('yt-page-data-updated', onUrlChange);
        // Entering/leaving fullscreen rebuilds YouTube's layout state, which is
        // exactly where a CSS-only chat hide used to leave an empty column.
        for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) {
            document.addEventListener(ev, () => {
                // Once immediately (the empty column is visible right away) and
                // once after YouTube has re-rendered the fullscreen layout.
                if (chatHiddenNow()) dismissChatPanel();
                scheduleChatReconcile(true, 0);
                scheduleChatReconcile(true, 900);
            });
        }
        setTimeout(requestRun, 600);
    }
})();
