// ==UserScript==
// @name         efem360 YouTube Ülke Seçimi
// @name:en      efem360 YouTube Country Selector
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  YouTube'un normal ülke/bölge tercihini (gl) yalnızca kullanıcı menü komutuyla değiştirir; erişim kısıtını aşmaz.
// @description:en Change YouTube's ordinary region preference (gl) only through a userscript-manager menu command. Does not bypass access restrictions.
// @author       Kemal Kalender
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/YouTube/efem360_YouTube_Country_Selector
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @grant        GM_registerMenuCommand
// @noframes
// @run-at       document-idle
// ==/UserScript==
(() => {
"use strict";
const choices=["TR","US","GB","DE","FR","CA","AU","JP","KR","IN","BR","MX","ES","IT","NL","PL","RU"];
GM_registerMenuCommand("YouTube ülke/bölge seçimi / Country preference", () => {
const value=prompt("YouTube ülke kodu: "+choices.join(", "),"TR");
if(!value||!choices.includes(value))return;
const url=new URL(location.href);url.searchParams.set("gl",value);
const raw=document.cookie.split("; ").find(x=>x.startsWith("PREF="))?.slice(5)||"";
const parts=new Map(raw.split("&").filter(Boolean).map(x=>{const i=x.indexOf("=");return i<0?[x,""]:[x.slice(0,i),x.slice(i+1)];}));
const previous=parts.get("gl");
if(previous!==value){parts.set("gl",value);document.cookie="PREF="+[...parts].map(([k,v])=>k+"="+v).join("&")+"; domain=.youtube.com; path=/; max-age=31536000; SameSite=Lax; Secure";}
if(url.href!==location.href || previous!==value) location.assign(url.href);
});
})();
