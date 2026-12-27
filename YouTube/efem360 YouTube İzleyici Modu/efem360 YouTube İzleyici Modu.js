// ==UserScript==
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20%C4%B0zleyici%20Modu
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20%C4%B0zleyici%20Modu/efem360%20YouTube%20%C4%B0zleyici%20Modu.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20%C4%B0zleyici%20Modu/efem360%20YouTube%20%C4%B0zleyici%20Modu.js
// @name         efem360 YouTube İzleyici Modu
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube içerik üretici arayüzü girişlerini gizler.
// @author       Kemal Kalender
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==
(() => {
"use strict";
const style=document.createElement("style");style.textContent=".ytmh-viewer-hidden{display:none!important}";(document.head||document.documentElement).append(style);
const hidden=new Set();
const scan=root=>{const list=[];if(root.matches?.('a[href^="/studio"],a[href^="/upload"],a[href^="/create"],[aria-label],[title]'))list.push(root);root.querySelectorAll?.('a[href^="/studio"],a[href^="/upload"],a[href^="/create"],[aria-label],[title]').forEach(x=>list.push(x));for(const el of list){const href=el.getAttribute("href")||"",label=[el.getAttribute("aria-label"),el.getAttribute("title"),el.innerText,el.textContent].filter(Boolean).join(" ");if(/^\/(studio|upload|create)(\/|$)/i.test(href)||/(create|oluştur|upload|video yükle)/i.test(label)){el.classList.add("ytmh-viewer-hidden");hidden.add(el);}}};
scan(document);const observer=new MutationObserver(rs=>rs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1)scan(n)})));observer.observe(document.documentElement,{childList:true,subtree:true});
if(/^\/(studio|upload|create)(\/|$)/i.test(location.pathname))location.replace("/");
})();
