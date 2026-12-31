// ==UserScript==
// @name         efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle
// @name:en      efem360 YouTube Hide Live Chat by Default
// @namespace    https://github.com/efem360
// @version      1.1.0
// @description  YouTube masaüstü izleme sayfasındaki canlı sohbeti varsayılan olarak görsel olarak gizler ve oturum içi tercihinizi sayfa geçişlerinde korur.
// @description:en Hides the desktop YouTube live chat visually by default and remembers your preference across navigation in the current tab.
// @author       Kemal Kalender (efem360)
// @match        https://www.youtube.com/*
// @exclude      https://www.youtube.com/embed/*
// @noframes
// @grant        none
// @run-at       document-end
// @license      GPL-3.0-only
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only
 * Independent local UI implementation, 2026; no prior script code reused.
 */
(() => {
    'use strict';
    const prefKey = 'efem360.chatVisibility.v1';
    const hiddenAttr = 'data-efem360-chat-hidden';
    const styleId = 'efem360-chat-visibility-style';
    const buttonClass = 'efem360-chat-visibility-button';
    let expanded = false;
    try { expanded = sessionStorage.getItem(prefKey) === 'shown'; } catch { /* optional session preference */ }
    let current = null;
    let queued = false;

    function installStyle() {
        if (document.getElementById(styleId)) return;
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
            ytd-live-chat-frame[${hiddenAttr}="1"] { display: none !important; }
            .${buttonClass} {
                display: block; width: 100%; box-sizing: border-box; margin: 6px 0;
                padding: 8px 12px; border: 1px solid var(--yt-spec-10-percent-layer, #888);
                border-radius: 12px; background: var(--yt-spec-badge-chip-background, transparent);
                color: var(--yt-spec-text-primary, inherit); font: inherit; cursor: pointer;
            }
            .${buttonClass}:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
        `;
        (document.head || document.documentElement).append(style);
    }

    function label() {
        const tr = document.documentElement.lang.toLowerCase().startsWith('tr');
        return expanded ? (tr ? 'Canlı sohbeti gizle' : 'Hide live chat')
            : (tr ? 'Canlı sohbeti göster' : 'Show live chat');
    }

    function paint() {
        if (!current) return;
        if (expanded) current.frame.removeAttribute(hiddenAttr);
        else current.frame.setAttribute(hiddenAttr, '1');
        current.button.setAttribute('aria-expanded', String(expanded));
        current.button.textContent = label();
    }

    function clear() {
        if (!current) return;
        current.frame.removeAttribute(hiddenAttr);
        current.button.remove();
        current = null;
    }

    function eligible(frame) {
        // Ignore cached/hidden watch layouts; do not force a hidden native container open.
        const parent = frame.parentElement;
        return frame.isConnected && parent && !parent.closest('[hidden], [aria-hidden="true"]')
            && parent.getClientRects().length > 0;
    }

    function reconcile() {
        queued = false;
        if (location.pathname !== '/watch') { clear(); return; }
        const frame = Array.from(document.querySelectorAll('ytd-live-chat-frame')).find(eligible);
        if (!frame) { clear(); return; }
        if (current?.frame === frame) {
            if (!current.button.isConnected || current.button.parentElement !== frame.parentElement) {
                frame.before(current.button);
            }
            return;
        }
        clear();
        installStyle();
        const button = document.createElement('button');
        button.type = 'button';
        button.className = buttonClass;
        button.addEventListener('click', () => {
            if (current?.button !== button) return;
            expanded = !expanded;
            try { sessionStorage.setItem(prefKey, expanded ? 'shown' : 'hidden'); } catch { /* optional */ }
            paint();
        });
        current = {frame, button};
        frame.before(button);
        paint();
    }

    function schedule() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(reconcile);
    }
    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, {childList: true, subtree: true, attributes: true,
        attributeFilter: ['hidden', 'aria-hidden']});
    document.addEventListener('yt-navigate-finish', schedule);
    window.addEventListener('popstate', schedule);
    schedule();
})();
