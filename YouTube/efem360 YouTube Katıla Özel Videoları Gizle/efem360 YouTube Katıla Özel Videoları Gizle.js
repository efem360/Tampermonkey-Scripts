// ==UserScript==
// @name         efem360 YouTube Katıla Özel Videoları Gizle
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube masaüstü ve mobil arayüzünde "Katıla özel" (Members only) rozeti taşıyan video kartlarını gizler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @icon         https://www.youtube.com/img/favicon_32.png
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js
// @run-at       document-start
// ==/UserScript==

(() => {
    'use strict';

    const contentSelector = 'ytd-page-manager, #page-manager.ytd-app, ytm-app';
    const cardSelector = [
        'ytd-rich-item-renderer', 'ytd-video-renderer', 'ytd-grid-video-renderer',
        'ytd-compact-video-renderer', 'ytd-playlist-video-renderer', 'ytd-playlist-panel-video-renderer',
        'ytd-reel-item-renderer', 'ytd-reel-video-renderer', 'yt-lockup-view-model',
        '.yt-lockup-view-model--wrapper', '.yt-lockup-view-model',
        'ytm-compact-video-renderer', 'ytm-video-with-context-renderer'
    ].join(',');
    const badgeSelector = [
        'ytd-badge-supported-renderer', 'ytd-badge-supported-renderer .badge',
        'ytm-badge', 'yt-badge-shape', 'badge-shape',
        '.yt-badge-shape', '.yt-badge-shape__text'
    ].join(',');
    const membersOnly = /^(?:members?[- ]only|mitglied(?:er)?|nur für mitglieder|exklusiv für mitglieder)$/i;
    const hiddenClass = 'tm-members-only-hidden';
    const style = document.createElement('style');
    style.textContent = `:is(${contentSelector}) .${hiddenClass} { display: none !important; }`;

    let content;

    function cardFor(element) {
        const card = element.closest(cardSelector);
        return card?.closest('ytd-rich-item-renderer') ?? card?.closest('yt-lockup-view-model') ?? card;
    }

    function collectCards(element, cards) {
        if (element.matches(badgeSelector)) cards.add(cardFor(element));
        if (element.classList.contains(hiddenClass)) cards.add(element);
        for (const match of element.querySelectorAll(`${badgeSelector}, .${hiddenClass}`)) {
            cards.add(match.classList.contains(hiddenClass) ? match : cardFor(match));
        }
    }

    function updateCards(cards) {
        for (const card of cards) {
            if (!card || !content.contains(card)) continue;
            const hide = [...card.querySelectorAll(badgeSelector)].some((badge) => {
                if (cardFor(badge) !== card || badge.closest('[hidden]')) return false;
                return [badge.getAttribute('aria-label'), badge.textContent].some((label) =>
                    label && membersOnly.test(label.trim().replace(/\s+/g, ' ')));
            });
            card.classList.toggle(hiddenClass, hide);
        }
    }

    const observer = new MutationObserver((records) => {
        const cards = new Set();
        for (const record of records) {
            const element = record.target instanceof Element ? record.target : record.target.parentElement;
            if (!element) continue;

            if (element.closest(badgeSelector) || record.removedNodes.length) cards.add(cardFor(element));
            if (record.type === 'attributes' && record.attributeName !== 'aria-label') {
                collectCards(element, cards);
            }
            for (const node of record.addedNodes) {
                if (node instanceof Element) collectCards(node, cards);
            }
        }
        updateCards(cards);
    });

    function connect() {
        const nextContent = document.querySelector(contentSelector);
        if (nextContent === content) return;
        observer.disconnect();
        content = nextContent;
        if (!content) return;
        if (!style.isConnected) document.documentElement.append(style);
        observer.observe(content, {
            childList: true, subtree: true, characterData: true,
            attributeFilter: ['aria-label', 'hidden']
        });
        const cards = new Set();
        collectCards(content, cards);
        updateCards(cards);
    }

    function watchContent() {
        new MutationObserver(() => {
            if (!content?.isConnected) connect();
        }).observe(document.body, { childList: true, subtree: true });
        connect();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', watchContent, { once: true });
        connect();
    } else {
        watchContent();
    }
    addEventListener('yt-navigate-finish', connect, true);
    addEventListener('yt-page-data-updated', connect, true);
})();
