// ==UserScript==
// @name         efem360 YouTube Katıla Özel Videoları Gizle
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  YouTube masaüstü ve mobil arayüzünde "Katıla özel" (Members only) rozeti taşıyan video kartlarını gizler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @icon         https://www.youtube.com/img/favicon_32.png
// @license      GPL 3.0
// @grant        none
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
    const turkishMembersOnly = /^(?:katıl['’]?a özel|(?:sadece |yalnızca )?üyelere özel|(?:sadece |yalnızca )?üyeler için)$/;
    const hiddenClass = 'tm-members-only-hidden';
    const style = document.createElement('style');
    style.textContent = `:is(${contentSelector}) .${hiddenClass} { display: none !important; }`;

    let content;
    const listeners = new AbortController();

    function clearHiddenCards() {
        for (const card of content?.querySelectorAll('.' + hiddenClass) ?? []) {
            card.classList.remove(hiddenClass);
        }
    }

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
                return [badge.getAttribute('aria-label'), badge.textContent].some((label) => {
                    const text = label?.trim().replace(/\s+/g, ' ') ?? '';
                    return membersOnly.test(text) || turkishMembersOnly.test(text.toLocaleLowerCase('tr-TR'));
                });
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
        clearHiddenCards();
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

    const contentObserver = new MutationObserver(() => {
        if (!content?.isConnected) connect();
    });

    function watchContent() {
        contentObserver.observe(document.body, { childList: true, subtree: true });
        connect();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', watchContent, { once: true, signal: listeners.signal });
        connect();
    } else {
        watchContent();
    }
    const navigationOptions = { capture: true, signal: listeners.signal };
    addEventListener('yt-navigate-finish', connect, navigationOptions);
    addEventListener('yt-page-data-updated', connect, navigationOptions);

    return () => {
        listeners.abort();
        contentObserver.disconnect();
        observer.disconnect();
        clearHiddenCards();
        style.remove();
        content = null;
    };
})();
