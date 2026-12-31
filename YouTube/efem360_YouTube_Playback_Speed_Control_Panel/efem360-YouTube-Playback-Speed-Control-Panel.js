// ==UserScript==
// @name         efem360 YouTube Hız Kontrol Paneli
// @name:en      efem360 YouTube Playback Speed Control Panel
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  YouTube oynatıcı kontrol çubuğuna 0.5x adımlarla 5.0x hıza kadar video oynatma hızı ayarlama düğmeleri ekler.
// @description:en Adds playback speed controls to the YouTube player in 0.5x steps up to 5.0x.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @license      GPL-3.0-only
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const SPEEDS = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0];
    const DEFAULT_IDX = 1;
    const CTRL_ID = 'yt-spd-ctrl';

    let idx = DEFAULT_IDX;
    let watchedVideo = null;
    let resetTimer = null;

    function video() {
        return document.querySelector('video');
    }

    function applySpeed(newIdx) {
        idx = Math.max(0, Math.min(SPEEDS.length - 1, newIdx));
        const v = video();
        watchRate(v);
        if (v) v.playbackRate = SPEEDS[idx];
        updateDisplay();
    }

    function updateDisplay() {
        const el = document.querySelector(`#${CTRL_ID} .spd-val`);
        if (el) el.textContent = SPEEDS[idx].toFixed(1) + 'x';
    }

    function onRateChange(e) {
        const v = e.currentTarget;
        if (v !== watchedVideo || idx === DEFAULT_IDX || v.playbackRate !== 1.0) return;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
            resetTimer = null;
            if (v === watchedVideo && v.isConnected && v === video() &&
                v.playbackRate === 1.0 && idx !== DEFAULT_IDX)
                v.playbackRate = SPEEDS[idx];
        }, 200);
    }

    function watchRate(v) {
        if (v === watchedVideo) return;
        watchedVideo?.removeEventListener('ratechange', onRateChange);
        clearTimeout(resetTimer);
        resetTimer = null;
        watchedVideo = v;
        if (!v) return;
        v.addEventListener('ratechange', onRateChange);
        // A renderer can replace the current video while retaining its toolbar.
        if (idx !== DEFAULT_IDX) v.playbackRate = SPEEDS[idx];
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
        watchRate(video());
        if (document.getElementById(CTRL_ID)) return;

        const rightControls = document.querySelector('.ytp-right-controls');
        if (!rightControls) return;

        rightControls.prepend(buildControls());
        updateDisplay();
    }

    document.addEventListener('yt-navigate-finish', () => {
        const old = document.getElementById(CTRL_ID);
        if (old) old.remove();
        setTimeout(inject, 800);
    });

    const obs = new MutationObserver(inject);
    obs.observe(document.body, { childList: true, subtree: true });

    setTimeout(inject, 1000);

})();