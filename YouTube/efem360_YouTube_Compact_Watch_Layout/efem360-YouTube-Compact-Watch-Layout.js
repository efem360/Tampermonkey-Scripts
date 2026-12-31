// ==UserScript==
// @name         efem360 YouTube Kompakt İzleme Görünümü
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  YouTube izleme sayfasındaki yan sütun küçük resimlerini küçültür ve video başlıklarını daha okunaklı bir boyuta ayarlar.
// @name:en      efem360 YouTube Compact Watch Layout
// @description:en Makes recommendation thumbnails and titles more compact in the watch-page sidebar.
// @author       Kemal Kalender
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Compact_Watch_Layout
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==
(() => {
    'use strict';

    const styleId = 'efem360-compact-watch-layout';
    const rules = `
        ytd-watch-flexy:not([hidden]) #secondary #related .ytLockupViewModelContentImage {
            width: 33% !important;
        }
        ytd-watch-flexy:not([hidden]) #secondary #related
        .ytLockupMetadataViewModelCompact.ytLockupMetadataViewModelResponsiveTypography
        .ytLockupMetadataViewModelTitle {
            font-size: 1.3rem !important;
            line-height: 1.4em !important;
        }
    `;

    function syncLayout() {
        const existing = document.getElementById(styleId);
        if (location.pathname !== '/watch') {
            if (existing) existing.remove();
            return;
        }
        if (existing) return;
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = rules;
        (document.head || document.documentElement).appendChild(style);
    }

    document.addEventListener('yt-navigate-finish', syncLayout);
    window.addEventListener('popstate', syncLayout);
    syncLayout();
})();
