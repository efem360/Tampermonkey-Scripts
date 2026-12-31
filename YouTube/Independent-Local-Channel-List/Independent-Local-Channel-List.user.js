// ==UserScript==
// @name         efem360 YouTube Yerel Kanal Listesi Yöneticisi
// @name:en      efem360 YouTube Local Channel List Manager
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Elle seçtiğiniz kanalları video kartlarında vurgular veya ana sayfa/izleme önerilerini yerel listenize göre filtreler. Gerçek abonelik listenizi okumaz.
// @description:en Highlights manually listed channels and optionally filters home/watch recommendations using your local list. Does not access subscriptions.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only. Independent local utility. */
(() => {
  'use strict';
  const prefList='efem360-local-channels-v1',prefMode='efem360-local-channel-mode-v1';
  const modes=new Set(['off','highlight','only']);
  const hosts=new Set(['youtube.com','www.youtube.com','m.youtube.com']);
  const roots='ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer,ytd-grid-video-renderer,yt-lockup-view-model,ytm-video-with-context-renderer,ytm-compact-video-renderer';
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const say=(en,tu)=>tr()?tu:en;

  function identity(value) {
    const raw=String(value??'').normalize('NFC').trim();
    if (/^@[\p{L}\p{M}\p{N}._-]{3,30}$/u.test(raw)) return raw.toLowerCase();
    if (/^UC[A-Za-z0-9_-]{22}$/.test(raw)) return raw;
    let url; try {url=new URL(raw, location.origin)} catch {return null}
    if(url.protocol!=='https:' || !hosts.has(url.hostname) || url.port || url.username || url.password) return null;
    const p=url.pathname.split('/').filter(Boolean);
    try {
      if(p[0]?.startsWith('@')) {const h=decodeURIComponent(p[0]).normalize('NFC');return /^@[\p{L}\p{M}\p{N}._-]{3,30}$/u.test(h)?h.toLowerCase():null;}
      if(p[0]==='channel'&&/^UC[A-Za-z0-9_-]{22}$/.test(p[1]||'')) return p[1];
    }catch{/* malformed URI */}
    return null;
  }

  const saved=GM_getValue(prefList,[]);
  let selected=new Set(Array.isArray(saved)?saved.map(identity).filter(Boolean).slice(0,250):[]);
  let mode=GM_getValue(prefMode,'off');if(!modes.has(mode))mode='off';
  let queued=false;
  const touched=new Set();
  const style=document.createElement('style');style.textContent='.efem360-listed-channel{outline:2px solid #21a7ae!important;outline-offset:2px;border-radius:8px}.efem360-unlisted-channel{display:none!important}';
  (document.head||document.documentElement).append(style);

  function matched(card) {
    return Array.from(card.querySelectorAll('a[href]')).some(a => {
      if(a.closest('[hidden],[aria-hidden="true"]')||a.getClientRects().length===0) return false;
      const id=identity(a.getAttribute('href'));
      return id&&selected.has(id);
    });
  }
  function reconcile(){
    queued=false;
    for(const item of touched)item.classList.remove('efem360-listed-channel','efem360-unlisted-channel');touched.clear();
    if(mode==='off'||!selected.size)return;
    const page=location.pathname;
    const rec=page==='/'||page==='/watch';
    if(!rec&&page!=='/results'&&!/^\/(?:@[^/]+|channel\/[^/]+)(?:\/.*)?$/.test(page))return;
    for(const card of Array.from(document.querySelectorAll(roots)).filter(x=>!x.parentElement?.closest(roots))){
      const yes=matched(card);
      const cls=mode==='only'&&rec&&!yes?'efem360-unlisted-channel':yes?'efem360-listed-channel':'';
      if(cls){card.classList.add(cls);touched.add(card);}
    }
  }
  function schedule(){if(!queued){queued=true;setTimeout(reconcile,50)}}
  function setMode(next){
    if(!modes.has(next))return;
    if(next==='only'){
      if(!selected.size){window.alert(say('Add channels to your local list first.','Önce yerel listenize kanal ekleyin.'));return;}
      if(!window.confirm(say('Only manually listed channels stay visible in home/watch recommendations. Unidentified cards can be hidden; this is not your YouTube subscription list. Continue?','Ana sayfa ve izleme önerilerinde yalnız el ile seçilen kanallar kalır. Kimliği belirlenemeyen kartlar gizlenebilir; bu YouTube abonelik listeniz değildir. Devam edilsin mi?')))return;
    }
    mode=next;GM_setValue(prefMode,mode);schedule();
  }
  GM_registerMenuCommand('Channel list: edit manual list',()=>{
    const answer=window.prompt(say('Enter handles, channel IDs or YouTube channel URLs, comma-separated (max 250).','Kullanıcı adı, kanal kimliği veya YouTube kanal URL’lerini virgülle ayırın (en çok 250).'),Array.from(selected).join(', '));
    if(answer===null)return;
    const values=answer.split(/[,\n]+/).map(v=>v.trim()).filter(Boolean);
    if(!values.length&&!window.confirm(say('Clear your local channel list?','Yerel kanal listeniz silinsin mi?')))return;
    const ids=values.map(identity);
    if(ids.some(x=>!x)||values.length>250){window.alert(say('Invalid channel identity. Nothing changed.','Geçersiz kanal kimliği. Değişiklik yapılmadı.'));return;}
    selected=new Set(ids);GM_setValue(prefList,Array.from(selected));schedule();
  });
  GM_registerMenuCommand('Channel list: highlight',()=>setMode('highlight'));
  GM_registerMenuCommand('Channel list: only listed recommendations',()=>setMode('only'));
  GM_registerMenuCommand('Channel list: restore / off',()=>setMode('off'));
  new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href','hidden','aria-hidden']});
  document.addEventListener('yt-navigate-finish',schedule);window.addEventListener('popstate',schedule);schedule();
})();
