// ==UserScript==
// @name         Wikipedia Reading Guide
// @name:tr      Wikipedia Okuma Kılavuzu
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  A discreet reading line and article progress indicator.
// @description:tr Makale ilerlemesini ve isteğe bağlı okuma çizgisini gösterir.
// @author       efem360
// @license      GPL-3.0-only
// @match        https://*.wikipedia.org/wiki/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
(() => {
  'use strict';
  if (window.top !== window.self || document.getElementById('efem360-wiki-reader')) return;
  const article = document.querySelector('#mw-content-text .mw-parser-output');
  if (!article) return;
  const tr = (document.documentElement.lang || '').startsWith('tr');
  const root = document.createElement('aside');
  root.id = 'efem360-wiki-reader';
  root.setAttribute('aria-label', tr ? 'Okuma kılavuzu' : 'Reading guide');
  Object.assign(root.style, {position:'fixed',right:'12px',bottom:'12px',zIndex:'2147483646',background:'#1c2331',color:'#fff',border:'1px solid #7186ac',borderRadius:'10px',padding:'7px 10px',display:'flex',alignItems:'center',gap:'9px',font:'13px system-ui',boxShadow:'0 3px 14px #0003'});
  const meter = document.createElement('progress'); meter.max = 100; meter.value = 0; meter.style.width = '74px';
  meter.setAttribute('aria-label', tr ? 'Makale ilerlemesi' : 'Article progress');
  const value = document.createElement('span'); value.style.minWidth = '36px';
  const toggle = document.createElement('button'); toggle.type='button'; toggle.textContent = tr ? 'Çizgi' : 'Guide'; toggle.setAttribute('aria-pressed','false');
  Object.assign(toggle.style,{background:'#34476b',color:'#fff',border:'1px solid #7186ac',borderRadius:'5px',padding:'4px 8px',cursor:'pointer',font:'inherit'});
  const guide = document.createElement('div'); guide.setAttribute('aria-hidden','true');
  Object.assign(guide.style,{position:'fixed',top:'45vh',left:'0',width:'100%',height:'3px',background:'#f5ad38',boxShadow:'0 0 0 1px #0005',opacity:'0.85',pointerEvents:'none',display:'none',zIndex:'2147483645'});
  root.append(meter,value,toggle); document.body.append(guide,root);
  let active=false, frame=0;
  toggle.addEventListener('click',() => {active=!active;guide.style.display=active?'block':'none';toggle.setAttribute('aria-pressed',String(active));});
  function draw(){frame=0; const rect=article.getBoundingClientRect(); const span=rect.height-window.innerHeight;
    const pct=span<=0?100:Math.max(0,Math.min(100,Math.round(-rect.top/span*100)));meter.value=pct;value.textContent=pct+'%';}
  function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(article);
  schedule();
})();
