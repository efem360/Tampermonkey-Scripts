// ==UserScript==
// @name         efem360 YouTube Resim İçinde Resim Kontrolü
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  YouTube oynatıcısındaki PiP düğmesini gizler ve sayfa düzeyinde PiP isteğini devre dışı bırakır. Tarayıcının manuel PiP kontrollerini garanti etmez.
// @name:en      efem360 YouTube Picture-in-Picture Control
// @description:en Hides YouTube's PiP button and requests page-level PiP disablement; browser-level manual PiP controls may still work.
// @license      GPL-3.0-only
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Picture_in_Picture_Control
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @grant        none
// @run-at       document-idle
// ==/UserScript==
(() => {
"use strict";
const css = ".ytp-pip-button{display:none!important}";
const selector = "style[data-efem360-pip-control]";
let style;

function ensureStyle() {
  const target = document.head || document.documentElement;
  if (style?.parentNode === target && style.isConnected) return;
  // A cloned head can already contain our rule. Reuse it instead of leaving
  // duplicates, and remove only the retired style this script owns.
  const existing = [...target.querySelectorAll(selector)]
    .find(node => node.parentNode === target && node.textContent === css);
  if (style && style !== existing) style.remove();
  style = existing || document.createElement("style");
  if (!existing) {
    style.setAttribute("data-efem360-pip-control", "");
    style.textContent = css;
    target.append(style);
  }
}

function apply(video) {
  if (!(video instanceof HTMLVideoElement)) return;
  if (!video.disablePictureInPicture) video.disablePictureInPicture = true;
  if (!video.hasAttribute("disablepictureinpicture")) {
    video.setAttribute("disablepictureinpicture", "");
  }
}

document.querySelectorAll("video").forEach(apply);
ensureStyle();
const observer = new MutationObserver(records => {
  ensureStyle();
  for (const record of records) {
    if (record.type === "attributes") {
      apply(record.target);
      continue;
    }
    for (const node of record.addedNodes) {
      if (node.nodeType !== 1) continue;
      apply(node);
      node.querySelectorAll?.("video").forEach(apply);
    }
  }
});
observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["disablepictureinpicture"]
});
})();
