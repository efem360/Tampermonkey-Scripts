// ==UserScript==
// @name         efem360 YouTube Dil Seçimi
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  Userscript menüsünden YouTube arayüz dilini hl tercihi üzerinden değiştirmeyi sağlar.
// @name:en      efem360 YouTube Language Selector
// @description:en Choose a YouTube interface language through an explicit userscript menu command.
// @author       Kemal Kalender
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Language_Selector
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// @noframes
// ==/UserScript==
(() => {
    'use strict';
    const supported = ['tr', 'en', 'de', 'fr', 'es', 'it', 'pt-BR', 'ru', 'ja', 'ko', 'ar', 'zh-CN'];

    function selectLanguage() {
        const url = new URL(location.href);
        const current = url.searchParams.get('hl');
        const selected = prompt('YouTube dil kodu / Language code: ' + supported.join(', '),
            supported.includes(current) ? current : 'tr');
        if (!supported.includes(selected)) return;

        const pref = document.cookie.split(';').map(part => part.trim())
            .find(part => part.startsWith('PREF='))?.slice(5) || '';
        const entries = pref.split('&').filter(Boolean);
        const previous = entries.find(part => part.startsWith('hl='))?.slice(3);
        if (previous !== selected) {
            const preserved = entries.filter(part => !part.startsWith('hl='));
            preserved.push('hl=' + selected);
            document.cookie = 'PREF=' + preserved.join('&') + '; domain=.youtube.com; path=/; max-age=31536000; SameSite=Lax; Secure';
        }

        if (current !== selected) {
            url.searchParams.set('hl', selected);
            location.assign(url.href);
        }
    }

    if (typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('YouTube dilini seç / Choose YouTube language', selectLanguage);
    }
})();
