// ==UserScript==
// @name         efem360 Instagram Hikaye Görüldü Bilgisini Engelle
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Instagram hikâyelerinin görüldü bilgisini gönderen belirli fetch ve XHR isteklerini engeller.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Instagram_Goruldu_Bilgisini_Engelle
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Instagram_Hikaye_Goruldu_Bilgisini_Engelle/efem360-Instagram-Hikaye-Goruldu-Bilgisini-Engelle.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Instagram_Hikaye_Goruldu_Bilgisini_Engelle/efem360-Instagram-Hikaye-Goruldu-Bilgisini-Engelle.js
// @match        https://www.instagram.com/*
// @match        https://instagram.com/*
// @icon         https://www.instagram.com/favicon.ico
// @grant        unsafeWindow
// @run-at       document-start
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const PAGE_WIN = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const BLOCK_PATTERNS = [
    'PolarisAPIReelSeenMutation',
    'PolarisStoriesV3SeenDirectMutation',
    'PolarisStoriesV3SeenMutation',
  ];

  function isSeenMutation(body) {
    if (typeof body !== 'string') return false;
    return BLOCK_PATTERNS.some((p) => body.includes(p));
  }

  const origSend = PAGE_WIN.XMLHttpRequest.prototype.send;
  PAGE_WIN.XMLHttpRequest.prototype.send = function (...args) {
    if (isSeenMutation(args[0])) {
      this.abort();
      return;
    }
    return origSend.apply(this, args);
  };

  const origFetch = PAGE_WIN.fetch;
  if (typeof origFetch === 'function') {
    PAGE_WIN.fetch = function (input, init) {
      const body =
        typeof init?.body === 'string'
          ? init.body
          : typeof input === 'object' && input !== null && typeof input.text === 'function'
            ? null
            : '';

      if (isSeenMutation(body)) {
        return Promise.resolve(new Response('{}', {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }));
      }

      return origFetch.apply(this, arguments);
    };
  }
})();
