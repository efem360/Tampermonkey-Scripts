// ==UserScript==
// @name         efem360 YouTube Beğenmeme Sayılarını Göster
// @name:en      efem360 YouTube Show Dislike Counts
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  Desteklenen YouTube video ve Shorts sayfalarında Return YouTube Dislike API'sinden alınan tahmini sayıyı gösterir. Oy göndermez; video kimliği servise iletilir.
// @description:en Display estimated dislike counts from Return YouTube Dislike on supported watch and Shorts pages. Read-only API: sends the video ID, never casts a vote.
// @author       Kemal Kalender
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/YouTube/efem360_YouTube_Show_Dislike_Counts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @exclude      *://music.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

(() => {
  "use strict";
  // Public read-only data provider: https://www.returnyoutubedislike.com/
  // API terms and rate limits: https://github.com/Anarios/return-youtube-dislike#api-documentation
  const API = "https://returnyoutubedislikeapi.com";
  const VALID = /^[A-Za-z0-9_-]{11}$/;
  const CACHE = new Map(), pending = new Map();
  const owned = '[data-efem360-ryd="count"]';
  let timer = null, requestTimer = null, current = "", badge = null, label = null, display = null;
  let lastRequestAt = -Infinity, backoffUntil = 0;
  const requests = [];

  const getId = () => {
    const url = new URL(location.href);
    const id = url.pathname === "/watch" ? url.searchParams.get("v") :
      url.pathname.startsWith("/shorts/") ? url.pathname.split("/")[2] : "";
    return VALID.test(id || "") ? id : "";
  };
  const getAnchor = () => {
    if (location.pathname.startsWith("/shorts/")) {
      const active = document.querySelector('ytd-reel-video-renderer[is-active], yt-reel-video-renderer[is-active]');
      return active?.querySelector('#actions') || null;
    }
    return document.querySelector("#segmented-like-button")?.parentElement ||
      document.querySelector("ytd-segmented-like-dislike-button-renderer #top-level-buttons-computed") ||
      document.querySelector("ytd-watch-metadata #top-level-buttons-computed");
  };
  const format = n => new Intl.NumberFormat(undefined, { notation:n>=10000?"compact":"standard", maximumFractionDigits:1 }).format(n);
  function clearBadge() {
    badge?.remove();
    document.querySelectorAll(owned).forEach(el => el.remove());
  }
  function render() {
    if (!current || !display) { clearBadge(); return; }
    const anchor = getAnchor();
    if (!anchor) { clearBadge(); return; }
    // Reuse our detached node; cloned markers must not create duplicate/stale badges.
    document.querySelectorAll(owned).forEach(el => { if (el !== badge) el.remove(); });
    if (!badge) {
      badge = document.createElement("span");
      badge.id = "efem360-ryd-count";
      badge.setAttribute("data-efem360-ryd","count");
      badge.setAttribute("role","status");
      badge.style.cssText = "display:inline-flex;align-items:center;gap:4px;min-height:32px;margin-inline-start:8px;padding:0 10px;border:1px solid var(--yt-spec-10-percent-layer,rgba(255,255,255,.12));border-radius:18px;background:var(--yt-spec-badge-chip-background,rgba(255,255,255,.08));color:var(--yt-spec-text-primary,currentColor);font:600 12px Roboto,Arial,sans-serif;white-space:nowrap;";
      label = document.createElement("span");
      const credit = document.createElement("a");
      credit.textContent = "RYD";
      credit.href = "https://www.returnyoutubedislike.com/";
      credit.target = "_blank";
      credit.rel = "noopener noreferrer";
      credit.title = "Return YouTube Dislike – estimated, not official YouTube counts";
      credit.style.color = "inherit";
      badge.append(label, credit);
    }
    if (badge.parentElement !== anchor) anchor.append(badge);
    const value = display.status === "value" ? "👎 ≈ " + format(display.dislikes) :
      display.status === "loading" ? "👎 …" : "👎 —";
    if (label.textContent !== value) label.textContent = value;
    const title = display.status === "unavailable" ? "Return YouTube Dislike data unavailable" :
      "Return YouTube Dislike estimate / tahmin; not the official YouTube count";
    if (badge.title !== title) badge.title = title;
  }
  function remember(id, result) {
    CACHE.delete(id);
    CACHE.set(id, {result, expires:Date.now()+(result.status==="value"?900000:60000)});
    while (CACHE.size>256) CACHE.delete(CACHE.keys().next().value);
    return result;
  }
  function cached(id) {
    const saved=CACHE.get(id);
    if (!saved || Date.now()>=saved.expires) { CACHE.delete(id); return null; }
    return saved.result;
  }
  async function request(id) {
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),10000);
    try {
      const response=await fetch(API+"/votes?videoId="+encodeURIComponent(id),{
        method:"GET",credentials:"omit",referrerPolicy:"no-referrer",
        redirect:"error",headers:{Accept:"application/json"},signal:controller.signal
      });
      if(response.status===429){
        const retry=response.headers.get("Retry-After");
        const seconds=retry!==null&&/^\d+$/.test(retry)?Number(retry)*1000:Date.parse(retry)-Date.now();
        backoffUntil=Math.max(backoffUntil,Date.now()+Math.max(60000,Number.isFinite(seconds)?seconds:0));
      }
      if(!response.ok) return remember(id,{status:"unavailable"});
      const data=await response.json();
      if(data?.id!==id||data.deleted===true||typeof data.dislikes!=="number"||
        !Number.isFinite(data.dislikes)||data.dislikes<0) return remember(id,{status:"unavailable"});
      return remember(id,{status:"value",dislikes:data.dislikes});
    }catch(_){return remember(id,{status:"unavailable"});}
    finally{clearTimeout(timeout);}
  }
  function apply(id,result) {
    if(current===id&&getId()===id){display=result;render();}
  }
  function load(id) {
    const saved=cached(id);
    if(saved){apply(id,saved);return;}
    const active=pending.get(id);
    if(active){void active.then(result=>apply(id,result));return;}
    if(current!==id||getId()!==id)return;
    const now=Date.now();
    while(requests.length&&now-requests[0]>=86400000)requests.shift();
    if(now<backoffUntil||requests.length>=9000){apply(id,{status:"unavailable"});return;}
    const delay=2000-(now-lastRequestAt);
    if(delay>0){
      clearTimeout(requestTimer);
      requestTimer=setTimeout(()=>{requestTimer=null;load(id);},delay);
      return;
    }
    lastRequestAt=now;requests.push(now);
    const promise=request(id);
    pending.set(id,promise);
    void promise.then(result=>{pending.delete(id);apply(id,result);});
  }
  function sync() {
    const id=getId();
    if(id!==current){
      clearTimeout(requestTimer);requestTimer=null;
      current=id;display=id?{status:"loading"}:null;
      render();
      if(id)load(id);
    }else render();
  }
  function schedule() { if(timer!==null)return; timer=setTimeout(()=>{timer=null;sync();},180); }
  function start() {
    if(!document.body){document.addEventListener("DOMContentLoaded",start,{once:true});return;}
    const observer=new MutationObserver(schedule); observer.observe(document.body,{childList:true,subtree:true});
    window.addEventListener("yt-navigate-finish",schedule,true);
    window.addEventListener("yt-page-data-updated",schedule,true);
    window.addEventListener("popstate",schedule,true);
    sync();
  }
  start();
})();
