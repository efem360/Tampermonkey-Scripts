// ==UserScript==
// @name         efem360 Instagram Kalın Yazı Kaldırma
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Instagram arayüzündeki kalın yazı ağırlıklarını normal yazı ağırlığına dönüştürür.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Kalin_Yazi_Kaldirma
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Kalin_Yazi_Kaldirma/efem360-Instagram-Kalin-Yazi-Kaldirma.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Kalin_Yazi_Kaldirma/efem360-Instagram-Kalin-Yazi-Kaldirma.js
// @match        https://www.instagram.com/*
// @match        https://instagram.com/*
// @icon         https://www.instagram.com/favicon.ico
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const css = `
    article *,
    main *,
    [role="dialog"] *,
    b,
    strong {
      font-weight: 400 !important;
    }
  `;

  if (typeof GM_addStyle === 'function') {
    GM_addStyle(css);
  } else {
    const inject = () => {
      if (document.getElementById('ig_remove_bold_style')) return;
      const style = document.createElement('style');
      style.id = 'ig_remove_bold_style';
      style.textContent = css;
      (document.head || document.documentElement).appendChild(style);
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', inject, { once: true });
    } else {
      inject();
    }
  }
})();
