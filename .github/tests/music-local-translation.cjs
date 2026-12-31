'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const {spawn} = require('node:child_process');

const music=fs.readFileSync("YouTube/efem360_YouTube_Music_Sleep_Timer/efem360-YouTube-Music-Sleep-Timer.js",'utf8');
const wa=fs.readFileSync("WhatsApp/efem360_WhatsApp_Local_Selected_Text_Translator/efem360-WhatsApp-Local-Selected-Text-Translator.js",'utf8');
new Function(music);new Function(wa);
const fixture="<!doctype html><html lang=\"tr\"><body><video class=\"html5-main-video\"></video><p id=\"selected\">hello selected</p><script>\nconst commands=[];window.GM_registerMenuCommand=(name,fn)=>commands.push(fn);\nconst v=document.querySelector('video');let paused=true;Object.defineProperty(v,'paused',{get:()=>paused});v.play=async()=>{paused=false};v.pause=()=>{paused=true};\nconst normalTimeout=window.setTimeout;window.setTimeout=(fn,t,...rest)=>normalTimeout(fn,t>=60000?120:t,...rest);\nlet translated=[],destroyed=0,created=0;\nObject.defineProperty(window,'Translator',{configurable:true,writable:true,value:{availability:async()=> 'available',create:async()=>{created++;return{translate:async val=>{translated.push(val);return 'translated:'+val},destroy:()=>destroyed++}}}});\n</script><script src=\"/music.js\"></script><script src=\"/wa.js\"></script><script>\n(async()=>{const checks=[],q=id=>document.getElementById('efem360-'+id),wait=(t=30)=>new Promise(r=>normalTimeout(r,t)),check=(v,n)=>{if(!v)throw Error(n);checks.push(n)};\n try{\n check(commands.length===2,'two independent menus');\n check(!q('music-timer')&&!q('local-translate'),'no automatic panel');\n commands[0]();check(q('music-timer').getAttribute('role')==='dialog','music menu opens');\n q('music-play').click();await wait();check(!paused,'explicit play');\n q('music-mute').click();check(v.muted,'mute');\n q('music-volume').value='35';q('music-volume').dispatchEvent(new Event('input'));check(v.volume===0.35,'volume');\n q('music-minutes').value='0';q('music-start').click();check(q('music-status').textContent.includes('1–180'),'invalid blocked');\n q('music-minutes').value='1';q('music-start').click();check(q('music-remaining').textContent.includes('1 min'),'timer arms');\n q('music-close').click();check(!q('music-timer'),'close keeps timer hidden');\n await wait(160);check(paused,'sleep timer pauses');\n commands[0]();q('music-play').click();await wait();q('music-start').click();q('music-cancel').click();await wait(160);check(!paused,'cancel prevents pause');q('music-close').click();\n const range=document.createRange();range.selectNodeContents(document.getElementById('selected'));getSelection().removeAllRanges();getSelection().addRange(range);\n commands[1]();check(q('translate-input').value==='hello selected','explicit selection retained');\n check(q('translate-run').disabled&&translated.length===0&&created===0,'no automatic translation');\n q('translate-prepare').click();await wait();check(created===1&&!q('translate-run').disabled,'explicit model preparation');\n q('translate-input').value='manual text';q('translate-run').click();await wait();check(translated.length===1&&translated[0]==='manual text'&&q('translate-output').value==='translated:manual text','only explicit supplied text translated via stub');\n q('translate-source').value='de';q('translate-source').dispatchEvent(new Event('change'));check(destroyed===1&&q('translate-run').disabled&&q('translate-output').value==='','language change destroys model and clears output');\n window.Translator=undefined;q('translate-prepare').click();await wait();check(q('translate-run').disabled&&q('translate-status').textContent.includes('desteklemiyor'),'unsupported browser fails closed');\n q('translate-close').click();check(!q('local-translate'),'close removes text');\n commands[1]();check(q('translate-output').value==='','no output retained');q('translate-close').click();\n document.body.dataset.checks=String(checks.length);document.body.dataset.result='PASS';\n }catch(e){document.body.dataset.result='FAIL';document.body.dataset.error=e.message;}\n})();\n</script></body></html>";
const server=http.createServer((req,res)=>{
  checkPath: {
    if(req.url==='/watch'||req.url==='/') {
      res.setHeader('Content-Type','text/html; charset=utf-8');
      res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'none'; object-src 'none'; frame-src 'none'");
      res.end(fixture); break checkPath;
    }
    if(req.url==='/music.js'||req.url==='/wa.js') {
      res.setHeader('Content-Type','application/javascript; charset=utf-8');
      res.end(req.url==='/music.js'?music:wa); break checkPath;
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
    const out=await browser(url,false);assert.match(out,/data-result="PASS"/,out.match(/data-error="[^"]*"/)?.[0]||'fixture did not report pass');assert.match(out,/data-checks="19"/);console.log('Native Chrome controlled fixture: 19/19; translator model and media methods are stubs; no real site or account.');
  } catch(error){console.error(error.message);process.exitCode=1;}
  finally{server.close();}
});
