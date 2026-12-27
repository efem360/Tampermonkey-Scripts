// ==UserScript==
// @name         YouTube Kontrol Merkezi • Master Hub
// @namespace    https://github.com/efem360
// @version      2.2.0
// @description  YouTube deneyiminizi tek panel üzerinden yönetin. Tüm scriptleri merkezi bir arayüzde kontrol edin, ayarları özelleştirin ve gelişmiş yönetim özelliklerinden yararlanın.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/Backup/Master-Hub-2.2.0-backup.user
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Backup/Master-Hub-2.2.0-backup.user/Master-Hub-2.2.0-backup.user.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/Backup/Master-Hub-2.2.0-backup.user/Master-Hub-2.2.0-backup.user.js
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @exclude      *://*.youtube.com/embed/*
// @exclude      *://*.youtube.com/live_chat*
// @icon         https://www.youtube.com/favicon.ico
// @license      MIT
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @grant        GM_notification
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @connect      returnyoutubedislikeapi.com
// @connect      youtube.com
// @run-at       document-end
// ==/UserScript==
(function() {
    'use strict';

    // ==================== TRUSTED TYPES ====================
    if (typeof window != "undefined" && window.trustedTypes && window.trustedTypes.createPolicy && !window.trustedTypes.defaultPolicy) {
        window.trustedTypes.createPolicy('default', {
            createHTML: s => s,
            createScript: s => s,
            createScriptURL: s => s
        });
    }

    // ==================== ANA DEĞİŞKENLER ====================
    let mainPanel = null;
    const moduleStates = {};
    const moduleInstances = {};
    const styleElements = {};

    // ==================== MODÜL TANIMLARI ====================
    const MODULES = {
        autoLiker: {
            name: 'Otomatik Beğeni',
            icon: '👍',
            hasSettings: true,
            defaultEnabled: false
        },
        blacklist: {
            name: 'Karaliste Oluştur',
            icon: '🚫',
            hasSettings: true,
            defaultEnabled: false
        },
        shortsScroller: {
            name: "Shorts'ları Oto Geç",
            icon: '📱',
            hasSettings: true,
            defaultEnabled: false
        },
        hideMasthead: {
            name: 'Üst Bar Gizle',
            icon: '⬆️',
            hasSettings: false,
            defaultEnabled: false
        },
        returnDislike: {
            name: 'Beğenmeme Sayılarını Aktif Et',
            icon: '👎',
            hasSettings: false,
            defaultEnabled: false
        },
        premiumIcon: {
            name: 'Premium İconu Aktif Et',
            icon: '💎',
            hasSettings: false,
            defaultEnabled: false
        },
        commentsSide: {
            name: 'Yorumları Yana Taşı',
            icon: '💬',
            hasSettings: false,
            defaultEnabled: false
        }
    };

    // ==================== YARDIMCI FONKSİYONLAR ====================
    function escapeHtml(str) {
        return String(str || '').replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]);
    }

    function showNotification(msg, type = 'success') {
        const n = document.createElement('div');
        n.style.cssText = `
            position: fixed; bottom: 20px; right: 20px; padding: 12px 20px; border-radius: 10px;
            color: #fff; font-size: 13px; z-index: 100000; animation: ytSlideIn 0.3s ease;
            background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196F3'};
            box-shadow: 0 4px 12px rgba(0,0,0,0.3); font-family: Arial, sans-serif;
        `;
        n.textContent = msg;
        document.body.appendChild(n);
        setTimeout(() => {
            n.style.opacity = '0';
            n.style.transform = 'translateX(20px)';
            n.style.transition = 'all 0.3s ease';
            setTimeout(() => n.remove(), 300);
        }, 2500);
    }

    GM_addStyle(`
        @keyframes ytSlideIn {
            from { opacity: 0; transform: translateX(20px); }
            to { opacity: 1; transform: translateX(0); }
        }
        .yt-master-dislike-bar { background: var(--yt-spec-icon-disabled); border-radius: 2px; }
        .yt-master-dislike-fill { background: var(--yt-spec-text-primary); border-radius: 2px; }
    `);

    // ==================== DURUM YÜKLEME ====================
    function loadModuleStates() {
        for (let key in MODULES) {
            moduleStates[key] = GM_getValue(`module_${key}`, MODULES[key].defaultEnabled);
        }
    }

    function saveModuleState(key, enabled) {
        moduleStates[key] = enabled;
        GM_setValue(`module_${key}`, enabled);
    }

    // ==================== MODÜL YÖNETİMİ ====================
    function toggleModule(key, enabled) {
        saveModuleState(key, enabled);

        if (enabled) {
            startModule(key);
            showNotification(`${MODULES[key].name} aktif edildi`, 'success');
        } else {
            stopModule(key);
            showNotification(`${MODULES[key].name} pasif edildi`, 'info');
        }
    }

    function startModule(key) {
        if (moduleInstances[key]) return;

        switch(key) {
            case 'autoLiker': startAutoLiker(); break;
            case 'blacklist': startBlacklist(); break;
            case 'shortsScroller': startShortsScroller(); break;
            case 'hideMasthead': startHideMasthead(); break;
            case 'returnDislike': startReturnDislike(); break;
            case 'premiumIcon': startPremiumIcon(); break;
            case 'commentsSide': startCommentsSide(); break;
        }
    }

    function stopModule(key) {
        if (moduleInstances[key]) {
            if (moduleInstances[key].cleanup) moduleInstances[key].cleanup();
            delete moduleInstances[key];
        }
        if (styleElements[key]) {
            styleElements[key].remove();
            delete styleElements[key];
        }
    }

    // ==================== 1. OTOMATİK BEĞENİ ====================
    function startAutoLiker() {
        let likePercentage = GM_getValue('autoLiker_percent', 50);
        let debugMode = GM_getValue('autoLiker_debug', false);
        let alreadyLiked = false;
        let currentVideoId = null;
        let stats = { liked: GM_getValue('autoLiker_liked', 0) };
        let checkInterval = null;
        let progressMarkerInterval = null;

        function log(...args) { if (debugMode) console.log('[AutoLiker]', ...args); }

        function getVideoId() {
            let match = location.href.match(/[?&]v=([^&]+)/);
            return match ? match[1] : null;
        }

        function findLikeButton() {
            const selectors = [
                '#like-button button',
                '#segmented-like-button button',
                'ytd-segmented-like-dislike-button-renderer button:first-child',
                'like-button-view-model button',
                'button[aria-label*="like this video"]',
                'button[aria-label*="beğen"]',
                '#top-level-buttons-computed ytd-like-button-renderer button'
            ];
            for (let sel of selectors) {
                let btn = document.querySelector(sel);
                if (btn) return btn;
            }
            return null;
        }

        function isAlreadyLiked(btn) {
            if (!btn) return false;
            return btn.getAttribute('aria-pressed') === 'true' ||
                   btn.classList.contains('style-default-active') ||
                   btn.classList.contains('yt-spec-button-shape-next--tonal');
        }

        function performLike() {
            if (alreadyLiked) return true;
            let btn = findLikeButton();
            if (!btn) { log('Like butonu bulunamadı'); return false; }
            if (isAlreadyLiked(btn)) { alreadyLiked = true; return true; }

            btn.click();
            alreadyLiked = true;
            stats.liked++;
            GM_setValue('autoLiker_liked', stats.liked);
            log('✓ Video beğenildi! Toplam:', stats.liked);
            return true;
        }

        function addProgressMarker() {
            let marker = document.querySelector('#autoLikerMarker');
            if (marker) marker.remove();

            let progressBar = document.querySelector('.ytp-progress-bar');
            if (!progressBar) return;

            progressBar.style.position = 'relative';
            marker = document.createElement('div');
            marker.id = 'autoLikerMarker';
            marker.style.cssText = `
                position: absolute; top: 0; left: ${likePercentage}%; width: 2px; height: 100%;
                background: #ff0000; z-index: 100; transform: translateX(-50%); opacity: 0.8;
            `;
            progressBar.appendChild(marker);
        }

        function checkAndLike() {
            let newId = getVideoId();
            if (newId && newId !== currentVideoId) {
                currentVideoId = newId;
                alreadyLiked = false;
                setTimeout(addProgressMarker, 1000);
            }
            if (alreadyLiked) return;

            let video = document.querySelector('video');
            if (!video || !video.duration) return;

            let percent = (video.currentTime / video.duration) * 100;
            if (percent >= likePercentage) {
                performLike();
            }
        }

        checkInterval = setInterval(checkAndLike, 500);
        progressMarkerInterval = setInterval(addProgressMarker, 2000);

        let lastUrl = location.href;
        const urlObserver = new MutationObserver(() => {
            if (location.href !== lastUrl) {
                lastUrl = location.href;
                currentVideoId = null;
                alreadyLiked = false;
                setTimeout(addProgressMarker, 1500);
            }
        });
        urlObserver.observe(document, { subtree: true, childList: true });

        moduleInstances.autoLiker = {
            cleanup: () => {
                clearInterval(checkInterval);
                clearInterval(progressMarkerInterval);
                urlObserver.disconnect();
                document.querySelector('#autoLikerMarker')?.remove();
            },
            settingsPanel: (container) => createAutoLikerSettings(container)
        };
    }

    function createAutoLikerSettings(container) {
        let percent = GM_getValue('autoLiker_percent', 50);
        let debug = GM_getValue('autoLiker_debug', false);
        let liked = GM_getValue('autoLiker_liked', 0);

        container.innerHTML = `
            <div style="padding:16px;">
                <div style="background:#1a1a1a;border-radius:12px;padding:16px;margin-bottom:16px;">
                    <h3 style="margin:0 0 12px;color:#3ea6ff;">📊 İstatistikler</h3>
                    <div style="display:flex;justify-content:space-between;font-size:16px;">
                        <span>👍 Toplam Beğeni:</span>
                        <span style="color:#3ea6ff;font-weight:bold;">${liked}</span>
                    </div>
                </div>
                <div style="background:#1a1a1a;border-radius:12px;padding:16px;">
                    <h3 style="margin:0 0 12px;color:#3ea6ff;">⚙️ Ayarlar</h3>
                    <div style="margin-bottom:20px;">
                        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                            <span>Beğenme Yüzdesi:</span>
                            <span id="al-percent-val" style="color:#3ea6ff;font-weight:bold;">${percent}%</span>
                        </div>
                        <input type="range" id="al-percent" min="0" max="100" value="${percent}" style="width:100%;accent-color:#3ea6ff;">
                    </div>
                    <div style="margin-bottom:10px;">
                        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                            <input type="checkbox" id="al-debug" ${debug ? 'checked' : ''} style="width:18px;height:18px;">
                            <span>Hata Ayıklama Modu (Konsol)</span>
                        </label>
                    </div>
                </div>
                <div style="display:flex;gap:10px;margin-top:16px;">
                    <button id="al-save" style="flex:1;padding:12px;background:#3ea6ff;border:none;border-radius:8px;color:#000;font-weight:bold;cursor:pointer;">Kaydet</button>
                    <button id="al-reset" style="flex:1;padding:12px;background:#272727;border:none;border-radius:8px;color:#ff4444;cursor:pointer;">Sıfırla</button>
                </div>
            </div>
        `;

        let slider = container.querySelector('#al-percent');
        let val = container.querySelector('#al-percent-val');
        slider.oninput = () => val.textContent = slider.value + '%';

        container.querySelector('#al-save').onclick = () => {
            GM_setValue('autoLiker_percent', parseInt(slider.value));
            GM_setValue('autoLiker_debug', container.querySelector('#al-debug').checked);
            showNotification('Ayarlar kaydedildi!', 'success');
            stopModule('autoLiker');
            startModule('autoLiker');
        };

        container.querySelector('#al-reset').onclick = () => {
            if (confirm('Beğeni sayacı sıfırlansın mı?')) {
                GM_setValue('autoLiker_liked', 0);
                showNotification('Sayaç sıfırlandı', 'info');
            }
        };
    }

    // ==================== 2. KARALİSTE ====================
function startBlacklist() {
    // ==================== VERİ YAPILARI ====================
    let BlacklistData = [];
    let Whitelist = [];

    const Values = {
        storageTimer: 800,
        storageHideComments: true,
        storagePauseVideo: true,
        storageHideShorts: false,
        storageShowButtons: true,
        menuOpen: false,
        menuPause: false
    };

    let totalStats = { video: 0, short: 0, comment: 0, other: 0 };
    let panel = null;
    let activeTab = 'blacklist';
    let searchQuery = '';

    // ==================== VERİ YÜKLEME ====================
    function loadData() {
        try {
            const saved = GM_getValue('blacklist_pro_data', []);
            if (Array.isArray(saved) && saved.length > 0) {
                if (typeof saved[0] === 'object' && saved[0].stats) {
                    BlacklistData = saved;
                } else {
                    BlacklistData = saved.map(name => ({
                        name: String(name),
                        addedAt: Date.now(),
                        stats: { video: 0, short: 0, comment: 0, other: 0 }
                    }));
                }
            }

            const savedWhite = GM_getValue('savedwhites_pro', '');
            Whitelist = savedWhite ? savedWhite.split(',').map(v => v.trim()).filter(v => v) : [];

            Values.storageTimer = GM_getValue('timer_pro', 800);
            Values.storageHideComments = GM_getValue('hidecomments_pro', true);
            Values.storagePauseVideo = GM_getValue('enablepause_pro', true);
            Values.storageHideShorts = GM_getValue('hideshorts_pro', false);
            Values.storageShowButtons = GM_getValue('showbuttons_pro', true);

            updateTotalStats();
        } catch (e) {
            console.error('[Blacklist] Veri yükleme hatası:', e);
        }
    }

    function saveData() {
        try {
            GM_setValue('blacklist_pro_data', BlacklistData);
            GM_setValue('savedwhites_pro', Whitelist.join(', '));
            GM_setValue('timer_pro', Values.storageTimer);
            GM_setValue('hidecomments_pro', Values.storageHideComments);
            GM_setValue('enablepause_pro', Values.storagePauseVideo);
            GM_setValue('hideshorts_pro', Values.storageHideShorts);
            GM_setValue('showbuttons_pro', Values.storageShowButtons);
        } catch (e) {
            console.error('[Blacklist] Veri kaydetme hatası:', e);
        }
    }

    function updateTotalStats() {
        totalStats = { video: 0, short: 0, comment: 0, other: 0 };
        BlacklistData.forEach(item => {
            if (item.stats) {
                totalStats.video += item.stats.video || 0;
                totalStats.short += item.stats.short || 0;
                totalStats.comment += item.stats.comment || 0;
                totalStats.other += item.stats.other || 0;
            }
        });
    }

    function getBlacklistNames() {
        return BlacklistData.map(item => item.name);
    }

    function getBlacklistItem(channelName) {
        return BlacklistData.find(item => item.name.toLowerCase() === channelName.toLowerCase());
    }

    function addToStats(channelName, type) {
        const item = getBlacklistItem(channelName);
        if (item) {
            if (!item.stats) item.stats = { video: 0, short: 0, comment: 0, other: 0 };
            item.stats[type] = (item.stats[type] || 0) + 1;
            totalStats[type]++;

            const total = item.stats.video + item.stats.short + item.stats.comment + item.stats.other;
            if (total % 10 === 0) {
                saveData();
            }
        }
    }

    // ==================== SEÇİCİLER ====================
    const Where = {
        renderer: `ytd-rich-item-renderer,
            ytd-video-renderer,
            ytd-channel-renderer,
            ytd-playlist-renderer,
            ytd-playlist-video-renderer,
            ytd-compact-video-renderer,
            ytd-compact-playlist-renderer,
            ytd-grid-video-renderer,
            ytd-grid-playlist-renderer,
            ytd-watch-next-secondary-results-renderer yt-lockup-view-model,
            .ytp-modern-videowall-still
            ${Values.storageHideComments ? ', ytd-comment-view-model, ytd-comment-thread-renderer' : ''}`,

        user: `#metadata #text.ytd-channel-name,
            #channel-info #text.ytd-channel-name,
            #owner #text.ytd-channel-name,
            #text.ytd-channel-name,
            yt-content-metadata-view-model a[href^="/@"],
            yt-content-metadata-view-model a[href^="/channel/"],
            .ytd-channel-name a,
            a[href^="/@"],
            a[href^="/channel/"],
            .yt-content-metadata-view-model-wiz__metadata-text:first-of-type,
            .ytp-modern-videowall-still-info-author
            ${Values.storageHideComments ? ', #author-text span, #name #text' : ''}`,

        userFailSafe: 'a[href^="/@"], a[href^="/channel/"], .ytd-channel-name a',

        videoPage: {
            channel: '#owner #upload-info #channel-name #text.ytd-channel-name',
            video: '#player video.video-stream.html5-main-video'
        }
    };

    function detectContentType(el) {
        const elStr = el.outerHTML || '';
        const classes = el.className || '';
        const parent = el.parentElement;

        if (elStr.includes('shorts') || classes.includes('reel') ||
            (parent && parent.querySelector && parent.querySelector('a[href*="/shorts/"]'))) {
            return 'short';
        }

        if (el.tagName === 'YTD-COMMENT-VIEW-MODEL' ||
            el.tagName === 'YTD-COMMENT-THREAD-RENDERER' ||
            classes.includes('comment')) {
            return 'comment';
        }

        if (el.tagName === 'YTD-VIDEO-RENDERER' ||
            el.tagName === 'YTD-RICH-ITEM-RENDERER' ||
            el.tagName === 'YTD-COMPACT-VIDEO-RENDERER' ||
            el.tagName === 'YTD-GRID-VIDEO-RENDERER' ||
            classes.includes('video')) {
            return 'video';
        }

        return 'other';
    }

    function ifMatch(username) {
        if (!username) return false;
        const u = username.toLowerCase();

        if (Whitelist.some(w => u === w.toLowerCase())) return false;

        return getBlacklistNames().some(b => {
            const bl = b.toLowerCase();
            if (bl.startsWith('*')) {
                return u.includes(bl.slice(1));
            }
            return u === bl;
        });
    }

    // ==================== EKLEME FONKSİYONU (HEM X BUTONU HEM PANEL İÇİN) ====================
    function addToBlacklistHandler(channelName) {
        channelName = channelName.trim().replace(/^@/, '');
        if (!channelName) return false;

        if (!getBlacklistNames().includes(channelName)) {
            BlacklistData.push({
                name: channelName,
                addedAt: Date.now(),
                stats: { video: 0, short: 0, comment: 0, other: 0 }
            });
            updateTotalStats();
            saveData();
            search(true);
            updatePanelIfOpen();
            showNotification(`"${channelName}" engellendi`, 'success');
            return true;
        }
        return false;
    }

    // X butonu için wrapper
    function addToBlacklistFromButton(e) {
        e.preventDefault();
        e.stopPropagation();
        const username = this.nextElementSibling?.textContent?.trim().replace(/^@/, '') ||
                        this.parentElement?.querySelector('a')?.textContent?.trim().replace(/^@/, '');
        if (username) {
            if (!addToBlacklistHandler(username)) {
                showNotification('Zaten engellenmiş!', 'error');
            }
        }
    }

    // ==================== TARAMA ====================
    function search(blacklistChanged = false) {
        if (Values.menuPause) return;

        const renderers = document.querySelectorAll(Where.renderer);

        for (const el of renderers) {
            findMatch(el, blacklistChanged);
        }
    }

    function findMatch(el, blacklistChanged) {
        let addButton = true;

        let userEl = el.querySelector(Where.user);
        let username = userEl?.textContent?.trim();

        if (!username) {
            userEl = el.querySelector(Where.userFailSafe);
            username = userEl?.textContent?.trim();
            if (!username) return;
            addButton = false;
        }

        const cleanName = username.replace(/^@/, '');

        // X butonu ekle
        if (addButton && (Values.menuOpen || Values.storageShowButtons) && !el.querySelector('.byu-pro-add')) {
            const addBtn = document.createElement('span');
            addBtn.className = 'byu-pro-add';
            addBtn.textContent = '✖';
            addBtn.title = 'Kanalı engelle';
            addBtn.addEventListener('click', addToBlacklistFromButton);
            userEl.parentElement?.insertBefore(addBtn, userEl);
        }

        if (Values.menuPause) return;

        if (blacklistChanged || el.dataset.username !== cleanName) {
            el.dataset.username = cleanName;

            if (ifMatch(cleanName)) {
                if (!el.dataset.block) {
                    const contentType = detectContentType(el);
                    addToStats(cleanName, contentType);
                }
                el.dataset.block = 'yes';
            } else if (el.dataset.block) {
                delete el.dataset.block;
            }
        }
    }

    function checkVideoPage() {
        if (!Values.storagePauseVideo || Values.menuPause) return;
        if (!/\/watch/.test(location.href)) return;

        const channelEl = document.querySelector(Where.videoPage.channel);
        if (!channelEl) return;

        const username = channelEl.textContent.trim();
        if (ifMatch(username)) {
            const video = document.querySelector(Where.videoPage.video);
            if (video && !video.paused) {
                video.pause();
                video.currentTime = 0;
                addToStats(username, 'video');
                showNotification(`⚠️ Engellenmiş kanal: ${username}`, 'error');
            }
        }
    }

    function hideShortsCSS() {
        const styleId = 'byu-pro-shorts';
        let style = document.getElementById(styleId);

        const css = (Values.storageHideShorts && !Values.menuPause) ? `
            ytd-reel-shelf-renderer,
            ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
            a[title="Shorts"],
            ytd-rich-item-renderer:has(a[href^="/shorts/"]),
            ytd-compact-video-renderer:has(a[href^="/shorts/"]),
            ytd-video-renderer:has(a[href*="shorts"]) {
                display: none !important;
            }
        ` : '';

        if (!style) {
            style = document.createElement('style');
            style.id = styleId;
            document.head.appendChild(style);
        }
        style.textContent = css;
    }

    // ==================== PANEL ====================
    function createPanel() {
        if (panel) {
            panel.remove();
            panel = null;
        }

        Values.menuOpen = true;

        panel = document.createElement('div');
        panel.id = 'byu-pro-panel';
        panel.innerHTML = `
            <div class="byu-pro-header">
                <span>🚫 Kanal Engelleyici</span>
                <button class="byu-pro-close">✕</button>
            </div>
            <div class="byu-pro-stats">
                <span>📋 ${BlacklistData.length} kanal</span>
                <span class="byu-pro-total-badge">👁️ ${totalStats.video + totalStats.short + totalStats.comment + totalStats.other}</span>
                <button class="byu-pro-pause">${Values.menuPause ? '▶️' : '⏸️'}</button>
            </div>

            <!-- EKLEME BÖLÜMÜ -->
            <div style="padding:10px 12px;background:#f5f5f5;">
                <div style="display:flex;gap:8px;">
                    <input type="text" id="byu-pro-add-input" placeholder="Kanal adı (@kullanici)" style="flex:1;padding:8px 10px;border:1px solid #ddd;border-radius:20px;font-size:12px;outline:none;">
                    <button id="byu-pro-add-btn" style="padding:8px 16px;background:#ff0000;color:#fff;border:none;border-radius:20px;cursor:pointer;font-weight:500;font-size:12px;">Ekle</button>
                </div>
            </div>

            <div class="byu-pro-tabs">
                <button class="byu-pro-tab ${activeTab === 'blacklist' ? 'active' : ''}" data-tab="blacklist">📝 Liste</button>
                <button class="byu-pro-tab ${activeTab === 'stats' ? 'active' : ''}" data-tab="stats">📊 İstatistik</button>
                <button class="byu-pro-tab ${activeTab === 'settings' ? 'active' : ''}" data-tab="settings">⚙️</button>
            </div>
            <div class="byu-pro-search">
                <input type="text" id="byu-pro-search" placeholder="🔍 Kanal ara..." value="${searchQuery}">
            </div>
            <div class="byu-pro-content" id="byu-pro-content">
                ${renderContent()}
            </div>
            <div class="byu-pro-footer">
                <button class="byu-pro-clear">🗑️ Temizle</button>
                <button class="byu-pro-export">📤 Dışa Aktar</button>
            </div>
        `;

        document.body.appendChild(panel);
        bindPanelEvents();
        makeDraggable(panel);
        search();
    }

    function renderContent() {
        if (activeTab === 'blacklist') {
            let filtered = BlacklistData;
            if (searchQuery) {
                filtered = BlacklistData.filter(item =>
                    item.name.toLowerCase().includes(searchQuery.toLowerCase())
                );
            }

            filtered.sort((a, b) => {
                const totalA = (a.stats?.video || 0) + (a.stats?.short || 0) + (a.stats?.comment || 0) + (a.stats?.other || 0);
                const totalB = (b.stats?.video || 0) + (b.stats?.short || 0) + (b.stats?.comment || 0) + (b.stats?.other || 0);
                return totalB - totalA;
            });

            if (filtered.length === 0) {
                return `<div class="byu-pro-empty">${searchQuery ? 'Sonuç yok' : 'Liste boş'}</div>`;
            }

            return filtered.map(item => {
                const total = (item.stats?.video || 0) + (item.stats?.short || 0) + (item.stats?.comment || 0) + (item.stats?.other || 0);
                return `
                    <div class="byu-pro-item">
                        <div class="byu-pro-item-main">
                            <span class="byu-pro-name">${escapeHtml(item.name)}</span>
                            <div class="byu-pro-item-stats">
                                <span class="stat-total" title="Toplam gizlenen">👁️ ${total}</span>
                                ${item.stats?.video ? `<span class="stat-video" title="Video">📹 ${item.stats.video}</span>` : ''}
                                ${item.stats?.short ? `<span class="stat-short" title="Shorts">📱 ${item.stats.short}</span>` : ''}
                                ${item.stats?.comment ? `<span class="stat-comment" title="Yorum">💬 ${item.stats.comment}</span>` : ''}
                                <span class="stat-date" title="Ekleme tarihi">📅 ${formatDate(item.addedAt)}</span>
                            </div>
                        </div>
                        <button class="byu-pro-remove" data-name="${escapeHtml(item.name)}">🗑️</button>
                    </div>
                `;
            }).join('');
        } else if (activeTab === 'stats') {
            return `
                <div class="byu-pro-stats-panel">
                    <div class="stats-summary">
                        <div class="stat-card">
                            <div class="stat-value">${totalStats.video + totalStats.short + totalStats.comment + totalStats.other}</div>
                            <div class="stat-label">Toplam Gizlenen</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">${BlacklistData.length}</div>
                            <div class="stat-label">Engelli Kanal</div>
                        </div>
                    </div>
                    <div class="stats-breakdown">
                        <div class="stat-row"><span>📹 Videolar:</span> <span>${totalStats.video}</span></div>
                        <div class="stat-row"><span>📱 Shorts:</span> <span>${totalStats.short}</span></div>
                        <div class="stat-row"><span>💬 Yorumlar:</span> <span>${totalStats.comment}</span></div>
                        <div class="stat-row"><span>📦 Diğer:</span> <span>${totalStats.other}</span></div>
                    </div>
                    <div class="stats-top">
                        <div class="stats-title">🏆 En Çok Gizlenenler</div>
                        ${BlacklistData.sort((a, b) => {
                            const totalA = (a.stats?.video || 0) + (a.stats?.short || 0) + (a.stats?.comment || 0) + (a.stats?.other || 0);
                            const totalB = (b.stats?.video || 0) + (b.stats?.short || 0) + (b.stats?.comment || 0) + (b.stats?.other || 0);
                            return totalB - totalA;
                        }).slice(0, 5).map((item, i) => {
                            const total = (item.stats?.video || 0) + (item.stats?.short || 0) + (item.stats?.comment || 0) + (item.stats?.other || 0);
                            return `<div class="top-item">${i+1}. ${escapeHtml(item.name)} <span>${total}</span></div>`;
                        }).join('')}
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="byu-pro-settings">
                    <label><input type="checkbox" id="byu-hidecomments" ${Values.storageHideComments ? 'checked' : ''}> 💬 Yorumları gizle</label>
                    <label><input type="checkbox" id="byu-pausevideo" ${Values.storagePauseVideo ? 'checked' : ''}> ⏸️ Videoyu durdur</label>
                    <label><input type="checkbox" id="byu-hideshorts" ${Values.storageHideShorts ? 'checked' : ''}> 📱 Shorts gizle</label>
                    <label><input type="checkbox" id="byu-showbuttons" ${Values.storageShowButtons ? 'checked' : ''}> ✖️ Buton göster</label>
                    <label>⏱️ Tarama: <input type="number" id="byu-timer" value="${Values.storageTimer}" min="500" max="5000" step="100"> ms</label>
                </div>
            `;
        }
    }

    function updatePanelIfOpen() {
        if (panel) {
            const content = document.getElementById('byu-pro-content');
            if (content) content.innerHTML = renderContent();

            const statsSpan = panel.querySelector('.byu-pro-stats span:first-child');
            if (statsSpan) statsSpan.innerHTML = `📋 ${BlacklistData.length} kanal`;

            const totalBadge = panel.querySelector('.byu-pro-total-badge');
            if (totalBadge) {
                const total = totalStats.video + totalStats.short + totalStats.comment + totalStats.other;
                totalBadge.innerHTML = `👁️ ${total}`;
            }

            bindItemEvents();
        }
    }

    function bindPanelEvents() {
        panel.querySelector('.byu-pro-close').onclick = () => {
            panel.remove();
            panel = null;
            Values.menuOpen = false;

            if (!Values.storageShowButtons) {
                document.querySelectorAll('.byu-pro-add').forEach(el => el.remove());
            }
        };

        // EKLEME BUTONU
        const addBtn = panel.querySelector('#byu-pro-add-btn');
        const addInput = panel.querySelector('#byu-pro-add-input');

        addBtn.onclick = () => {
            const channelName = addInput.value.trim();
            if (!channelName) {
                showNotification('Kanal adı girin!', 'error');
                return;
            }
            if (addToBlacklistHandler(channelName)) {
                addInput.value = '';
            } else {
                showNotification('Zaten engellenmiş!', 'error');
            }
        };

        addInput.onkeypress = (e) => {
            if (e.key === 'Enter') {
                addBtn.click();
            }
        };

        panel.querySelectorAll('.byu-pro-tab').forEach(tab => {
            tab.onclick = () => {
                activeTab = tab.dataset.tab;
                panel.querySelectorAll('.byu-pro-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                updatePanelIfOpen();
            };
        });

        const searchInput = panel.querySelector('#byu-pro-search');
        if (searchInput) {
            searchInput.oninput = (e) => {
                searchQuery = e.target.value;
                updatePanelIfOpen();
            };
        }

        panel.querySelector('.byu-pro-pause').onclick = function() {
            Values.menuPause = !Values.menuPause;
            this.textContent = Values.menuPause ? '▶️' : '⏸️';

            if (Values.menuPause) {
                document.querySelectorAll('[data-block="yes"]').forEach(el => delete el.dataset.block);
            } else {
                search(true);
            }
            hideShortsCSS();
        };

        panel.querySelector('.byu-pro-clear').onclick = () => {
            if (confirm('Tüm liste ve istatistikler silinsin mi?')) {
                BlacklistData = [];
                totalStats = { video: 0, short: 0, comment: 0, other: 0 };
                saveData();
                search(true);
                updatePanelIfOpen();
                showNotification('Liste temizlendi', 'success');
            }
        };

        panel.querySelector('.byu-pro-export').onclick = () => {
            const data = {
                blacklist: BlacklistData,
                totalStats: totalStats,
                settings: Values
            };
            const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `blacklist-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
        };

        if (activeTab === 'settings') {
            document.getElementById('byu-hidecomments')?.addEventListener('change', (e) => {
                Values.storageHideComments = e.target.checked;
                saveData();
            });
            document.getElementById('byu-pausevideo')?.addEventListener('change', (e) => {
                Values.storagePauseVideo = e.target.checked;
                saveData();
            });
            document.getElementById('byu-hideshorts')?.addEventListener('change', (e) => {
                Values.storageHideShorts = e.target.checked;
                saveData();
                hideShortsCSS();
            });
            document.getElementById('byu-showbuttons')?.addEventListener('change', (e) => {
                Values.storageShowButtons = e.target.checked;
                saveData();
                if (!e.target.checked) {
                    document.querySelectorAll('.byu-pro-add').forEach(el => el.remove());
                } else {
                    search();
                }
            });
            document.getElementById('byu-timer')?.addEventListener('change', (e) => {
                Values.storageTimer = parseInt(e.target.value) || 800;
                saveData();
            });
        }

        bindItemEvents();
    }

    function bindItemEvents() {
        panel?.querySelectorAll('.byu-pro-remove').forEach(btn => {
            btn.onclick = () => {
                const name = btn.dataset.name;
                BlacklistData = BlacklistData.filter(item => item.name !== name);
                updateTotalStats();
                saveData();
                search(true);
                updatePanelIfOpen();
                showNotification(`"${name}" kaldırıldı`, 'success');
            };
        });
    }

    // ==================== STİLLER ====================
    GM_addStyle(`
        [data-block="yes"] { display: none !important; }

        #byu-pro-panel {
            position: fixed;
            top: 70px;
            right: 20px;
            width: 360px;
            max-height: 600px;
            background: #fff;
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.15);
            z-index: 10000;
            font-family: 'Roboto', Arial, sans-serif;
            font-size: 12px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
        }

        .byu-pro-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 16px;
            background: #ff0000;
            color: #fff;
            font-weight: 600;
            cursor: move;
        }

        .byu-pro-close {
            background: none;
            border: none;
            color: #fff;
            cursor: pointer;
            font-size: 18px;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 6px;
        }

        .byu-pro-close:hover { background: rgba(255,255,255,0.2); }

        .byu-pro-stats {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 16px;
            background: #f5f5f5;
            font-weight: 500;
            gap: 8px;
        }

        .byu-pro-total-badge {
            background: #ff0000;
            color: #fff;
            padding: 2px 8px;
            border-radius: 20px;
            font-size: 11px;
            margin-left: auto;
            margin-right: 8px;
        }

        .byu-pro-pause {
            padding: 4px 10px;
            background: #ff0000;
            color: #fff;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            font-size: 14px;
            min-width: 40px;
        }

        .byu-pro-tabs {
            display: flex;
            padding: 8px 12px;
            gap: 4px;
            border-bottom: 1px solid #eee;
        }

        .byu-pro-tab {
            flex: 1;
            padding: 6px;
            background: none;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            font-weight: 500;
            color: #666;
            font-size: 12px;
        }

        .byu-pro-tab.active {
            background: #ff0000;
            color: #fff;
        }

        .byu-pro-search { padding: 10px 12px; }

        #byu-pro-search {
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #ddd;
            border-radius: 20px;
            font-size: 12px;
            outline: none;
            box-sizing: border-box;
        }

        .byu-pro-content {
            flex: 1;
            max-height: 350px;
            overflow-y: auto;
            padding: 4px;
        }

        .byu-pro-item {
            display: flex;
            align-items: flex-start;
            padding: 10px 12px;
            margin: 2px 4px;
            border-radius: 10px;
            border-bottom: 1px solid #f0f0f0;
        }

        .byu-pro-item:hover { background: #f9f9f9; }

        .byu-pro-item-main {
            flex: 1;
            min-width: 0;
        }

        .byu-pro-name {
            font-weight: 600;
            display: block;
            margin-bottom: 4px;
            word-break: break-all;
        }

        .byu-pro-item-stats {
            display: flex;
            flex-wrap: wrap;
            gap: 6px 10px;
            font-size: 10px;
            color: #666;
        }

        .byu-pro-item-stats span {
            display: inline-flex;
            align-items: center;
            gap: 2px;
            background: #f0f0f0;
            padding: 2px 6px;
            border-radius: 10px;
        }

        .stat-total { background: #ffebee !important; color: #d32f2f; font-weight: 600; }
        .stat-video { background: #e3f2fd !important; }
        .stat-short { background: #fff3e0 !important; }
        .stat-comment { background: #e8f5e9 !important; }
        .stat-date { background: #f3e5f5 !important; }

        .byu-pro-remove {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 14px;
            padding: 4px 8px;
            opacity: 0.5;
            flex-shrink: 0;
        }

        .byu-pro-remove:hover { opacity: 1; }

        .byu-pro-empty {
            text-align: center;
            padding: 30px;
            color: #999;
        }

        .byu-pro-footer {
            display: flex;
            gap: 8px;
            padding: 10px 16px;
            border-top: 1px solid #eee;
        }

        .byu-pro-footer button {
            flex: 1;
            padding: 8px;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            font-size: 11px;
            font-weight:500;
        }

        .byu-pro-clear { background: rgba(255,0,0,0.1); color: #d32f2f; }
        .byu-pro-export { background: #f0f0f0; color: #333; }

        .byu-pro-settings { padding: 16px; }

        .byu-pro-settings label {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 0;
            cursor: pointer;
        }

        .byu-pro-settings input[type="number"] {
            width: 70px;
            padding: 4px 8px;
            border: 1px solid #ddd;
            border-radius: 6px;
            margin-left: auto;
        }

        .byu-pro-stats-panel { padding: 12px; }

        .stats-summary {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 15px;
        }

        .stat-card {
            text-align: center;
            padding: 15px;
            background: #f5f5f5;
            border-radius: 12px;
        }

        .stat-value {
            font-size: 28px;
            font-weight: 700;
            color: #ff0000;
        }

        .stat-label {
            font-size: 11px;
            color: #666;
            margin-top: 4px;
        }

        .stats-breakdown {
            background: #f9f9f9;
            border-radius: 12px;
            padding: 12px;
            margin-bottom: 15px;
        }

        .stat-row {
            display: flex;
            justify-content: space-between;
            padding: 6px 0;
            border-bottom: 1px solid #eee;
        }

        .stat-row:last-child { border-bottom: none; }

        .stats-top {
            background: #f9f9f9;
            border-radius: 12px;
            padding: 12px;
        }

        .stats-title {
            font-weight: 600;
            margin-bottom: 10px;
        }

        .top-item {
            display: flex;
            justify-content: space-between;
            padding: 5px 0;
            font-size: 11px;
        }

        .top-item span {
            background: #ff0000;
            color: #fff;
            padding: 1px 8px;
            border-radius: 20px;
            font-size: 10px;
        }

        .byu-pro-add {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 18px;
            height: 18px;
            margin-right: 6px;
            background: rgba(255,0,0,0.1);
            color: #ff0000;
            border-radius: 50%;
            font-size: 11px;
            cursor: pointer;
        }

        .byu-pro-add:hover {
            background: #ff0000;
            color: #fff;
        }

        .byu-pro-notification {
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 10px 20px;
            border-radius: 10px;
            color: #fff;
            font-size: 12px;
            z-index: 10001;
            animation: slideIn 0.3s ease;
        }

        .byu-pro-notification.success { background: #4caf50; }
        .byu-pro-notification.error { background: #f44336; }

        @keyframes slideIn {
            from { opacity: 0; transform: translateX(20px); }
            to { opacity: 1; transform: translateX(0); }
        }
    `);

    // ==================== YARDIMCI FONKSİYONLAR ====================
    function escapeHtml(str) {
        return String(str || '').replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
    }

    function formatDate(ts) {
        if (!ts) return 'Yeni';
        const diff = Date.now() - ts;
        if (diff < 86400000) return 'Bugün';
        if (diff < 172800000) return 'Dün';
        if (diff < 604800000) return `${Math.floor(diff / 86400000)}g`;
        if (diff < 2592000000) return `${Math.floor(diff / 604800000)}h`;
        return new Date(ts).toLocaleDateString('tr-TR', {day:'numeric', month:'short'});
    }

    function showNotification(msg, type) {
        const n = document.createElement('div');
        n.className = `byu-pro-notification ${type}`;
        n.textContent = msg;
        document.body.appendChild(n);
        setTimeout(() => n.remove(), 2500);
    }

    function makeDraggable(el) {
        const header = el.querySelector('.byu-pro-header');
        let ox, oy, dragging = false;

        header.onmousedown = (e) => {
            if (e.target === header.querySelector('.byu-pro-close')) return;
            dragging = true;
            ox = e.clientX - el.offsetLeft;
            oy = e.clientY - el.offsetTop;
        };

        document.onmousemove = (e) => {
            if (!dragging) return;
            el.style.left = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, e.clientX - ox)) + 'px';
            el.style.top = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, e.clientY - oy)) + 'px';
            el.style.right = 'auto';
        };

        document.onmouseup = () => dragging = false;
    }

    // ==================== BAŞLATMA ====================
    loadData();

    GM_addStyle('[data-block="yes"] { display: none !important; }');

    hideShortsCSS();

    search(true);
    checkVideoPage();

    const searchInterval = setInterval(() => {
        search();
        checkVideoPage();
    }, Values.storageTimer);

    const observer = new MutationObserver(() => search());
    observer.observe(document.body, { childList: true, subtree: true });

    let lastUrl = location.href;
    const urlInterval = setInterval(() => {
        if (location.href !== lastUrl) {
            lastUrl = location.href;
            setTimeout(() => {
                search(true);
                checkVideoPage();
            }, 300);
        }
    }, 500);

    // Panel açma fonksiyonunu moduleInstances'a ekle
    moduleInstances.blacklist = {
        cleanup: () => {
            clearInterval(searchInterval);
            clearInterval(urlInterval);
            observer.disconnect();
            if (panel) panel.remove();
            document.querySelectorAll('.byu-pro-add').forEach(el => el.remove());
            const shortsStyle = document.getElementById('byu-pro-shorts');
            if (shortsStyle) shortsStyle.remove();
        },
        settingsPanel: (container) => {
            // Panel açma fonksiyonu
            createPanel();
            container.innerHTML = '<div style="padding:20px;text-align:center;color:#999;">Panel açıldı. Ayarlar panel üzerinden yapılır.</div>';
        },
        addChannel: addToBlacklistHandler,
        getList: getBlacklistNames,
        getStats: () => totalStats,
        openPanel: createPanel
    };

    console.log('[Blacklist] ✅ Karaliste 5.2 başlatıldı -', BlacklistData.length, 'kanal');
}

    // ==================== 3. SHORTS OTO GEÇ ====================
    function startShortsScroller() {
        let aktif = true;
        let gecikme = GM_getValue('shorts_gecikme', 300);
        let sonVideo = null;
        let atlamaYapiliyor = false;
        let gostergeDiv = null;
        let kontrolInterval = null;

        function yuzdeGostergeOlustur() {
            if (gostergeDiv) return;
            gostergeDiv = document.createElement('div');
            gostergeDiv.id = 'as-gosterge';
            gostergeDiv.style.cssText = 'position:fixed;bottom:80px;right:20px;background:rgba(0,0,0,0.75);backdrop-filter:blur(8px);color:white;font-family:monospace;font-size:13px;font-weight:bold;padding:6px 12px;border-radius:20px;z-index:999999;border:1px solid rgba(255,255,255,0.2);pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,0.3);';
            gostergeDiv.textContent = '🎬 0%';
            document.body.appendChild(gostergeDiv);
        }

        function yuzdeGuncelle(yuzde) {
            if (!gostergeDiv) return;
            let renk = '#4CAF50';
            if (yuzde >= 95) renk = '#FF9800';
            if (yuzde >= 98) renk = '#f44336';
            gostergeDiv.style.border = '1px solid ' + renk;
            gostergeDiv.textContent = '🎬 ' + yuzde.toFixed(1) + '%';
        }

        function sonrakiShorts() {
            if (atlamaYapiliyor) return;
            atlamaYapiliyor = true;
            let nextBtn = document.querySelector('#navigation-button-down button');
            if (nextBtn) {
                nextBtn.click();
            } else {
                let container = document.querySelector('ytd-shorts');
                if (container) container.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
            }
            if (gostergeDiv) {
                gostergeDiv.textContent = '🎬 0%';
                gostergeDiv.style.border = '1px solid rgba(255,255,255,0.2)';
            }
            setTimeout(() => atlamaYapiliyor = false, 500);
        }

        function videoKontrol() {
            if (!aktif) return;
            let video = document.querySelector('video');
            if (!video) return;
            if (video !== sonVideo) {
                sonVideo = video;
                if (video.hasAttribute('loop')) video.removeAttribute('loop');
                if (gostergeDiv) {
                    gostergeDiv.textContent = '🎬 0%';
                    gostergeDiv.style.border = '1px solid rgba(255,255,255,0.2)';
                }
            }
            let sure = video.duration;
            let anlik = video.currentTime;
            if (sure > 0 && anlik > 0) {
                let yuzde = (anlik / sure) * 100;
                yuzdeGuncelle(yuzde);
                if (yuzde >= 98 || video.ended) {
                    setTimeout(sonrakiShorts, gecikme);
                }
            }
        }

        yuzdeGostergeOlustur();
        kontrolInterval = setInterval(videoKontrol, 150);

        moduleInstances.shortsScroller = {
            cleanup: () => {
                clearInterval(kontrolInterval);
                if (gostergeDiv) gostergeDiv.remove();
            },
            settingsPanel: (container) => createShortsSettings(container)
        };
    }

    function createShortsSettings(container) {
        let gecikme = GM_getValue('shorts_gecikme', 300);
        container.innerHTML = `
            <div style="padding:16px;">
                <div style="background:#1a1a1a;border-radius:12px;padding:16px;">
                    <h3 style="margin:0 0 12px;color:#3ea6ff;">⚙️ Shorts Oto Geçiş Ayarları</h3>
                    <div style="margin-bottom:20px;">
                        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                            <span>Geçiş Gecikmesi:</span>
                            <span id="ss-delay-val" style="color:#3ea6ff;font-weight:bold;">${gecikme} ms</span>
                        </div>
                        <input type="range" id="ss-delay" min="0" max="1000" value="${gecikme}" step="50" style="width:100%;accent-color:#3ea6ff;">
                    </div>
                    <p style="color:#999;font-size:11px;padding:10px;background:#0f0f0f;border-radius:8px;">Video %98'e ulaştığında veya bittiğinde belirtilen gecikme sonrası otomatik olarak bir sonraki Shorts'a geçer.</p>
                </div>
                <button id="ss-save" style="width:100%;padding:12px;margin-top:16px;background:#3ea6ff;border:none;border-radius:8px;color:#000;font-weight:bold;cursor:pointer;">Kaydet</button>
            </div>
        `;

        let slider = container.querySelector('#ss-delay');
        let val = container.querySelector('#ss-delay-val');
        slider.oninput = () => val.textContent = slider.value + ' ms';

        container.querySelector('#ss-save').onclick = () => {
            GM_setValue('shorts_gecikme', parseInt(slider.value));
            showNotification('Gecikme süresi kaydedildi!', 'success');
            stopModule('shortsScroller');
            startModule('shortsScroller');
        };
    }

    // ==================== 4. ÜST BAR GİZLE ====================
    function startHideMasthead() {
        let style = document.createElement('style');
        style.id = 'hide-masthead-style';
        style.textContent = `
            #masthead-container { opacity: 0; transition: opacity .1s; }
            #masthead-container:hover, #masthead-container:focus-within { opacity: 1; }
        `;
        document.head.appendChild(style);
        styleElements.hideMasthead = style;
        moduleInstances.hideMasthead = { cleanup: () => style.remove() };
    }

    // ==================== 5. RETURN DISLIKE (DÜZELTİLDİ) ====================
    function startReturnDislike() {
        const API_ENDPOINT = 'https://returnyoutubedislikeapi.com/votes';
        let isMobile = location.hostname === "m.youtube.com";
        let updateInterval = null;
        let processedVideos = new Set();

        async function fetchDislikes(videoId) {
            try {
                const response = await new Promise((resolve, reject) => {
                    GM_xmlhttpRequest({
                        url: `${API_ENDPOINT}?videoId=${videoId}`,
                        method: 'GET',
                        headers: { 'Accept': 'application/json' },
                        timeout: 5000,
                        onload: resolve,
                        onerror: reject,
                        ontimeout: reject
                    });
                });
                if (response.status === 200) {
                    return JSON.parse(response.responseText);
                }
                return null;
            } catch(e) {
                console.log('[ReturnDislike] API hatası:', e);
                return null;
            }
        }

        function getVideoId() {
            if (location.pathname.startsWith("/shorts")) {
                return location.pathname.slice(8);
            }
            return new URLSearchParams(location.search).get('v');
        }

        function numberFormat(num) {
            if (num === undefined || num === null) return '0';
            if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
            if (num >= 1000) return (num / 1000).toFixed(1) + 'B';
            return num.toString();
        }

        function getAllDislikeButtons() {
            const buttons = [];

            // Normal video dislike butonları
            const selectors = [
                '#segmented-dislike-button button',
                '#segmented-dislike-button yt-button-shape button',
                'ytd-segmented-like-dislike-button-renderer #segmented-dislike-button button',
                'ytd-segmented-like-dislike-button-renderer yt-button-shape:last-child button',
                'dislike-button-view-model button',
                '#top-level-buttons-computed ytd-dislike-button-renderer button',
                '#menu-container ytd-dislike-button-renderer button',
                'ytd-menu-renderer ytd-dislike-button-renderer button'
            ];

            for (let sel of selectors) {
                document.querySelectorAll(sel).forEach(btn => {
                    if (!buttons.includes(btn)) buttons.push(btn);
                });
            }

            // Shorts dislike butonları
            if (isMobile) {
                document.querySelectorAll('.slim-video-action-bar-actions button, ytm-like-button-renderer ~ ytm-button-renderer button').forEach(btn => {
                    let label = btn.getAttribute('aria-label') || '';
                    if (label.toLowerCase().includes('dislike') || label.includes('beğenmeme')) {
                        if (!buttons.includes(btn)) buttons.push(btn);
                    }
                });
            }

            // aria-label ile bul
            document.querySelectorAll('button').forEach(btn => {
                let label = (btn.getAttribute('aria-label') || '').toLowerCase();
                if ((label.includes('dislike') || label.includes('beğenmeme')) &&
                    !label.includes('like') && !buttons.includes(btn)) {
                    buttons.push(btn);
                }
            });

            return buttons;
        }

        function updateDislikeText(btn, dislikes) {
            if (!btn) return false;

            let formattedDislikes = numberFormat(dislikes);

            // Buton içindeki metin elementini bul veya oluştur
            let textSpan = btn.querySelector('#text, .yt-spec-button-shape-next__button-text-content, span[role="text"], .yt-core-attributed-string');

            if (!textSpan) {
                // Butonun içinde direkt metin var mı kontrol et
                for (let child of btn.childNodes) {
                    if (child.nodeType === 3 && child.textContent.trim()) {
                        textSpan = document.createElement('span');
                        textSpan.id = 'text';
                        textSpan.style.marginLeft = '6px';
                        child.replaceWith(textSpan);
                        break;
                    }
                }
                if (!textSpan) {
                    textSpan = document.createElement('span');
                    textSpan.id = 'text';
                    textSpan.style.marginLeft = '6px';
                    btn.appendChild(textSpan);
                }
            }

            if (textSpan) {
                textSpan.textContent = formattedDislikes;
            }

            btn.setAttribute('aria-label', `${formattedDislikes} beğenmeme`);
            btn.setAttribute('data-dislike-count', dislikes);

            return true;
        }

        function createRateBar(likes, dislikes) {
            let container = document.querySelector('#top-level-buttons-computed, ytd-segmented-like-dislike-button-renderer');
            if (!container) return;

            let existing = document.querySelector('.yt-master-dislike-bar-container');
            if (existing) existing.remove();

            let total = likes + dislikes;
            let likePercent = total > 0 ? (likes / total) * 100 : 50;

            let barContainer = document.createElement('div');
            barContainer.className = 'yt-master-dislike-bar-container';
            barContainer.style.cssText = 'width:100%;height:2px;margin-top:4px;background:var(--yt-spec-icon-disabled);border-radius:2px;';

            let bar = document.createElement('div');
            bar.className = 'yt-master-dislike-fill';
            bar.style.cssText = `width:${likePercent}%;height:100%;background:var(--yt-spec-text-primary);border-radius:2px;`;

            barContainer.appendChild(bar);
            container.style.position = 'relative';
            container.appendChild(barContainer);
        }

        async function updateDislike() {
            let videoId = getVideoId();
            if (!videoId) return;

            let data = await fetchDislikes(videoId);
            if (!data || data.dislikes === undefined) return;

            let buttons = getAllDislikeButtons();

            if (buttons.length === 0) {
                // Buton bulunamadı, tekrar dene
                setTimeout(() => {
                    let retryButtons = getAllDislikeButtons();
                    retryButtons.forEach(btn => updateDislikeText(btn, data.dislikes));
                }, 1000);
            } else {
                buttons.forEach(btn => updateDislikeText(btn, data.dislikes));
            }

            // Rate bar ekle (sadece normal videolar için)
            if (!isMobile && !location.pathname.startsWith("/shorts") && data.likes) {
                setTimeout(() => createRateBar(data.likes, data.dislikes), 500);
            }

            processedVideos.add(videoId);
        }

        // İlk güncelleme
        setTimeout(updateDislike, 1000);
        setTimeout(updateDislike, 2000);

        updateInterval = setInterval(updateDislike, 3000);

        // URL değişimini izle
        let lastUrl = location.href;
        const urlObserver = new MutationObserver(() => {
            if (location.href !== lastUrl) {
                lastUrl = location.href;
                processedVideos.clear();
                setTimeout(updateDislike, 1000);
                setTimeout(updateDislike, 2000);
            }
        });
        urlObserver.observe(document, { subtree: true, childList: true });

        // DOM değişikliklerini izle (yeni butonlar için)
        const domObserver = new MutationObserver(() => {
            let videoId = getVideoId();
            if (videoId && !processedVideos.has(videoId)) {
                setTimeout(updateDislike, 500);
            }
        });
        domObserver.observe(document.body, { childList: true, subtree: true });

        moduleInstances.returnDislike = {
            cleanup: () => {
                clearInterval(updateInterval);
                urlObserver.disconnect();
                domObserver.disconnect();
                document.querySelector('.yt-master-dislike-bar-container')?.remove();
            }
        };

        console.log('[ReturnDislike] Başlatıldı');
    }

    // ==================== 6. PREMIUM ICON (DÜZELTİLDİ) ====================
    function startPremiumIcon() {
        // SVG'yi direk olarak ekleyelim
        const premiumSVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 846 174' height='24' width='98'%3E%3Cpath fill='%23ff0000' d='M242.88 27.11A31.07 31.07 0 00220.95 5.18C201.6 0 124 0 124 0S46.46 0 27.11 5.18A31.07 31.07 0 005.18 27.11C0 46.46 0 86.82 0 86.82s0 40.36 5.18 59.71a31.07 31.07 0 0021.93 21.93c19.35 5.18 96.92 5.18 96.92 5.18s77.57 0 96.92-5.18a31.07 31.07 0 0021.93-21.93c5.18-19.35 5.18-59.71 5.18-59.71s0-40.36-5.18-59.71z'/%3E%3Cpath fill='%23fff' d='M99.22 124.03L163.67 86.82 99.22 49.61z'/%3E%3Cpath fill='%23282828' d='M358.29 55.1v6c0 30-13.3 47.53-42.39 47.53h-4.43v52.5H287.71V12.36H318c27.7 0 40.29 11.71 40.29 42.74zm-25 2.13c0-21.64-3.9-26.78-17.38-26.78h-4.43v60.48h4.08c12.77 0 17.74-9.22 17.74-29.26zm81.22-6.56l-1.24 28.2c-10.11-2.13-18.45-.53-22.17 6v76.26H367.52V52.44h18.8L388.45 76h.89c2.48-17.2 10.46-25.89 20.75-25.89a22.84 22.84 0 014.42.56zM441.64 115v5.5c0 19.16 1.06 25.72 9.22 25.72 7.8 0 9.58-6 9.75-18.44l21.1 1.24c1.6 23.41-10.64 33.87-31.39 33.87-25.18 0-32.63-16.49-32.63-46.46v-19c0-31.57 8.34-47 33.34-47 25.18 0 31.57 13.12 31.57 45.93V115zm0-22.35v7.8h17.91V92.7c0-20-1.42-25.72-9-25.72-7.58 0-8.91 5.86-8.91 25.72zM604.45 79v82.11H580V80.82c0-8.87-2.31-13.3-7.63-13.3-4.26 0-8.16 2.48-10.82 7.09a35.59 35.59 0 01.18 4.43v82.11h-24.47V80.82c0-8.87-2.31-13.3-7.63-13.3-4.26 0-8 2.48-10.64 6.92v86.72h-24.47V52.44h19.33L516 66.28h.35c5.5-10.46 14.37-16.14 24.83-16.14 10.29 0 16.14 5.14 18.8 14.37 5.68-9.4 14.19-14.37 23.94-14.37 14.86 0 20.53 10.64 20.53 28.86zm12.24-54.4c0-11.71 4.26-15.07 13.3-15.07 9.22 0 13.3 3.9 13.3 15.07 0 12.06-4.08 15.08-13.3 15.08-9.04-.01-13.3-3.02-13.3-15.08zm1.42 27.84h23.41v108.72h-23.41zm103.39 0v108.72h-19.15l-2.13-13.3h-.53c-5.5 10.64-13.48 15.07-23.41 15.07-14.54 0-21.11-9.22-21.11-29.26V52.44h24.47v79.81c0 9.58 2 13.48 6.92 13.48A12.09 12.09 0 00697 138.81V52.44zM845.64 79v82.11h-24.47V80.82c0-8.87-2.31-13.3-7.63-13.3-4.26 0-8.16 2.48-10.82 7.09a35.59 35.59 0 01.18 4.43v82.11h-24.47V80.82c0-8.87-2.31-13.3-7.63-13.3-4.26 0-8 2.48-10.64 6.92v86.72h-24.47V52.44H755l2.13 13.83h.35c5.5-10.46 14.37-16.14 24.83-16.14 10.29 0 16.14 5.14 18.8 14.37 5.68-9.4 14.19-14.37 23.94-14.37 14.95.01 20.59 10.65 20.59 28.87z'/%3E%3C/svg%3E`;

        const darkPremiumSVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 846 174' height='24' width='98'%3E%3Cpath fill='%23ff0000' d='M242.88 27.11A31.07 31.07 0 00220.95 5.18C201.6 0 124 0 124 0S46.46 0 27.11 5.18A31.07 31.07 0 005.18 27.11C0 46.46 0 86.82 0 86.82s0 40.36 5.18 59.71a31.07 31.07 0 0021.93 21.93c19.35 5.18 96.92 5.18 96.92 5.18s77.57 0 96.92-5.18a31.07 31.07 0 0021.93-21.93c5.18-19.35 5.18-59.71 5.18-59.71s0-40.36-5.18-59.71z'/%3E%3Cpath fill='%23fff' d='M99.22 124.03L163.67 86.82 99.22 49.61z'/%3E%3Cpath fill='%23fff' d='M358.29 55.1v6c0 30-13.3 47.53-42.39 47.53h-4.43v52.5H287.71V12.36H318c27.7 0 40.29 11.71 40.29 42.74zm-25 2.13c0-21.64-3.9-26.78-17.38-26.78h-4.43v60.48h4.08c12.77 0 17.74-9.22 17.74-29.26zm81.22-6.56l-1.24 28.2c-10.11-2.13-18.45-.53-22.17 6v76.26H367.52V52.44h18.8L388.45 76h.89c2.48-17.2 10.46-25.89 20.75-25.89a22.84 22.84 0 014.42.56zM441.64 115v5.5c0 19.16 1.06 25.72 9.22 25.72 7.8 0 9.58-6 9.75-18.44l21.1 1.24c1.6 23.41-10.64 33.87-31.39 33.87-25.18 0-32.63-16.49-32.63-46.46v-19c0-31.57 8.34-47 33.34-47 25.18 0 31.57 13.12 31.57 45.93V115zm0-22.35v7.8h17.91V92.7c0-20-1.42-25.72-9-25.72-7.58 0-8.91 5.86-8.91 25.72zM604.45 79v82.11H580V80.82c0-8.87-2.31-13.3-7.63-13.3-4.26 0-8.16 2.48-10.82 7.09a35.59 35.59 0 01.18 4.43v82.11h-24.47V80.82c0-8.87-2.31-13.3-7.63-13.3-4.26 0-8 2.48-10.64 6.92v86.72h-24.47V52.44h19.33L516 66.28h.35c5.5-10.46 14.37-16.14 24.83-16.14 10.29 0 16.14 5.14 18.8 14.37 5.68-9.4 14.19-14.37 23.94-14.37 14.86 0 20.53 10.64 20.53 28.86zm12.24-54.4c0-11.71 4.26-15.07 13.3-15.07 9.22 0 13.3 3.9 13.3 15.07 0 12.06-4.08 15.08-13.3 15.08-9.04-.01-13.3-3.02-13.3-15.08zm1.42 27.84h23.41v108.72h-23.41zm103.39 0v108.72h-19.15l-2.13-13.3h-.53c-5.5 10.64-13.48 15.07-23.41 15.07-14.54 0-21.11-9.22-21.11-29.26V52.44h24.47v79.81c0 9.58 2 13.48 6.92 13.48A12.09 12.09 0 00697 138.81V52.44zM845.64 79v82.11h-24.47V80.82c0-8.87-2.31-13.3-7.63-13.3-4.26 0-8.16 2.48-10.82 7.09a35.59 35.59 0 01.18 4.43v82.11h-24.47V80.82c0-8.87-2.31-13.3-7.63-13.3-4.26 0-8 2.48-10.64 6.92v86.72h-24.47V52.44H755l2.13 13.83h.35c5.5-10.46 14.37-16.14 24.83-16.14 10.29 0 16.14 5.14 18.8 14.37 5.68-9.4 14.19-14.37 23.94-14.37 14.95.01 20.59 10.65 20.59 28.87z'/%3E%3C/svg%3E`;

        let style = document.createElement('style');
        style.id = 'premium-icon-style';
        style.textContent = `
            /* Logo elementleri */
            #logo-icon,
            #logo-icon-container,
            #logo-container .logo,
            #logo-container ytd-logo,
            #logo-container #logo,
            .footer-logo-icon,
            ytd-logo #logo-icon,
            ytd-topbar-logo-renderer #logo-icon,
            #start #logo,
            #logo-container yt-icon {
                width: 98px !important;
                height: 24px !important;
                content: url("${premiumSVG}") !important;
                background: none !important;
            }

            /* Dark mode */
            html[dark] #logo-icon,
            html[dark] #logo-icon-container,
            html[dark] #logo-container .logo,
            html[dark] ytd-logo #logo-icon,
            html[dark] #start #logo {
                content: url("${darkPremiumSVG}") !important;
            }

            /* Logo container */
            #logo-container, ytd-logo {
                width: 98px !important;
            }
        `;
        document.head.appendChild(style);
        styleElements.premiumIcon = style;

        // DOM değişikliklerinde yeniden uygula
        const observer = new MutationObserver(() => {
            let logo = document.querySelector('#logo-icon, #logo-icon-container .logo, ytd-logo #logo-icon');
            if (logo) {
                let isDark = document.documentElement.hasAttribute('dark');
                logo.style.content = `url("${isDark ? darkPremiumSVG : premiumSVG}")`;
            }
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dark'] });

        moduleInstances.premiumIcon = {
            cleanup: () => {
                style.remove();
                observer.disconnect();
            }
        };
    }

    // ==================== 7. YORUMLARI YANA TAŞI ====================
    function startCommentsSide() {
        let style = document.createElement('style');
        style.id = 'comments-side-style';
        style.textContent = `
            :root { --comment-column-width: 380px; --right-column-width: 350px; --column-spacing: 24px; }
            #columns #below { position: static !important; }
            #columns .watch-active-metadata { position: relative; }
            @media (min-width: 830px) {
                #columns #primary { display: block; padding-left: 24px; }
                #columns #primary>#primary-inner, #columns #primary #player, #columns #primary #info, #columns #primary #meta { max-width: calc(100vw - var(--right-column-width) - 42px); }
                #columns #primary video { max-width: 100% !important; }
                #columns #primary .ytp-chrome-bottom { width: calc(100% - 12px) !important; }
                #columns #primary>div { display: block; position: relative; }
                #columns #primary video { position: static; height: auto !important; }
                #columns #primary>div>* { width: var(--ytd-watch-flexy-player-width); }
                #columns #primary ytd-comments { position: absolute; top: -12px; left: calc(100% + var(--column-spacing)); max-width: var(--comment-column-width); width: 100%; max-height: 100vh; overflow-y: auto; }
                #columns #secondary { margin-left: var(--comment-column-width); width: var(--right-column-width); }
            }
            @media (min-width: 1000px) and (max-width: 1040px) { #columns ytd-comments { left: calc(100% + 42px) !important; } }
            @media (min-width: 1000px) and (max-width: 1550px) { #columns ytd-thumbnail { width: 130px !important; } }
            ytd-ad-slot-renderer { position: relative; }
            #content ytd-ad-slot-renderer::before { content: 'blocked ad space'; color: white; position: absolute; right: 0px; left: 0px; top: 0px; bottom: 0px; background-color: var(--yt-spec-base-background); z-index: 10; }
            #chips-below, ytd-mealbar-promo-renderer, ytd-rich-section-renderer, #cinematics, div#masthead.ytd-rich-grid-renderer, ytd-rich-section-renderer, ytd-ad-hover-text-button-renderer, ytd-action-companion-ad-renderer, ytd-promoted-sparkles-web-renderer, ytd-in-feed-ad-layout-renderer, .ytp-cards-teaser { display: none !important; }
        `;
        document.head.appendChild(style);
        styleElements.commentsSide = style;
        moduleInstances.commentsSide = { cleanup: () => style.remove() };
    }

    // ==================== ANA PANEL ====================
    function createMainPanel() {
        if (mainPanel) {
            mainPanel.remove();
            mainPanel = null;
            return;
        }

        mainPanel = document.createElement('div');
        mainPanel.id = 'yt-master-hub';
        mainPanel.style.cssText = `
            position: fixed; top: 70px; right: 20px; width: 380px; max-height: 600px;
            background: #0f0f0f; color: #fff; border-radius: 16px; box-shadow: 0 8px 30px rgba(0,0,0,0.5);
            z-index: 100000; font-family: 'Roboto', Arial, sans-serif; font-size: 13px;
            overflow: hidden; display: flex; flex-direction: column; border: 1px solid #272727;
        `;

        let header = document.createElement('div');
        header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#ff0000;cursor:move;';
        header.innerHTML = `
            <span style="font-weight:600;">🎬 YouTube Master Control - Giriş</span>
            <button id="hub-close" style="background:none;border:none;color:#fff;cursor:pointer;font-size:18px;width:28px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:6px;">✕</button>
        `;
        mainPanel.appendChild(header);

        let stats = document.createElement('div');
        stats.style.cssText = 'display:flex;justify-content:space-around;padding:12px;background:#1a1a1a;border-bottom:1px solid #272727;';
        let enabledCount = Object.values(moduleStates).filter(v => v).length;
        stats.innerHTML = `
            <span>📦 ${Object.keys(MODULES).length} Modül</span>
            <span>✅ ${enabledCount} Aktif</span>
            <span>⚡ v2.1</span>
        `;
        mainPanel.appendChild(stats);

        let list = document.createElement('div');
        list.style.cssText = 'flex:1;overflow-y:auto;padding:8px;max-height:450px;';

        for (let key in MODULES) {
            let mod = MODULES[key];
            let item = document.createElement('div');
            item.style.cssText = 'display:flex;align-items:center;padding:12px;margin:2px 0;border-radius:10px;background:#1a1a1a;transition:background 0.2s;';
            item.onmouseenter = () => item.style.background = '#222';
            item.onmouseleave = () => item.style.background = '#1a1a1a';

            let left = document.createElement('div');
            left.style.cssText = 'flex:1;display:flex;align-items:center;gap:12px;';

            let checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = moduleStates[key];
            checkbox.style.cssText = 'width:18px;height:18px;cursor:pointer;accent-color:#ff0000;';
            checkbox.onchange = (e) => {
                e.stopPropagation();
                toggleModule(key, checkbox.checked);
                stats.querySelector('span:nth-child(2)').innerHTML = `✅ ${Object.values(moduleStates).filter(v => v).length} Aktif`;
            };

            let nameSpan = document.createElement('span');
            nameSpan.style.cssText = 'font-size:14px;';
            nameSpan.innerHTML = `${mod.icon} ${mod.name}`;

            let infoBtn = document.createElement('button');
            infoBtn.innerHTML = 'ℹ️';
            infoBtn.title = 'Hakkında';
            infoBtn.style.cssText = 'background:none;border:none;color:#666;cursor:pointer;font-size:16px;padding:4px 8px;transition:color 0.2s;';
            infoBtn.onmouseenter = () => infoBtn.style.color = '#fff';
            infoBtn.onmouseleave = () => infoBtn.style.color = '#666';
            infoBtn.onclick = (e) => { e.stopPropagation(); showModuleInfo(key); };

            left.appendChild(checkbox);
            left.appendChild(nameSpan);
            left.appendChild(infoBtn);

            let right = document.createElement('div');
            if (mod.hasSettings) {
                let settingsBtn = document.createElement('button');
                settingsBtn.innerHTML = '⚙️';
                settingsBtn.title = 'Ayarlar';
                settingsBtn.style.cssText = 'background:none;border:none;color:#3ea6ff;cursor:pointer;font-size:18px;padding:4px 8px;opacity:0.8;transition:opacity 0.2s;';
                settingsBtn.onmouseenter = () => settingsBtn.style.opacity = '1';
                settingsBtn.onmouseleave = () => settingsBtn.style.opacity = '0.8';
                settingsBtn.onclick = (e) => { e.stopPropagation(); openModuleSettings(key); };
                right.appendChild(settingsBtn);
            }

            item.appendChild(left);
            item.appendChild(right);
            list.appendChild(item);
        }

        mainPanel.appendChild(list);

        let footer = document.createElement('div');
        footer.style.cssText = 'padding:12px 16px;border-top:1px solid #272727;font-size:11px;color:#666;text-align:center;';
        footer.innerHTML = 'Ctrl+Alt+Y ile aç/kapat • Sürüklenebilir • v2.1';
        mainPanel.appendChild(footer);

        document.body.appendChild(mainPanel);

        mainPanel.querySelector('#hub-close').onclick = () => { mainPanel.remove(); mainPanel = null; };

        makeDraggable(mainPanel, header);
    }

    function showModuleInfo(key) {
        let mod = MODULES[key];
        let descriptions = {
            autoLiker: 'Videoyu belirlediğiniz yüzdeye ulaşınca otomatik olarak beğenir. İlerleme çubuğunda hedef yüzdeyi kırmızı çizgi ile gösterir.',
            blacklist: 'İstemediğiniz kanalları engelleyin. Engellenen kanalların videoları, yorumları ve Shorts içerikleri gizlenir. Video sayfasında otomatik durdurur.',
            shortsScroller: 'YouTube Shorts videolarını otomatik olarak geçer. Video sonuna (%98) yaklaşınca bir sonraki Shorts\'a geçer. Sağ altta ilerleme yüzdesini gösterir.',
            hideMasthead: 'Üstteki arama çubuğunu ve logoyu gizler. Sadece mouse ile üzerine gelince görünür. Ekran alanından tasarruf sağlar.',
            returnDislike: 'YouTube\'un kaldırdığı beğenmeme sayılarını tekrar gösterir. ReturnYouTubeDislike API\'sini kullanır.',
            premiumIcon: 'YouTube logosunu Premium logosu ile değiştirir. Sadece görsel bir değişikliktir.',
            commentsSide: 'Yorumları video ile önerilenler arasına taşır. Böylece video izlerken yorumları yanda görebilirsiniz. Ayrıca reklam ve gereksiz öğeleri gizler.'
        };
        alert(`${mod.icon} ${mod.name}\n\n${descriptions[key] || 'Açıklama bulunamadı.'}`);
    }

    function openModuleSettings(key) {
        let mod = MODULES[key];
        if (!mod.hasSettings) return;

        let overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);z-index:100001;display:flex;align-items:center;justify-content:center;';

        let dialog = document.createElement('div');
        dialog.style.cssText = 'background:#0f0f0f;color:#fff;border-radius:16px;min-width:380px;max-width:450px;box-shadow:0 8px 30px rgba(0,0,0,0.5);border:1px solid #272727;overflow:hidden;';

        let header = document.createElement('div');
        header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:14px 18px;background:#1a1a1a;border-bottom:1px solid #272727;';
        header.innerHTML = `
            <span style="font-weight:600;font-size:15px;">${mod.icon} ${mod.name} Ayarları</span>
            <button id="settings-close" style="background:none;border:none;color:#fff;cursor:pointer;font-size:18px;width:28px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:6px;">✕</button>
        `;
        dialog.appendChild(header);

        let content = document.createElement('div');
        content.id = 'settings-content';
        dialog.appendChild(content);

        overlay.appendChild(dialog);
        document.body.appendChild(overlay);

        header.querySelector('#settings-close').onclick = () => overlay.remove();
        overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

        if (moduleInstances[key] && moduleInstances[key].settingsPanel) {
            moduleInstances[key].settingsPanel(content);
        } else {
            if (key === 'autoLiker') createAutoLikerSettings(content);
            else if (key === 'blacklist') createBlacklistSettings(content);
            else if (key === 'shortsScroller') createShortsSettings(content);
        }
    }

    function makeDraggable(el, handle) {
        let ox, oy, dragging = false;
        handle.onmousedown = (e) => {
            if (e.target.tagName === 'BUTTON') return;
            dragging = true;
            ox = e.clientX - el.offsetLeft;
            oy = e.clientY - el.offsetTop;
            el.style.cursor = 'grabbing';
        };
        document.onmousemove = (e) => {
            if (!dragging) return;
            el.style.left = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, e.clientX - ox)) + 'px';
            el.style.top = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, e.clientY - oy)) + 'px';
            el.style.right = 'auto';
        };
        document.onmouseup = () => {
            dragging = false;
            el.style.cursor = '';
        };
    }

    // ==================== BAŞLATMA ====================
    loadModuleStates();

    for (let key in moduleStates) {
        if (moduleStates[key]) {
            startModule(key);
        }
    }

    GM_registerMenuCommand('🎬 Giriş Panelini Aç/Kapat', () => createMainPanel());
    GM_registerMenuCommand('⚡ Tüm Modülleri Kapat', () => {
        for (let key in MODULES) {
            if (moduleStates[key]) {
                saveModuleState(key, false);
                stopModule(key);
            }
        }
        showNotification('Tüm modüller kapatıldı', 'info');
    });

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.altKey && e.key === 'y') {
            e.preventDefault();
            createMainPanel();
        }
    });

    console.log('✅ YouTube Master Control Hub v2.1 - Giriş yüklendi. Ctrl+Alt+Y ile açın.');
})();