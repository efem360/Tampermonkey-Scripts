// ==UserScript==
// @name         efem360 YouTube Yerel Metin Özeti
// @name:en      efem360 YouTube Local Extractive Text Summarizer
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Seçtiğiniz veya elle yapıştırdığınız metinden tarayıcıda önemli cümleleri çıkarır. Yapay zeka servisi, ağ isteği ve otomatik gönderim yoktur.
// @description:en Extracts important sentences from text you select or paste, entirely in your browser. No external AI, network or automatic submission.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @match        https://www.youtube.com/*
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only. Independent deterministic extractive utility. */
(() => {
  'use strict';
  const id='efem360-local-summary-dialog',max=30000;
  let dismissActive=null,openedUrl=null;
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const t=(en,tu)=>tr()?tu:en;
  const stop=new Set(('a an the and or but if is are was were am be been being have has had do does did to in of for on at by from as with it this that these those i you he she we they its our your their can could would should not so very than then there here when where what which who how into about over more most also ve veya bir bu şu o da de ile için olmak olan olarak gibi ise ama ancak çok daha en ne nasıl neden hangi kim kadar sonra önce her ben sen biz siz onlar mı mi mu mü ve nin nın nun nün birden').split(' '));
  const words=s=>s.toLocaleLowerCase(tr()?'tr':'en').match(/[\p{L}\p{M}\p{N}]{2,}/gu)?.filter(w=>!stop.has(w)&&!/^\p{N}+$/u.test(w))||[];

  function segments(source){
    const cleaned=source.replace(/^\s*\d{1,3}:\d{2}(?::\d{2})?(?:\.\d+)?\s*$/gm,'').trim();
    const lines=cleaned.split(/\n+/).map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean);
    const sentence=typeof Intl.Segmenter==='function'
      ? Array.from(new Intl.Segmenter(tr()?'tr':'en',{granularity:'sentence'}).segment(cleaned),x=>x.segment.replace(/\s+/g,' ').trim()).filter(Boolean)
      : (cleaned.match(/[^.!?]+[.!?]?/g)||[]).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);
    return sentence.length>=2?sentence:lines;
  }
  function summarize(source,limit){
    if(source.length>max)return {error:t('Text is over 30,000 characters. Shorten it first.','Metin 30.000 karakteri aşıyor; önce kısaltın.')};
    const candidates=segments(source).filter(s=>words(s).length>=2);
    if(candidates.length<2)return {error:t('Paste at least two informative sentences or transcript lines.','En az iki bilgilendirici cümle veya transkript satırı yapıştırın.')};
    const counts=new Map();
    for(const s of candidates)for(const w of words(s))counts.set(w,(counts.get(w)||0)+1);
    const seen=new Set();
    const ranked=[];
    candidates.forEach((s,i)=>{
      const key=s.toLocaleLowerCase(tr()?'tr':'en').trim();
      if(seen.has(key))return;seen.add(key);
      const ws=[...new Set(words(s))];const score=ws.reduce((a,w)=>a+Math.log1p(counts.get(w)||0),0)/Math.sqrt(ws.length);
      ranked.push({s,i,score});
    });
    return {text:ranked.sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,limit).sort((a,b)=>a.i-b.i).map(x=>'• '+x.s).join('\n')};
  }
  function make(tag,text){const e=document.createElement(tag);if(text)e.textContent=text;return e;}
  const style=make('style');style.textContent='#'+id+'{box-sizing:border-box;width:min(680px,95vw);max-height:90vh;overflow:auto;padding:20px;border-radius:12px;border:1px solid var(--yt-spec-10-percent-layer,#777);background:var(--yt-spec-base-background,#fff);color:var(--yt-spec-text-primary,#111);font:14px/1.5 system-ui}#'+id+' textarea{display:block;width:100%;box-sizing:border-box;min-height:120px;margin:6px 0 12px;color:inherit;background:transparent;border:1px solid currentColor;border-radius:6px;padding:8px}#'+id+' button,#'+id+' select{margin:4px;padding:6px 10px;border-radius:6px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer}#'+id+'::backdrop{background:#0008}';
  (document.head||document.documentElement).append(style);
  function open(){
    if(location.pathname!=='/watch'){window.alert(t('Open a YouTube watch page first.','Önce YouTube izleme sayfasını açın.'));return;}
    if(document.getElementById(id))return;
    const selected=window.getSelection()?.toString()||'';
    const dialog=make('dialog');dialog.id=id;
    if(typeof dialog.showModal!=='function'){window.alert(t('This browser does not support the required dialog.','Tarayıcınız gerekli diyalog özelliğini desteklemiyor.'));return;}
    dialog.setAttribute('aria-labelledby',id+'-heading');
    const h=make('h2',t('Local Extractive Summary','Yerel Metin Özeti'));h.id=id+'-heading';
    const description=make('p',t('Paste text or select a visible transcript first. The result quotes the source sentences; no external service or account is used.','Metin yapıştırın veya önce görünür transkripti seçin. Sonuç kaynak cümlelerini alıntılar; dış servis ya da hesap kullanılmaz.'));
    const input=make('textarea');input.id=id+'-input';input.placeholder=t('Selected or pasted text','Seçilen veya yapıştırılan metin');input.setAttribute('aria-label',input.placeholder);input.value=selected.slice(0,max+1);
    const n=make('select');n.id=id+'-length';n.setAttribute('aria-label',t('Maximum sentences','En çok cümle'));for(const value of [3,5,8]){const o=make('option',String(value));o.value=String(value);n.append(o)}
    const output=make('textarea');output.id=id+'-output';output.readOnly=true;output.setAttribute('aria-label',t('Summary output','Özet sonucu'));
    const status=make('p');status.id=id+'-status';status.setAttribute('aria-live','polite');
    const run=make('button',t('Extract summary','Özet çıkar'));run.type='button';run.id=id+'-run';run.addEventListener('click',()=>{const result=summarize(input.value,Number(n.value));output.value=result.text||'';status.textContent=result.error||t('Extractive summary ready.','Metin özeti hazır.');});
    const copy=make('button',t('Copy / select','Kopyala / seç'));copy.type='button';copy.addEventListener('click',async()=>{if(!output.value)return;try{await navigator.clipboard.writeText(output.value);status.textContent=t('Copied.','Kopyalandı.')}catch{output.select();status.textContent=t('Selected. Use your copy shortcut.','Seçildi. Kopyalama kısayolunu kullanın.')}});
    const close=make('button',t('Close and clear','Kapat ve temizle'));close.type='button';close.id=id+'-close';
    let disposed=false;
    const dispose=()=>{if(disposed)return;disposed=true;input.value='';output.value='';if(dialog.open)dialog.close();dialog.remove();dismissActive=null;openedUrl=null;};
    close.addEventListener('click',dispose);dialog.addEventListener('close',dispose,{once:true});
    dialog.addEventListener('cancel',event=>{event.preventDefault();dispose()},{once:true});
    dialog.append(h,description,input,n,run,status,output,copy,close);document.body.append(dialog);openedUrl=location.pathname+location.search;dismissActive=dispose;dialog.showModal();
  }
  GM_registerMenuCommand('Open local extractive summary',open);
  const onNavigate=()=>{if(dismissActive&&(location.pathname+location.search!==openedUrl))dismissActive()};
  document.addEventListener('yt-navigate-finish',onNavigate);window.addEventListener('popstate',onNavigate);
})();
