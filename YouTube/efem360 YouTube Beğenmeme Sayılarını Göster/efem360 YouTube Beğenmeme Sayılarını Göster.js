// ==UserScript==
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20Be%C4%9Fenmeme%20Say%C4%B1lar%C4%B1n%C4%B1%20G%C3%B6ster
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Be%C4%9Fenmeme%20Say%C4%B1lar%C4%B1n%C4%B1%20G%C3%B6ster/efem360%20YouTube%20Be%C4%9Fenmeme%20Say%C4%B1lar%C4%B1n%C4%B1%20G%C3%B6ster.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Be%C4%9Fenmeme%20Say%C4%B1lar%C4%B1n%C4%B1%20G%C3%B6ster/efem360%20YouTube%20Be%C4%9Fenmeme%20Say%C4%B1lar%C4%B1n%C4%B1%20G%C3%B6ster.js
// @name         efem360 YouTube Beğenmeme Sayılarını Göster
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube video ve Shorts sayfalarında Return YouTube Dislike tahmini beğenmeme sayısını gösterir.
// @author       Kemal Kalender
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @exclude      *://music.youtube.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
  "use strict";
  const API = "https://returnyoutubedislikeapi.com";
  const VALID = /^[A-Za-z0-9_-]{11}$/;
  const CACHE = new Map();
  let observer = null, timer = null, current = "", badge = null;
  const getId = () => {
    const url = new URL(location.href);
    const id = url.searchParams.get("v") || (url.pathname.startsWith("/shorts/") ? url.pathname.split("/")[2] : "");
    return VALID.test(id || "") ? id : "";
  };
  const getAnchor = () => document.querySelector("#segmented-like-button")?.parentElement ||
    document.querySelector("ytd-segmented-like-dislike-button-renderer #top-level-buttons-computed") ||
    document.querySelector("#top-level-buttons-computed");
  const format = n => new Intl.NumberFormat(undefined, { notation:Number(n)>=10000?"compact":"standard", maximumFractionDigits:1 }).format(Number(n));
  function ensure() {
    const anchor = getAnchor();
    if (!anchor) return false;
    if (!badge?.isConnected) {
      badge = document.createElement("span");
      badge.id = "efem360-ryd-count";
      badge.setAttribute("role","status");
      badge.style.cssText = "display:inline-flex;align-items:center;min-height:32px;margin-inline-start:8px;padding:0 10px;border:1px solid var(--yt-spec-10-percent-layer,rgba(255,255,255,.12));border-radius:18px;background:var(--yt-spec-badge-chip-background,rgba(255,255,255,.08));color:var(--yt-spec-text-primary,currentColor);font:600 12px Roboto,Arial,sans-serif;white-space:nowrap;";
      anchor.append(badge);
    } else if (badge.parentElement !== anchor) anchor.append(badge);
    return true;
  }
  async function load(id) {
    const saved = CACHE.get(id);
    if (saved && Date.now()-saved.time < 900000) { if (ensure()) badge.textContent="👎 "+format(saved.dislikes); return; }
    try {
      const response = await fetch(API+"/votes?videoId="+encodeURIComponent(id), {credentials:"omit",headers:{Accept:"application/json"}});
      if (!response.ok) throw new Error("HTTP "+response.status);
      const data = await response.json();
      if (getId()!==id || !Number.isFinite(Number(data?.dislikes))) return;
      CACHE.set(id,{dislikes:Number(data.dislikes),time:Date.now()});
      if (ensure()) { badge.textContent="👎 "+format(data.dislikes); badge.title="Return YouTube Dislike tahmini"; }
    } catch (error) {
      if (getId()===id && ensure()) { badge.textContent="👎 —"; badge.title="Beğenmeme sayısı alınamadı: "+error.message; }
    }
  }
  function sync() {
    const id=getId();
    if (!id) { badge?.remove(); badge=null; current=""; return; }
    if (id!==current) { current=id; if (ensure()) badge.textContent="👎 …"; void load(id); }
    else ensure();
  }
  function schedule() { if(timer!==null)return; timer=setTimeout(()=>{timer=null;sync();},180); }
  function start() {
    if(!document.body){document.addEventListener("DOMContentLoaded",start,{once:true});return;}
    observer=new MutationObserver(schedule); observer.observe(document.body,{childList:true,subtree:true});
    window.addEventListener("yt-navigate-finish",schedule,true);
    window.addEventListener("yt-page-data-updated",schedule,true);
    window.addEventListener("popstate",schedule,true);
    sync();
  }
  start();
})();