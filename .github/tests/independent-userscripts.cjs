'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const {spawn} = require('node:child_process');

const chat = fs.readFileSync("YouTube/efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js", 'utf8');
const theme = fs.readFileSync("YouTube/efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js", 'utf8');
new Function(chat);
new Function(theme);

const fixture = `<!doctype html><html lang="tr"><head><meta charset="utf-8">
<style>body {font: 16px sans-serif;} #holder {width:400px;} ytd-live-chat-frame {display:block;height:90px;} .ytp-play-progress {width:200px;height:5px;background:red;}</style></head>
<body><div id="holder"></div><div class="ytp-play-progress"></div>
<div class="ytp-chrome-controls"><button id="native-player-button">Play</button></div>
<ytd-thumbnail><img width="50" height="30" alt="fixture"></ytd-thumbnail>
<like-button-view-model><button aria-pressed="false">Like</button></like-button-view-model>
<script src="/chat.js"></script><script src="/theme.js"></script>
<script>
(async () => {
  const checks=[];
  const wait=()=>new Promise(resolve=>setTimeout(resolve,100));
  const check=(truth,name)=>{ if(!truth) throw Error(name); checks.push(name); };
  const toggle=()=>document.querySelector('.efem360-chat-visibility-button');
  const count=()=>document.querySelectorAll('.efem360-chat-visibility-button').length;
  const holder=document.getElementById('holder');
  const attach=()=>{const frame=document.createElement('ytd-live-chat-frame'); frame.textContent='Native chat fixture';holder.append(frame);return frame;};
  try {
    await wait();
    check(!toggle(),'unsupported/no chat does not create control');
    let frame=attach(); await wait();
    check(getComputedStyle(frame).display==='none','late chat defaults hidden');
    check(count()===1 && toggle().textContent==='Canlı sohbeti göster' && toggle().getAttribute('aria-expanded')==='false','single accessible Turkish button');
    toggle().click(); await wait();
    check(getComputedStyle(frame).display!=='none' && toggle().getAttribute('aria-expanded')==='true','user reveals chat');
    check(sessionStorage.getItem('efem360.chatVisibility.v1')==='shown','tab session preference recorded');
    frame.remove(); frame=attach(); await wait();
    check(getComputedStyle(frame).display!=='none' && count()===1,'SPA replacement retains preference');
    history.pushState({},'', '/'); document.dispatchEvent(new Event('yt-navigate-finish')); await wait();
    check(!toggle() && !frame.hasAttribute('data-efem360-chat-hidden'),'non-watch cleanup');
    history.pushState({},'', '/watch'); document.dispatchEvent(new Event('yt-navigate-finish')); await wait();
    check(count()===1 && getComputedStyle(frame).display!=='none','watch return retains preference');
    toggle().click(); await wait();
    check(getComputedStyle(frame).display==='none' && sessionStorage.getItem('efem360.chatVisibility.v1')==='hidden','user restores hidden preference');
    frame.remove(); await wait();
    check(count()===0,'removed frame cleans control');
    const ordinary=document.createElement('div'); ordinary.id='chat'; ordinary.textContent='unrelated'; holder.append(ordinary); await wait();
    check(!toggle() && getComputedStyle(ordinary).display!=='none','unrelated div untouched');
    const progress=document.querySelector('.ytp-play-progress');
    check(getComputedStyle(progress).backgroundImage.includes('linear-gradient'),'real CSS gradient');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    check(getComputedStyle(progress).animationName===(reduced?'none':'efem360-spectrum-drift'),'progress animation obeys motion preference');
    const img=document.querySelector('ytd-thumbnail img');
    check(reduced?getComputedStyle(img).transitionDuration==='0s':getComputedStyle(img).transitionDuration==='0.18s','thumbnail transition obeys motion preference');
    const like=document.querySelector('like-button-view-model button');
    check(like.getAttribute('aria-pressed')==='false','theme does not alter like state');
    like.setAttribute('aria-pressed','true');
    check(getComputedStyle(like).animationName===(reduced?'none':'efem360-spectrum-press'),'like animation is CSS only and motion aware');
    document.body.dataset.reduced=String(reduced);
    document.body.dataset.checks=String(checks.length);
    document.body.dataset.result='PASS';
  } catch (error) {document.body.dataset.result='FAIL';document.body.dataset.error=error.message;}
})();
</script></body></html>`;

const server=http.createServer((req,res)=>{
  checkPath: {
    if(req.url==='/watch'||req.url==='/') {
      res.setHeader('Content-Type','text/html; charset=utf-8');
      res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'none'; object-src 'none'; frame-src 'none'");
      res.end(fixture); break checkPath;
    }
    if(req.url==='/chat.js'||req.url==='/theme.js') {
      res.setHeader('Content-Type','application/javascript; charset=utf-8');
      res.end(req.url==='/chat.js'?chat:theme); break checkPath;
    }
    res.writeHead(404);res.end();
  }
});

function browser(url,reduced) {
  return new Promise((resolve,reject)=>{
    const args=['--headless','--no-first-run','--disable-gpu','--disable-background-networking',
      '--dump-dom','--virtual-time-budget=5000'];
    if(reduced) args.push('--force-prefers-reduced-motion');
    args.push(url);
    const child=spawn(process.env.CHROME_BINARY||'google-chrome',args,{stdio:['ignore','pipe','pipe']});
    let out='',err='';
    child.stdout.on('data',b=>out+=b);child.stderr.on('data',b=>err+=b);
    const timer=setTimeout(()=>{child.kill('SIGKILL');reject(Error('Chrome timed out'));},25000);
    child.on('error',e=>{clearTimeout(timer);reject(e);});
    child.on('exit',code=>{clearTimeout(timer);if(code!==0)reject(Error('Chrome exit '+code+' '+err.slice(-500)));else resolve(out);});
  });
}
server.listen(0,'127.0.0.1',async()=>{
  try{
    const url='http://127.0.0.1:'+server.address().port+'/watch';
    for(const reduced of [false,true]){
      const out=await browser(url,reduced);
      assert.match(out,/data-result="PASS"/,out.match(/data-error="[^"]*"/)?.[0]||'fixture did not report pass');
      assert.match(out,/data-checks="16"/);
      assert.ok(out.includes('data-reduced="'+String(reduced)+'"'),'browser motion flag not effective');
      console.log('Native Chrome controlled fixture: 16/16; reduced motion = '+reduced);
    }
  } catch(error){console.error(error.message);process.exitCode=1;}
  finally{server.close();}
});
