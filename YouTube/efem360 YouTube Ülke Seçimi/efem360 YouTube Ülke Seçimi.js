// ==UserScript==
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20%C3%9Clke%20Se%C3%A7imi
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20%C3%9Clke%20Se%C3%A7imi/efem360%20YouTube%20%C3%9Clke%20Se%C3%A7imi.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20%C3%9Clke%20Se%C3%A7imi/efem360%20YouTube%20%C3%9Clke%20Se%C3%A7imi.js
// @name         efem360 YouTube Ülke Seçimi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube bölgesini gl tercihi üzerinden değiştirir.
// @author       Kemal Kalender
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==
(() => {
"use strict";
const choices=["TR","US","GB","DE","FR","CA","AU","JP","KR","IN","BR","MX","ES","IT","NL","PL","RU"];
const value=prompt("YouTube ülke kodu: "+choices.join(", "),"TR");
if(!value||!choices.includes(value))return;
const url=new URL(location.href);url.searchParams.set("gl",value);
const raw=document.cookie.split("; ").find(x=>x.startsWith("PREF="))?.slice(5)||"";
const parts=new Map(raw.split("&").filter(Boolean).map(x=>{const i=x.indexOf("=");return i<0?[x,""]:[x.slice(0,i),x.slice(i+1)];}));
parts.set("gl",value);document.cookie="PREF="+[...parts].map(([k,v])=>k+"="+v).join("&")+"; domain=.youtube.com; path=/; max-age=31536000; SameSite=Lax; Secure";
location.assign(url.href);
})();
