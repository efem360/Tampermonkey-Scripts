// ==UserScript==
// @name         efem360 WhatsApp Local Selected Text Translator
// @name:tr      efem360 WhatsApp Yerel Seçili Metin Çevirmeni
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Translate only explicitly selected or pasted text with the browser's local Translator API.
// @description:tr Yalnız seçilmiş veya yapıştırılmış metni tarayıcının yerel Translator API ile çevirir.
// @match        https://web.whatsapp.com/*
// @grant        GM_registerMenuCommand
// @license      GPL-3.0-only
// @run-at       document-idle
// ==/UserScript==
(() => {
 'use strict';
 const tr=(document.documentElement.lang||navigator.language).startsWith('tr'),l=(t,e)=>tr?t:e;
 let panel=null,translator=null,generation=0;
 function dispose(){generation++;try{translator?.destroy();}catch{}translator=null;panel?.remove();panel=null;}
 function open(){if(panel){panel.focus();return;} const selected=String(window.getSelection()?.toString()||'').slice(0,3000);
 panel=document.createElement('section');panel.id='efem360-local-translate';panel.tabIndex=-1;panel.setAttribute('role','dialog');panel.setAttribute('aria-label',l('Yerel metin çevirmeni','Local text translator'));Object.assign(panel.style,{position:'fixed',right:'20px',bottom:'20px',zIndex:'2147483647',width:'min(360px, calc(100vw - 40px))',maxHeight:'80vh',overflow:'auto',padding:'16px',borderRadius:'14px',background:'#172033',color:'#fff',font:'14px system-ui',display:'grid',gap:'8px',boxShadow:'0 8px 35px #0008'});
 function add(tag,id,t){const el=document.createElement(tag);el.id=id;if(t)el.textContent=t;panel.append(el);return el;}
 function button(id,t,fn){const b=add('button',id,t);b.type='button';b.addEventListener('click',fn);return b;}
 add('strong','efem360-translate-title',l('Yerel metin çevirisi','Local text translation'));add('div','efem360-translate-privacy',l('Model gerekirse tarayıcı dil paketi indirir. Mesaj metni dış servise gönderilmez.','The browser may download a language model. Message text is not sent to an external service.'));
 const input=add('textarea','efem360-translate-input');input.maxLength=3000;input.rows=4;input.value=selected;input.setAttribute('aria-label',l('Seçili veya yapıştırılmış metin','Selected or pasted text'));
 function lang(id,label,def){const x=add('select',id);x.setAttribute('aria-label',label);for(const c of ['tr','en','de','fr','es','it','pt','ja','ko','zh','ru','ar','hi','vi','id']){const o=document.createElement('option');o.value=c;o.textContent=c;x.append(o);}x.value=def;return x;}
 const source=lang('efem360-translate-source',l('Kaynak dil','Source language'),tr?'en':'tr'),target=lang('efem360-translate-target',l('Hedef dil','Target language'),tr?'tr':'en');
 const status=add('div','efem360-translate-status','');status.setAttribute('role','status');const output=add('textarea','efem360-translate-output');output.readOnly=true;output.rows=3;output.setAttribute('aria-label',l('Çeviri sonucu','Translation result'));
 let busy=false;
 function reset(){generation++;try{translator?.destroy();}catch{}translator=null;busy=false;translate.disabled=true;prepare.disabled=false;output.value='';status.textContent=l('Dil çifti değişti.','Language pair changed.');}
 async function setup(){if(busy)return;const id=++generation;try{translator?.destroy();}catch{}translator=null;translate.disabled=true;prepare.disabled=true;busy=true;output.value='';try{const api=globalThis.Translator;if(!api||typeof api.availability!=='function'||typeof api.create!=='function')throw Error(l('Tarayıcı yerel çeviriyi desteklemiyor.','Local translation is unavailable in this browser.'));
 if(source.value===target.value)throw Error(l('Farklı diller seçin.','Choose different languages.'));
 const options={sourceLanguage:source.value,targetLanguage:target.value};const available=await api.availability(options);if(id!==generation)return;if(available==='unavailable')throw Error(l('Bu dil çifti desteklenmiyor.','This language pair is unavailable.'));
 status.textContent=l('Yerel model hazırlanıyor.','Preparing local model.');const instance=await api.create({...options,monitor(m){m.addEventListener('downloadprogress',e=>{if(id===generation)status.textContent=l('Model indiriliyor: ','Downloading model: ')+Math.round(e.loaded*100)+'%';});}});if(id!==generation){instance.destroy();return;}translator=instance;translate.disabled=false;status.textContent=l('Yerel model hazır.','Local model ready.');
 }catch(e){if(id===generation)status.textContent=String(e.message||e);}finally{if(id===generation){busy=false;prepare.disabled=false;}}}
 const prepare=button('efem360-translate-prepare',l('Yerel modeli hazırla','Prepare local model'),setup);
 const translate=button('efem360-translate-run',l('Çevir','Translate'),async()=>{if(!translator||busy)return;const id=generation,txt=input.value.trim();if(!txt){status.textContent=l('Metin girin.','Enter text.');return;}busy=true;translate.disabled=true;output.value='';try{const result=await translator.translate(txt);if(id===generation){output.value=result;status.textContent=l('Çeviri hazır.','Translation ready.');}}catch{if(id===generation)status.textContent=l('Yerel çeviri başarısız.','Local translation failed.');}finally{if(id===generation){busy=false;translate.disabled=false;}}});translate.disabled=true;
 source.addEventListener('change',reset);target.addEventListener('change',reset);button('efem360-translate-close',l('Kapat ve temizle','Close and clear'),dispose);panel.addEventListener('keydown',e=>{if(e.key==='Escape')dispose();});document.body.append(panel);panel.focus();}
 GM_registerMenuCommand(l('Yerel seçili metin çevirisi','Local selected-text translation'),open);window.addEventListener('pagehide',dispose);
})();