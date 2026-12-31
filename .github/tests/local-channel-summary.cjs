'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const {spawn} = require('node:child_process');

const chat = fs.readFileSync("YouTube/Independent-Local-Channel-List/Independent-Local-Channel-List.user.js", 'utf8');
const theme = fs.readFileSync("YouTube/Independent-Local-Extractive-Summary/Independent-Local-Extractive-Summary.user.js", 'utf8');
new Function(chat);
new Function(theme);

const fixture = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><style>ytd-rich-item-renderer{display:block;padding:2px}a[hidden]{display:none}</style></head><body>\n<ytd-rich-item-renderer id=\"a\"><a href=\"https://www.youtube.com/@alpha\">Alpha</a></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"b\"><a href=\"https://www.youtube.com/channel/UCAAAAAAAAAAAAAAAAAAAAAA\">Beta</a></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"c\"><a href=\"https://www.youtube.com/@other\">Other</a></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"d\"><a href=\"https://evil.example/@alpha\">External</a></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"e\"><a hidden href=\"https://www.youtube.com/@alpha\">Hidden</a>Unknown</ytd-rich-item-renderer>\n<p id=\"selectable\">JavaScript controls browser interfaces. Browser interfaces support accessibility.</p>\n<script>const prefs=new Map(),commands=new Map();window.GM_getValue=(k,f)=>prefs.has(k)?prefs.get(k):f;window.GM_setValue=(k,v)=>prefs.set(k,v);window.GM_registerMenuCommand=(l,f)=>commands.set(l,f);let answer=null,consent=false,alerts=[];window.confirm=()=>consent;window.prompt=()=>answer;window.alert=x=>alerts.push(x);</script>\n<script src=\"/chat.js\"></script><script src=\"/theme.js\"></script>\n<script>(async()=>{\nconst checks=[];const wait=()=>new Promise(r=>setTimeout(r,150));const check=(c,n)=>{if(!c)throw Error(n);checks.push(n)};const item=id=>document.getElementById(id),hidden=id=>getComputedStyle(item(id)).display==='none',highlight=id=>item(id).classList.contains('efem360-listed-channel'),cmd=l=>commands.get(l)(),list='efem360-local-channels-v1',mode='efem360-local-channel-mode-v1',summary='efem360-local-summary-dialog';try{\nawait wait();check(['a','b','c','d','e'].every(id=>!hidden(id)&&!highlight(id)),'channel off by default');\nanswer='@a';cmd('Channel list: edit manual list');check(!prefs.has(list)&&alerts.length===1,'invalid list rejected');\nanswer='@alpha, https://www.youtube.com/channel/UCAAAAAAAAAAAAAAAAAAAAAA';cmd('Channel list: edit manual list');check(prefs.get(list)?.length===2,'manual list saved');\ncmd('Channel list: highlight');await wait();check(highlight('a')&&highlight('b'),'exact handles/channel IDs highlighted');\ncheck(['c','d','e'].every(id=>!highlight(id)&&!hidden(id)),'other, external, hidden links not matched');\ncmd('Channel list: only listed recommendations');await wait();check(prefs.get(mode)==='highlight'&&!hidden('c'),'filter cancellation preserves mode');\nconsent=true;cmd('Channel list: only listed recommendations');await wait();check(!hidden('a')&&!hidden('b')&&['c','d','e'].every(hidden),'filter visible only listed recommendations');\nhistory.pushState({},'', '/results');document.dispatchEvent(new Event('yt-navigate-finish'));await wait();check(!hidden('c')&&highlight('a'),'search never hides unknown');\nhistory.pushState({},'', '/watch');document.dispatchEvent(new Event('yt-navigate-finish'));await wait();check(hidden('c')&&!hidden('a'),'SPA watch filter');\nanswer='@alpha, bad input';cmd('Channel list: edit manual list');check(prefs.get(list)?.length===2,'mixed invalid input atomic');\nanswer='';consent=false;cmd('Channel list: edit manual list');await wait();check(hidden('c')&&prefs.get(list).length===2,'cancel clear preserves manual list');\nconsent=true;cmd('Channel list: edit manual list');await wait();check(['a','b','c','d','e'].every(id=>!hidden(id))&&prefs.get(list).length===0,'empty list never hides all');\ncmd('Channel list: restore / off');check(prefs.get(mode)==='off','restore off stored');\ncmd('Open local extractive summary');await wait();check(item(summary)?.open,'summary opens on watch');\nconst input=item(summary+'-input'),out=item(summary+'-output'),status=item(summary+'-status');\nconst sentences=['JavaScript controls browser interfaces.','Browser interfaces support accessibility.','Accessible controls improve navigation.','Trees grow in a forest.'];input.value=sentences.join(' ');item(summary+'-run').click();\nconst chosen=out.value.split('\\n').map(s=>s.replace(/^• /,''));\ncheck(chosen.length===3&&chosen.every(s=>sentences.includes(s))&&chosen.every((s,i)=>i===0||sentences.indexOf(chosen[i-1])<sentences.indexOf(s)),'extractive three exact original sentences, source order');\ninput.value='One';item(summary+'-run').click();check(out.value===''&&status.textContent.includes('two'),'short input validation');\ninput.value='x'.repeat(30001);item(summary+'-run').click();check(status.textContent.includes('30,000'),'large input validation');\nitem(summary+'-close').click();await wait();check(!item(summary)&&input.value===''&&out.value==='','close clears source/output');\nconst range=document.createRange();range.selectNodeContents(item('selectable'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);cmd('Open local extractive summary');await wait();check(item(summary+'-input').value===item('selectable').textContent,'explicit selected text');\nhistory.pushState({},'', '/results');document.dispatchEvent(new Event('yt-navigate-finish'));await wait();check(!item(summary),'navigation clears dialog');\ncmd('Open local extractive summary');check(!item(summary)&&alerts.at(-1).includes('watch page'),'non-watch does not open');\ncheck([...prefs.keys()].every(k=>[list,mode].includes(k)),'no source text persisted');\ndocument.body.dataset.checks=String(checks.length);document.body.dataset.result='PASS';\n}catch(e){document.body.dataset.error=e.message;document.body.dataset.result='FAIL'}})();</script></body></html>";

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
      '--dump-dom','--virtual-time-budget=8000'];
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
    for(const reduced of [false]){
      const out=await browser(url,reduced);
      assert.match(out,/data-result="PASS"/,out.match(/data-error="[^"]*"/)?.[0]||'fixture did not report pass');
      assert.match(out,/data-checks="22"/);
      console.log('Native Chrome channel list/local summary fixture: 22/22; no account or external services; reduced-motion mode = '+reduced);
    }
  } catch(error){console.error(error.message);process.exitCode=1;}
  finally{server.close();}
});
