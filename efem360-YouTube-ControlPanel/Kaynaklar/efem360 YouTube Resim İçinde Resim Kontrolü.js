// ==UserScript==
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
