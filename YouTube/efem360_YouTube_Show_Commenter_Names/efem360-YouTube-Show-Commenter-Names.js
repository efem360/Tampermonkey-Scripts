// ==UserScript==
// @name         efem360 YouTube Yorumcu İsimlerini Göster | Public Commenter Names
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  Açık izleme sayfasında görünen yorumcuların kanal adlarını isteğinizle çözümler. Kendi YouTube Data API anahtarınızı kullanır; otomatik sorgu, Studio veya canlı sohbet erişimi yoktur.
// @description:en Resolve visible public YouTube comment handles to channel display names on explicit request, using your own YouTube Data API key. No background requests or Studio/live chat access.
// @author       Lumynous (original concept/code); Kemal Kalender / efem360 (maintainer and adaptation)
// @license      MIT
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Show_Commenter_Names
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js
// @match        https://www.youtube.com/watch*
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      youtube.googleapis.com
// @run-at       document-idle
// @noframes
// ==/UserScript==
/*
Original: "YouTube Commenter Names", @author Lumynous, @license MIT.
Source: https://gist.github.com/lumynou5/74bcbab54cd9d8fcd3c873fffbac5d3d
This adaptation replaces the undocumented API, automatic watchers, and
private surfaces with an explicitly invoked, bounded public-data operation.
MIT License
Copyright (c) Lumynous (original work)
Copyright (c) 2026 Kemal Kalender (adaptation)
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(function createPublicCommentNames(env) {
  'use strict';
  const HOST = 'www.youtube.com';
  const SELECTOR = 'ytd-comment-view-model a#author-text[href], ytd-comment-renderer a#author-text[href]';
  const ENDPOINT = 'https://youtube.googleapis.com/youtube/v3/channels';
  const MAX_REQUESTS = 10;
  const HANDLE = /^@[\p{L}\p{N}\p{M}_.-]{1,30}$/u;
  const CHANNEL = /^UC[A-Za-z0-9_-]{22}$/;
  let running = false;
  function onWatch() {
    return env.location.protocol === 'https:' && env.location.hostname === HOST &&
      env.location.pathname === '/watch';
  }
  function candidate(anchor) {
    if (!anchor || !anchor.isConnected || !env.visible(anchor)) return null;
    const href = anchor.getAttribute('href');
    if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return null;
    let value;
    try { value = decodeURIComponent(href.split(/[?#]/, 1)[0]); } catch { return null; }
    const shown = anchor.textContent?.trim();
    if (!HANDLE.test(shown || '')) return null;
    if (value === '/' + shown) return {name: 'forHandle', value: shown};
    if (value.startsWith('/channel/') && CHANNEL.test(value.slice(9))) {
      return {name: 'id', value: value.slice(9)};
    }
    return null;
  }
  function collect() {
    const groups = new Map();
    for (const node of env.document.querySelectorAll(SELECTOR)) {
      const data = candidate(node);
      if (!data) continue;
      const token = data.name + ':' + data.value;
      if (!groups.has(token)) {
        if (groups.size >= MAX_REQUESTS) continue;
        groups.set(token, {data, nodes: []});
      }
      groups.get(token).nodes.push({node, before: node.textContent});
    }
    return [...groups.values()];
  }
  function makeRequest(data, apiKey) {
    const valid = data.name === 'id' ? CHANNEL.test(data.value) :
      data.name === 'forHandle' && HANDLE.test(data.value);
    if (!valid || !apiKey) return null;
    return {
      method: 'GET',
      url: ENDPOINT + '?part=snippet&fields=' + encodeURIComponent('items(id,snippet/title)') +
        '&' + data.name + '=' + encodeURIComponent(data.value),
      headers: {'x-goog-api-key': apiKey},
      anonymous: true,
      redirect: 'error',
      timeout: 7000
    };
  }
  function parseTitle(reply, data) {
    if (reply?.status !== 200) return null;
    try {
      const items = JSON.parse(reply.responseText).items;
      if (!Array.isArray(items) || items.length !== 1) return null;
      const item = items[0];
      if (!CHANNEL.test(item.id || '') || (data.name === 'id' && item.id !== data.value)) return null;
      const name = item.snippet?.title;
      return typeof name === 'string' && name.trim() && name.length <= 200 ? name : null;
    } catch { return null; }
  }
  async function run() {
    if (running || !onWatch()) return {requested:0, updated:0};
    running = true;
    let apiKey = '';
    let requested = 0, updated = 0;
    try {
      const page = env.location.href;
      const groups = collect();
      if (!groups.length) {env.notify('No visible public comment handles found.'); return {requested, updated};}
      if (!env.confirm('Resolve up to ' + groups.length + ' visible public channel identifiers using the official YouTube Data API? Only public handles or channel IDs go to Google. You need your own restricted API key; it is not stored.')) return {requested, updated};
      apiKey = (env.prompt('Enter your own YouTube Data API v3 key for this action only (not saved):') || '').trim();
      if (!apiKey || !onWatch() || env.location.href !== page) return {requested, updated};
      for (const group of groups) {
        if (!onWatch() || env.location.href !== page) break;
        const targets = group.nodes.filter(({node,before}) => node.textContent === before &&
          candidate(node)?.name === group.data.name && candidate(node)?.value === group.data.value);
        if (!targets.length) continue;
        const request = makeRequest(group.data, apiKey);
        if (!request) continue;
        requested++;
        let reply;
        try { reply = await env.request(request); } catch { continue; }
        if (!onWatch() || env.location.href !== page) break;
        if (reply?.status === 401 || reply?.status === 403 || reply?.status === 429) break;
        const name = parseTitle(reply, group.data);
        if (!name) continue;
        for (const {node,before} of targets) {
          const current = candidate(node);
          if (node.textContent !== before || current?.name !== group.data.name || current?.value !== group.data.value) continue;
          node.textContent = name;
          updated++;
        }
      }
      env.notify('Public commenter names: ' + updated + ' updated, ' + requested + ' API requests. Reload to restore original handles.');
      return {requested, updated};
    } finally {apiKey = ''; running = false;}
  }
  env.register('Resolve visible public commenter names (on request)', run);
  return {run, candidate, collect, makeRequest, parseTitle};
})({
  document, location,
  visible: (node) => {
    const rect = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 &&
      rect.right > 0 && rect.top < innerHeight && rect.left < innerWidth &&
      style.visibility !== 'hidden' && style.display !== 'none';
  },
  confirm: (message) => window.confirm(message),
  prompt: (message) => window.prompt(message),
  notify: (message) => window.alert(message),
  register: (label, callback) => GM_registerMenuCommand(label, callback),
  request: (options) => new Promise((resolve,reject) => {
    let handle, timer, settled = false;
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      callback(value);
    };
    timer = setTimeout(() => {
      if (settled) return;
      finish(reject, new Error('Request timed out'));
      handle?.abort?.();
    }, 7500);
    try {
      handle = GM_xmlhttpRequest({
        ...options,
        onload: (value) => finish(resolve, value),
        onerror: () => finish(reject, new Error('Request failed')),
        ontimeout: () => finish(reject, new Error('Request timed out')),
        onabort: () => finish(reject, new Error('Request cancelled'))
      });
    } catch {
      finish(reject, new Error('Request not started'));
    }
  })
});
