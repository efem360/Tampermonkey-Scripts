// ==UserScript==
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20Duvarka%C4%9F%C4%B1d%C4%B1%20Olu%C5%9Ftur
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Duvarka%C4%9F%C4%B1d%C4%B1%20Olu%C5%9Ftur/efem360%20YouTube%20Duvarka%C4%9F%C4%B1d%C4%B1%20Olu%C5%9Ftur.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Duvarka%C4%9F%C4%B1d%C4%B1%20Olu%C5%9Ftur/efem360%20YouTube%20Duvarka%C4%9F%C4%B1d%C4%B1%20Olu%C5%9Ftur.js
// @name         efem360 YouTube Duvarkağıdı Oluştur
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Bilgisayarından seçtiğin görseli YouTube arka planı olarak kullanır; görseli uzaktaki bir sunucuya yüklemez.
// @author       Kemal Kalender
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// ==/UserScript==

(() => {
  "use strict";
  const KEY="efem360-wallpaper-data", STYLE="efem360-wallpaper-style", MAX=2600000;
  const getValue=async()=>typeof GM!=="undefined"&&GM.getValue?GM.getValue(KEY,""):typeof GM_getValue==="function"?GM_getValue(KEY,""):"";
  const setValue=async value=>{if(typeof GM!=="undefined"&&GM.setValue)await GM.setValue(KEY,value);else if(typeof GM_setValue==="function")await GM_setValue(KEY,value);else throw new Error("Userscript depolama API'si bulunamadı.");};
  let current="";
  function apply(data) {
    if(!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data||"")||data.length>MAX)return;
    current=data;
    let style=document.getElementById(STYLE);
    if(!style){style=document.createElement("style");style.id=STYLE;(document.head||document.documentElement).append(style);}
    style.textContent='html.efem360-wallpaper-active body{background:#0f0f0f url("'+data+'") center/cover fixed no-repeat!important}html.efem360-wallpaper-active ytd-app,html.efem360-wallpaper-active #content,html.efem360-wallpaper-active #page-manager,html.efem360-wallpaper-active #masthead-container{background-color:transparent!important}';
    document.documentElement.classList.add("efem360-wallpaper-active");
  }
  function remove(){document.getElementById(STYLE)?.remove();document.documentElement.classList.remove("efem360-wallpaper-active");current="";}
  async function selectImage(){
    const input=document.createElement("input");input.type="file";input.accept="image/jpeg,image/png,image/webp";
    input.addEventListener("change",async()=>{const file=input.files?.[0];if(!file)return;try{
      const bitmap=await createImageBitmap(file),scale=Math.min(1,1600/bitmap.width,900/bitmap.height),canvas=document.createElement("canvas");
      canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
      const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas kullanılamıyor.");ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close?.();
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.78));if(!blob||blob.size>1900000)throw new Error("Görsel 1,9 MB sınırını aşıyor.");
      const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error("Görsel okunamadı."));reader.readAsDataURL(blob);});
      await setValue(data);apply(data);alert("Duvarkağıdı bu tarayıcıdaki userscript depolamasına kaydedildi.");
    }catch(e){alert("Duvarkağıdı kaydedilemedi: "+e.message);}});
    input.click();
  }
  async function init(){
    const saved=await getValue();if(saved)apply(saved);
    if(typeof GM_registerMenuCommand==="function")GM_registerMenuCommand("Duvarkağıdı: Görsel seç",selectImage);
    else if(typeof GM!=="undefined"&&GM.registerMenuCommand)GM.registerMenuCommand("Duvarkağıdı: Görsel seç",selectImage);
    if(typeof GM_registerMenuCommand==="function")GM_registerMenuCommand("Duvarkağıdı: Temizle",async()=>{await setValue("");remove();});
    else if(typeof GM!=="undefined"&&GM.registerMenuCommand)GM.registerMenuCommand("Duvarkağıdı: Temizle",async()=>{await setValue("");remove();});
  }
  init().catch(e=>console.error("[efem360 Wallpaper]",e));
})();