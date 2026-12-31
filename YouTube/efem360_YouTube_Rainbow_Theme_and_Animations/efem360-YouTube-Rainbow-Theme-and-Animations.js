// ==UserScript==
// @name         efem360 YouTube Gökkuşağı Teması ve Animasyonlar
// @name:en      efem360 YouTube Rainbow Theme and Animations
// @namespace    https://github.com/efem360
// @version      1.1.0
// @description  YouTube oynatma ilerlemesine, düğmelere ve simgelere renkli görsel efekt; küçük resim geçişleri ve beğeni düğmesinde görsel animasyon ekler.
// @description:en Adds a rainbow player progress effect, colorful button/icon accents, thumbnail transitions, and visual like-button animation.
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
 * Independent CSS design, 2026; no prior theme code reused.
 */
(() => {
    'use strict';
    const id = 'efem360-spectrum-theme';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
        @keyframes efem360-spectrum-drift {
            from { background-position: 0% 50%; }
            to { background-position: 120% 50%; }
        }
        @keyframes efem360-spectrum-press {
            0% { filter: drop-shadow(0 0 0 transparent); transform: scale(1); }
            45% { filter: drop-shadow(0 0 5px #b1a0ff); transform: scale(1.07); }
            100% { filter: drop-shadow(0 0 0 transparent); transform: scale(1); }
        }
        .ytp-play-progress {
            background: linear-gradient(100deg, #ee5275, #ffbc64, #bce872, #39d6c4, #7d97ff, #c484f7, #ee5275) !important;
            background-size: 240% 100% !important;
            animation: efem360-spectrum-drift 6s linear infinite;
        }
        .ytp-scrubber-button { background-color: #ba91ff !important; }
        .ytp-chrome-controls button:not([disabled]):hover,
        ytd-topbar-menu-button-renderer button:not([disabled]):hover,
        ytd-masthead yt-icon-button:not([disabled]):hover {
            filter: drop-shadow(0 0 3px #5fdfe2) drop-shadow(0 0 5px #9277e3);
        }
        .ytp-chrome-controls button:not([disabled]):hover .ytp-svg-fill {
            fill: #c5b5ff;
        }
        ytd-thumbnail img, yt-thumbnail-view-model img { transition: transform 180ms ease-out; }
        ytd-thumbnail:hover img, yt-thumbnail-view-model:hover img { transform: scale(1.035); }
        like-button-view-model button[aria-pressed="true"],
        ytd-toggle-button-renderer button[aria-pressed="true"][aria-label*="Like"] {
            animation: efem360-spectrum-press 460ms ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
            .ytp-play-progress, like-button-view-model button[aria-pressed="true"],
            ytd-toggle-button-renderer button[aria-pressed="true"][aria-label*="Like"] {
                animation: none !important;
            }
            ytd-thumbnail img, yt-thumbnail-view-model img { transition: none !important; }
            ytd-thumbnail:hover img, yt-thumbnail-view-model:hover img { transform: none !important; }
        }
    `;
    (document.head || document.documentElement).append(style);
})();
