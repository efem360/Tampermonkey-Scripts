// ==UserScript==
// @name         efem360 YouTube Music Sleep Timer
// @name:tr      efem360 YouTube Music Uyku Zamanlayıcısı
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  User-controlled playback, volume and local sleep timer for YouTube Music.
// @description:tr Kullanıcı kontrollü oynatma, ses ve yerel uyku zamanlayıcısı.
// @match        https://music.youtube.com/*
// @grant        GM_registerMenuCommand
// @license      GPL-3.0-only
// @run-at       document-idle
// ==/UserScript==
(() => {
 'use strict';
 const tr = (document.documentElement.lang || navigator.language).startsWith('tr');
 const l = (t,e)=>tr?t:e;
 let deadline=0,timer=0,refresh=0,panel=null,status=null,remaining=null,volume=null;
 function media(){const a=[...document.querySelectorAll('video,audio')];return a.find(x=>!x.paused&&!x.ended)||a.find(x=>x.matches('video.html5-main-video'))||a[0]||null;}
 function report(t){if(status)status.textContent=t;}
 function update(){if(!panel)return;remaining.textContent=deadline?l('Kalan: ','Remaining: ')+Math.ceil(Math.max(0,deadline-Date.now())/60000)+' min':l('Zamanlayıcı kapalı','Timer off');const m=media();if(m&&volume)volume.value=String(Math.round(m.volume*100));}
 function cancel(){clearTimeout(timer);timer=0;deadline=0;update();}
 function start(minutes){if(!Number.isInteger(minutes)||minutes<1||minutes>180){report(l('1–180 dakika girin.','Enter 1–180 minutes.'));return;}cancel();deadline=Date.now()+minutes*60000;timer=setTimeout(()=>{deadline=0;timer=0;const m=media();if(m&&!m.paused)m.pause();update();report(l('Süre doldu, oynatma durdu.','Timer ended; playback paused.'));},minutes*60000);update();report(l('Zamanlayıcı başladı.','Timer started.'));}
 function close(){clearInterval(refresh);refresh=0;panel?.remove();panel=null;status=remaining=volume=null;}
 function open(){if(panel){panel.focus();return;}panel=document.createElement('section');panel.id='efem360-music-timer';panel.tabIndex=-1;panel.setAttribute('role','dialog');panel.setAttribute('aria-label',l('Müzik zamanlayıcısı','Music timer'));Object.assign(panel.style,{position:'fixed',right:'20px',bottom:'20px',zIndex:'2147483647',width:'min(300px, calc(100vw - 40px))',padding:'16px',borderRadius:'14px',background:'#172033',color:'#fff',font:'14px system-ui',display:'grid',gap:'8px',boxShadow:'0 8px 35px #0008'});
 function add(tag,id,t){const el=document.createElement(tag);el.id=id;if(t)el.textContent=t;panel.append(el);return el;}
 function button(id,t,fn){const b=add('button',id,t);b.type='button';b.addEventListener('click',fn);return b;}
 add('strong','efem360-music-title',l('Müzik kontrolü','Music controls'));status=add('div','efem360-music-status','');status.setAttribute('role','status');
 button('efem360-music-play',l('Oynat / duraklat','Play / pause'),async()=>{const m=media();if(!m)return report(l('Oynatıcı bulunamadı','No player found'));try{if(m.paused)await m.play();else m.pause();report(l('Oynatıcı güncellendi','Player updated'));}catch{report(l('Oynatma başlatılamadı','Playback failed'));}});
 button('efem360-music-mute',l('Sesi aç / kapat','Toggle mute'),()=>{const m=media();if(m)m.muted=!m.muted;else report(l('Oynatıcı bulunamadı','No player found'));});
 volume=add('input','efem360-music-volume');volume.type='range';volume.min=0;volume.max=100;volume.setAttribute('aria-label',l('Ses düzeyi','Volume'));volume.addEventListener('input',()=>{const m=media();if(m)m.volume=Number(volume.value)/100;});
 const minutes=add('input','efem360-music-minutes');minutes.type='number';minutes.min=1;minutes.max=180;minutes.value='30';minutes.setAttribute('aria-label',l('Dakika','Minutes'));
 button('efem360-music-start',l('Uyku zamanlayıcısı başlat','Start sleep timer'),()=>start(Number(minutes.value)));button('efem360-music-cancel',l('Zamanlayıcıyı iptal et','Cancel timer'),()=>{cancel();report(l('İptal edildi','Cancelled'));});remaining=add('div','efem360-music-remaining','');button('efem360-music-close',l('Kapat (süre devam eder)','Close (timer continues)'),close);panel.addEventListener('keydown',e=>{if(e.key==='Escape')close();});document.body.append(panel);update();refresh=setInterval(update,1000);panel.focus();}
 GM_registerMenuCommand(l('Müzik kontrolü ve uyku zamanlayıcısı','Music controls and sleep timer'),open);window.addEventListener('pagehide',()=>{cancel();close();});
})();