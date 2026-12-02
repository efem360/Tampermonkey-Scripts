// ==UserScript==
// @name         efem360 YouTube Hız Kontrol Paneli
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube oynatıcı kontrol çubuğuna 0.5x adımlarla 5.0x hıza kadar video oynatma hızı ayarlama düğmeleri ekler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const SPEEDS = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0];
    const DEFAULT_IDX = 1;
    const CTRL_ID = 'yt-spd-ctrl';

    let idx = DEFAULT_IDX;
    const watchedVideos = new WeakSet();

    function video() {
        return document.querySelector('video');
    }

    function applySpeed(newIdx) {
        idx = Math.max(0, Math.min(SPEEDS.length - 1, newIdx));
        const v = video();
        if (v) v.playbackRate = SPEEDS[idx];
        updateDisplay();
    }

    function updateDisplay() {
        const el = document.querySelector(`#${CTRL_ID} .spd-val`);
        if (el) el.textContent = SPEEDS[idx].toFixed(1) + 'x';
    }

    function onRateChange(e) {
        const v = e.currentTarget;
        if (idx === DEFAULT_IDX || v.playbackRate !== 1.0) return;
        setTimeout(() => {
            if (v.playbackRate === 1.0 && idx !== DEFAULT_IDX)
                v.playbackRate = SPEEDS[idx];
        }, 200);
    }

    function watchRate(v) {
        if (!v || watchedVideos.has(v)) return;
        watchedVideos.add(v);
        v.addEventListener('ratechange', onRateChange);
    }

    function buildControls() {
        const wrap = document.createElement('div');
        wrap.id = CTRL_ID;
        wrap.style.cssText = [
            'display:inline-flex',
            'align-items:center',
            'gap:3px',
            'margin:0 6px',
            'height:100%',
            'vertical-align:middle',
        ].join(';');

        const btn = (label, title, onClick) => {
            const b = document.createElement('button');
            b.textContent = label;
            b.title = title;
            b.style.cssText = [
                'background:rgba(255,255,255,.12)',
                'border:none',
                'border-radius:3px',
                'color:#fff',
                'cursor:pointer',
                'font-size:15px',
                'font-weight:700',
                'line-height:1',
                'padding:2px 7px',
                'transition:background .15s',
            ].join(';');
            b.onmouseenter = () => b.style.background = 'rgba(255,255,255,.25)';
            b.onmouseleave = () => b.style.background = 'rgba(255,255,255,.12)';
            b.addEventListener('click', e => { e.stopPropagation(); onClick(); });
            return b;
        };

        const display = document.createElement('span');
        display.className = 'spd-val';
        display.title = 'Click to reset to 1.0x';
        display.style.cssText = [
            'color:#fff',
            'cursor:pointer',
            'font-size:13px',
            'font-weight:700',
            'min-width:40px',
            'text-align:center',
            'user-select:none',
        ].join(';');
        display.addEventListener('click', e => { e.stopPropagation(); applySpeed(DEFAULT_IDX); });

        wrap.appendChild(btn('−', 'Speed -0.5x', () => applySpeed(idx - 1)));
        wrap.appendChild(display);
        wrap.appendChild(btn('+', 'Speed +0.5x', () => applySpeed(idx + 1)));

        return wrap;
    }

    function inject() {
        if (document.getElementById(CTRL_ID)) return;

        const rightControls = document.querySelector('.ytp-right-controls');
        if (!rightControls) return;

        rightControls.prepend(buildControls());
        updateDisplay();
        watchRate(video());
    }

    document.addEventListener('yt-navigate-finish', () => {
        const old = document.getElementById(CTRL_ID);
        if (old) old.remove();
        setTimeout(inject, 800);
    });

    const obs = new MutationObserver(() => {
        if (!document.getElementById(CTRL_ID) && document.querySelector('.ytp-right-controls'))
            inject();
    });
    obs.observe(document.body, { childList: true, subtree: true });

    setTimeout(inject, 1000);

})();