// ==UserScript==
// @name         efem360 YouTube Kullanıcı Engelleyici
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  Kara listedeki kanalların videolarını ve yorumlarını yerel olarak gizler; beyaz liste ve Shorts seçenekleri sunar. Schegge'nin açık kaynak betiğinden uyarlanmıştır.
// @author       Schegge (original); Kemal Kalender (efem360 adaptation)
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_User_Blocker
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/YouTube/efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js
// @match        https://www.youtube.com/*
// @exclude      *://*.youtube.com/embed/*
// @exclude      *://*.youtube.com/live_chat*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL-3.0-or-later
// @copyright    Original work: Schegge; adaptations: Kemal Kalender (efem360)
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_notification
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.notification
// @run-at       document-end
// ==/UserScript==

// Derived from Block Youtube Users by Schegge (upstream v2.6.2.9).
// Upstream: https://greasyfork.org/en/scripts/11057-block-youtube-users
// Original namespace: https://codeberg.org/schegge
// Adaptation and changes: Kemal Kalender (efem360); 1.0.1 removes permissive Trusted Types policy and HTML interpolation; local UI and storage retained.
// Licensed under the GNU General Public License, version 3 or (at your option) any later version.
// Full license: https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE
// Distributed without warranty; see the GNU GPL for details.

// Dahili GM4 uyumluluk saricisi
(function initGMWrapper(globalScope) {
   const root = typeof globalThis !== 'undefined' ? globalThis : globalScope;
   if (!root.GM || typeof root.GM !== 'object') {
      root.GM = {};
   }
   if (typeof GM_info !== 'undefined' && !root.GM.info) {
      root.GM.info = GM_info;
   }

   const apiMap = {
      GM_getValue: 'getValue',
      GM_setValue: 'setValue',
      GM_notification: 'notification'
   };

   Object.entries(apiMap).forEach(([legacyName, modernName]) => {
      if (typeof root.GM[modernName] !== 'function' && typeof root[legacyName] === 'function') {
         root.GM[modernName] = function(...args) {
            return new Promise((resolve, reject) => {
               try {
                  resolve(root[legacyName](...args));
               } catch (err) {
                  reject(err);
               }
            });
         };
      }
   });
})(this);

(async function() {

   /* VALUES */

   const Values = {
      storageVer: '1',
      storageSep: ',',
      storageTimer: 1000,
      storageComment: '',
      storageVideo: '',
      storageAdd: '',
      storageHideShorts: '',
      storageVideoOwner: '',
      storageBlacklist: [],
      storageWhitelist: [],
      menuOpen: false,
      menuPause: false
   };

   // get saved values
   Values.storageVer = await GM.getValue('byuver', '1');
   Values.storageSep = await GM.getValue('sep', ',');
   Values.storageTimer = await GM.getValue('timer', 1000);
   Values.storageComment = await GM.getValue('hidecomments', '');
   Values.storageVideo = await GM.getValue('enablepause', '');
   Values.storageAdd = await GM.getValue('enableadd', '');
   Values.storageHideShorts = await GM.getValue('hideshorts', '');
   Values.storageVideoOwner = await GM.getValue('videoowner', '');
   Values.storageBlacklist = getArray(await GM.getValue('savedblocks', ''));
   Values.storageWhitelist = getArray(await GM.getValue('savedwhites', ''));

   // get array from string
   function getArray(string) {
      if (!string) return [];
      return string.split(Values.storageSep).map(v => v.trim()).filter(v => v.length);
   }

   const Where = {
      renderer: `ytd-rich-item-renderer,
         ytd-video-renderer,
         ytd-channel-renderer,
         ytd-playlist-renderer,
         ytd-playlist-video-renderer,
         ytd-playlist-panel-video-renderer,
         ytd-movie-renderer,
         ytd-compact-video-renderer,
         ytd-compact-movie-renderer,
         ytd-compact-radio-renderer,
         ytd-compact-autoplay-renderer,
         ytd-compact-playlist-renderer,
         ytd-grid-video-renderer,
         ytd-grid-playlist-renderer,
         ytd-watch-next-secondary-results-renderer yt-lockup-view-model,
         .ytp-modern-videowall-still
         ${Values.storageVideoOwner ? ', ytd-video-owner-renderer' : ''}
         ${Values.storageComment ? ', yt-sub-thread, ytd-comment-thread-renderer' : ''}`,

      user: `#metadata > :not([hidden]) #text.ytd-channel-name,
         #channel-info #text.ytd-channel-name,
         #channel-title.ytd-channel-renderer span.ytd-channel-renderer,
         #info #text.ytd-channel-name,
         #metadata #subscribers.ytd-channel-renderer,
         #byline.ytd-playlist-panel-video-renderer,
         yt-content-metadata-view-model a[href^="/@"],
         yt-content-metadata-view-model a[href^="/channel/"],
         yt-content-metadata-view-model .ytContentMetadataViewModelMetadataRow:first-of-type span,
         yt-content-metadata-view-model .yt-content-metadata-view-model__metadata-row:first-of-type span,
         .yt-content-metadata-view-model-wiz__metadata-row a[href^="/@"],
         .yt-content-metadata-view-model-wiz__metadata-row a[href^="/channel/"],
         .yt-content-metadata-view-model-wiz__metadata-text:first-of-type,
         .ytp-modern-videowall-still-info-author
         ${Values.storageVideoOwner ? ', #owner #upload-info #channel-name #text.ytd-channel-name' : ''}
         ${Values.storageComment ? ', [id*="author"] yt-formatted-string#text[title], #author-text span.ytd-comment-view-model, #name #text.ytd-channel-name' : ''}`,

      userFailSafe: 'a[href^="/@"], a[href^="/channel/"], .ytd-channel-name a',

      videoPage: {
         parentId: 'owner',
         channel: '#owner #upload-info #channel-name #text.ytd-channel-name',
         video: '#player video.video-stream.html5-main-video'
      },

      masthead: {
         parent: '#container.ytd-masthead',
         buttonsId: 'buttons'
      }
   };

   /* INTERVAL FOR BLACKLISTING */

   search();
   setInterval(search, Values.storageTimer);

   if (Values.storageHideShorts) hideShortsCSS();

   /* CSS */

   function appendStyle(css, id) {
      const style = document.createElement('style');
      if (id) style.id = id;
      style.textContent = css;
      (document.head || document.documentElement).appendChild(style);
   }
   appendStyle(`
      [data-block="yes"] { display: none!important; }
      .byu-add { float: left; margin-right: .4em; cursor: pointer; color: var(--yt-sys-color-baseline--static-brand-red, red); background-color: var(--yt-sys-color-baseline--additive-background, grey); border-radius: 100%; font-size: 1em; width: 1.4em; height: 1.4em; line-height: 1.4em; text-align: center; font-weight: lighter; }
      #byu-icon { display: inline-block; position: relative; text-align: center; width: 40px; height: 24px; margin: 0 8px; font-weight: 400; color: var(--yt-sys-color-baseline--text-primary, black); }
      #byu-icon span { color: var(--yt-sys-color-baseline--text-primary, black); cursor: pointer; font-size: 20px; vertical-align: middle; }
      #byu-options { width: 400px; max-width: 80vw; display: flex; flex-flow: row wrap; align-items: baseline; position: fixed; right: 1em; padding: 1em; text-align: center; font-size: 1.2em; color: var(--yt-sys-color-baseline--text-primary, black); background-color: var(--yt-sys-color-baseline--menu-background, white); z-index: 99999; border-radius: 1em; box-shadow: 0 .3em 2em 0 var(--yt-sys-color-baseline--overlay-background-light, white); }
      #byu-options div { width: 33%; flex-grow: 1; box-sizing: border-box; padding: .6em; }
      #byu-save { font-weight: bold; cursor: pointer; color: var(--yt-sys-color-baseline--static-brand-red, red); }
      #byu-pause { cursor: pointer; }
      #byu-options .byu-textarea { width: 100%; }
      #byu-options .byu-textarea span { width: 100%; text-align: center; font-weight: bold; }
      #byu-options .byu-textarea textarea { line-height: 1.2em; resize: vertical; width: 100%; padding: .4em; color: var(--yt-sys-color-baseline--text-primary, black); background-color: var(--yt-sys-color-baseline--additive-background, grey); box-sizing: border-box; border: 0; border-radius: 1em; }
      #byu-options .byu-textarea textarea#byu-blacklist { height: 8em; }
      #byu-options .byu-textarea textarea#byu-whitelist { height: 4em; }
      #byu-options input { color: var(--yt-sys-color-baseline--text-primary, black); background-color: var(--yt-sys-color-baseline--additive-background, grey); border: 0; padding: 0 2px; height: 1.6em; line-height: 1em; vertical-align: middle; box-sizing: border-box; margin: 0; border-radius: .5em; }
      #byu-sep { width: 1em; }
      #byu-timer { width: 4.5em; }
      #byu-video-page-black { font-size: 1.2em; padding: var(--yt-button-padding); background: var(--yt-sys-color-baseline--static-brand-red, red); color: #fff; border-radius: 2em; margin-right: .8em; font-weight: bold; }
   `);

   /* VIDEO FIRST PAGE */

   if (Values.storageVideo && /\/watch/.test(window.location.href)) {
      let waitUserVideo = setInterval(() => {
         if (document.querySelector(Where.videoPage.channel)) {
            clearInterval(waitUserVideo);

            let username = document.querySelector(Where.videoPage.channel).textContent.trim();
            if (ifMatch(username.toLowerCase())) {
               let video = document.querySelector(Where.videoPage.video);
               if (video) {
                  video.pause();
                  video.currentTime = 0;
               }

               let divBlack = document.createElement('div');
               divBlack.id = 'byu-video-page-black';
               divBlack.title = username;
               divBlack.textContent = 'BLACKLISTED';
               document.getElementById(Where.videoPage.parentId).insertAdjacentElement('afterbegin', divBlack);
            }
         }
      }, 1000);
   }

   /* BLACKLIST MENU */

   const menu = document.createElement('div');
   menu.id = 'byu-options';
   menu.style.display = 'none';
   function optionRow(title, className) {
      const row = document.createElement('div');
      if (title) row.title = title;
      if (className) row.className = className;
      menu.appendChild(row);
      return row;
   }
   function action(id, text) {
      const row = optionRow();
      const span = document.createElement('span');
      span.id = id;
      span.textContent = text;
      row.appendChild(span);
   }
   function listOption(id, label, value) {
      const row = optionRow('', 'byu-textarea');
      const span = document.createElement('span');
      span.textContent = label;
      const textarea = document.createElement('textarea');
      textarea.spellcheck = false;
      textarea.id = id;
      textarea.value = value;
      row.append(span, textarea);
   }
   function inputOption(id, detail, label, type, value, attrs = {}) {
      const row = optionRow(detail);
      const input = document.createElement('input');
      input.id = id;
      input.type = type;
      input.value = String(value);
      for (const [key, v] of Object.entries(attrs)) {
         if (key === 'checked') input.checked = Boolean(v);
         else input.setAttribute(key, String(v));
      }
      row.append(input, document.createTextNode(' ' + label));
   }
   action('byu-save', 'SAVE');
   action('byu-pause', 'pause');
   listOption('byu-blacklist', 'blacklist', Values.storageBlacklist.join(Values.storageSep + ' '));
   listOption('byu-whitelist', 'whitelist', Values.storageWhitelist.join(Values.storageSep + ' '));
   inputOption('byu-sep', 'separator between usernames', 'separator', 'text', Values.storageSep, { maxlength: 1 });
   inputOption('byu-timer', 'interval between new checks in ms', 'timer', 'number', Values.storageTimer, { min: 500, max: 5000, step: 500, title: 'milliseconds' });
   inputOption('byu-enableadd', 'always show x buttons', 'show buttons', 'checkbox', 'clickadd', { checked: Values.storageAdd });
   inputOption('byu-videoowner', 'target also video owner on view page', 'video owner', 'checkbox', 'videoowner', { checked: Values.storageVideoOwner });
   inputOption('byu-enablepause', 'from direct link if user is blacklisted', 'pause video', 'checkbox', 'pausevideo', { checked: Values.storageVideo });
   inputOption('byu-hidecomments', 'hide comments from specific users', 'comments', 'checkbox', 'comments', { checked: Values.storageComment });
   inputOption('byu-hideshorts', 'hide all shorts', 'hide all shorts', 'checkbox', 'hideshorts', { checked: Values.storageHideShorts });
   document.body.appendChild(menu);

   // for the B wait till the masthead buttons are added
   const buttonB = document.createElement('div');
   buttonB.id = 'byu-icon';
   const labelB = document.createElement('span');
   labelB.textContent = 'B';
   buttonB.appendChild(labelB);

   let waitButton = setInterval(() => {
      if (document.getElementById(Where.masthead.buttonsId)) {
         clearInterval(waitButton);
         document.getElementById(Where.masthead.buttonsId).insertAdjacentElement('beforebegin', buttonB);
         const mastheadEl = document.querySelector(Where.masthead.parent);
         if (mastheadEl) {
            appendStyle(`#byu-options { top:${mastheadEl.offsetHeight}px; }`);
         }
      }
   }, 1000);

   // open / close menu
   buttonB.addEventListener('click', openMenu);
   document.addEventListener('keydown', function(e) {
      if (e.ctrlKey && e.altKey && e.key == 'b') {
         openMenu();
      }
   });

   function openMenu() {
      let byuOpts = document.getElementById('byu-options');
      byuOpts.style.display = byuOpts.style.display === 'none' ? '' : 'none';
      buttonB.style.fontWeight = buttonB.style.fontWeight === '500' ? '' : '500';

      Values.menuOpen = !Values.menuOpen;
      if (Values.storageAdd) return;

      if (Values.menuOpen) {
         search();
      } else {
         document.querySelectorAll('.byu-add').forEach(el => el.parentElement.removeChild(el));
      }
   }

   // save changes
   document.getElementById('byu-save').addEventListener('click', function() {
      if (/[*"]|^$/.test(document.getElementById('byu-sep').value)) {
         this.textContent = 'ERROR! separator';
      } else {
         Values.storageSep = document.getElementById('byu-sep').value;
         Values.storageTimer = Math.max(parseInt(document.getElementById('byu-timer').value, 10), 500) || 1000;
         Values.storageComment = document.getElementById('byu-hidecomments').checked ? 'yes' : '';
         Values.storageVideo = document.getElementById('byu-enablepause').checked ? 'yes' : '';
         Values.storageAdd = document.getElementById('byu-enableadd').checked ? 'yes' : '';
         Values.storageHideShorts = document.getElementById('byu-hideshorts').checked ? 'yes' : '';
         Values.storageVideoOwner = document.getElementById('byu-videoowner').checked ? 'yes' : '';
         Values.storageBlacklist = getArray(document.getElementById('byu-blacklist').value.trim());
         Values.storageWhitelist = getArray(document.getElementById('byu-whitelist').value.trim());
         GM.setValue('sep', Values.storageSep);
         GM.setValue('timer', Values.storageTimer);
         GM.setValue('hidecomments', Values.storageComment);
         GM.setValue('enablepause', Values.storageVideo);
         GM.setValue('enableadd', Values.storageAdd);
         GM.setValue('hideshorts', Values.storageHideShorts);
         GM.setValue('videoowner', Values.storageVideoOwner);
         GM.setValue('savedblocks', Values.storageBlacklist.join(`${Values.storageSep} `));
         GM.setValue('savedwhites', Values.storageWhitelist.join(`${Values.storageSep} `));
         this.textContent = 'SAVED';
         search(true);
         hideShortsCSS();
      }
      setTimeout(() => this.textContent = 'SAVE', 2000);
   });

   // pause
   document.getElementById('byu-pause').addEventListener('click', function() {
      Values.menuPause = !Values.menuPause;
      if (Values.menuPause) {
         document.querySelectorAll('[data-block="yes"]').forEach(el => el.dataset.block = '');
         this.textContent = 'paused';
      } else {
         search(true);
         this.textContent = 'pause';
      }
      hideShortsCSS();
   });

   /* BLACKLISTING FUNCTIONS */

   // global search
   function search(blacklistChanged = false) {
      for (let el of document.querySelectorAll(Where.renderer)) {
         findMatch(el, blacklistChanged);
      }
   }

   // check if blacklisted, get username, add "x" buttons
   function findMatch(el, blacklistChanged) {
      let addButton = true;

      let userEl = el.querySelector(Where.user);
      let username = userEl?.textContent?.trim();
      if (!username) {
         username = el.querySelector(Where.userFailSafe)?.textContent?.trim();
         if (!username) return;
         addButton = false;
      }
      username = username.toLowerCase();

      if (addButton &&
         (Values.menuOpen || Values.storageAdd) &&
         !el.querySelector('.byu-add')) {

         let addBtn = document.createElement('div');
         addBtn.className = 'byu-add';
         addBtn.textContent = 'x';
         addBtn.addEventListener('click', addToBlacklist);
         addBtn.addEventListener('contextmenu', addToBlacklist);
         userEl.insertAdjacentElement('beforebegin', addBtn);
      }

      if (Values.menuPause) return;

      if (blacklistChanged || el.dataset.username !== username) {
         el.dataset.username = username;

         if (ifMatch(username)) {
            el.dataset.block = 'yes';
         } else if (el.dataset.block) {
            el.dataset.block = '';
         }
      }
   }

   // check if it needs to be blacklisted
   function ifMatch(u) {
      return (
         !Values.storageWhitelist.some(w => u === w.toLowerCase()) &&
         Values.storageBlacklist.some(b => {
            b = b.toLowerCase();
            if (b.startsWith('*')) {
               b = b.replace('*', '');
               return b && u.includes(b);
            } else {
               return u === b;
            }
         })
      );
   }

   // add usernames to blacklist
   function addToBlacklist(e) {
      e.preventDefault();
      e.stopPropagation();

      let username = this.nextElementSibling.textContent.trim().toLowerCase();

      if (!Values.storageBlacklist.includes(username)) {
         Values.storageBlacklist.push(username);
         let blacks = Values.storageBlacklist.join(`${Values.storageSep} `);
         document.getElementById('byu-blacklist').value = blacks;
         GM.setValue('savedblocks', blacks);
         search(true);
      }
   }

   // css to hide shorts
   function hideShortsCSS() {
      let css = Values.storageHideShorts && !Values.menuPause ? `ytd-reel-shelf-renderer,
         ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
         a[title="Shorts"],
         ytd-rich-item-renderer:has(a[href^="/shorts/"]),
         ytd-compact-video-renderer:has(a[href^="/shorts/"]),
         ytd-video-renderer:has(a.yt-simple-endpoint[href*="shorts"]),
         grid-shelf-view-model:has(ytm-shorts-lockup-view-model) {
            display: none !important;
         }` : '';

      if (!document.getElementById('byu-hideshorts-css')) {
         appendStyle(css, 'byu-hideshorts-css');
      } else {
         document.getElementById('byu-hideshorts-css').textContent = css;
      }
   }

   /* NEW VERSION NOTIFICATION */

   if (Values.storageVer !== '2.6.2.7') {
      Values.storageVer = '2.6.2.7';
      GM.setValue('byuver', Values.storageVer);
   }

})();
