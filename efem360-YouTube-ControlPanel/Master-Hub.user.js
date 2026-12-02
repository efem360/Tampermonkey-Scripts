// ==UserScript==
// @name         YouTube Kontrol Merkezi • Master Hub
// @namespace    https://github.com/efem360
// @version      2.3.0
// @description  YouTube özelliklerini 18 modüllü merkezi panelden yönetin; yerleşik araçlar ve entegre özellik betikleri.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20Master-Hub.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20Master-Hub.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20Master-Hub.js
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @match        https://music.youtube.com/*
// @match        https://studio.youtube.com/*
// @exclude      *://*.youtube.com/embed/*
// @exclude      *://*.youtube.com/live_chat*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL-3.0
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @grant        GM_notification
// @grant        GM_xmlhttpRequest
// @grant        GM_addValueChangeListener
// @grant        GM_info
// @grant        unsafeWindow
// @grant        GM.xmlHttpRequest
// @connect      returnyoutubedislikeapi.com
// @connect      youtube.com
// @connect      gist.github.com
// @connect      gist.githubusercontent.com
// @run-at       document-start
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
            defaultEnabled: false,
            external: true
        },
        commentsSide: {
            name: 'Yorumları Yana Taşı',
            icon: '💬',
            hasSettings: false,
            defaultEnabled: false
        },
        subscriberHighlight: { name: 'Abone Kanal Vurgulayıcı', icon: '🟢', hasSettings: false, defaultEnabled: false, external: true },
        subscriptionFilter: { name: 'Abonelik Filtresi', icon: '📺', hasSettings: false, defaultEnabled: false, external: true },
        liveChatHide: { name: 'Canlı Sohbeti Varsayılan Gizle', icon: '💬', hasSettings: false, defaultEnabled: false, external: true },
        speedControl: { name: 'Hız Kontrol Paneli', icon: '⏩', hasSettings: false, defaultEnabled: false, external: true },
        membersOnlyHide: { name: 'Katıl’a Özel Videoları Gizle', icon: '🔒', hasSettings: false, defaultEnabled: false, external: true },
        compactView: { name: 'Kompakt İzleme Görünümü', icon: '🖥️', hasSettings: false, defaultEnabled: false, external: true },
        musicControl: { name: 'YouTube Music Kontrol Merkezi', icon: '🎵', hasSettings: false, defaultEnabled: false, external: true },
        autoplayOff: { name: 'Otomatik Oynatmayı Kapat', icon: '⏹️', hasSettings: false, defaultEnabled: false, external: true },
        autoSummarize: { name: 'Otomatik Video Özetleyici', icon: '📝', hasSettings: false, defaultEnabled: false, external: true },
        aiFilter: { name: 'Yapay Zekâ İçerik Filtresi', icon: '🤖', hasSettings: false, defaultEnabled: false, external: true },
        commenterNames: { name: 'Yorumcu İsimlerini Göster', icon: '👤', hasSettings: false, defaultEnabled: false, external: true }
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
        if (MODULES[key].external) {
            showNotification(MODULES[key].name + (enabled ? ' etkinleştirildi' : ' devre dışı bırakıldı') + '. Değişiklik için sayfa yenileniyor.', 'info');
            setTimeout(() => location.reload(), 350);
            return;
        }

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
            case 'premiumIcon': startBundledModule(key); break;
            case 'commentsSide': startCommentsSide(); break;
            default: startBundledModule(key); break;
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

    // ==================== BUNDLED MODULE RUNNER ====================
    const BUNDLED_MODULE_RUNNERS = {
        premiumIcon: runPremiumLogo,
        subscriberHighlight: runSubscriberHighlight,
        subscriptionFilter: runSubscriptionFilter,
        liveChatHide: runLiveChatHide,
        speedControl: runSpeedControl,
        membersOnlyHide: runMembersOnlyHide,
        compactView: runCompactView,
        musicControl: runMusicControl,
        autoplayOff: runAutoplayOff,
        autoSummarize: runAutoSummarize,
        aiFilter: runAiFilter,
        commenterNames: runCommenterNames
    };

    function startBundledModule(key) {
        if (moduleInstances[key]) return;
        const runner = BUNDLED_MODULE_RUNNERS[key];
        if (!runner) {
            console.error('[Master Hub] Onaysız modül anahtarı:', key);
            return;
        }
        moduleInstances[key] = { external: true };
        Promise.resolve().then(() => runner()).catch(error => {
            delete moduleInstances[key];
            console.error('[Master Hub] Modül başlatılamadı:', key, error);
            showNotification(MODULES[key].name + ' başlatılamadı; konsolu kontrol edin.', 'error');
        });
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

    async function runSubscriberHighlight() {
// ==UserScript==
// @name         efem360 YouTube Abone Kanal Vurgulayıcı
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Abone olunan YouTube kanallarını kanal kimliği, kullanıcı adı ve kanal adına göre takip eder ve sayfadaki bağlantıları yeşil renkle vurgular.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @noframes
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_info
// @connect      gist.github.com
// @connect      gist.githubusercontent.com
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';


    'use strict';
    const UPDATE_CHECK_URL =
          'https://gist.github.com/nagomisan753/19c24d5da4671a5a70dd4e1891a43cb6/raw/Youtube_Subscribed_Checker.user.js';


    // ============================================================
    // 設定
    // ============================================================
    const CONFIG = {
        // 自動同期の間隔。6時間ごと。
        SYNC_INTERVAL_MS: 6 * 60 * 60 * 1000,

        // 自動同期のチェック間隔。1時間ごと。
        PERIODIC_CHECK_MS: 60 * 60 * 1000,

        // 同期の絶対的な上限時間。
        FEED_TIMEOUT_MS: 10 * 60 * 1000,

        // 新しい一意チャンネルが増えない状態が何tick続いたら中断するか。
        // 1tick = 1.2秒なので、30なら約36秒。（読み込みが遅い場合に早まって中断しないよう長めにする）
        STALL_TICKS: 30,

        // 「続きを読み込む要素」が無い状態で、新規取得が何tick止まったら
        // 一覧の末尾に到達したと判断して完了にするか。8なら約10秒。
        END_CONFIRM_TICKS: 8,

        // 同期完了時に、保存済みデータを今回の取得結果へ整理（登録解除済み・重複の除去）する際の安全装置。
        // 今回の取得件数が保存済み件数のこの割合未満なら、整理せず従来どおり追加のみにする。
        PRUNE_GUARD_RATIO: 0.7,

        SCAN_DEBOUNCE_MS: 120,
        CHANNEL_PAGE_RETRY_MS: 700,
        CHANNEL_PAGE_MAX_RETRIES: 60,

        STYLE_ATTR: 'data-nagomi-yt-sub-styled',
        RECORDS_KEY: 'yt_sub_channel_records_v2',
        LEGACY_NAMES_KEY: 'yt_sub_name_list',
        LAST_SYNC_KEY: 'yt_last_sync_time',
        KNOWN_COUNT_KEY: 'yt_known_total_count',
        SYNC_COMPLETE_KEY: 'yt_last_sync_complete'
    };

    const state = {
        syncing: false,
        notify: false,
        syncTotalEstimate: 0,
        scanTimer: null,
        observer: null,
        channelObserver: null,
        channelRetryTimer: null,
        channelRetryCount: 0,
        lastUrl: location.href,
        records: new Map(),
        handleIndex: new Map(),
        nameIndex: new Map(),
        styled: new Set(),
        lastRecordsSignature: '',
        authoritative: false,
        started: false
    };

    // ============================================================
    // 共通ユーティリティ
    // ============================================================
    function log(...args) {
        console.log('[YT登録状態]', ...args);
    }

    function warn(...args) {
        console.warn('[YT登録状態]', ...args);
    }

    // ============================================================
    // 画面表示（トースト・進捗）
    // 【v6.10】ブラウザ差対策
    //  - Shadow DOM内に描画し、ページ側CSSやブラウザの要素非表示ルールの影響を受けにくくする
    //  - 要素が外されたら自動で付け直す（YouTubeのDOM入れ替え対策）
    //  - 重要なスタイルはinline + !importantで指定
    //  - それでも非表示だと判定した場合は、タブのタイトルに進捗を代替表示する
    // ============================================================
    const ui = {
        host: null,
        toastEl: null,
        boxEl: null,
        parts: null,
        toastTimer: null,
        boxTimer: null,
        titleBackup: null,
        hiddenWarned: false
    };

    function setImportant(el, props) {
        for (const key of Object.keys(props)) {
            el.style.setProperty(key, props[key], 'important');
        }
    }

    function ensureUi() {
        try {
            const parent = document.body || document.documentElement;

            if (!parent) return false;

            if (ui.host) {
                // YouTube側の描画更新などで外された場合は付け直す
                if (!ui.host.isConnected) parent.appendChild(ui.host);
                return true;
            }

            const host = document.createElement('div');
            host.id = 'nagomi-yt-ui-host';

            setImportant(host, {
                'position': 'fixed',
                'right': '16px',
                'bottom': '16px',
                'z-index': '2147483647',
                'display': 'flex',
                'flex-direction': 'column',
                'align-items': 'flex-end',
                'gap': '8px',
                'margin': '0',
                'padding': '0',
                'border': '0',
                'background': 'none',
                'opacity': '1',
                'visibility': 'visible',
                'transform': 'none',
                'pointer-events': 'none',
                'max-width': '360px'
            });

            let root = host;

            try {
                root = host.attachShadow({ mode: 'open' });
            } catch (_) {
                root = host;
            }

            // --- トースト ---
            const toastEl = document.createElement('div');
            toastEl.style.cssText =
                'display:none;background:#202124;color:#fff;padding:10px 14px;border-radius:8px;' +
                'font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.4);max-width:340px;' +
                'line-height:1.4;font-family:Arial,sans-serif;box-sizing:border-box;';

            // --- 進捗ボックス ---
            const boxEl = document.createElement('div');
            boxEl.style.cssText =
                'display:none;width:230px;box-sizing:border-box;background:#202124;color:#fff;' +
                'padding:12px 14px;border-radius:9px;box-shadow:0 2px 10px rgba(0,0,0,.45);' +
                'font-family:Arial,sans-serif;';

            const labelEl = document.createElement('div');
            labelEl.style.cssText = 'font-size:12px;opacity:.9;margin-bottom:5px;';

            const countEl = document.createElement('div');
            countEl.style.cssText =
                'font-size:23px;font-weight:bold;letter-spacing:.4px;line-height:1.25;' +
                'margin-bottom:7px;font-variant-numeric:tabular-nums;';

            const barOuter = document.createElement('div');
            barOuter.style.cssText =
                'height:7px;background:#5f6368;border-radius:4px;overflow:hidden;';

            const barInner = document.createElement('div');
            barInner.style.cssText =
                'height:100%;width:0%;border-radius:4px;' +
                'transition:width .25s ease,background-color .25s ease;';

            const detailEl = document.createElement('div');
            detailEl.style.cssText =
                'font-size:11px;opacity:.8;margin-top:6px;font-variant-numeric:tabular-nums;';

            barOuter.appendChild(barInner);
            boxEl.appendChild(labelEl);
            boxEl.appendChild(countEl);
            boxEl.appendChild(barOuter);
            boxEl.appendChild(detailEl);

            root.appendChild(toastEl);
            root.appendChild(boxEl);

            parent.appendChild(host);

            ui.host = host;
            ui.toastEl = toastEl;
            ui.boxEl = boxEl;
            ui.parts = { labelEl, countEl, barInner, detailEl };

            return true;
        } catch (e) {
            warn('画面表示の準備に失敗:', e);
            return false;
        }
    }

    // 表示領域が実際に見える状態かどうか確認する
    function isUiVisible() {
        try {
            if (!ui.host || !ui.host.isConnected) return false;

            const rect = ui.host.getBoundingClientRect();
            const style = getComputedStyle(ui.host);

            return rect.width > 0 &&
                rect.height > 0 &&
                style.display !== 'none' &&
                style.visibility !== 'hidden' &&
                Number(style.opacity) > 0;
        } catch (_) {
            return false;
        }
    }

    // 画面表示が隠された場合の代替として、タブのタイトルに進捗を出す
    function setTitleProgress(text) {
        try {
            if (ui.titleBackup === null) ui.titleBackup = document.title;
            document.title = `${text} ${ui.titleBackup}`;
        } catch (_) {}
    }

    function restoreTitle() {
        try {
            if (ui.titleBackup !== null) {
                document.title = ui.titleBackup;
                ui.titleBackup = null;
            }
        } catch (_) {}
    }

    function showToast(message, duration = 4000) {
        try {
            if (!ensureUi()) return;

            ui.toastEl.textContent = message;
            ui.toastEl.style.display = 'block';

            if (ui.toastTimer) {
                clearTimeout(ui.toastTimer);
                ui.toastTimer = null;
            }

            if (duration > 0) {
                ui.toastTimer = setTimeout(() => {
                    ui.toastEl.style.display = 'none';
                    ui.toastTimer = null;
                }, duration);
            }
        } catch (e) {
            warn('トースト表示に失敗:', e);
        }
    }

    function showProgress(current, total, label, options = {}) {
        try {
            const safeCurrent = Math.max(0, Number(current) || 0);
            const estimate = Math.max(0, Number(total) || 0);
            const max = estimate > 0 ? Math.max(estimate, safeCurrent) : 0;
            const percent = max > 0 ? Math.min(100, safeCurrent / max * 100) : 0;

            const countText = max > 0
                ? `${safeCurrent.toLocaleString()}/${max.toLocaleString()}`
                : `${safeCurrent.toLocaleString()}/?`;

            let detailText;

            if (options.done) {
                detailText = `取得完了 · ${safeCurrent.toLocaleString()} 件`;
            } else if (options.error) {
                detailText = `取得済み ${safeCurrent.toLocaleString()} 件 · 完了を確認できませんでした`;
            } else if (estimate > 0 && safeCurrent >= estimate) {
                detailText = `目安 ${estimate.toLocaleString()} 件に到達 · 追加取得を確認中`;
            } else if (estimate > 0) {
                detailText = `取得済み ${safeCurrent.toLocaleString()} 件 · 目安 ${estimate.toLocaleString()} 件`;
            } else {
                detailText = `取得済み ${safeCurrent.toLocaleString()} 件 · 最大数は確認中`;
            }

            if (ensureUi()) {
                const parts = ui.parts;

                parts.labelEl.textContent = label;
                parts.countEl.textContent = countText;
                parts.detailEl.textContent = detailText;

                const barPercent = options.done ? 100 : Math.min(99, percent);

                parts.barInner.style.width = `${barPercent}%`;
                parts.barInner.style.background =
                    options.error ? '#ea4335' :
                    (options.done ? '#34a853' : '#4285f4');

                ui.boxEl.style.display = 'block';
            }

            // 見えていない場合はタブのタイトルに代替表示する
            if (isUiVisible()) {
                restoreTitle();
            } else {
                if (!ui.hiddenWarned) {
                    ui.hiddenWarned = true;
                    warn('進捗表示が非表示になっているため、タブのタイトルに進捗を表示します。');
                }

                setTitleProgress(`[${countText}]`);
            }

            if (ui.boxTimer) {
                clearTimeout(ui.boxTimer);
                ui.boxTimer = null;
            }

            if (options.hideAfter > 0) {
                ui.boxTimer = setTimeout(() => {
                    if (ui.boxEl) ui.boxEl.style.display = 'none';
                    restoreTitle();
                    ui.boxTimer = null;
                }, options.hideAfter);
            }
        } catch (e) {
            warn('進捗表示の更新に失敗:', e);
        }
    }

    function normalizeText(value) {
        return String(value || '').replace(/\s+/g, ' ').trim();
    }

    function normalizeHandle(value) {
        if (!value) return '';

        let s = String(value).trim();

        try {
            s = decodeURIComponent(s);
        } catch (_) {}

        // 全角/半角や合成文字の違い、不可視文字の混入があっても同じハンドルとして扱う
        s = s.normalize('NFKC').replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '');

        if (s.startsWith('/')) s = s.slice(1);
        if (s.startsWith('@')) s = s.slice(1);

        return s.toLowerCase();
    }

    // 表示名の照合用キーを作る。
    // 日本語など英数字以外の名前でも、全角/半角・合成文字・不可視文字・空白の違いで取りこぼさないようにする。
    function makeNameKey(value) {
        return String(value || '')
            .normalize('NFKC')
            .replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase();
    }

    function channelIdFromUrl(value) {
        if (!value) return '';

        try {
            const url = new URL(value, location.origin);
            const match = url.pathname.match(/^\/channel\/(UC[a-zA-Z0-9_-]{20,})/);
            return match ? match[1] : '';
        } catch (_) {
            return '';
        }
    }

    function handleFromUrl(value) {
        if (!value) return '';

        try {
            const url = new URL(value, location.origin);
            const match = url.pathname.match(/^\/@([^/?#]+)/);
            return match ? normalizeHandle(match[1]) : '';
        } catch (_) {
            return '';
        }
    }

    function isDirectChannelLink(link) {
        if (!link) return false;

        const href = link.getAttribute('href') || '';

        try {
            const path = new URL(href, location.origin).pathname;

            return /^\/@[^/]+\/?$/.test(path) ||
                /^\/channel\/UC[a-zA-Z0-9_-]{20,}\/?$/.test(path) ||
                /^\/c\/[^/]+\/?$/.test(path) ||
                /^\/user\/[^/]+\/?$/.test(path);
        } catch (_) {
            return false;
        }
    }

    // 一覧ページの ytd-channel-renderer 1件分から、ハンドル・チャンネルID・表示名を取り出す。
    // 構造: a#main-link (href="/@ハンドル") > #info > ytd-channel-name#channel-title > yt-formatted-string#text (表示名)
    function extractChannelFromRenderer(node) {
        if (!node) return null;

        const link = node.querySelector(
            'a#main-link, a.channel-link, a[href*="/channel/"], a[href*="/@"]'
        );

        const href = link ? (link.getAttribute('href') || '') : '';

        // 外側の ytd-channel-name より先に、内側の表示名(#text)を優先する
        const nameNode =
            node.querySelector('ytd-channel-name #text') ||
            node.querySelector('#channel-title #text') ||
            node.querySelector('.yt-lockup-metadata-view-model__title') ||
            node.querySelector('ytd-channel-name');

        const rec = {
            id: channelIdFromUrl(href),
            handle: handleFromUrl(href),
            name: normalizeText(nameNode && nameNode.textContent),
            updatedAt: Date.now()
        };

        return (rec.id || rec.handle) ? rec : null;
    }

    // リンク内に表示名(ytd-channel-name #text)があればそれを、無ければリンク全体の文字を返す。
    // 一覧ページの a#main-link は登録者数などまで含むため、全体の文字では名前照合できない。
    function getLinkDisplayName(link) {
        const nameNode = link.querySelector('ytd-channel-name #text');

        return normalizeText((nameNode || link).textContent);
    }

    function isWatchPage() {
        return location.pathname === '/watch' || location.pathname.startsWith('/watch/');
    }

    function isChannelPage() {
        return /^\/(?:@[^/]+|channel\/|c\/|user\/)/.test(location.pathname);
    }

    function safeGet(key, fallback) {
        try {
            const value = GM_getValue(key, fallback);
            return value == null ? fallback : value;
        } catch (e) {
            warn('保存データの読み込みに失敗:', key, e);
            return fallback;
        }
    }

    // ============================================================
    // YouTubeのJSONデータからチャンネル情報を抽出
    // ============================================================
    function simpleText(value) {
        if (typeof value === 'string') return normalizeText(value);
        if (!value || typeof value !== 'object') return '';
        if (typeof value.simpleText === 'string') return normalizeText(value.simpleText);
        if (Array.isArray(value.runs)) {
            return normalizeText(value.runs.map(x => x && x.text || '').join(''));
        }
        return '';
    }

    function recordFromRenderer(renderer) {
        if (!renderer || typeof renderer !== 'object') return null;

        const endpoint = renderer.navigationEndpoint && renderer.navigationEndpoint.browseEndpoint;
        const id = normalizeText(
            renderer.channelId ||
            renderer.externalId ||
            (endpoint && endpoint.browseId)
        );

        const title = simpleText(
            renderer.title ||
            renderer.shortBylineText ||
            renderer.longBylineText
        );

        let handle = '';

        const url = renderer.navigationEndpoint &&
            renderer.navigationEndpoint.commandMetadata &&
            renderer.navigationEndpoint.commandMetadata.webCommandMetadata &&
            renderer.navigationEndpoint.commandMetadata.webCommandMetadata.url;

        handle = handleFromUrl(url);

        // URLが /channel/UC... 形式のときでも、canonicalBaseUrl に @ハンドルが入っていることがある
        if (!handle && endpoint && endpoint.canonicalBaseUrl) {
            handle = handleFromUrl(endpoint.canonicalBaseUrl);
        }

        if (!handle && renderer.vanityChannelUrl) {
            handle = handleFromUrl(renderer.vanityChannelUrl);
        }

        // チャンネル一覧では、登録者数の欄に「@ハンドル」が入っていることがある
        if (!handle) {
            for (const field of [renderer.subscriberCountText, renderer.videoCountText]) {
                const text = simpleText(field);

                if (/^@\S+$/.test(text)) {
                    handle = normalizeHandle(text);
                    break;
                }
            }
        }

        if (!id && !handle) return null;

        return {
            id,
            name: title,
            handle,
            updatedAt: Date.now()
        };
    }

    function recordFromLockup(lockup) {
        if (!lockup || typeof lockup !== 'object') return null;

        const contentId = normalizeText(lockup.contentId);

        if (!/^UC[a-zA-Z0-9_-]{22}$/.test(contentId)) return null;

        const meta = lockup.metadata && lockup.metadata.lockupMetadataViewModel;
        const title = meta && meta.title && typeof meta.title.content === 'string'
            ? normalizeText(meta.title.content)
            : '';

        let handle = '';

        try {
            const cmd = lockup.rendererContext &&
                lockup.rendererContext.commandContext &&
                lockup.rendererContext.commandContext.onTap &&
                lockup.rendererContext.commandContext.onTap.innertubeCommand;

            const base = cmd && (
                (cmd.browseEndpoint && cmd.browseEndpoint.canonicalBaseUrl) ||
                (cmd.commandMetadata &&
                    cmd.commandMetadata.webCommandMetadata &&
                    cmd.commandMetadata.webCommandMetadata.url)
            );

            handle = handleFromUrl(base);
        } catch (_) {}

        return {
            id: contentId,
            name: title,
            handle,
            updatedAt: Date.now()
        };
    }

    function collectRecordsDeep(root) {
        const found = [];
        const visited = new Set();
        const stack = [root];

        while (stack.length) {
            const value = stack.pop();

            if (!value || typeof value !== 'object' || visited.has(value)) continue;
            visited.add(value);

            const directRenderer = recordFromRenderer(value);
            if (directRenderer) found.push(directRenderer);

            const directLockup = recordFromLockup(value);
            if (directLockup) found.push(directLockup);

            for (const key of ['channelRenderer', 'gridChannelRenderer']) {
                const renderer = value[key];

                if (renderer && typeof renderer === 'object') {
                    const rec = recordFromRenderer(renderer);
                    if (rec) found.push(rec);
                }
            }

            if (value.lockupViewModel && typeof value.lockupViewModel === 'object') {
                const rec = recordFromLockup(value.lockupViewModel);
                if (rec) found.push(rec);
            }

            if (Array.isArray(value)) {
                for (const item of value) stack.push(item);
            } else {
                for (const child of Object.values(value)) {
                    if (child && typeof child === 'object') stack.push(child);
                }
            }
        }

        return found;
    }

    function extractJsonObjects(text) {
        const results = [];
        const marker = /"(?:channelRenderer|gridChannelRenderer|lockupViewModel)"\s*:\s*\{/g;
        let match;

        while ((match = marker.exec(text)) !== null) {
            const start = text.indexOf('{', match.index);
            let depth = 0;
            let inString = false;
            let escaped = false;

            for (let i = start; i < text.length; i++) {
                const ch = text[i];

                if (inString) {
                    if (escaped) escaped = false;
                    else if (ch === '\\') escaped = true;
                    else if (ch === '"') inString = false;
                    continue;
                }

                if (ch === '"') inString = true;
                else if (ch === '{') depth++;
                else if (ch === '}') {
                    depth--;

                    if (depth === 0) {
                        try {
                            results.push(JSON.parse(text.slice(start, i + 1)));
                        } catch (_) {}

                        marker.lastIndex = i + 1;
                        break;
                    }
                }
            }
        }

        return results;
    }

    function extractRecordsFromHtml(html) {
        const records = [];

        if (typeof html !== 'string' || !html) return records;

        try {
            const scriptPattern = /<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi;
            let match;

            while ((match = scriptPattern.exec(html)) !== null) {
                const content = match[1] || '';

                if (!content.includes('channelRenderer') &&
                    !content.includes('gridChannelRenderer') &&
                    !content.includes('lockupViewModel')) {
                    continue;
                }

                for (const obj of extractJsonObjects(content)) {
                    records.push(...collectRecordsDeep(obj));
                }
            }
        } catch (e) {
            warn('HTML内JSON解析に失敗:', e);
        }

        return records;
    }

    // ============================================================
    // 登録リストの読み書き・索引
    // ============================================================
    function loadRecords() {
        const raw = safeGet(CONFIG.RECORDS_KEY, []);
        const list = Array.isArray(raw) ? raw : Object.values(raw || {});

        state.records.clear();

        for (const item of list) {
            if (!item || typeof item !== 'object') continue;

            const id = normalizeText(item.id);
            const handle = normalizeHandle(item.handle);
            const name = normalizeText(item.name);

            if (!id && !handle) continue;

            const key = id || `@${handle}`;

            state.records.set(key, {
                id,
                handle,
                name,
                updatedAt: Number(item.updatedAt) || 0
            });
        }

        cleanupDuplicateRecords();
        rebuildIndexes();

        state.authoritative = !!safeGet(CONFIG.SYNC_COMPLETE_KEY, false);
    }

    // 保存済みデータ内の重複レコードを統合する。
    // 1. チャンネルIDが一致
    // 2. ハンドルが一致し、片方だけIDを持つ
    // 3. 名前が一意で、ID付きレコードとハンドルのみレコードが対応
    function cleanupDuplicateRecords() {
        const idKeyByHandle = new Map();
        const idKeysByName = new Map();

        for (const [key, rec] of state.records) {
            if (rec.id && rec.handle) {
                idKeyByHandle.set(rec.handle, key);
            }

            if (rec.id && rec.name) {
                const nameKey = makeNameKey(rec.name);

                if (!idKeysByName.has(nameKey)) {
                    idKeysByName.set(nameKey, []);
                }

                idKeysByName.get(nameKey).push(key);
            }
        }

        for (const [key, rec] of Array.from(state.records)) {
            if (rec.id) continue;

            let mainKey = '';

            if (rec.handle && idKeyByHandle.has(rec.handle)) {
                mainKey = idKeyByHandle.get(rec.handle);
            }

            if (!mainKey && rec.name) {
                const candidates = idKeysByName.get(makeNameKey(rec.name)) || [];

                if (candidates.length === 1) {
                    mainKey = candidates[0];
                }
            }

            if (!mainKey || mainKey === key) continue;

            const main = state.records.get(mainKey);
            if (!main) continue;

            if (!main.handle && rec.handle) main.handle = rec.handle;
            if (!main.name && rec.name) main.name = rec.name;

            state.records.delete(key);
        }
    }

    function rebuildIndexes() {
        state.handleIndex.clear();
        state.nameIndex.clear();

        for (const rec of state.records.values()) {
            if (rec.handle) state.handleIndex.set(rec.handle, rec);

            if (rec.name) {
                const key = makeNameKey(rec.name);

                if (!state.nameIndex.has(key)) state.nameIndex.set(key, []);
                state.nameIndex.get(key).push(rec);
            }
        }

        state.lastRecordsSignature =
            `${state.records.size}:${Array.from(state.records.keys()).sort().join('|')}`;
    }

    function saveRecords() {
        const list = Array.from(state.records.values());

        GM_setValue(CONFIG.RECORDS_KEY, list);

        if (state.authoritative) {
            const names = Array.from(new Set(list.map(x => x.name).filter(Boolean)));
            GM_setValue(CONFIG.LEGACY_NAMES_KEY, names);
        }

        GM_setValue(CONFIG.KNOWN_COUNT_KEY, list.length);
        rebuildIndexes();
    }

    // ============================================================
    // 重複しないマージ処理
    // ============================================================
    function mergeRecords(items) {
        let changed = false;

        const handleToKey = new Map();
        const idKeysByName = new Map();

        for (const [key, rec] of state.records) {
            if (rec.handle) handleToKey.set(rec.handle, key);

            if (rec.id && rec.name) {
                const nameKey = makeNameKey(rec.name);

                if (!idKeysByName.has(nameKey)) {
                    idKeysByName.set(nameKey, []);
                }

                idKeysByName.get(nameKey).push(key);
            }
        }

        for (const item of items || []) {
            if (!item) continue;

            const id = normalizeText(item.id);
            const handle = normalizeHandle(item.handle);
            const name = normalizeText(item.name);

            if (!id && !handle) continue;

            let key = id || '';

            // ハンドルのみでも、同じハンドルのID付き既存レコードへ統合する
            if (!key && handle) {
                const existingKey = handleToKey.get(handle);

                if (existingKey && !existingKey.startsWith('@')) {
                    key = existingKey;
                }
            }

            // ハンドルが不明でも、一意な名前のID付き既存レコードへ統合する
            if (!key && name) {
                const candidates = idKeysByName.get(makeNameKey(name)) || [];

                if (candidates.length === 1) {
                    key = candidates[0];
                }
            }

            if (!key) key = `@${handle}`;

            const before = state.records.get(key) || {};

            const next = {
                id: id || before.id || '',
                handle: handle || before.handle || '',
                name: name || before.name || '',
                updatedAt: Date.now()
            };

            state.records.set(key, next);

            // 同じチャンネルが @handle キーにも残っていたら統合して削除
            if (next.id && next.handle) {
                const handleKey = `@${next.handle}`;
                const duplicate = state.records.get(handleKey);

                if (duplicate && handleKey !== key) {
                    if (!next.name && duplicate.name) next.name = duplicate.name;
                    state.records.delete(handleKey);
                    state.records.set(key, next);
                }

                handleToKey.set(next.handle, key);
            }

            if (!before ||
                before.id !== next.id ||
                before.handle !== next.handle ||
                before.name !== next.name) {
                changed = true;
            }
        }

        if (changed) {
            saveRecords();
            scheduleScan();
        }

        return changed;
    }

    function getLegacyNames() {
        const value = safeGet(CONFIG.LEGACY_NAMES_KEY, []);
        return Array.isArray(value)
            ? value.map(normalizeText).filter(Boolean)
            : [];
    }

    function resolveRecordForLink(link) {
        const href = link.getAttribute('href') || '';
        const id = channelIdFromUrl(href);
        const handle = handleFromUrl(href);

        // 【v6.17修正】IDやハンドルが一致しなくても、すぐに「未登録」と決めつけない。
        // 保存データ側にハンドル（またはID）が無いチャンネルは、下の名前照合で拾えるようにする。
        if (id && state.records.has(id)) return state.records.get(id);
        if (handle && state.handleIndex.has(handle)) return state.handleIndex.get(handle);

        const renderer = link.closest(
            'ytd-channel-renderer, ytd-grid-channel-renderer, ytd-rich-item-renderer, ' +
            'ytd-video-renderer, ytd-compact-video-renderer, ytd-reel-item-renderer'
        );

        if (renderer) {
            const rendererId = normalizeText(
                renderer.getAttribute('channel-id') || renderer.dataset.channelId
            );

            if (rendererId && state.records.has(rendererId)) {
                return state.records.get(rendererId);
            }

            const inner = renderer.querySelector('a[href*="/channel/"], a[href*="/@"]');

            if (inner && inner !== link) {
                const innerId = channelIdFromUrl(inner.getAttribute('href'));

                if (innerId && state.records.has(innerId)) {
                    return state.records.get(innerId);
                }

                const innerHandle = handleFromUrl(inner.getAttribute('href'));

                if (innerHandle && state.handleIndex.has(innerHandle)) {
                    return state.handleIndex.get(innerHandle);
                }
            }
        }

        const name = makeNameKey(getLinkDisplayName(link));

        if (name) {
            let matches = state.nameIndex.get(name) || [];

            // リンクにハンドルがあるのに保存側が別のハンドルを持っているなら別チャンネル。
            // （同名の未登録チャンネルを誤って緑にしないため、情報が欠けている側だけを名前で補う）
            if (handle) matches = matches.filter(x => !x.handle);
            if (id) matches = matches.filter(x => !x.id);

            if (matches.length === 1) return matches[0];

            const legacy = getLegacyNames().filter(x => makeNameKey(x) === name);

            if (legacy.length === 1 && matches.length === 0 && !id && !handle) {
                return { legacyName: legacy[0] };
            }
        }

        return null;
    }

    // ============================================================
    // 色表示
    // ============================================================
    function styleTargetForLink(link) {
        return link;
    }

    function applyStyle(element) {
        if (!element || !element.isConnected) return;

        if (!element.hasAttribute(CONFIG.STYLE_ATTR)) {
            element.dataset.nagomiYtOldBg = element.style.getPropertyValue('background-color');
            element.dataset.nagomiYtOldColor = element.style.getPropertyValue('color');
            element.dataset.nagomiYtOldRadius = element.style.getPropertyValue('border-radius');
            element.dataset.nagomiYtOldPadding = element.style.getPropertyValue('padding');
            element.dataset.nagomiYtOldWeight = element.style.getPropertyValue('font-weight');
        }

        element.style.setProperty('background-color', '#e6ffed', 'important');
        element.style.setProperty('border-radius', '4px', 'important');
        element.style.setProperty('padding', '2px 6px', 'important');
        element.style.setProperty('color', '#1b5e20', 'important');
        element.style.setProperty('font-weight', 'bold', 'important');
        element.setAttribute(CONFIG.STYLE_ATTR, '1');
        state.styled.add(element);
    }

    function restoreProperty(element, property, dataKey) {
        const old = element.dataset[dataKey];

        if (old) element.style.setProperty(property, old);
        else element.style.removeProperty(property);

        delete element.dataset[dataKey];
    }

    function removeStyle(element) {
        if (!element) return;

        restoreProperty(element, 'background-color', 'nagomiYtOldBg');
        restoreProperty(element, 'color', 'nagomiYtOldColor');
        restoreProperty(element, 'border-radius', 'nagomiYtOldRadius');
        restoreProperty(element, 'padding', 'nagomiYtOldPadding');
        restoreProperty(element, 'font-weight', 'nagomiYtOldWeight');

        element.removeAttribute(CONFIG.STYLE_ATTR);
        state.styled.delete(element);
    }

    function scheduleScan() {
        if (state.scanTimer) clearTimeout(state.scanTimer);
        state.scanTimer = setTimeout(scanPage, CONFIG.SCAN_DEBOUNCE_MS);
    }

    function scanPage() {
        state.scanTimer = null;

        if (isWatchPage()) {
            for (const element of Array.from(state.styled)) removeStyle(element);
            return;
        }

        if (!state.records.size && !getLegacyNames().length) return;

        const links = document.querySelectorAll(
            'a[href*="/channel/"], a[href*="/@"], a[href*="/c/"], a[href*="/user/"]'
        );

        const currentlyMatched = new Set();

        for (const link of links) {
            if (!link.isConnected) continue;
            if (!isDirectChannelLink(link)) continue;

            if (link.closest(
                'ytd-guide-renderer, #guide, #sections, ytd-mini-guide-renderer, ytd-searchbox, #masthead'
            )) continue;

            const record = resolveRecordForLink(link);

            if (!record) continue;

            const target = styleTargetForLink(link);
            if (!target) continue;

            currentlyMatched.add(target);

            if (!target.hasAttribute(CONFIG.STYLE_ATTR)) applyStyle(target);
        }

        for (const element of Array.from(state.styled)) {
            if (!element.isConnected || !currentlyMatched.has(element)) removeStyle(element);
        }
    }

    // ============================================================
    // 現在開いているチャンネルページの登録状態検出
    // ============================================================
    function getCurrentChannelInfo() {
        const id = channelIdFromUrl(location.href) ||
            normalizeText(document.querySelector('meta[itemprop="channelId"]')?.content) ||
            normalizeText(
                document.querySelector('meta[property="og:url"]')?.content &&
                channelIdFromUrl(document.querySelector('meta[property="og:url"]')?.content)
            );

        const handle = handleFromUrl(location.href);

        const nameNode = document.querySelector(
            'ytd-channel-name #text, #channel-header-container #text, ' +
            '#inner-header-container #text, yt-dynamic-text-view-model .yt-core-attributed-string'
        );

        const name = normalizeText(nameNode?.textContent) ||
            normalizeText(document.querySelector('meta[property="og:title"]')?.content)
                .replace(/\s*-\s*YouTube\s*$/, '');

        return { id, handle, name };
    }

    function findSubscribeState() {
        const buttons = document.querySelectorAll(
            'ytd-subscribe-button-renderer button, ' +
            'yt-subscribe-button-view-model button, ' +
            'button[aria-label]'
        );

        for (const button of buttons) {
            const text = normalizeText(button.textContent).toLocaleLowerCase();
            const aria = normalizeText(button.getAttribute('aria-label')).toLocaleLowerCase();
            const combined = `${text} ${aria}`;

            if (/登録済み|チャンネル登録済み|subscribed|unsubscribe/.test(combined)) {
                return true;
            }

            if (/チャンネル登録|登録する|subscribe/.test(combined) &&
                !/subscribed|unsubscribe/.test(combined)) {
                return false;
            }
        }

        return null;
    }

    function checkCurrentChannel() {
        if (!isChannelPage()) return;

        const info = getCurrentChannelInfo();
        const subscribed = findSubscribeState();

        if (subscribed === null) return;

        if (subscribed) {
            const existing = info.id
                ? state.records.get(info.id)
                : (info.handle ? state.handleIndex.get(info.handle) : null);

            if (!existing ||
                (info.name && existing.name !== info.name) ||
                (info.id && !existing.id)) {
                mergeRecords([info]);
                log('登録済み状態を検出して保存:', info);
            }
        } else {
            let key = info.id;

            if (!key && info.handle) {
                const rec = state.handleIndex.get(info.handle);

                if (rec) key = rec.id || `@${rec.handle}`;
            }

            if (key && state.records.has(key)) {
                state.records.delete(key);
                saveRecords();
                scheduleScan();
                log('登録解除状態を検出してリストから削除:', info);
            }
        }
    }

    function startChannelPageMonitor() {
        if (state.channelRetryTimer) clearInterval(state.channelRetryTimer);

        if (state.channelObserver) {
            state.channelObserver.disconnect();
            state.channelObserver = null;
        }

        if (!isChannelPage()) return;

        state.channelRetryCount = 0;

        state.channelRetryTimer = setInterval(() => {
            state.channelRetryCount++;
            checkCurrentChannel();

            if (state.channelRetryCount >= CONFIG.CHANNEL_PAGE_MAX_RETRIES) {
                clearInterval(state.channelRetryTimer);
                state.channelRetryTimer = null;
            }
        }, CONFIG.CHANNEL_PAGE_RETRY_MS);

        const root = document.querySelector('#page-manager') || document.body;

        state.channelObserver = new MutationObserver(() => checkCurrentChannel());
        state.channelObserver.observe(root, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['aria-label']
        });

        checkCurrentChannel();
    }

    // ============================================================
    // 登録チャンネル同期
    // ============================================================
    async function fetchInitialRecords() {
        try {
            const response = await fetch('/feed/channels', {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Accept': 'text/html,application/xhtml+xml,application/xml'
                }
            });

            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const html = await response.text();
            const records = extractRecordsFromHtml(html);

            if (records.length) {
                mergeRecords(records);
                log('第1段階: マージ後の保存チャンネル数:', state.records.size, '件');
            } else {
                warn('第1段階: チャンネル情報を抽出できませんでした。既存データは保持します。');
            }

            return { count: records.length, html };
        } catch (e) {
            warn('第1段階の取得に失敗:', e);
            return { count: 0, html: '' };
        }
    }

    // ============================================================
    // 【v6.12】InnerTube API によるページ単位の全件取得
    // 画面スクロールに頼らず、「続きのトークン」をたどって取得する。
    // トークンが無くなった時点が確実な末尾なので、完了判定が正確になる。
    // ============================================================
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

    // text[startIndex] が '{' であることを前提に、対応する '}' までの文字列を返す（文字列内の括弧は無視）
    function extractBalancedObject(text, startIndex) {
        let depth = 0;
        let inString = false;
        let escaped = false;

        for (let i = startIndex; i < text.length; i++) {
            const ch = text[i];

            if (inString) {
                if (escaped) escaped = false;
                else if (ch === '\\') escaped = true;
                else if (ch === '"') inString = false;
                continue;
            }

            if (ch === '"') inString = true;
            else if (ch === '{') depth++;
            else if (ch === '}') {
                depth--;

                if (depth === 0) return text.slice(startIndex, i + 1);
            }
        }

        return '';
    }

    // markerRegex は「{」で終わるパターンを渡す。見つかった位置のJSONオブジェクトを返す。
    function parseJsonAfterMarker(text, markerRegex) {
        const match = markerRegex.exec(text);

        if (!match) return null;

        const start = match.index + match[0].length - 1;
        const json = extractBalancedObject(text, start);

        if (!json) return null;

        try {
            return JSON.parse(json);
        } catch (_) {
            return null;
        }
    }

    function extractInnertubeInit(html) {
        const apiKeyMatch = /"INNERTUBE_API_KEY"\s*:\s*"([^"]+)"/.exec(html);

        return {
            apiKey: apiKeyMatch ? apiKeyMatch[1] : '',
            context: parseJsonAfterMarker(html, /"INNERTUBE_CONTEXT"\s*:\s*\{/),
            initialData: parseJsonAfterMarker(html, /ytInitialData["']?\]?\s*=\s*\{/)
        };
    }

    // continuationItemRenderer の中から、続きのトークン(continuationCommand.token)を探す。
    // 新しい形式では commandExecutorCommand の中に入れ子になっていることがあるため、深く探索する。
    function tokensInside(obj) {
        const found = [];
        const visited = new Set();
        const stack = [obj];

        while (stack.length) {
            const value = stack.pop();

            if (!value || typeof value !== 'object' || visited.has(value)) continue;
            visited.add(value);

            const command = value.continuationCommand;

            if (command && typeof command.token === 'string' && command.token) {
                found.push(command.token);
            }

            if (Array.isArray(value)) {
                for (const child of value) stack.push(child);
            } else {
                for (const child of Object.values(value)) {
                    if (child && typeof child === 'object') stack.push(child);
                }
            }
        }

        return found;
    }

    // 続きのトークンを探す。
    // 本命: continuationItemRenderer 内のトークン（新旧形式）。
    // 本命が1つも見つからない場合は、データ内のあらゆる continuationCommand.token を対象にする（形式が違っていた場合の保険）。
    function collectContinuationTokens(root) {
        const main = new Set();
        const all = new Set();
        const visited = new Set();
        const stack = [root];

        while (stack.length) {
            const value = stack.pop();

            if (!value || typeof value !== 'object' || visited.has(value)) continue;
            visited.add(value);

            // 現行形式: continuationItemRenderer
            if (value.continuationItemRenderer && typeof value.continuationItemRenderer === 'object') {
                for (const token of tokensInside(value.continuationItemRenderer)) {
                    main.add(token);
                    all.add(token);
                }
            }

            // 形式を問わず、continuationCommand.token は全て保険として控えておく
            const command = value.continuationCommand;

            if (command && typeof command.token === 'string' && command.token) {
                all.add(command.token);
            }

            // 旧形式: nextContinuationData / reloadContinuationData
            for (const key of ['nextContinuationData', 'reloadContinuationData']) {
                const data = value[key];

                if (data && typeof data.continuation === 'string' && data.continuation) {
                    main.add(data.continuation);
                    all.add(data.continuation);
                }
            }

            if (Array.isArray(value)) {
                for (const child of value) stack.push(child);
            } else {
                for (const child of Object.values(value)) {
                    if (child && typeof child === 'object') stack.push(child);
                }
            }
        }

        return Array.from(main.size ? main : all);
    }

    // キー名が pattern に一致する場所のパスを返す（診断用）
    function findKeyPaths(root, pattern, limit = 30) {
        const results = [];
        const visited = new Set();
        const stack = [{ value: root, path: '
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
            <span>⚡ v2.3.0</span>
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
        footer.innerHTML = 'Ctrl+Alt+Y ile aç/kapat • Sürüklenebilir • v2.3.0';
        mainPanel.appendChild(footer);

        document.body.appendChild(mainPanel);

        mainPanel.querySelector('#hub-close').onclick = () => { mainPanel.remove(); mainPanel = null; };

        makeDraggable(mainPanel, header);
    }

    function showModuleInfo(key) {
        let mod = MODULES[key];
        let descriptions = {
            subscriberHighlight: 'Abone olduğunuz kanalların YouTube sayfalarındaki bağlantılarını ve kanal kimliklerini vurgular.',
            subscriptionFilter: 'Ana sayfa, öneriler ve izleme sayfasındaki içerikleri abonelik durumunuza göre filtreler.',
            liveChatHide: 'Canlı yayın sohbetini varsayılan olarak kapalı başlatır ve sayfa geçişlerinde durumu korur.',
            speedControl: 'Oynatıcıya 0.5x adımlarla 5.0x hız kontrolü ekler.',
            membersOnlyHide: 'Katıl üyelerine özel içerik etiketli video kartlarını gizler.',
            compactView: 'İzleme sayfasındaki öneri küçük resimlerini ve başlıklarını kompakt hale getirir.',
            musicControl: 'YouTube Music için yüzen kontrol paneli, tema, ekolayzır, tekrar ve önbellek özellikleri sunar.',
            autoplayOff: 'Oynatma listesi, kanal tanıtımı, önizleme ve Shorts otomatik oynatmasını devre dışı bırakır.',
            autoSummarize: 'YouTube Soru panelini kullanarak video özeti istemini otomatik yürütür; kısayol ve panel kontrolleri sunar.',
            aiFilter: 'Videoları ve Shorts içeriklerini Yapay Zekâ etiketi durumuna göre gizler, soluklaştırır veya filtreler.',
            commenterNames: 'YouTube, Music, Studio ve canlı sohbetlerde @kullanıcı adı yerine kanal adını gösterir.',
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

    const earlyModules = new Set(['liveChatHide', 'musicControl', 'aiFilter']);
    for (let key in moduleStates) {
        if (moduleStates[key] && MODULES[key].external && earlyModules.has(key)) startModule(key);
    }
    const startDeferredModules = () => {
        for (let key in moduleStates) {
            if (moduleStates[key] && !moduleInstances[key]) startModule(key);
        }
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startDeferredModules, { once: true });
    } else {
        startDeferredModules();
    }

    GM_registerMenuCommand('🎬 Giriş Panelini Aç/Kapat', () => createMainPanel());
    GM_registerMenuCommand('⚡ Tüm Modülleri Kapat', () => {
        for (let key in MODULES) {
            if (moduleStates[key]) {
                saveModuleState(key, false);
                if (!MODULES[key].external) stopModule(key);
            }
        }
        showNotification('Tüm modüller kapatıldı; sayfa yenileniyor.', 'info');
        setTimeout(() => location.reload(), 350);
    });

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.altKey && e.key === 'y') {
            e.preventDefault();
            createMainPanel();
        }
    });

    console.log('✅ YouTube Master Control Hub v2.3.0 - Giriş yüklendi. Ctrl+Alt+Y ile açın.');
})(); }];

        while (stack.length && results.length < limit) {
            const { value, path } = stack.pop();

            if (!value || typeof value !== 'object' || visited.has(value)) continue;
            visited.add(value);

            if (Array.isArray(value)) {
                value.forEach((child, index) => {
                    if (child && typeof child === 'object') {
                        stack.push({ value: child, path: `${path}[${index}]` });
                    }
                });
            } else {
                for (const [key, child] of Object.entries(value)) {
                    if (pattern.test(key)) results.push(`${path}.${key}`);

                    if (child && typeof child === 'object') {
                        stack.push({ value: child, path: `${path}.${key}` });
                    }
                }
            }
        }

        return results;
    }

    function getCookieValue(name) {
        const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));

        if (!match) return '';

        try {
            return decodeURIComponent(match[1]);
        } catch (_) {
            return match[1];
        }
    }

    async function sha1Hex(text) {
        const buffer = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));

        return Array.from(new Uint8Array(buffer))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }

    // YouTubeのログイン済みリクエストに付く認証ヘッダーを作る
    async function buildAuthorizationHeader() {
        const sapisid = getCookieValue('SAPISID') || getCookieValue('__Secure-3PAPISID');

        if (!sapisid) return '';

        const timestamp = Math.floor(Date.now() / 1000);
        const hash = await sha1Hex(`${timestamp} ${sapisid} ${location.origin}`);

        return `SAPISIDHASH ${timestamp}_${hash}`;
    }

    async function requestBrowseContinuation(init, token) {
        const client = (init.context && init.context.client) || {};

        const headers = {
            'Content-Type': 'application/json',
            'X-Goog-AuthUser': '0',
            'X-Origin': location.origin,
            'X-Youtube-Client-Name': '1'
        };

        if (client.clientVersion) headers['X-Youtube-Client-Version'] = client.clientVersion;

        const auth = await buildAuthorizationHeader();

        if (auth) headers['Authorization'] = auth;

        const response = await fetch(
            `/youtubei/v1/browse?key=${encodeURIComponent(init.apiKey)}&prettyPrint=false`,
            {
                method: 'POST',
                credentials: 'include',
                headers,
                body: JSON.stringify({ context: init.context, continuation: token })
            }
        );

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        return await response.json();
    }

    // 戻り値: { ok: true, completed: true, certain: true, count, reason, records } または { ok: false, reason }
    async function syncByApi(html) {
        const init = extractInnertubeInit(html);

        if (!init.apiKey || !init.context || !init.initialData) {
            return { ok: false, reason: 'APIの初期情報を取得できませんでした' };
        }

        const seen = new Map();

        const addAll = items => {
            for (const item of items || []) {
                if (!item) continue;

                const id = normalizeText(item.id);
                const handle = normalizeHandle(item.handle);

                if (!id && !handle) continue;

                const key = id || `@${handle}`;
                const old = seen.get(key) || {};

                seen.set(key, {
                    id: id || old.id || '',
                    handle: handle || old.handle || '',
                    name: normalizeText(item.name) || old.name || '',
                    updatedAt: Date.now()
                });
            }
        };

        addAll(collectRecordsDeep(init.initialData));

        const queue = collectContinuationTokens(init.initialData);

        if (!queue.length) {
            const continuationPaths = findKeyPaths(init.initialData, /continuation/i, 30);

            log('API診断: 続きのトークンなし', {
                initialRecords: seen.size,
                estimate: state.syncTotalEstimate,
                continuationKeyCount: continuationPaths.length,
                continuationKeys: continuationPaths.map(x => x.slice(-110))
            });

            // 初期データに「continuation」に関する項目が一切無い場合は、
            // 続きのページが存在しない = 初期データに全件が含まれていると判断する。
            const looksComplete =
                continuationPaths.length === 0 &&
                seen.size > 0 &&
                (state.syncTotalEstimate <= 0 || seen.size >= state.syncTotalEstimate * 0.5);

            if (looksComplete) {
                mergeRecords(Array.from(seen.values()));
                log(`初期データに全件が含まれていました: 一意チャンネル ${seen.size} 件`);

                return {
                    ok: true,
                    completed: true,
                    certain: true,
                    count: seen.size,
                    reason: '初期データに全件が含まれていました',
                    records: Array.from(seen.values())
                };
            }

            return { ok: false, reason: '続きのトークンが見つかりませんでした' };
        }

        const usedTokens = new Set();
        let pages = 0;

        while (queue.length) {
            const token = queue.shift();

            if (usedTokens.has(token)) continue;
            usedTokens.add(token);

            pages++;

            if (pages > 300) {
                return { ok: false, reason: 'ページ数が多すぎるため中止しました' };
            }

            let data;

            try {
                data = await requestBrowseContinuation(init, token);
            } catch (e) {
                // 途中までの取得分は保存しておく
                mergeRecords(Array.from(seen.values()));
                return { ok: false, reason: `API取得エラー（${e && e.message ? e.message : e}）` };
            }

            addAll(collectRecordsDeep(data));

            for (const next of collectContinuationTokens(data)) {
                if (!usedTokens.has(next)) queue.push(next);
            }

            mergeRecords(Array.from(seen.values()));

            showProgress(seen.size, state.syncTotalEstimate, '登録チャンネルを取得中…（高速取得）');
            log(`API取得: ${pages} ページ目まで完了 / 一意チャンネル ${seen.size} 件 / 残りトークン ${queue.length}`);

            await sleep(150);
        }

        // 続きのトークンが無くなった = 確実な末尾
        if (pages === 0 || seen.size === 0) {
            return { ok: false, reason: 'APIから取得できた件数が0件でした' };
        }

        return {
            ok: true,
            completed: true,
            certain: true,
            count: seen.size,
            reason: '全ページ取得',
            records: Array.from(seen.values())
        };
    }

    function syncByIframe() {
        return new Promise(resolve => {
            const iframe = document.createElement('iframe');

            iframe.style.cssText =
                'position:fixed;left:0;top:0;width:1280px;height:900px;border:0;' +
                'opacity:0;pointer-events:none;z-index:-1;';
            iframe.setAttribute('aria-hidden', 'true');
            iframe.tabIndex = -1;
            iframe.src = 'https://www.youtube.com/feed/channels';
            document.body.appendChild(iframe);

            const startedAt = Date.now();
            let busy = false;
            let ticks = 0;
            let loaded = false;
            let needsMerge = false;

            // 新しい一意チャンネルが増えない状態が続いた場合の中断用
            let stallTicks = 0;
            let lastProgressCount = 0;

            // チャンネルIDが分かっているレコード
            const seenById = new Map();

            // ハンドルで管理するレコード。
            // チャンネルIDが判明したら、同じオブジェクトが seenById 側へ移る。
            const seenByHandle = new Map();

            // 同名チャンネルが1件だけのときに限り、名前でも統合できるようにする
            const seenByName = new Map();

            const nameIndexAdd = rec => {
                if (!rec.name) return;

                const key = makeNameKey(rec.name);

                if (!seenByName.has(key)) seenByName.set(key, []);

                const arr = seenByName.get(key);

                if (!arr.includes(rec)) arr.push(rec);
            };

            const nameIndexRemove = rec => {
                if (!rec.name) return;

                const key = makeNameKey(rec.name);
                const arr = seenByName.get(key);

                if (!arr) return;

                const index = arr.indexOf(rec);

                if (index !== -1) arr.splice(index, 1);

                if (!arr.length) seenByName.delete(key);
            };

            const addOne = item => {
                if (!item) return;

                const id = normalizeText(item.id);
                const handle = normalizeHandle(item.handle);
                const name = normalizeText(item.name);

                if (!id && !handle) return;

                // チャンネルIDが分かっている場合は、必ずIDキーで管理する
                if (id) {
                    let rec = seenById.get(id);

                    if (!rec) {
                        rec = {
                            id,
                            handle: '',
                            name: '',
                            updatedAt: Date.now()
                        };

                        seenById.set(id, rec);
                    }

                    if (handle) {
                        const old = seenByHandle.get(handle);

                        // 以前はハンドルのみで保持していた場合は、ID付きレコードへ統合
                        if (old && old !== rec && !old.id) {
                            rec.name = rec.name || old.name;
                            nameIndexRemove(old);
                            seenByHandle.delete(handle);
                        }

                        rec.handle = rec.handle || handle;
                        seenByHandle.set(handle, rec);
                    }

                    if (!rec.name && name) {
                        rec.name = name;
                        nameIndexAdd(rec);
                    }

                    needsMerge = true;
                    return;
                }

                // ハンドルのみのデータ
                let rec = seenByHandle.get(handle);

                // すでに同じハンドルのID付きレコードがあるなら、そこへ統合
                if (rec && rec.id) {
                    if (!rec.name && name) {
                        rec.name = name;
                        nameIndexAdd(rec);
                    }

                    return;
                }

                if (!rec) {
                    rec = {
                        id: '',
                        handle,
                        name: '',
                        updatedAt: Date.now()
                    };

                    seenByHandle.set(handle, rec);
                }

                if (!rec.name && name) {
                    rec.name = name;
                    nameIndexAdd(rec);
                }

                // 同名のID付きレコードが一意に存在する場合だけ統合する。
                // 同名チャンネルが複数ある場合は誤統合を避けるため触らない。
                if (rec.name) {
                    const candidates =
                        (seenByName.get(makeNameKey(rec.name)) || [])
                            .filter(x => x.id);

                    if (candidates.length === 1) {
                        const main = candidates[0];

                        main.handle = main.handle || rec.handle;
                        main.name = main.name || rec.name;

                        nameIndexRemove(rec);
                        seenByHandle.delete(rec.handle);
                        seenByHandle.set(rec.handle, main);
                    }
                }

                needsMerge = true;
            };

            const getUniqueCount = () => {
                let count = seenById.size;

                for (const rec of seenByHandle.values()) {
                    if (!rec.id) count++;
                }

                return count;
            };

            const getFinalRecords = () => {
                const result = Array.from(seenById.values());

                for (const rec of seenByHandle.values()) {
                    if (!rec.id) result.push(rec);
                }

                return result;
            };

            const mergeIfChanged = source => {
                if (!needsMerge) return;

                const before = state.records.size;
                mergeRecords(getFinalRecords());

                const added = Math.max(0, state.records.size - before);

                if (added) {
                    log(`${source}: 新規 ${added} 件 / 今回確認 ${getUniqueCount()} 件`);
                }

                needsMerge = false;
            };

            const readDocument = doc => {
                if (!doc || !doc.body) return 0;

                const items = [];

                const nodes = doc.querySelectorAll(
                    'ytd-channel-renderer, ytd-grid-channel-renderer, yt-lockup-view-model'
                );

                for (const node of nodes) {
                    const rec = extractChannelFromRenderer(node);

                    if (rec) items.push(rec);
                }

                const mainRoot = doc.querySelector('ytd-browse');

                if (mainRoot) {
                    for (const a of mainRoot.querySelectorAll('a[href]')) {
                        if (!isDirectChannelLink(a)) continue;

                        const href = a.getAttribute('href') || '';
                        const id = channelIdFromUrl(href);
                        const handle = handleFromUrl(href);

                        if (id || handle) {
                            items.push({
                                id,
                                handle,
                                name: '',
                                updatedAt: Date.now()
                            });
                        }
                    }
                }

                for (const item of items) addOne(item);

                mergeIfChanged('一覧読み取り');

                return nodes.length;
            };

            const timer = setInterval(() => {
                if (busy) return;
                busy = true;

                try {
                    ticks++;

                    if (Date.now() - startedAt > CONFIG.FEED_TIMEOUT_MS) {
                        finish(false, '時間切れ');
                        return;
                    }

                    const doc = iframe.contentDocument;
                    const win = iframe.contentWindow;

                    if (!doc || !doc.body || !win) return;

                    if (!loaded && (doc.readyState === 'interactive' || doc.readyState === 'complete')) {
                        loaded = true;
                        log('登録チャンネル一覧ページを読み込みました。');

                        try {
                            const scripts = Array.from(doc.scripts || []);

                            for (const script of scripts) {
                                const content = script.textContent || '';

                                if (!content.includes('channelRenderer') &&
                                    !content.includes('gridChannelRenderer')) {
                                    continue;
                                }

                                const parsed = [];

                                for (const obj of extractJsonObjects(content)) {
                                    const direct = recordFromRenderer(obj);

                                    if (direct) parsed.push(direct);

                                    parsed.push(...collectRecordsDeep(obj));
                                }

                                for (const item of parsed) addOne(item);

                                mergeIfChanged('初期データ解析');
                            }
                        } catch (e) {
                            warn('初期JSON解析中のエラー:', e);
                        }

                        try {
                            if (win.ytInitialData) {
                                const parsed = collectRecordsDeep(win.ytInitialData);

                                for (const item of parsed) addOne(item);

                                mergeIfChanged('ytInitialData解析');
                            }
                        } catch (_) {}
                    }

                    const nodeCount = readDocument(doc);

                    const scrollRoot =
                        doc.scrollingElement || doc.documentElement || doc.body;

                    const height = Math.max(
                        scrollRoot.scrollHeight || 0,
                        doc.body.scrollHeight || 0
                    );

                    const viewport = Math.max(win.innerHeight || 0, 600);
                    const currentY = win.scrollY || scrollRoot.scrollTop || 0;
                    const atBottom = currentY + viewport >= height - 80;
                    const uniqueCount = getUniqueCount();

                    // 「続きを読み込む要素」が残っているか（残っていれば、まだ末尾ではない）
                    const hasContinuation = !!doc.querySelector('ytd-continuation-item-renderer');
                    const pageHidden = document.hidden;

                    // 新規取得が止まっている時間を数える。
                    // タブが非表示の間はYouTubeの読み込みが止まるため、数えない。
                    if (uniqueCount > lastProgressCount) {
                        stallTicks = 0;
                        lastProgressCount = uniqueCount;
                    } else if (!pageHidden) {
                        stallTicks++;
                    }

                    // 完了判定1: 最下部で、続きの読み込み要素が無く、新規取得が止まっている → 末尾に到達
                    if (ticks >= 8 && uniqueCount > 0 && atBottom && !hasContinuation &&
                        stallTicks >= CONFIG.END_CONFIRM_TICKS) {
                        log(`一覧の末尾に到達: 表示中 ${nodeCount} 件 / 一意チャンネル ${uniqueCount} 件`);
                        finish(true, '一覧の末尾に到達');
                        return;
                    }

                    // 完了判定2 / 中断: 長時間新規取得がない
                    if (ticks >= 8 && stallTicks >= CONFIG.STALL_TICKS) {
                        if (uniqueCount > 0) {
                            // 続きの読み込み要素が残っていても、長時間まったく増えない場合は、
                            // これ以上読み込めない（末尾）と判断して完了扱いにする。
                            log(`追加読み込みが停止したため、末尾と判断します。表示中 ${nodeCount} 件 / 一意 ${uniqueCount} 件 / 続き要素 ${hasContinuation ? 'あり' : 'なし'}`);
                            finish(true, '末尾と判断（追加読み込みが停止）');
                        } else {
                            log(`新規チャンネルを検出できません。同期を中断します。表示中 ${nodeCount} 件 / 一意 ${uniqueCount} 件`);
                            log('診断情報:', {
                                hasContinuation,
                                atBottom,
                                scrollY: Math.round(currentY),
                                height,
                                viewport,
                                pageHidden,
                                estimate: state.syncTotalEstimate,
                                continuationElement: (doc.querySelector('ytd-continuation-item-renderer')?.outerHTML || '').slice(0, 300)
                            });
                            finish(false, '追加取得なし');
                        }

                        return;
                    }

                    let progressLabel = '登録チャンネルを取得中…';

                    if (pageHidden) progressLabel = '待機中（このタブを表示してください）';
                    else if (stallTicks >= 3) progressLabel = '追加読み込みを待っています…';

                    showProgress(uniqueCount, state.syncTotalEstimate, progressLabel);

                    if (!atBottom) {
                        win.scrollBy(0, Math.max(500, Math.floor(viewport * 0.75)));
                    } else if (stallTicks > 0 && stallTicks % 3 === 0) {
                        // 最下部で読み込みが止まっている場合は、少し上へ戻してから再度下へ送り、読み込みを促す
                        win.scrollBy(0, -800);
                    } else {
                        win.scrollBy(0, 400);
                    }

                    if (ticks % 5 === 0) {
                        log(`同期中: 表示中 ${nodeCount} 件 / 一意チャンネル ${uniqueCount} 件`);
                    }
                } catch (e) {
                    warn('iframe同期中のエラー:', e);
                    finish(false, '読み取りエラー');
                } finally {
                    busy = false;
                }
            }, 1200);

            function finish(completed, reason) {
                clearInterval(timer);

                if (iframe.parentNode) iframe.parentNode.removeChild(iframe);

                const finalRecords = getFinalRecords();

                mergeRecords(finalRecords);

                if (completed) {
                    log(`同期完了: 一意チャンネル ${finalRecords.length} 件。終了理由: ${reason}`);
                } else {
                    warn(`同期未完了: ${reason}。既存リストは保持します。今回確認できた ${finalRecords.length} 件は追加保存済みです。`);
                }

                resolve({
                    completed,
                    count: finalRecords.length,
                    reason,
                    certain: completed && reason === '一覧の末尾に到達',
                    records: finalRecords
                });
            }
        });
    }

    // 同期が完了したとき、保存データを今回取得できた一覧に合わせて整理する。
    // 登録解除したチャンネルや、古い版で保存された重複データが残り続けないようにする。
    function pruneRecordsToSynced(finalRecords) {
        try {
            if (!Array.isArray(finalRecords) || !finalRecords.length) return;

            const before = state.records.size;

            if (finalRecords.length < before * CONFIG.PRUNE_GUARD_RATIO) {
                warn(`今回の取得件数(${finalRecords.length})が保存済み(${before})より大幅に少ないため、不要データの整理は行いません。`);
                return;
            }

            const next = new Map();

            for (const rec of finalRecords) {
                const id = normalizeText(rec.id);
                const handle = normalizeHandle(rec.handle);

                if (!id && !handle) continue;

                const key = id || `@${handle}`;
                const old = state.records.get(key) || {};

                next.set(key, {
                    id,
                    handle: handle || old.handle || '',
                    name: normalizeText(rec.name) || old.name || '',
                    updatedAt: Date.now()
                });
            }

            state.records.clear();

            for (const [key, value] of next) state.records.set(key, value);

            if (before !== state.records.size) {
                log(`整理: 保存件数 ${before} → ${state.records.size}（登録解除済み・重複分を除去）`);
            }
        } catch (e) {
            warn('保存データの整理に失敗:', e);
        }
    }

    async function masterSync(force = false) {
        if (state.syncing) {
            warn('同期は既に実行中です。');

            if (force) {
                showToast('すでに同期中です。しばらくお待ちください。', 3000);
            }

            return;
        }

        state.syncing = true;
        state.notify = true;

        try {
            const lastSync = Number(safeGet(CONFIG.LAST_SYNC_KEY, 0)) || 0;
            const knownTotal = Number(safeGet(CONFIG.KNOWN_COUNT_KEY, 0)) || 0;
            const wasComplete = !!safeGet(CONFIG.SYNC_COMPLETE_KEY, false);

            log('登録チャンネル同期を開始します。');

            state.syncTotalEstimate = knownTotal;

            showProgress(0, knownTotal, '登録チャンネルを取得中…');

            const previousAuthoritative = state.authoritative;
            state.authoritative = false;

            const initial = await fetchInitialRecords();

            state.authoritative = previousAuthoritative;

            if (!force &&
                wasComplete &&
                knownTotal > 0 &&
                state.records.size >= knownTotal &&
                Date.now() - lastSync < CONFIG.SYNC_INTERVAL_MS) {
                log('前回の同期が有効なため、全件再取得を省略しました。');
                showProgress(
                    state.records.size,
                    state.records.size,
                    '前回の同期が有効です',
                    { done: true, hideAfter: 3000 }
                );
                return;
            }

            state.authoritative = false;
            GM_setValue(CONFIG.SYNC_COMPLETE_KEY, false);

            // まずAPI方式（確実な末尾判定）を試し、使えない場合のみ従来のスクロール方式に切り替える
            let result = null;

            if (initial && initial.html) {
                try {
                    const api = await syncByApi(initial.html);

                    if (api.ok) {
                        result = api;
                    } else {
                        warn('API方式を使えないため、画面読み込み方式に切り替えます:', api.reason);
                    }
                } catch (e) {
                    warn('API方式でエラーが発生したため、画面読み込み方式に切り替えます:', e);
                }
            }

            if (!result) result = await syncByIframe();

            if (result.completed && result.count > 0) {
                GM_setValue(CONFIG.LAST_SYNC_KEY, Date.now());
                GM_setValue(CONFIG.SYNC_COMPLETE_KEY, true);
                state.authoritative = true;
                // 末尾まで確実に取得できた場合だけ、登録解除済み・重複データを整理する
                if (result.certain) pruneRecordsToSynced(result.records);
                saveRecords();

                // 末尾を確実に確認できた場合は整理後の保存件数、そうでなければ今回の取得件数を次回の目安にする
                GM_setValue(CONFIG.KNOWN_COUNT_KEY, result.certain ? state.records.size : result.count);

                showProgress(
                    result.count,
                    result.count,
                    result.certain ? '同期完了' : '同期完了（末尾の確認はできませんでした）',
                    { done: true, hideAfter: 6000 }
                );
            } else {
                GM_setValue(CONFIG.SYNC_COMPLETE_KEY, false);
                warn('全件取得を確認できませんでした。取得済みの情報は保持しています。');

                showProgress(
                    result.count,
                    state.syncTotalEstimate,
                    `未完了（${result.reason}）`,
                    { error: true, hideAfter: 15000 }
                );
            }
        } finally {
            state.syncing = false;
            state.notify = false;
            scheduleScan();
        }
    }

    function periodicSyncCheck() {
        const last = Number(safeGet(CONFIG.LAST_SYNC_KEY, 0)) || 0;

        if (!state.syncing && Date.now() - last >= CONFIG.SYNC_INTERVAL_MS) {
            masterSync(false);
        }
    }

    // ============================================================
    // メニュー・互換関数
    // ============================================================
    window.showList = function () {
        const list = Array.from(state.records.values())
            .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

        console.group(`[YouTube登録チャンネル] ${list.length}件`);

        list.forEach((item, index) => {
            console.log(
                `${index + 1}. ${item.name || '(名前不明)'} | ${item.id || ''} | ` +
                `${item.handle ? '@' + item.handle : ''}`
            );
        });

        console.groupEnd();

        return `合計 ${list.length} 件`;
    };

    window.resetList = async function () {
        if (state.syncing) return '同期中のため実行できません';

        if (!confirm('保存されている登録チャンネル情報をリセットして再取得しますか？')) {
            return 'キャンセルしました';
        }

        state.records.clear();
        saveRecords();

        GM_setValue(CONFIG.LAST_SYNC_KEY, 0);
        GM_setValue(CONFIG.KNOWN_COUNT_KEY, 0);
        GM_setValue(CONFIG.SYNC_COMPLETE_KEY, false);

        scheduleScan();
        await masterSync(true);

        return 'リセットおよび再同期処理が終了しました';
    };

    if (typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('🔄 今すぐ同期実行', () => masterSync(true));

        GM_registerMenuCommand('📋 登録チャンネル一覧を表示', () => {
            const count = state.records.size;

            window.showList();
            alert(`保存されている登録チャンネル数: ${count} 件\n詳細はコンソール（F12）を確認してください。`);
        });

        GM_registerMenuCommand('🗑️ 登録リストをリセット＆再同期', () => window.resetList());
    }

    // ============================================================
    // ページ遷移・DOM監視
    // ============================================================
    function onPageChanged() {
        if (location.href === state.lastUrl) return;

        state.lastUrl = location.href;

        for (const element of Array.from(state.styled)) removeStyle(element);

        scheduleScan();
        startChannelPageMonitor();
    }

    function startMainObserver() {
        if (state.observer) state.observer.disconnect();

        state.observer = new MutationObserver(() => {
            scheduleScan();

            if (isChannelPage()) checkCurrentChannel();
        });

        state.observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

    function start() {
        if (state.started) return;
        state.started = true;

        loadRecords();
        log('起動しました。保存済みチャンネル:', state.records.size, '件');

        window.addEventListener('yt-navigate-finish', onPageChanged);
        window.addEventListener('popstate', onPageChanged);

        startMainObserver();
        startChannelPageMonitor();
        scheduleScan();
        setInterval(periodicSyncCheck, CONFIG.PERIODIC_CHECK_MS);

        // 起動直後の自動同期は行わない。
        // 自動同期は、前回同期から SYNC_INTERVAL_MS 以上経過した後の
        // periodicSyncCheck でのみ実行される。
    }

    if (typeof GM_addValueChangeListener === 'function') {
        GM_addValueChangeListener(CONFIG.RECORDS_KEY, (_name, _oldValue, newValue, remote) => {
            if (!remote) return;

            loadRecords();
            scheduleScan();
            log('別タブから登録リストが更新されました。');
        });

        GM_addValueChangeListener(CONFIG.LEGACY_NAMES_KEY, (_name, _oldValue, _newValue, remote) => {
            if (remote) scheduleScan();
        });
    }

    start();

    // ============================================================
    // アップデート通知機能
    // ============================================================

    // 通知の表示を試す最大回数
    const MAX_ATTEMPTS = 5;

    // ============================================================
    // 状態
    // ============================================================
    let noticeHost = null;            // 現在表示中の通知（独自タグ）
    let menuCommandRegistered = false;
    let latestVersionCache = null;
    let dismissed = false;            // ユーザーがクリックして閉じたか
    let retryTimer = null;            // 表示確認・再試行用タイマー
    let hideTimer = null;             // 自動消去用タイマー

    // ============================================================
    // バージョン比較
    // ============================================================
    const parseVersion = str => {
        const parts = String(str).trim().split('.');

        const nums = parts.map(p => {
            return /^\d+$/.test(p) ? parseInt(p, 10) : NaN;
        });

        if (nums.length === 0 || nums.some(n => Number.isNaN(n))) {
            return null;
        }

        return nums;
    };

    const compareVersions = (a, b) => {
        const va = parseVersion(a);
        const vb = parseVersion(b);

        if (!va || !vb) return 0;

        const length = Math.max(va.length, vb.length);

        for (let i = 0; i < length; i++) {
            const na = va[i] ?? 0;
            const nb = vb[i] ?? 0;

            if (na > nb) return 1;
            if (na < nb) return -1;
        }

        return 0;
    };

    // ============================================================
    // 更新ページを開く
    // ============================================================
    const triggerUpdate = url => {
        try {
            if (url) {
                window.open(url, '_blank');
            }
        } catch (e) {
            console.error('[UpdateCheck] 更新処理エラー:', e);
        }
    };

    // ============================================================
    // タイマーをすべて破棄する
    // （新しい表示要求が来たとき、前回のタイマーが新しい通知を消さないようにする）
    // ============================================================
    const clearTimers = () => {
        if (retryTimer) {
            clearTimeout(retryTimer);
            retryTimer = null;
        }

        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
    };

    // ============================================================
    // 通知を消す（タイマーは触らない）
    // ============================================================
    const hideNotice = () => {
        if (noticeHost) {
            noticeHost.remove();
            noticeHost = null;
        }
    };

    // ============================================================
    // 通知のhostを作る（毎回新規）
    //   ・divではなく独自タグを使う（広告ブロックの汎用ルールに当たりにくくする）
    //   ・位置や表示の指定は CSSOM の !important と Shadow DOM の :host !important の両方で行う
    //     （CSPでstyleタグが効かない場合でもCSSOM側で効く）
    // ============================================================
    const createNoticeHost = latestVersion => {
        const host = document.createElement('nagomi-update-notice');

        // CSSOMでの指定（CSPの影響を受けない）
        const hostStyles = {
            'position': 'fixed',
            'right': '16px',
            'bottom': '16px',
            'z-index': '2147483647',
            'display': 'block',
            'visibility': 'visible',
            'opacity': '1',
            'transform': 'none',
            'margin': '0',
            'padding': '0',
            'border': '0',
            'background': 'none',
            'max-width': '360px',
            'pointer-events': 'none'
        };

        Object.keys(hostStyles).forEach(key => {
            host.style.setProperty(key, hostStyles[key], 'important');
        });

        let root = null;

        try {
            root = host.attachShadow({ mode: 'open' });
        } catch (e) {
            root = null;
        }

        // Shadow DOM内の :host 指定（内側のimportantは外側のimportantにも勝つ）
        if (root) {
            try {
                const style = document.createElement('style');
                style.textContent =
                    ':host{' +
                    'position:fixed !important;' +
                    'right:16px !important;' +
                    'bottom:16px !important;' +
                    'z-index:2147483647 !important;' +
                    'display:block !important;' +
                    'visibility:visible !important;' +
                    'opacity:1 !important;' +
                    'transform:none !important;' +
                    'pointer-events:none !important;' +
                    '}';
                root.appendChild(style);
            } catch (e) {
                console.warn('[UpdateCheck] style追加に失敗:', e);
            }
        }

        const notice = document.createElement('div');

        notice.style.cssText = [
            'pointer-events:auto',
            'background:#5865f2',
            'color:#fff',
            'padding:12px 16px',
            'border-radius:8px',
            'box-shadow:0 4px 12px rgba(0,0,0,0.3)',
            'font-size:14px',
            'cursor:pointer',
            'user-select:none',
            'font-family:Arial, sans-serif',
            'box-sizing:border-box'
        ].join(';');

        const message = document.createElement('div');
        message.textContent =
            `新しいバージョン (v${latestVersion}) が利用可能です！`;

        const action = document.createElement('div');
        action.style.cssText =
            'font-size:12px; text-decoration:underline;';
        action.textContent = 'クリックして更新';

        notice.appendChild(message);
        notice.appendChild(action);

        notice.addEventListener('click', () => {
            dismissed = true;
            clearTimers();
            hideNotice();
            triggerUpdate(UPDATE_CHECK_URL);
        });

        (root || host).appendChild(notice);

        return host;
    };

    // ============================================================
    // hostをページに追加する
    // （試行回数が偶数ならbody、奇数ならdocumentElementに追加して追加先を切り替える）
    // ============================================================
    const appendHost = (host, attempt) => {
        const target = (attempt % 2 === 0)
            ? (document.body || document.documentElement)
            : (document.documentElement || document.body);

        if (!target) return false;

        try {
            target.appendChild(host);
            return true;
        } catch (e) {
            console.error('[UpdateCheck] host追加に失敗:', e);
            return false;
        }
    };

    // ============================================================
    // 隠れているかを判定する（隠れていれば理由の情報を返す / 見えていれば null）
    // ============================================================
    const getHiddenReason = host => {
        if (!host || !host.isConnected) {
            return { removed: true };
        }

        const style = getComputedStyle(host);
        const rect = host.getBoundingClientRect();

        const info = {
            display: style.display,
            visibility: style.visibility,
            opacity: style.opacity,
            width: Math.round(rect.width),
            height: Math.round(rect.height)
        };

        const hidden =
            style.display === 'none' ||
            style.visibility === 'hidden' ||
            Number(style.opacity) === 0 ||
            rect.width === 0 ||
            rect.height === 0;

        return hidden ? info : null;
    };

    // ============================================================
    // 通知を“確実に”出す（再試行込み）
    // ============================================================
    const showNoticeWithRetry = (latestVersion, attempt = 0) => {
        // 新しい表示要求のときは、前回のタイマーを全部破棄する
        if (attempt === 0) {
            clearTimers();
        }

        if (attempt >= MAX_ATTEMPTS) {
            console.warn('[UpdateCheck] 通知の表示に失敗しました');
            return;
        }

        // 前回の通知を消して、新しく作る
        hideNotice();

        const host = createNoticeHost(latestVersion);
        noticeHost = host;

        const retry = () => {
            retryTimer = setTimeout(() => {
                showNoticeWithRetry(latestVersion, attempt + 1);
            }, 500);
        };

        if (!appendHost(host, attempt)) {
            retry();
            return;
        }

        // 追加後に少し待ってから、本当に見えているか確認する
        retryTimer = setTimeout(() => {
            const reason = getHiddenReason(host);

            if (reason) {
                console.log(
                    '[UpdateCheck] notice hidden/removed (attempt ' + attempt + '):',
                    JSON.stringify(reason)
                );

                retry();
                return;
            }

            console.log('[UpdateCheck] notice visible:', latestVersion);

            // 5秒後に消す（今表示している通知だけを対象にする）
            hideTimer = setTimeout(() => {
                if (noticeHost === host) {
                    hideNotice();
                    console.log('[UpdateCheck] auto hide after 5s');
                }
            }, 5000);
        }, 300);
    };

    // ============================================================
    // 自動通知は“表示が落ち着いてから”出す
    // ============================================================
    const showUpdateNoticeWhenReady = latestVersion => {
        latestVersionCache = latestVersion;

        const tryShow = () => {
            // YouTubeの読み込みが完全に落ち着いてから出す
            if (
                document.readyState === 'complete' &&
                document.body &&
                document.body.children.length > 0
            ) {
                setTimeout(() => {
                    showNoticeWithRetry(latestVersion);
                }, 2000);
            } else {
                setTimeout(tryShow, 300);
            }
        };

        tryShow();
    };

    // ============================================================
    // YouTubeの遷移後にもう一度出す
    // （閉じた後・表示中は出さない）
    // ============================================================
    const setupYouTubeReadyListener = () => {
        window.addEventListener('yt-navigate-finish', () => {
            if (!latestVersionCache || dismissed) return;

            setTimeout(() => {
                if (dismissed) return;
                if (noticeHost && noticeHost.isConnected) return;

                showNoticeWithRetry(latestVersionCache);
            }, 2000);
        });
    };

    // ============================================================
    // Tampermonkeyメニュー
    // ============================================================
    const addUpdateMenuCommand = latestVersion => {
        if (
            typeof GM_registerMenuCommand === 'function' &&
            !menuCommandRegistered
        ) {
            GM_registerMenuCommand(
                `🔄 更新 Ver: ${latestVersion}`,
                () => {
                    dismissed = false;
                    showNoticeWithRetry(latestVersion);
                }
            );

            menuCommandRegistered = true;
        }
    };

    // ============================================================
    // Tampermonkey通知（保険）
    // ============================================================
    const showTampermonkeyNotification = latestVersion => {
        if (typeof GM_notification !== 'function') return;

        GM_notification({
            title: 'Userscript Update',
            text: `新しいバージョン v${latestVersion} が利用可能です`,
            onclick: () => {
                triggerUpdate(UPDATE_CHECK_URL);
            }
        });
    };

    // ============================================================
    // 更新確認
    // ============================================================
    const executeScriptUpdateCheck = () => {
        const updateUrl = UPDATE_CHECK_URL;

        if (!updateUrl) return;

        const currentVersion = GM_info?.script?.version;

        if (!currentVersion) return;

        const cacheBustUrl =
            updateUrl +
            (updateUrl.includes('?') ? '&' : '?') +
            't=' + Date.now();

        GM_xmlhttpRequest({
            method: 'GET',
            url: cacheBustUrl,

            headers: {
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            },

            timeout: 10000,

            onload: response => {
                console.log(
                    '[UpdateCheck] onload:',
                    response.status,
                    response.finalUrl
                );

                if (response.status !== 200) return;

                const match =
                    response.responseText.match(/@version\s+([0-9.]+)/);

                if (!match) {
                    console.warn('[UpdateCheck] version not found');
                    return;
                }

                const latestVersion = match[1];
                const isNewer =
                    compareVersions(latestVersion, currentVersion) > 0;

                console.log(
                    '[UpdateCheck] current:',
                    currentVersion,
                    'latest:',
                    latestVersion,
                    'isNewer:',
                    isNewer
                );

                if (isNewer) {
                    showUpdateNoticeWhenReady(latestVersion);
                    addUpdateMenuCommand(latestVersion);
                    showTampermonkeyNotification(latestVersion);
                }
            },

            onerror: response => {
                console.error('[UpdateCheck] onerror:', response);
            },

            ontimeout: () => {
                console.error('[UpdateCheck] ontimeout');
            }
        });
    };

    // ============================================================
    // 起動
    // ============================================================
    console.log('[UpdateCheck] script started:', location.href);
    console.log('[UpdateCheck] GM_info:', GM_info?.script?.version);

    setupYouTubeReadyListener();

    executeScriptUpdateCheck();
})();
    }

    async function runSubscriptionFilter() {
// ==UserScript==
// @name         efem360 YouTube Abonelik Filtresi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube ana sayfa, izleme önerileri ve keşfet akışlarını yalnızca abone olunan kanallarla filtreler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Abonelik%20Filtresi.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        *://*.youtube.com/*
// @match        *://*.youtube-nocookie.com/*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Abonelik%20Filtresi.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Abonelik%20Filtresi.js
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    const SYSTEM_HUB_IDS = new Set([
        'UC-9-kyTW8ZkZNDHQJ6FgpwQ',
        'UCOpNcN46UbXVtpKMrmU4Abg',
        'UC4R8DWoMoI7CAwX8_LjQHig',
        'UCYfdidRxbB8Qhf0Nx7ioOYw',
        'UCEgdi0XIXXZ-qJOFPf4JSKw',
        'UCtFRv9O2AHqOZjjynzrv-xg',
        'UCrpQ4p1Ql_hG8rKXIKM1MOQ'
    ]);

    let subsOnly = GM_getValue('yt_subs_only_mode', false);
    let subMap = new Map();
    let ucToKey = new Map();
    let handleToKey = new Map();
    let exactNameSet = new Set();
    let subscribedVideoIds = new Set();
    let syncing = false;
    let filterTimeout = null;
    let autoFillAttempts = 0;
    let lastAutoFillTime = 0;
    let lastSidebarItemCount = 0;
    let sidebarContinuationAttempts = 0;

    function parseChannelParts(href) {
        const res = { ucId: '', handle: '', legacy: '' };
        if (!href || typeof href !== 'string') return res;
        let m = href.match(/\/channel\/(UC[a-zA-Z0-9_-]{22})/);
        if (m) res.ucId = m[1];
        m = href.match(/(\/@[^\/?#&"']+)/);
        if (m) {
            try {
                res.handle = decodeURIComponent(m[1]).toLowerCase();
            } catch (e) {
                res.handle = m[1].toLowerCase();
            }
        }
        m = href.match(/(\/(?:c|user)\/[^\/?#&"']+)/);
        if (m) {
            try {
                res.legacy = decodeURIComponent(m[1]).toLowerCase();
            } catch (e) {
                res.legacy = m[1].toLowerCase();
            }
        }
        return res;
    }

    function getTransliterations(str) {
        if (!str || typeof str !== 'string') return [];
        const map = {
            'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo',
            'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
            'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
            'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch',
            'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya',
            'і': 'i', 'ї': 'yi', 'є': 'ye', 'ґ': 'g'
        };
        const s = str.toLowerCase();
        let primary = '';
        let alt = '';
        for (let i = 0; i < s.length; i++) {
            const ch = s[i];
            if (map[ch] !== undefined) {
                primary += map[ch];
                if (ch === 'и') alt += 'y';
                else if (ch === 'ы') alt += 'i';
                else if (ch === 'х') alt += 'h';
                else alt += map[ch];
            } else {
                primary += ch;
                alt += ch;
            }
        }
        const out = [primary];
        if (alt !== primary) out.push(alt);
        return out;
    }

    function normalizeName(raw) {
        if (!raw || typeof raw !== 'string') return '';
        return raw
            .replace(/\s*[•·]\s*[\d.,]+\s*(?:views|просмотров|visualizaciones|vues|Aufrufe|watching|зрителей).*$/i, '')
            .replace(/[\r\n\t]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase();
    }

    function rebuildIndexes() {
        ucToKey.clear();
        handleToKey.clear();
        exactNameSet.clear();

        subMap.forEach((entry, key) => {
            if (entry.ucId) ucToKey.set(entry.ucId, key);
            if (entry.handle) handleToKey.set(entry.handle, key);
            if (entry.legacy) handleToKey.set(entry.legacy, key);
            if (entry.name) {
                const norm = normalizeName(entry.name);
                if (norm && norm.length >= 2) {
                    exactNameSet.add(norm);
                    const compact = norm.replace(/\s+/g, '');
                    if (compact.length >= 4) exactNameSet.add(compact);
                    const trans = getTransliterations(norm);
                    for (let i = 0; i < trans.length; i++) {
                        if (trans[i].length >= 2) exactNameSet.add(trans[i]);
                        const tCompact = trans[i].replace(/[^a-z0-9]/g, '');
                        if (tCompact.length >= 4) exactNameSet.add(tCompact);
                    }
                }
            }
        });
    }

    function saveSubs() {
        GM_setValue('yt_subs_db_v3', Array.from(subMap.values()));
        updateUI();
    }

    function upsertSub(raw) {
        const ucId = (raw.ucId && /^UC[a-zA-Z0-9_-]{22}$/.test(raw.ucId)) ? raw.ucId : '';
        const handle = (raw.handle && raw.handle.startsWith('/@')) ? raw.handle.toLowerCase() : '';
        const legacy = (raw.legacy && (raw.legacy.startsWith('/c/') || raw.legacy.startsWith('/user/'))) ? raw.legacy.toLowerCase() : '';
        const name = (raw.name && typeof raw.name === 'string') ? raw.name.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim() : '';

        if (!ucId && !handle && !legacy) return false;

        let existingKey = (ucId && ucToKey.get(ucId)) || (handle && handleToKey.get(handle)) || (legacy && handleToKey.get(legacy)) || '';

        if (existingKey && subMap.has(existingKey)) {
            const entry = subMap.get(existingKey);
            let changed = false;
            if (ucId && !entry.ucId) {
                entry.ucId = ucId;
                changed = true;
            }
            if (handle && !entry.handle) {
                entry.handle = handle;
                changed = true;
            }
            if (legacy && !entry.legacy) {
                entry.legacy = legacy;
                changed = true;
            }
            if (name && name.length > 1 && (!entry.name || entry.name.startsWith('@'))) {
                entry.name = name;
                changed = true;
            }
            if (changed) {
                const preferredKey = entry.ucId || entry.handle || entry.legacy;
                if (preferredKey !== existingKey) {
                    subMap.delete(existingKey);
                    subMap.set(preferredKey, entry);
                }
                rebuildIndexes();
            }
            return changed;
        }

        const newKey = ucId || handle || legacy;
        subMap.set(newKey, { ucId, handle, legacy, name });
        rebuildIndexes();
        return true;
    }

    function removeSubByParts(parts, name) {
        const key = (parts.ucId && ucToKey.get(parts.ucId)) ||
                    (parts.handle && handleToKey.get(parts.handle)) ||
                    (parts.legacy && handleToKey.get(parts.legacy));
        if (key && subMap.has(key)) {
            subMap.delete(key);
            rebuildIndexes();
            saveSubs();
            return;
        }
        if (name) {
            const norm = normalizeName(name);
            for (const [k, entry] of subMap.entries()) {
                if (entry.name && normalizeName(entry.name) === norm) {
                    subMap.delete(k);
                    rebuildIndexes();
                    saveSubs();
                    return;
                }
            }
        }
    }

    function loadSubs() {
        const v3 = GM_getValue('yt_subs_db_v3', null);
        if (Array.isArray(v3) && v3.length > 0) {
            v3.forEach(item => {
                if (item && typeof item === 'object') upsertSub(item);
            });
            return;
        }
        const legacyList = GM_getValue('yt_subs_list', []);
        if (Array.isArray(legacyList) && legacyList.length > 0) {
            legacyList.forEach(id => {
                if (typeof id === 'string') {
                    upsertSub(parseChannelParts(id));
                }
            });
            if (subMap.size > 0) saveSubs();
        }
    }

    loadSubs();

    function isNameSubscribed(candidate) {
        const norm = normalizeName(candidate);
        if (!norm) return false;
        if (exactNameSet.has(norm)) return true;
        if (norm.startsWith('@') && handleToKey.has('/' + norm)) return true;

        const compact = norm.replace(/\s+/g, '');
        if (compact.length >= 4 && exactNameSet.has(compact)) return true;

        const strippedCollab = norm.replace(/\s+(?:and|и)\s+\d+\s+(?:more|ещё|других).*$/i, '').trim();
        if (strippedCollab !== norm && exactNameSet.has(strippedCollab)) return true;

        const parts = strippedCollab.split(/\s+(?:and|и|&)\s+|\s*,\s*/i);
        if (parts.length > 1) {
            for (let i = 0; i < parts.length; i++) {
                const p = parts[i].trim();
                if (p && exactNameSet.has(p)) return true;
            }
        }
        return false;
    }

    function extractTextFromRuns(obj) {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        if (typeof obj.simpleText === 'string') return obj.simpleText;
        if (Array.isArray(obj.runs)) {
            return obj.runs.map(r => (r && r.text) || '').join('');
        }
        if (typeof obj.content === 'string') return obj.content;
        return '';
    }

    function collectChannelInfoFromObject(root, maxDepth) {
        const info = { ucIds: [], handles: [], legacies: [], names: [] };
        if (!root || typeof root !== 'object') return info;
        const visited = new WeakSet();

        function walk(obj, depth) {
            if (!obj || typeof obj !== 'object' || depth > maxDepth) return;
            if (visited.has(obj)) return;
            visited.add(obj);

            if (Array.isArray(obj)) {
                for (let i = 0; i < obj.length; i++) {
                    walk(obj[i], depth + 1);
                }
                return;
            }

            if (typeof obj.channelId === 'string' && /^UC[a-zA-Z0-9_-]{22}$/.test(obj.channelId)) {
                info.ucIds.push(obj.channelId);
            }
            if (typeof obj.browseId === 'string' && /^UC[a-zA-Z0-9_-]{22}$/.test(obj.browseId)) {
                info.ucIds.push(obj.browseId);
            }
            if (typeof obj.canonicalBaseUrl === 'string') {
                const p = parseChannelParts(obj.canonicalBaseUrl);
                if (p.ucId) info.ucIds.push(p.ucId);
                if (p.handle) info.handles.push(p.handle);
                if (p.legacy) info.legacies.push(p.legacy);
            }
            if (typeof obj.url === 'string' && (obj.url.includes('/@') || obj.url.includes('/channel/') || obj.url.includes('/c/') || obj.url.includes('/user/'))) {
                const p = parseChannelParts(obj.url);
                if (p.ucId) info.ucIds.push(p.ucId);
                if (p.handle) info.handles.push(p.handle);
                if (p.legacy) info.legacies.push(p.legacy);
            }

            const bylineKeys = ['ownerText', 'shortBylineText', 'longBylineText'];
            for (let i = 0; i < bylineKeys.length; i++) {
                const bk = bylineKeys[i];
                if (obj[bk]) {
                    const txt = extractTextFromRuns(obj[bk]);
                    if (txt) info.names.push(txt);
                }
            }

            const keys = Object.keys(obj);
            for (let i = 0; i < keys.length; i++) {
                const k = keys[i];
                if (k === 'parent' || k === 'ownerDocument' || k === 'window' || k === '__dataHost' || k === 'inst') continue;
                const val = obj[k];
                if (val && typeof val === 'object') {
                    walk(val, depth + 1);
                }
            }
        }

        walk(root, 0);
        return info;
    }

    function getVideoId(item) {
        const a = item.querySelector('a[href*="/watch?v="], a[href*="v="], a[href*="/shorts/"]');
        if (!a) return '';
        const href = a.getAttribute('href') || a.href || '';
        let m = href.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
        if (m) return m[1];
        m = href.match(/\/shorts\/([a-zA-Z0-9_-]{11})/);
        return m ? m[1] : '';
    }

    function indexSubscribedVideosFromPayload(root) {
        if (!root || typeof root !== 'object') return;
        const visited = new WeakSet();

        function walk(obj, depth) {
            if (!obj || typeof obj !== 'object' || depth > 12) return;
            if (visited.has(obj)) return;
            visited.add(obj);

            if (Array.isArray(obj)) {
                for (let i = 0; i < obj.length; i++) walk(obj[i], depth + 1);
                return;
            }

            let vid = '';
            if (typeof obj.videoId === 'string' && obj.videoId.length === 11) vid = obj.videoId;
            else if (typeof obj.contentId === 'string' && obj.contentId.length === 11) vid = obj.contentId;
            else if (obj.watchEndpoint && typeof obj.watchEndpoint.videoId === 'string') vid = obj.watchEndpoint.videoId;

            if (vid && vid.length === 11) {
                const cInfo = collectChannelInfoFromObject(obj, 6);
                let matched = false;
                for (let i = 0; i < cInfo.ucIds.length; i++) {
                    if (ucToKey.has(cInfo.ucIds[i])) { matched = true; break; }
                }
                if (!matched) {
                    for (let i = 0; i < cInfo.handles.length; i++) {
                        if (handleToKey.has(cInfo.handles[i])) { matched = true; break; }
                    }
                }
                if (!matched) {
                    for (let i = 0; i < cInfo.legacies.length; i++) {
                        if (handleToKey.has(cInfo.legacies[i])) { matched = true; break; }
                    }
                }
                if (matched) subscribedVideoIds.add(vid);
            }

            const keys = Object.keys(obj);
            for (let i = 0; i < keys.length; i++) {
                const val = obj[keys[i]];
                if (val && typeof val === 'object') walk(val, depth + 1);
            }
        }

        walk(root, 0);
    }

    function scrapeChannelsFromBrowsePayload(root) {
        if (!root || typeof root !== 'object') return 0;
        let added = 0;
        const visited = new WeakSet();

        function walk(obj, depth) {
            if (!obj || typeof obj !== 'object' || depth > 14) return;
            if (visited.has(obj)) return;
            visited.add(obj);

            if (Array.isArray(obj)) {
                for (let i = 0; i < obj.length; i++) walk(obj[i], depth + 1);
                return;
            }

            const renderer = obj.channelRenderer || obj.gridChannelRenderer;
            if (renderer && typeof renderer === 'object') {
                const ucId = renderer.channelId || (renderer.navigationEndpoint && renderer.navigationEndpoint.browseEndpoint && renderer.navigationEndpoint.browseEndpoint.browseId) || '';
                const canonUrl = (renderer.navigationEndpoint && renderer.navigationEndpoint.browseEndpoint && renderer.navigationEndpoint.browseEndpoint.canonicalBaseUrl) || '';
                const parts = parseChannelParts(canonUrl);
                const title = extractTextFromRuns(renderer.title);
                if (upsertSub({
                    ucId: ucId || parts.ucId,
                    handle: parts.handle,
                    legacy: parts.legacy,
                    name: title
                })) {
                    added++;
                }
            }

            const keys = Object.keys(obj);
            for (let i = 0; i < keys.length; i++) {
                const val = obj[keys[i]];
                if (val && typeof val === 'object') walk(val, depth + 1);
            }
        }

        walk(root, 0);
        return added;
    }

    function scanWatchPageData() {
        const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
        if (win && win.ytInitialData) {
            indexSubscribedVideosFromPayload(win.ytInitialData);
        }
    }

    const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    if (win && win.fetch) {
        const origFetch = win.fetch;
        win.fetch = async function(...args) {
            const response = await origFetch.apply(this, args);
            try {
                const url = args[0] ? (typeof args[0] === 'string' ? args[0] : args[0].url) : '';
                if (url && (url.includes('/youtubei/v1/next') || url.includes('/youtubei/v1/player'))) {
                    const clone = response.clone();
                    clone.json().then(data => {
                        indexSubscribedVideosFromPayload(data);
                        scheduleFilter();
                    }).catch(() => {});
                } else if (url && url.includes('/youtubei/v1/browse') && window.location.pathname.startsWith('/feed/channels')) {
                    const clone = response.clone();
                    clone.json().then(data => {
                        if (scrapeChannelsFromBrowsePayload(data) > 0) saveSubs();
                    }).catch(() => {});
                }
            } catch (e) {}
            return response;
        };
    }

    if (typeof XMLHttpRequest !== 'undefined') {
        const origOpen = XMLHttpRequest.prototype.open;
        const origSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.open = function(method, url) {
            this._ytUrl = url;
            return origOpen.apply(this, arguments);
        };
        XMLHttpRequest.prototype.send = function() {
            this.addEventListener('load', () => {
                try {
                    if (!this._ytUrl) return;
                    if (this._ytUrl.includes('/youtubei/v1/next') || this._ytUrl.includes('/youtubei/v1/player')) {
                        const data = JSON.parse(this.responseText);
                        indexSubscribedVideosFromPayload(data);
                        scheduleFilter();
                    } else if (this._ytUrl.includes('/youtubei/v1/browse') && window.location.pathname.startsWith('/feed/channels')) {
                        const data = JSON.parse(this.responseText);
                        if (scrapeChannelsFromBrowsePayload(data) > 0) saveSubs();
                    }
                } catch (e) {}
            });
            return origSend.apply(this, arguments);
        };
    }

    function evaluateItem(item) {
        const vid = getVideoId(item);
        if (vid && subscribedVideoIds.has(vid)) return 'subscribed';

        let hasAnyIdentifier = false;

        const links = item.querySelectorAll('a[href]');
        for (let i = 0; i < links.length; i++) {
            const href = links[i].getAttribute('href') || links[i].href || '';
            if (!href || href.startsWith('/watch') || href.startsWith('/shorts') || href.startsWith('/hashtag')) continue;
            const p = parseChannelParts(href);
            if (p.ucId || p.handle || p.legacy) {
                hasAnyIdentifier = true;
                if (p.ucId && ucToKey.has(p.ucId)) return 'subscribed';
                if (p.handle && handleToKey.has(p.handle)) return 'subscribed';
                if (p.legacy && handleToKey.has(p.legacy)) return 'subscribed';
            }
        }

        const dataTargets = [item.data, item.__data && item.__data.data];
        const vmNodes = item.querySelectorAll('yt-lockup-view-model, yt-lockup-metadata-view-model, yt-content-metadata-view-model, ytd-rich-grid-media, ytd-video-meta-block');
        for (let i = 0; i < vmNodes.length; i++) {
            if (vmNodes[i].data) dataTargets.push(vmNodes[i].data);
            if (vmNodes[i].__data && vmNodes[i].__data.data) dataTargets.push(vmNodes[i].__data.data);
        }

        for (let i = 0; i < dataTargets.length; i++) {
            if (!dataTargets[i]) continue;
            const cInfo = collectChannelInfoFromObject(dataTargets[i], 6);
            if (cInfo.ucIds.length > 0 || cInfo.handles.length > 0 || cInfo.legacies.length > 0 || cInfo.names.length > 0) {
                hasAnyIdentifier = true;
            }
            for (let j = 0; j < cInfo.ucIds.length; j++) {
                if (ucToKey.has(cInfo.ucIds[j])) return 'subscribed';
            }
            for (let j = 0; j < cInfo.handles.length; j++) {
                if (handleToKey.has(cInfo.handles[j])) return 'subscribed';
            }
            for (let j = 0; j < cInfo.legacies.length; j++) {
                if (handleToKey.has(cInfo.legacies[j])) return 'subscribed';
            }
            for (let j = 0; j < cInfo.names.length; j++) {
                if (isNameSubscribed(cInfo.names[j])) return 'subscribed';
            }
        }

        const nameSelectors = [
            'ytd-channel-name #text',
            '#channel-name #text',
            '#byline',
            '.ytp-videowall-still-info-author',
            'yt-content-metadata-view-model [class*="metadata-row"]:first-of-type span',
            'yt-content-metadata-view-model .yt-content-metadata-view-model__metadata-row:first-child span'
        ];
        const nameEls = item.querySelectorAll(nameSelectors.join(', '));
        for (let i = 0; i < nameEls.length; i++) {
            const txt = (nameEls[i].textContent || '').trim();
            if (txt) {
                hasAnyIdentifier = true;
                if (isNameSubscribed(txt)) return 'subscribed';
            }
        }

        const avatar = item.querySelector('.yt-lockup-metadata-view-model__avatar [aria-label], yt-avatar-shape [aria-label], [aria-label*="channel" i], [aria-label*="канал" i]');
        if (avatar) {
            const label = avatar.getAttribute('aria-label') || '';
            const cleaned = label
                .replace(/^Go to channel\s+/i, '')
                .replace(/\s+channel$/i, '')
                .replace(/^Tap to watch live,\s+/i, '')
                .replace(/^Перейти на канал\s+/i, '')
                .replace(/\s+канал$/i, '')
                .trim();
            if (cleaned) {
                hasAnyIdentifier = true;
                if (isNameSubscribed(cleaned)) return 'subscribed';
            }
        }

        return hasAnyIdentifier ? 'unsubscribed' : 'pending';
    }

    function scrapeSubscriptions() {
        let changed = false;

        if (window.location.pathname.startsWith('/feed/channels')) {
            const activeBrowse = document.querySelector('ytd-browse[page-subtype="channels"]:not([hidden])') || document;
            const channelNodes = activeBrowse.querySelectorAll('ytd-channel-renderer, ytd-grid-channel-renderer');

            channelNodes.forEach(node => {
                let ucId = '';
                let handle = '';
                let legacy = '';
                let name = '';

                const link = node.querySelector('a#main-link, a[href*="/@"], a[href*="/channel/"], a[href*="/c/"], a[href*="/user/"]');
                if (link) {
                    const p = parseChannelParts(link.getAttribute('href') || link.href || '');
                    ucId = p.ucId;
                    handle = p.handle;
                    legacy = p.legacy;
                }

                const titleEl = node.querySelector('#channel-title, ytd-channel-name #text, #text.ytd-channel-name');
                if (titleEl && titleEl.textContent) {
                    name = titleEl.textContent.trim();
                }

                const nodeData = node.data || (node.__data && node.__data.data);
                if (nodeData && typeof nodeData === 'object') {
                    if (nodeData.channelId && /^UC[a-zA-Z0-9_-]{22}$/.test(nodeData.channelId)) {
                        ucId = nodeData.channelId;
                    }
                    if (nodeData.navigationEndpoint && nodeData.navigationEndpoint.browseEndpoint) {
                        const be = nodeData.navigationEndpoint.browseEndpoint;
                        if (be.browseId && /^UC[a-zA-Z0-9_-]{22}$/.test(be.browseId)) ucId = be.browseId;
                        if (be.canonicalBaseUrl) {
                            const bp = parseChannelParts(be.canonicalBaseUrl);
                            if (bp.handle) handle = bp.handle;
                            if (bp.legacy) legacy = bp.legacy;
                        }
                    }
                    const dTitle = extractTextFromRuns(nodeData.title);
                    if (dTitle) name = dTitle;
                }

                if (upsertSub({ ucId, handle, legacy, name })) {
                    changed = true;
                }
            });

            if (channelNodes.length === 0) {
                const winObj = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
                if (winObj && winObj.ytInitialData) {
                    if (scrapeChannelsFromBrowsePayload(winObj.ytInitialData) > 0) changed = true;
                }
            }
        }

        const guideSections = document.querySelectorAll('ytd-guide-section-renderer');
        guideSections.forEach(sec => {
            const hasChannelsHeader = sec.querySelector('a#endpoint[href="/feed/channels"], ytd-guide-collapsible-entry-renderer');
            if (!hasChannelsHeader) return;
            sec.querySelectorAll('ytd-guide-entry-renderer a#endpoint').forEach(a => {
                const href = a.getAttribute('href') || a.href || '';
                if (!href || href === '/feed/channels') return;
                const p = parseChannelParts(href);
                if (p.ucId || p.handle || p.legacy) {
                    const title = a.getAttribute('title') || (a.querySelector('.title') && a.querySelector('.title').textContent) || '';
                    if (upsertSub({ ucId: p.ucId, handle: p.handle, legacy: p.legacy, name: title })) {
                        changed = true;
                    }
                }
            });
        });

        const path = window.location.pathname;
        if (path === '/watch') {
            const ownerContainer = document.querySelector('ytd-watch-metadata #owner, ytd-video-owner-renderer');
            if (ownerContainer) {
                const ownerLink = ownerContainer.querySelector('#channel-name a, a[href*="/@"], a[href*="/channel/"]');
                const subBtn = ownerContainer.querySelector('ytd-subscribe-button-renderer, yt-subscribe-button-view-model');
                if (ownerLink && subBtn) {
                    const btnText = (subBtn.textContent || '').trim();
                    const isSubbed = subBtn.hasAttribute('subscribed') ||
                                     /^(?:Subscribed|Вы подписаны|Отписаться)$/i.test(btnText) ||
                                     btnText.includes('Subscribed') ||
                                     btnText.includes('Вы подписаны');
                    const isUnsubbed = !subBtn.hasAttribute('subscribed') &&
                                       /^(?:Subscribe|Подписаться)$/i.test(btnText);
                    const p = parseChannelParts(ownerLink.getAttribute('href') || ownerLink.href || '');
                    const ownerName = (ownerLink.textContent || '').trim();
                    if (isSubbed && (p.ucId || p.handle || p.legacy)) {
                        if (upsertSub({ ucId: p.ucId, handle: p.handle, legacy: p.legacy, name: ownerName })) {
                            changed = true;
                        }
                    } else if (isUnsubbed && (p.ucId || p.handle || p.legacy)) {
                        removeSubByParts(p, ownerName);
                    }
                }
            }
        }

        if (changed) saveSubs();
    }

    function autoScrollSync() {
        if (syncing) return;
        syncing = true;
        updateUI();

        window.scrollTo(0, 0);

        let stableChecks = 0;
        let prevHeight = 0;
        let ticks = 0;

        const loop = setInterval(() => {
            ticks++;
            scrapeSubscriptions();

            const activeBrowse = document.querySelector('ytd-browse[page-subtype="channels"]:not([hidden])');
            const renderedCount = activeBrowse ? activeBrowse.querySelectorAll('ytd-channel-renderer, ytd-grid-channel-renderer').length : 0;

            if (renderedCount === 0 && ticks < 16) {
                return;
            }

            const scrollEl = document.scrollingElement || document.documentElement || document.body;
            const h = scrollEl ? scrollEl.scrollHeight : 0;
            const currentScroll = window.scrollY || window.pageYOffset || 0;

            window.scrollBy(0, Math.max(window.innerHeight * 1.8, 900));

            if (currentScroll + window.innerHeight >= h - 180) {
                window.scrollTo(0, h);
                const continuation = activeBrowse ? activeBrowse.querySelector('ytd-continuation-item-renderer') : document.querySelector('ytd-continuation-item-renderer');
                const spinner = activeBrowse ? activeBrowse.querySelector('tp-yt-paper-spinner[active], .yt-spinner') : null;

                if (h === prevHeight && !continuation && !spinner) {
                    stableChecks++;
                } else {
                    stableChecks = 0;
                    prevHeight = h;
                }

                if (stableChecks >= 4 || ticks >= 150) {
                    clearInterval(loop);
                    window.scrollTo(0, 0);
                    setTimeout(() => {
                        scrapeSubscriptions();
                        saveSubs();
                        GM_setValue('yt_auto_sync', false);
                        const returnUrl = GM_getValue('yt_sync_return_url', 'https://www.youtube.com/');
                        GM_setValue('yt_sync_return_url', 'https://www.youtube.com/');
                        syncing = false;
                        updateUI();
                        window.location.href = returnUrl || 'https://www.youtube.com/';
                    }, 400);
                }
            } else {
                prevHeight = h;
            }
        }, 550);
    }

    function shouldFilterCurrentPage() {
        const path = window.location.pathname;
        if (path === '/' || path === '') return true;
        if (path === '/watch') return true;
        if (path === '/gaming' || path === '/podcasts' || path === '/feed/explore' || path === '/feed/trending') return true;
        const m = path.match(/^\/channel\/(UC[a-zA-Z0-9_-]{22})/);
        if (m && SYSTEM_HUB_IDS.has(m[1])) return true;
        return false;
    }

    function getActiveBrowseRoot() {
        const active = document.querySelector('ytd-page-manager > ytd-browse:not([hidden])');
        return active || document;
    }

    function resetAllHiddenElements() {
        document.querySelectorAll('[data-yt-subs-filtered]').forEach(el => {
            el.style.display = '';
            el.removeAttribute('data-yt-subs-filtered');
        });
        const notice = document.getElementById('yt-subs-empty-sidebar');
        if (notice) notice.style.display = 'none';
    }

    function setItemVisibility(item, hide) {
        if (hide) {
            if (item.style.display !== 'none') item.style.display = 'none';
            item.setAttribute('data-yt-subs-filtered', '1');
        } else {
            if (item.style.display === 'none' && item.hasAttribute('data-yt-subs-filtered')) {
                item.style.display = '';
            }
            item.removeAttribute('data-yt-subs-filtered');
        }
    }

    function applyFilter() {
        if (!subsOnly || !shouldFilterCurrentPage()) {
            resetAllHiddenElements();
            return;
        }

        const path = window.location.pathname;

        if (path === '/watch') {
            scanWatchPageData();

            const relatedContainer = document.querySelector(
                '#secondary #related #items, ' +
                '#related #items, ' +
                'ytd-watch-next-secondary-results-renderer #items, ' +
                '#secondary #items, ' +
                '#related'
            );

            const watchItems = document.querySelectorAll(
                '#secondary ytd-compact-video-renderer, #related ytd-compact-video-renderer, ' +
                '#secondary ytd-compact-playlist-renderer, #related ytd-compact-playlist-renderer, ' +
                '#secondary ytd-compact-radio-renderer, #related ytd-compact-radio-renderer, ' +
                '#secondary ytd-compact-movie-renderer, #related ytd-compact-movie-renderer, ' +
                '#secondary ytd-shelf-renderer, #related ytd-shelf-renderer, ' +
                '#secondary ytd-reel-shelf-renderer, #related ytd-reel-shelf-renderer, ' +
                '#secondary ytd-rich-item-renderer, #related ytd-rich-item-renderer, ' +
                '#secondary yt-lockup-view-model:not(ytd-compact-video-renderer yt-lockup-view-model):not(ytd-rich-item-renderer yt-lockup-view-model), ' +
                '#related yt-lockup-view-model:not(ytd-compact-video-renderer yt-lockup-view-model):not(ytd-rich-item-renderer yt-lockup-view-model)'
            );

            let visibleSubsCount = 0;

            watchItems.forEach(item => {
                const tag = item.tagName.toLowerCase();
                if (tag === 'ytd-shelf-renderer' || tag === 'ytd-reel-shelf-renderer') {
                    setItemVisibility(item, true);
                    return;
                }
                const status = evaluateItem(item);
                if (status === 'subscribed') {
                    setItemVisibility(item, false);
                    visibleSubsCount++;
                } else if (status === 'unsubscribed') {
                    setItemVisibility(item, true);
                } else {
                    setItemVisibility(item, false);
                }
            });

            document.querySelectorAll('.ytp-videowall-still').forEach(still => {
                const status = evaluateItem(still);
                setItemVisibility(still, status === 'unsubscribed');
            });

            const autonav = document.querySelector('.ytp-autonav-endscreen-upnext-container');
            if (autonav) {
                const status = evaluateItem(autonav);
                setItemVisibility(autonav, status === 'unsubscribed');
            }

            if (window.location.search.includes('list=RD')) {
                document.querySelectorAll('ytd-playlist-panel-renderer ytd-playlist-panel-video-renderer').forEach(pItem => {
                    const status = evaluateItem(pItem);
                    setItemVisibility(pItem, status === 'unsubscribed');
                });
            }

            if (watchItems.length !== lastSidebarItemCount) {
                lastSidebarItemCount = watchItems.length;
                if (visibleSubsCount === 0) {
                    sidebarContinuationAttempts++;
                } else {
                    sidebarContinuationAttempts = 0;
                }
            }

            const continuation = document.querySelector(
                '#secondary ytd-continuation-item-renderer, ' +
                '#related ytd-continuation-item-renderer, ' +
                'ytd-watch-next-secondary-results-renderer ytd-continuation-item-renderer'
            );

            if (continuation) {
                if (visibleSubsCount > 0) {
                    if (continuation.style.display !== '') continuation.style.display = '';
                } else if (watchItems.length > 0 && sidebarContinuationAttempts >= 3) {
                    if (continuation.style.display !== 'none') continuation.style.display = 'none';
                }
            }

            let notice = document.getElementById('yt-subs-empty-sidebar');
            if (visibleSubsCount === 0 && watchItems.length > 0 && sidebarContinuationAttempts >= 3) {
                if (!notice && relatedContainer) {
                    notice = document.createElement('div');
                    notice.id = 'yt-subs-empty-sidebar';
                    notice.style.cssText = 'padding: 16px; text-align: center; color: var(--yt-spec-text-secondary, #aaa); font-size: 13px; font-family: Roboto, Arial, sans-serif;';
                    notice.innerHTML = '<p style="margin-bottom: 8px;">No subscribed channels in recent recommendations.</p><button id="yt-subs-load-more-btn" style="padding: 6px 14px; border-radius: 18px; border: 1px solid #555; background: transparent; color: var(--yt-spec-text-primary, #fff); cursor: pointer; font-size: 12px;">Load More</button>';
                    relatedContainer.appendChild(notice);
                    const btn = notice.querySelector('#yt-subs-load-more-btn');
                    if (btn) {
                        btn.onclick = () => {
                            sidebarContinuationAttempts = 0;
                            if (continuation) continuation.style.display = '';
                            notice.style.display = 'none';
                        };
                    }
                }
                if (notice) notice.style.display = '';
            } else if (notice) {
                notice.style.display = 'none';
            }
            return;
        }

        const browseRoot = getActiveBrowseRoot();
        const feedItems = browseRoot.querySelectorAll(
            'ytd-rich-item-renderer, ytd-rich-section-renderer, ' +
            'ytd-grid-video-renderer, ytd-video-renderer, ytd-reel-shelf-renderer, ' +
            'yt-lockup-view-model:not(ytd-rich-item-renderer yt-lockup-view-model):not(ytd-grid-video-renderer yt-lockup-view-model):not(ytd-video-renderer yt-lockup-view-model), ' +
            'ytm-rich-item-renderer, ytm-video-with-context-renderer'
        );

        let visibleFeedCount = 0;

        feedItems.forEach(item => {
            const tag = item.tagName.toLowerCase();
            if (tag === 'ytd-rich-section-renderer' || tag === 'ytd-reel-shelf-renderer') {
                setItemVisibility(item, true);
                return;
            }
            const status = evaluateItem(item);
            if (status === 'subscribed') {
                setItemVisibility(item, false);
                visibleFeedCount++;
            } else if (status === 'unsubscribed') {
                setItemVisibility(item, true);
            } else {
                setItemVisibility(item, false);
            }
        });

        if (feedItems.length > 0 && visibleFeedCount < 6 && autoFillAttempts < 5 && subMap.size > 0) {
            const now = Date.now();
            const cont = browseRoot.querySelector('ytd-continuation-item-renderer');
            const scrollEl = document.scrollingElement || document.documentElement;
            if (cont && scrollEl && scrollEl.scrollHeight <= window.innerHeight + 120 && now - lastAutoFillTime > 1200) {
                lastAutoFillTime = now;
                autoFillAttempts++;
                cont.scrollIntoView({ behavior: 'auto', block: 'end' });
                setTimeout(() => window.scrollTo(0, 0), 150);
            }
        }
    }

    function scheduleFilter() {
        if (filterTimeout) return;
        filterTimeout = setTimeout(() => {
            filterTimeout = null;
            applyFilter();
        }, 80);
    }

    function createButtons() {
        if (document.getElementById('yt-subs-toggle-container')) return;

        const mastheadEnd = document.querySelector('#end.ytd-masthead') ||
                            document.querySelector('ytd-masthead #end') ||
                            document.querySelector('#masthead #end') ||
                            document.querySelector('#end');
        if (!mastheadEnd) return;

        const container = document.createElement('div');
        container.id = 'yt-subs-toggle-container';
        container.style.cssText = 'display: flex; align-items: center; gap: 8px; margin-right: 12px;';

        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'yt-subs-toggle-btn';
        toggleBtn.style.cssText = 'padding: 6px 12px; border-radius: 18px; border: none; cursor: pointer; font-size: 13px; font-weight: 500; font-family: Roboto, Arial, sans-serif; transition: background 0.2s, color 0.2s; white-space: nowrap;';

        toggleBtn.onclick = () => {
            subsOnly = !subsOnly;
            GM_setValue('yt_subs_only_mode', subsOnly);
            autoFillAttempts = 0;
            scrapeSubscriptions();
            updateUI();
            applyFilter();
        };

        const syncBtn = document.createElement('button');
        syncBtn.id = 'yt-subs-sync-btn';
        syncBtn.style.cssText = 'padding: 6px 10px; border-radius: 18px; border: 1px solid #555; background: transparent; color: var(--yt-spec-text-primary, #fff); cursor: pointer; font-size: 12px; font-family: Roboto, Arial, sans-serif; white-space: nowrap;';

        syncBtn.onclick = () => {
            if (!window.location.pathname.startsWith('/feed/channels')) {
                GM_setValue('yt_sync_return_url', window.location.href);
            }
            subMap.clear();
            rebuildIndexes();
            subscribedVideoIds.clear();
            saveSubs();
            GM_setValue('yt_auto_sync', true);
            if (window.location.pathname.startsWith('/feed/channels')) {
                autoScrollSync();
            } else {
                window.location.href = 'https://www.youtube.com/feed/channels';
            }
        };

        container.appendChild(toggleBtn);
        container.appendChild(syncBtn);
        mastheadEnd.prepend(container);
        updateUI();
    }

    function updateUI() {
        const toggleBtn = document.getElementById('yt-subs-toggle-btn');
        if (!toggleBtn) return;

        const count = subMap.size;
        if (subsOnly) {
            toggleBtn.innerText = 'Subs: ON (' + count + ')';
            toggleBtn.style.backgroundColor = '#2ba640';
            toggleBtn.style.color = '#ffffff';
        } else {
            toggleBtn.innerText = 'Subs: OFF (' + count + ')';
            toggleBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            toggleBtn.style.color = 'var(--yt-spec-text-primary, #fff)';
        }

        const syncBtn = document.getElementById('yt-subs-sync-btn');
        if (syncBtn) {
            syncBtn.innerText = syncing || GM_getValue('yt_auto_sync', false) ? 'Syncing (' + count + ')...' : '↻ Sync Subs';
        }
    }

    const observer = new MutationObserver(() => {
        createButtons();
        if (window.location.pathname.startsWith('/feed/channels')) {
            scrapeSubscriptions();
            if (GM_getValue('yt_auto_sync', false) && !syncing) {
                autoScrollSync();
            }
        }
        scheduleFilter();
    });

    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
        createButtons();
    } else {
        window.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, subtree: true });
            createButtons();
        });
    }

    document.addEventListener('click', (e) => {
        if (e.target && e.target.closest('yt-chip-cloud-chip-renderer, ytd-feed-filter-chip-bar-renderer')) {
            autoFillAttempts = 0;
            sidebarContinuationAttempts = 0;
            setTimeout(applyFilter, 200);
        }
    }, true);

    window.addEventListener('yt-navigate-finish', () => {
        sidebarContinuationAttempts = 0;
        lastSidebarItemCount = 0;
        autoFillAttempts = 0;
        subscribedVideoIds.clear();
        scanWatchPageData();
        const notice = document.getElementById('yt-subs-empty-sidebar');
        if (notice) notice.style.display = 'none';
        createButtons();
        if (window.location.pathname.startsWith('/feed/channels')) {
            scrapeSubscriptions();
            if (GM_getValue('yt_auto_sync', false) && !syncing) {
                autoScrollSync();
            }
        }
        applyFilter();
    });

    window.addEventListener('scroll', () => {
        if (sidebarContinuationAttempts >= 3) {
            sidebarContinuationAttempts = 0;
            const c = document.querySelector(
                '#secondary ytd-continuation-item-renderer, ' +
                '#related ytd-continuation-item-renderer, ' +
                'ytd-watch-next-secondary-results-renderer ytd-continuation-item-renderer'
            );
            if (c && c.style.display === 'none') {
                c.style.display = '';
            }
        }
    }, { passive: true });

    setInterval(() => {
        createButtons();
        if (window.location.pathname.startsWith('/feed/channels')) {
            scrapeSubscriptions();
            if (GM_getValue('yt_auto_sync', false) && !syncing) {
                autoScrollSync();
            }
        }
        applyFilter();
    }, 900);
})();
    }

    async function runLiveChatHide() {
// ==UserScript==
// @name         efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube canlı yayınlarında sohbet kutusunu varsayılan olarak kapalı başlatır ve sayfa geçişlerinde mevcut durumu korur.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Canl%C4%B1%20Sohbeti%20Varsay%C4%B1lan%20Olarak%20Gizle.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @exclude      https://www.youtube.com/embed/*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Canl%C4%B1%20Sohbeti%20Varsay%C4%B1lan%20Olarak%20Gizle.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Canl%C4%B1%20Sohbeti%20Varsay%C4%B1lan%20Olarak%20Gizle.js
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    const DEBUG = false;

    const logContext = '[YouTube - Hide Live Chat]';

    var debug;
    if (DEBUG) {
        debug = function(...args) {
            console.debug(logContext, ...args);
        }
    } else {
        debug = function(...args) {}
    }

    function log(...args) {
        console.log(logContext, ...args);
    }

    function warn(...args) {
        console.warn(logContext, ...args);
    }

    function error(...args) {
        console.error(logContext, ...args);
    }

    // Note: Following all relies on YT internals.

    function updateChatData(data, collapsed) {
        if (DEBUG) {
            debug('data (before)', window.structuredClone(data));
        }
        const liveChatRenderer = data.liveChatRenderer;
        if (liveChatRenderer) { // if no live chat despite #chat existing, e.g. "Live chat replay is not available for this video."
            const expandedByDefault = liveChatRenderer.initialDisplayState === 'LIVE_CHAT_DISPLAY_STATE_EXPANDED';
            if (expandedByDefault && collapsed) {
                if (collapsed) {
                    log('hiding live chat');
                }
                debug('data.liveChatRenderer.initialDisplayState:', liveChatRenderer.initialDisplayState,
                      '=>', 'LIVE_CHAT_DISPLAY_STATE_COLLAPSED');
                liveChatRenderer.initialDisplayState = 'LIVE_CHAT_DISPLAY_STATE_COLLAPSED';
            }
            const toggleButtonRenderer = liveChatRenderer.showHideButton?.toggleButtonRenderer;
            if (toggleButtonRenderer) {
                if (expandedByDefault) {
                    debug('data.liveChatRenderer.showHideButton.toggleButtonRenderer.defaultText/toggledText swapped');
                    [toggleButtonRenderer.defaultText, toggleButtonRenderer.toggledText] =
                        [toggleButtonRenderer.toggledText, toggleButtonRenderer.defaultText];
                }
                const isToggled = !collapsed;
                if (DEBUG && toggleButtonRenderer.isToggled !== isToggled) {
                    debug('data.liveChatRenderer.showHideButton.toggleButtonRenderer.isToggled', toggleButtonRenderer.isToggled,
                          '=>', isToggled);
                }
                toggleButtonRenderer.isToggled = isToggled;
            }
            if (DEBUG) {
                debug('data (updated)', window.structuredClone(data));
            }
            return expandedByDefault;
        } else {
            return false;
        }
    }

    // Navigating to YouTube watch page can happen via AJAX rather than new page load.
    // We can monitor this with YT's custom yt-page-data-fetched event,
    // which conveniently also fires even for new/refreshed pages.
    // yt-navigate-finish would also work (evt.detail.detail) but yt-page-data-fetched fires earlier.
    document.addEventListener('yt-page-data-fetched', evt => {
        debug('Navigated to', evt.detail.pageData.url);
        debug(evt);
        const conversationBar = evt.detail.pageData.response?.contents?.twoColumnWatchNextResults?.conversationBar;
        debug('yt-page-data-fetched pageData.response contents.twoColumnWatchNextResults.conversationBar (corresponds to #chat.data)',
              conversationBar);
        // If response doesn't include conversationBar, there won't be a #chat element at all.
        if (conversationBar) {
            // If #chat element isn't created yet, default collapsed to true.
            // Else keep current collapsed status between pages.
            // TODO: sometimes for new pages when chat doesn't exist yet, this apparently happens too late?
            // (chat already initialized with old data) and chat thus remains open?
            // Detect & fix this - use chat.parentComponent (ytd-watch-flexy)'s updatePageData_ or ytd-app's onYtPageDataFetched?
            const chat = document.getElementById('chat');
            let collapsed;
            if (chat) {
                collapsed = chat.collapsed;
                log('existing #chat', chat, 'collapsed:', collapsed);
            } else {
                log('no existing #chat, defaulting collapsed: true');
                collapsed = true;
            }
            updateChatData(conversationBar, collapsed);
        }
    });
})();
    }

    async function runSpeedControl() {
// ==UserScript==
// @name         efem360 YouTube Hız Kontrol Paneli
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube oynatıcı kontrol çubuğuna 0.5x adımlarla 5.0x hıza kadar video oynatma hızı ayarlama düğmeleri ekler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const SPEEDS = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0];
    const DEFAULT_IDX = 1;
    const CTRL_ID = 'yt-spd-ctrl';

    let idx = DEFAULT_IDX;
    const watchedVideos = new WeakSet();

    function video() {
        return document.querySelector('video');
    }

    function applySpeed(newIdx) {
        idx = Math.max(0, Math.min(SPEEDS.length - 1, newIdx));
        const v = video();
        if (v) v.playbackRate = SPEEDS[idx];
        updateDisplay();
    }

    function updateDisplay() {
        const el = document.querySelector(`#${CTRL_ID} .spd-val`);
        if (el) el.textContent = SPEEDS[idx].toFixed(1) + 'x';
    }

    function onRateChange(e) {
        const v = e.currentTarget;
        if (idx === DEFAULT_IDX || v.playbackRate !== 1.0) return;
        setTimeout(() => {
            if (v.playbackRate === 1.0 && idx !== DEFAULT_IDX)
                v.playbackRate = SPEEDS[idx];
        }, 200);
    }

    function watchRate(v) {
        if (!v || watchedVideos.has(v)) return;
        watchedVideos.add(v);
        v.addEventListener('ratechange', onRateChange);
    }

    function buildControls() {
        const wrap = document.createElement('div');
        wrap.id = CTRL_ID;
        wrap.style.cssText = [
            'display:inline-flex',
            'align-items:center',
            'gap:3px',
            'margin:0 6px',
            'height:100%',
            'vertical-align:middle',
        ].join(';');

        const btn = (label, title, onClick) => {
            const b = document.createElement('button');
            b.textContent = label;
            b.title = title;
            b.style.cssText = [
                'background:rgba(255,255,255,.12)',
                'border:none',
                'border-radius:3px',
                'color:#fff',
                'cursor:pointer',
                'font-size:15px',
                'font-weight:700',
                'line-height:1',
                'padding:2px 7px',
                'transition:background .15s',
            ].join(';');
            b.onmouseenter = () => b.style.background = 'rgba(255,255,255,.25)';
            b.onmouseleave = () => b.style.background = 'rgba(255,255,255,.12)';
            b.addEventListener('click', e => { e.stopPropagation(); onClick(); });
            return b;
        };

        const display = document.createElement('span');
        display.className = 'spd-val';
        display.title = 'Click to reset to 1.0x';
        display.style.cssText = [
            'color:#fff',
            'cursor:pointer',
            'font-size:13px',
            'font-weight:700',
            'min-width:40px',
            'text-align:center',
            'user-select:none',
        ].join(';');
        display.addEventListener('click', e => { e.stopPropagation(); applySpeed(DEFAULT_IDX); });

        wrap.appendChild(btn('−', 'Speed -0.5x', () => applySpeed(idx - 1)));
        wrap.appendChild(display);
        wrap.appendChild(btn('+', 'Speed +0.5x', () => applySpeed(idx + 1)));

        return wrap;
    }

    function inject() {
        if (document.getElementById(CTRL_ID)) return;

        const rightControls = document.querySelector('.ytp-right-controls');
        if (!rightControls) return;

        rightControls.prepend(buildControls());
        updateDisplay();
        watchRate(video());
    }

    document.addEventListener('yt-navigate-finish', () => {
        const old = document.getElementById(CTRL_ID);
        if (old) old.remove();
        setTimeout(inject, 800);
    });

    const obs = new MutationObserver(() => {
        if (!document.getElementById(CTRL_ID) && document.querySelector('.ytp-right-controls'))
            inject();
    });
    obs.observe(document.body, { childList: true, subtree: true });

    setTimeout(inject, 1000);

})();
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
            <span>⚡ v2.3.0</span>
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
        footer.innerHTML = 'Ctrl+Alt+Y ile aç/kapat • Sürüklenebilir • v2.3.0';
        mainPanel.appendChild(footer);

        document.body.appendChild(mainPanel);

        mainPanel.querySelector('#hub-close').onclick = () => { mainPanel.remove(); mainPanel = null; };

        makeDraggable(mainPanel, header);
    }

    function showModuleInfo(key) {
        let mod = MODULES[key];
        let descriptions = {
            subscriberHighlight: 'Abone olduğunuz kanalların YouTube sayfalarındaki bağlantılarını ve kanal kimliklerini vurgular.',
            subscriptionFilter: 'Ana sayfa, öneriler ve izleme sayfasındaki içerikleri abonelik durumunuza göre filtreler.',
            liveChatHide: 'Canlı yayın sohbetini varsayılan olarak kapalı başlatır ve sayfa geçişlerinde durumu korur.',
            speedControl: 'Oynatıcıya 0.5x adımlarla 5.0x hız kontrolü ekler.',
            membersOnlyHide: 'Katıl üyelerine özel içerik etiketli video kartlarını gizler.',
            compactView: 'İzleme sayfasındaki öneri küçük resimlerini ve başlıklarını kompakt hale getirir.',
            musicControl: 'YouTube Music için yüzen kontrol paneli, tema, ekolayzır, tekrar ve önbellek özellikleri sunar.',
            autoplayOff: 'Oynatma listesi, kanal tanıtımı, önizleme ve Shorts otomatik oynatmasını devre dışı bırakır.',
            autoSummarize: 'YouTube Soru panelini kullanarak video özeti istemini otomatik yürütür; kısayol ve panel kontrolleri sunar.',
            aiFilter: 'Videoları ve Shorts içeriklerini Yapay Zekâ etiketi durumuna göre gizler, soluklaştırır veya filtreler.',
            commenterNames: 'YouTube, Music, Studio ve canlı sohbetlerde @kullanıcı adı yerine kanal adını gösterir.',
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

    const earlyModules = new Set(['liveChatHide', 'musicControl', 'aiFilter']);
    for (let key in moduleStates) {
        if (moduleStates[key] && MODULES[key].external && earlyModules.has(key)) startModule(key);
    }
    const startDeferredModules = () => {
        for (let key in moduleStates) {
            if (moduleStates[key] && !moduleInstances[key]) startModule(key);
        }
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startDeferredModules, { once: true });
    } else {
        startDeferredModules();
    }

    GM_registerMenuCommand('🎬 Giriş Panelini Aç/Kapat', () => createMainPanel());
    GM_registerMenuCommand('⚡ Tüm Modülleri Kapat', () => {
        for (let key in MODULES) {
            if (moduleStates[key]) {
                saveModuleState(key, false);
                if (!MODULES[key].external) stopModule(key);
            }
        }
        showNotification('Tüm modüller kapatıldı; sayfa yenileniyor.', 'info');
        setTimeout(() => location.reload(), 350);
    });

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.altKey && e.key === 'y') {
            e.preventDefault();
            createMainPanel();
        }
    });

    console.log('✅ YouTube Master Control Hub v2.3.0 - Giriş yüklendi. Ctrl+Alt+Y ile açın.');
})();