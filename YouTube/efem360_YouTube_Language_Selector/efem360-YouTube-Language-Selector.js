// ==UserScript==
// @name         efem360 YouTube Dil Seçimi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube arayüz dilini hl tercihi üzerinden değiştirir.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Language_Selector
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js
// @match        https://www.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @grant        none
// @run-at       document-idle
// ==/UserScript==
(() => {
"use strict";
const choices=["tr","en","de","fr","es","it","pt-BR","ru","ja","ko","ar","zh-CN"];
const value=prompt("YouTube dil kodu: "+choices.join(", "),"tr");
if(!value||!choices.includes(value))return;
const url=new URL(location.href);url.searchParams.set("hl",value);
const raw=document.cookie.split("; ").find(x=>x.startsWith("PREF="))?.slice(5)||"";
const parts=new Map(raw.split("&").filter(Boolean).map(x=>{const i=x.indexOf("=");return i<0?[x,""]:[x.slice(0,i),x.slice(i+1)];}));
parts.set("hl",value);document.cookie="PREF="+[...parts].map(([k,v])=>k+"="+v).join("&")+"; domain=.youtube.com; path=/; max-age=31536000; SameSite=Lax; Secure";
location.assign(url.href);
})();
