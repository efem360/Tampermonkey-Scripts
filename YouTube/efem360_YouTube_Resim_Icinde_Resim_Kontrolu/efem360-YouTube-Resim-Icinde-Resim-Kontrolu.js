// ==UserScript==
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Resim_Icinde_Resim_Kontrolu
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Resim_Icinde_Resim_Kontrolu/efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Resim_Icinde_Resim_Kontrolu/efem360-YouTube-Resim-Icinde-Resim-Kontrolu.js
// @name         efem360 YouTube Resim İçinde Resim Kontrolü
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube videosunun ayrı PiP penceresine çıkmasını engeller.
// @author       Kemal Kalender
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==
(() => {
"use strict";
const apply=v=>{if(v instanceof HTMLVideoElement){v.disablePictureInPicture=true;v.setAttribute("disablepictureinpicture","");}};
document.querySelectorAll("video").forEach(apply);
const observer=new MutationObserver(rs=>rs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1){apply(n);n.querySelectorAll?.("video").forEach(apply);}})));
observer.observe(document.documentElement,{childList:true,subtree:true});
const style=document.createElement("style");style.textContent=".ytp-pip-button{display:none!important}";(document.head||document.documentElement).append(style);
})();
