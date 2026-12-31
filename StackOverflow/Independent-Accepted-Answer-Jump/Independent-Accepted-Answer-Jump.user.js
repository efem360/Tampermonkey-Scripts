// ==UserScript==
// @name         efem360 Stack Overflow Accepted Answer Jump
// @name:tr      efem360 Stack Overflow Kabul Edilen Yanıta Git
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Jump to the visibly accepted answer in a public question without changing sorting or voting.
// @description:tr Herkese açık soruda görünür kabul edilmiş yanıta gider; sıralama ve oyları değiştirmez.
// @author       efem360
// @match        https://stackoverflow.com/questions/*
// @grant        none
// @license      GPL-3.0-only
// @run-at       document-end
// @noframes
// ==/UserScript==
(function(){'use strict';
const tr=(document.documentElement.lang||'').toLowerCase().startsWith('tr');

if(!/^\/questions\/\d+(?:\/|$)/.test(location.pathname))return;
const q=document.getElementById('question-header'), a=document.querySelector('#answers .answer.accepted-answer');
if(!q||!a||!a.getClientRects().length)return;
const b=document.createElement('button');b.type='button';b.id='efem360-accepted-jump';b.className='s-btn s-btn__outlined';b.textContent=tr?'Kabul edilen yanıta git':'Jump to accepted answer';
q.after(b);
b.addEventListener('click',()=>{const t=document.querySelector('#answers .answer.accepted-answer');if(!t||!t.getClientRects().length)return; t.scrollIntoView({block:'start'});const el=t.querySelector('a[href],button')||t;if(!el.hasAttribute('tabindex')&&el===t)el.tabIndex=-1;el.focus({preventScroll:true})});

})();
