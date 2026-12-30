// ==UserScript==
// @name         efem360 Instagram Kalın Yazı Kaldırma
// @name:en      efem360 Instagram Remove Bold Font
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  Instagram arayüzündeki kalın yazı ağırlıklarını normal yazı ağırlığına dönüştürür.
// @description:en Sets targeted bold text in the Instagram interface to normal font weight.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Remove_Bold_Font
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js
// @match        https://www.instagram.com/*
// @match        https://instagram.com/*
// @icon         https://www.instagram.com/favicon.ico
// @license      GPL-3.0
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
