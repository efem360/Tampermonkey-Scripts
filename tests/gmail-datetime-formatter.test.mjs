import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src=fs.readFileSync(new URL('../Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js',import.meta.url),'utf8');
const cases=[
['17.04.2026 18:49','17.04.26 18:49'],
['31.12.2026 08:30','31.12.26 08:30'],
['17 Nis 2026 Cum 18:49','17.04.26 18:49'],
['17 Apr 2026 Fri 18:49','17.04.26 18:49'],
['31 Feb 2026 09:30','NATIVE'],
['2026-02-29 09:30','NATIVE'],
['29 Feb 2024 09:30','29.02.24 09:30'],
['17 Apr 2026 12:00 AM','17.04.26 00:00'],
['17 Apr 2026 12:00 PM','17.04.26 12:00'],
['Unknown details 2026 09:00','NATIVE'],
['12.11.2026 18:49','NATIVE'],
['2026-04-17 18:49','17.04.26 18:49'],
['17 Apr 2026 Fri 18.49','17.04.26 18:49'],
['2026.04.17 18.49','17.04.26 18:49'],
['12/31/2026 08:30','31.12.26 08:30'],
['17 Mär 2026 Di 18:49','17.03.26 18:49'],
['17 avr 2026 ven 18:49','17.04.26 18:49'],
['2026年4月17日 18:49','17.04.26 18:49'],
['31 Apr 2026 09:00','NATIVE'],
['1 Jan 2026 12:59 am','01.01.26 00:59'],
['1 Jan 2026 18:61','NATIVE'],
['17 Nis 2026 Cum 18:49:59','17.04.26 18:49'],
['١٧ Apr ٢٠٢٦ ١٨:٤٩','17.04.26 18:49'],
['18:49 17.04.2026','17.04.26 18:49'],
['18.49 2026.04.17','17.04.26 18:49'],
['18:49 2026/04/17','17.04.26 18:49'],
['18:49 12/31/2026','31.12.26 18:49'],
['18:49 2026年4月17日','17.04.26 18:49']
];
function fixture(titles){
  let callback, options;
  class Element {
    constructor({title=null,text='NATIVE',parent=null,tag='span',aria=true}={}){this.title=title;this.textContent=text;this.parentElement=parent;this.tag=tag;this.aria=aria;this.children=[];this.style={};}
    matches(){return this.tag==='span'&&this.title!==null&&this.aria;}
    getAttribute(key){return key==='title'?this.title:key==='aria-label'&&this.aria?'date':null;}
    querySelector(){return this.children.find(x=>x.tag==='span')??null;}
    querySelectorAll(){return this.children.flatMap(child=>[...(child.matches()?[child]:[]),...child.querySelectorAll()]);}
    closest(){for(let n=this;n;n=n.parentElement)if(n.matches())return n;return null;}
    append(child){child.parentElement=this;this.children.push(child);}
  }
  const body=new Element({tag:'body'});
  const add=(title,aria=true)=>{const outer=new Element({title,aria});outer.append(new Element());body.append(outer);return outer;};
  const rows=titles.map(v=>add(v));
  class MutationObserver { constructor(fn){callback=fn;} observe(_target,config){options=config;} }
  vm.runInNewContext(src,{Element,document:{body},MutationObserver});
  return {body,rows,add,Element,notify:(records)=>callback(records),options};
}
test('metadata matches only Gmail and requires no privileged manager/network APIs',()=>{
 assert.match(src,/\/\/ @match\s+https:\/\/mail\.google\.com\/mail\/\*/);
 assert.match(src,/\/\/ @grant\s+none\b/);
 assert.doesNotMatch(src,/\/\/ @(?:require|connect)\b/);
 assert.doesNotMatch(src,/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage)\s*[.(]/);
});
const initial=fixture(cases.map(c=>c[0]));
for(const [i,[input,expected]] of cases.entries()){
 test(input,()=>assert.equal(initial.rows[i].children[0].textContent,expected));
}
test('late row and title hydration, text-only replacement, characterData, no self-loop',()=>{
 const f=fixture([]);
 const r=f.add('17 Apr 2026 Fri 18:49');
 f.notify([{type:'childList',target:f.body,addedNodes:[r]}]);
 assert.equal(r.children[0].textContent,'17.04.26 18:49');
 r.title='18 Apr 2026 10:15';
 f.notify([{type:'attributes',target:r,attributeName:'title'}]);
 assert.equal(r.children[0].textContent,'18.04.26 10:15');
 const inner=r.children[0]; inner.textContent='NATIVE REHYDRATED';
 f.notify([{type:'childList',target:inner,addedNodes:[{parentElement:inner}]}]);
 assert.equal(inner.textContent,'18.04.26 10:15');
 let replacement=new f.Element({text:'NATIVE REPLACEMENT'});
 replacement.parentElement=r;r.children=[replacement];
 f.notify([{type:'childList',target:r,addedNodes:[replacement]}]);
 assert.equal(replacement.textContent,'18.04.26 10:15');
 replacement.textContent='NATIVE TEXT';
 assert.equal(f.options.characterData,true);
 f.notify([{type:'characterData',target:{parentElement:replacement}}]);
 assert.equal(replacement.textContent,'18.04.26 10:15');
 let writes=0,current=replacement.textContent;
 Object.defineProperty(replacement,'textContent',{get:()=>current,set:(v)=>{current=v;writes++}});
 f.notify([{type:'childList',target:replacement,addedNodes:[{parentElement:replacement}]}]);
 assert.equal(writes,0);
 const unrelated=f.add('17 Apr 2026 Fri 18:49',false);
 f.notify([{type:'childList',target:f.body,addedNodes:[unrelated]}]);
 assert.equal(unrelated.children[0].textContent,'NATIVE');
 assert.equal(r.title,'18 Apr 2026 10:15');
});
