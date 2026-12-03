// ==UserScript==
// @name         YouTube Kontrol Merkezi • Master Hub
// @namespace    https://github.com/efem360
// @version      2.3.4
// @description  YouTube özelliklerini 19 modüllü merkezi panelden yönetin; yerleşik araçlar ve entegre özellik betikleri.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Master-Hub.user.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Master-Hub.user.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Master-Hub.user.js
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
    const VERSION = '2.3.4';
    let mainPanelDragCleanup = null;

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
        rainbowTheme: {
            name: 'Gökkuşağı Teması ve Animasyonlar',
            icon: '🌈',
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

    // Host restrictions mirror the original bundled userscript @match metadata.
    const BUNDLED_MODULE_HOSTS = {
        premiumIcon: ['www.youtube.com'],
        rainbowTheme: ['www.youtube.com'],
        subscriberHighlight: ['www.youtube.com'],
        subscriptionFilter: ['www.youtube.com', 'm.youtube.com'],
        liveChatHide: ['www.youtube.com'],
        speedControl: ['www.youtube.com'],
        membersOnlyHide: ['www.youtube.com', 'm.youtube.com'],
        compactView: ['www.youtube.com'],
        musicControl: ['music.youtube.com'],
        autoplayOff: ['www.youtube.com'],
        autoSummarize: ['www.youtube.com', 'm.youtube.com'],
        aiFilter: ['www.youtube.com', 'm.youtube.com'],
        commenterNames: ['www.youtube.com', 'music.youtube.com', 'studio.youtube.com']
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
        const notificationRoot = document.body || document.documentElement;
        if (!notificationRoot) { console.warn('[Master Hub] Bildirim kökü henüz hazır değil:', msg); return; }
        notificationRoot.appendChild(n);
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
            const instance = moduleInstances[key];
            if (!enabled && instance && typeof instance.cleanup === 'function') {
                stopModule(key);
                showNotification(MODULES[key].name + ' pasif edildi; kaynakları temizlendi.', 'info');
                return;
            }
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
        const host = location.hostname;
        const allowedHosts = BUNDLED_MODULE_HOSTS[key];
        if (allowedHosts && !allowedHosts.includes(host)) return;
        if (host === 'studio.youtube.com' && key !== 'commenterNames') return;
        if (host === 'music.youtube.com' && key !== 'musicControl' && key !== 'commenterNames') return;
        if (!['www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'studio.youtube.com'].includes(host)) return;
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
        const instance = moduleInstances[key];
        if (instance) {
            try {
                if (typeof instance.cleanup === 'function') instance.cleanup();
            } catch (error) {
                console.error('[Master Hub] Modül temizlenirken hata:', key, error);
                showNotification(MODULES[key].name + ' temizlenirken hata oluştu; konsolu kontrol edin.', 'error');
            } finally {
                delete moduleInstances[key];
            }
        }
        if (styleElements[key]) {
            try { styleElements[key].remove(); }
            catch (error) { console.error('[Master Hub] Stil kaldırılırken hata:', key, error); }
            finally { delete styleElements[key]; }
        }
    }

    // ==================== BUNDLED MODULE RUNNER ====================
    const BUNDLED_MODULE_RUNNERS = {
        premiumIcon: runPremiumLogo, rainbowTheme: runRainbowTheme, subscriberHighlight: runSubscriberHighlight,
        subscriptionFilter: runSubscriptionFilter, liveChatHide: runLiveChatHide,
        speedControl: runSpeedControl, membersOnlyHide: runMembersOnlyHide,
        compactView: runCompactView, musicControl: runMusicControl,
        autoplayOff: runAutoplayOff, autoSummarize: runAutoSummarize,
        aiFilter: runAiFilter, commenterNames: runCommenterNames
    };
    function startBundledModule(key) {
        if (moduleInstances[key]) return;
        const runner = BUNDLED_MODULE_RUNNERS[key];
        if (typeof runner !== 'function') {
            console.error('[Master Hub] Onaysız modül anahtarı:', key);
            return;
        }
        const instance = { external: true, status: 'starting', cleanup: null };
        moduleInstances[key] = instance;
        Promise.resolve()
            .then(() => runner())
            .then(cleanup => {
                if (moduleInstances[key] !== instance) {
                    if (typeof cleanup === 'function') cleanup();
                    return;
                }
                instance.status = 'running';
                if (typeof cleanup === 'function') instance.cleanup = cleanup;
            })
            .catch(error => {
                if (moduleInstances[key] !== instance) return;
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
    let panelDragCleanup = null;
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
            if (panelDragCleanup) { panelDragCleanup(); panelDragCleanup = null; }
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
                <input type="text" id="byu-pro-search" placeholder="🔍 Kanal ara..." value="${escapeHtml(searchQuery)}">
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
        panelDragCleanup = makeDraggable(panel);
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
            if (panelDragCleanup) { panelDragCleanup(); panelDragCleanup = null; }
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
        const controller = new AbortController();
        let ox = 0, oy = 0, dragging = false, activePointerId = null;

        const onPointerDown = (e) => {
            if (e.button !== 0 || e.target.closest('.byu-pro-close')) return;
            dragging = true;
            activePointerId = e.pointerId;
            ox = e.clientX - el.offsetLeft;
            oy = e.clientY - el.offsetTop;
            el.style.cursor = 'grabbing';
            e.preventDefault();
        };

        const onPointerMove = (e) => {
            if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
            el.style.left = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, e.clientX - ox)) + 'px';
            el.style.top = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, e.clientY - oy)) + 'px';
            el.style.right = 'auto';
        };

        const onPointerEnd = (e) => {
            if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
            dragging = false;
            activePointerId = null;
            el.style.cursor = '';
        };

        header.addEventListener('pointerdown', onPointerDown, { signal: controller.signal });
        document.addEventListener('pointermove', onPointerMove, { signal: controller.signal });
        document.addEventListener('pointerup', onPointerEnd, { signal: controller.signal });
        document.addEventListener('pointercancel', onPointerEnd, { signal: controller.signal });

        return () => {
            controller.abort();
            dragging = false;
            activePointerId = null;
            el.style.cursor = '';
        };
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
            if (panelDragCleanup) { panelDragCleanup(); panelDragCleanup = null; }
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
        const stack = [{ value: root, path: '$' }];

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

return (function () {
    'use strict';

    const SPEEDS = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0];
    const DEFAULT_IDX = 1;
    const CTRL_ID = 'yt-spd-ctrl';

    let idx = DEFAULT_IDX;
    const watchedVideos = new Set();
    const rateRestoreTimers = new Set();
    let navigateTimer = null;
    let initialInjectTimer = null;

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
        const timer = setTimeout(() => {
            rateRestoreTimers.delete(timer);
            if (v.playbackRate === 1.0 && idx !== DEFAULT_IDX)
                v.playbackRate = SPEEDS[idx];
        }, 200);
        rateRestoreTimers.add(timer);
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

    const onNavigateFinish = () => {
        const old = document.getElementById(CTRL_ID);
        if (old) old.remove();
        if (navigateTimer !== null) clearTimeout(navigateTimer);
        navigateTimer = setTimeout(() => {
            navigateTimer = null;
            inject();
        }, 800);
    };
    document.addEventListener('yt-navigate-finish', onNavigateFinish);

    const obs = new MutationObserver(() => {
        if (!document.getElementById(CTRL_ID) && document.querySelector('.ytp-right-controls'))
            inject();
    });
    obs.observe(document.body, { childList: true, subtree: true });

    initialInjectTimer = setTimeout(() => {
        initialInjectTimer = null;
        inject();
    }, 1000);

    return () => {
        document.removeEventListener('yt-navigate-finish', onNavigateFinish);
        obs.disconnect();
        if (navigateTimer !== null) clearTimeout(navigateTimer);
        if (initialInjectTimer !== null) clearTimeout(initialInjectTimer);
        for (const timer of rateRestoreTimers) clearTimeout(timer);
        rateRestoreTimers.clear();
        for (const watchedVideo of watchedVideos) watchedVideo.removeEventListener('ratechange', onRateChange);
        watchedVideos.clear();
        document.getElementById(CTRL_ID)?.remove();
    };
})();
    }

    async function runMembersOnlyHide() {
// ==UserScript==
// @name         efem360 YouTube Katıla Özel Videoları Gizle
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube masaüstü ve mobil arayüzünde "Katıla özel" (Members only) rozeti taşıyan video kartlarını gizler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @icon         https://www.youtube.com/img/favicon_32.png
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js
// @run-at       document-start
// ==/UserScript==

return (() => {
    'use strict';

    const contentSelector = 'ytd-page-manager, #page-manager.ytd-app, ytm-app';
    const cardSelector = [
        'ytd-rich-item-renderer', 'ytd-video-renderer', 'ytd-grid-video-renderer',
        'ytd-compact-video-renderer', 'ytd-playlist-video-renderer', 'ytd-playlist-panel-video-renderer',
        'ytd-reel-item-renderer', 'ytd-reel-video-renderer', 'yt-lockup-view-model',
        '.yt-lockup-view-model--wrapper', '.yt-lockup-view-model',
        'ytm-compact-video-renderer', 'ytm-video-with-context-renderer'
    ].join(',');
    const badgeSelector = [
        'ytd-badge-supported-renderer', 'ytd-badge-supported-renderer .badge',
        'ytm-badge', 'yt-badge-shape', 'badge-shape',
        '.yt-badge-shape', '.yt-badge-shape__text'
    ].join(',');
    const membersOnly = /^(?:members?[- ]only|mitglied(?:er)?|nur für mitglieder|exklusiv für mitglieder)$/i;
    const hiddenClass = 'tm-members-only-hidden';
    const style = document.createElement('style');
    style.textContent = `:is(${contentSelector}) .${hiddenClass} { display: none !important; }`;

    let content;

    function cardFor(element) {
        const card = element.closest(cardSelector);
        return card?.closest('ytd-rich-item-renderer') ?? card?.closest('yt-lockup-view-model') ?? card;
    }

    function collectCards(element, cards) {
        if (element.matches(badgeSelector)) cards.add(cardFor(element));
        if (element.classList.contains(hiddenClass)) cards.add(element);
        for (const match of element.querySelectorAll(`${badgeSelector}, .${hiddenClass}`)) {
            cards.add(match.classList.contains(hiddenClass) ? match : cardFor(match));
        }
    }

    function updateCards(cards) {
        for (const card of cards) {
            if (!card || !content.contains(card)) continue;
            const hide = [...card.querySelectorAll(badgeSelector)].some((badge) => {
                if (cardFor(badge) !== card || badge.closest('[hidden]')) return false;
                return [badge.getAttribute('aria-label'), badge.textContent].some((label) =>
                    label && membersOnly.test(label.trim().replace(/\s+/g, ' ')));
            });
            card.classList.toggle(hiddenClass, hide);
        }
    }

    const controller = new AbortController();
    let rootObserver = null;
    const observer = new MutationObserver((records) => {
        const cards = new Set();
        for (const record of records) {
            const element = record.target instanceof Element ? record.target : record.target.parentElement;
            if (!element) continue;

            if (element.closest(badgeSelector) || record.removedNodes.length) cards.add(cardFor(element));
            if (record.type === 'attributes' && record.attributeName !== 'aria-label') {
                collectCards(element, cards);
            }
            for (const node of record.addedNodes) {
                if (node instanceof Element) collectCards(node, cards);
            }
        }
        updateCards(cards);
    });

    function connect() {
        const nextContent = document.querySelector(contentSelector);
        if (nextContent === content) return;
        observer.disconnect();
        content = nextContent;
        if (!content) return;
        if (!style.isConnected) document.documentElement.append(style);
        observer.observe(content, {
            childList: true, subtree: true, characterData: true,
            attributeFilter: ['aria-label', 'hidden']
        });
        const cards = new Set();
        collectCards(content, cards);
        updateCards(cards);
    }

    function watchContent() {
        if (!rootObserver) {
            rootObserver = new MutationObserver(() => {
                if (!content?.isConnected) connect();
            });
            if (document.body) rootObserver.observe(document.body, { childList: true, subtree: true });
        }
        connect();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', watchContent, { once: true, signal: controller.signal });
        connect();
    } else {
        watchContent();
    }
    addEventListener('yt-navigate-finish', connect, { capture: true, signal: controller.signal });
    addEventListener('yt-page-data-updated', connect, { capture: true, signal: controller.signal });

    return () => {
        controller.abort();
        observer.disconnect();
        rootObserver?.disconnect();
        document.querySelectorAll('.' + hiddenClass).forEach(card => card.classList.remove(hiddenClass));
        style.remove();
        content = null;
    };
})();

    }

    async function runCompactView() {
// ==UserScript==
// @name         efem360 YouTube Kompakt İzleme Görünümü
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube izleme sayfasındaki yan sütun küçük resimlerini küçültür ve video başlıklarını daha okunaklı bir boyuta ayarlar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js
// @run-at       document-idle
// ==/UserScript==

return (function() {
    'use strict';

    // now they decided to make the titles larger as well...
    var style = document.createElement('style');
    const originalWidths = new Map();
    style.innerText = `
    .ytLockupMetadataViewModelCompact.ytLockupMetadataViewModelResponsiveTypography .ytLockupMetadataViewModelTitle {
       font-size: 1.3rem !important;
       line-height: 1.4em !important;
    }
    `;
    document.head.appendChild(style);

    // I couldn't find another way to do this...
    const compactInterval = setInterval(() => {
        const onWatchPage = document.location.href.includes("/watch");
        const thumbs = document.getElementsByClassName("ytLockupViewModelContentImage");
        for (let i = 0; i < thumbs.length; i++) {
            const thumb = thumbs[i];
            if (!originalWidths.has(thumb)) originalWidths.set(thumb, thumb.style.width);
            thumb.style.width = onWatchPage ? "33%" : originalWidths.get(thumb);
        }
    }, 5000);

    return () => {
        clearInterval(compactInterval);
        style.remove();
        for (const [thumb, width] of originalWidths) {
            if (thumb.isConnected) thumb.style.width = width;
        }
        originalWidths.clear();
    };
})();
    }

    async function runMusicControl() {
        // The original module requires page-world fetch hooks; route its window access through unsafeWindow.
        const window = unsafeWindow;
// ==UserScript==
// @name         efem360 YouTube Music Kontrol Merkezi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube Music için yüzen kontrol paneli, tema seçenekleri, otomatik duraklatma engeli, reklam atlama, 5 bantlı ekolayzır, kesintisiz tekli tekrar ve Opus/IndexedDB önbellek desteği sunar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Music%20Kontrol%20Merkezi.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://music.youtube.com/*
// @icon         https://music.youtube.com/img/favicon_144.png
// @license      GPL 3.0
// @grant        none
// @inject-into  page
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Music%20Kontrol%20Merkezi.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Music%20Kontrol%20Merkezi.js
// ==/UserScript==
(function () {
    'use strict';

    const LOG_PREFIX = '[YTM Pro v7.0]';
    const RUNTIME_KEY = '__ytmProRuntimeV7';

    // The userscript may be evaluated more than once during SPA navigation.
    // Keep one runtime for the page and prevent duplicate UI/listeners.
    if (window[RUNTIME_KEY]) return;
    window[RUNTIME_KEY] = { initializedAt: Date.now() };

    // =========================================================================
    // 0. 全局配置读取与持久化管理
    // =========================================================================
    const Config = {
        get(key, defaultVal) {
            const val = localStorage.getItem(`ytm-pro4-${key}`);
            if (val === null) return defaultVal;
            if (typeof defaultVal === 'boolean') return val === 'true';
            if (typeof defaultVal === 'number') return parseFloat(val);
            try {
                if (typeof defaultVal === 'object') return JSON.parse(val);
            } catch (e) {}
            return val;
        },
        set(key, val) {
            if (typeof val === 'object') {
                localStorage.setItem(`ytm-pro4-${key}`, JSON.stringify(val));
            } else {
                localStorage.setItem(`ytm-pro4-${key}`, String(val));
            }
        }
    };

    // 均衡器 5 个频段定义 (Hz) 与预设方案 (单位: dB)
    const EQ_FREQS = [60, 230, 910, 3600, 14000];
    const EQ_LABELS = ['60', '230', '910', '3.6k', '14k'];
    const EQ_PRESETS = {
        flat:  { name: '原声', gains: [0, 0, 0, 0, 0] },
        bass:  { name: '重低音', gains: [8, 5, 0, 1, 2] },
        pop:   { name: '流行', gains: [-1, 3, 5, 2, -1] },
        vocal: { name: '人声', gains: [-3, -1, 5, 4, 1] },
        rock:  { name: '摇滚', gains: [5, 3, -2, 3, 5] },
        acg:   { name: 'ACG', gains: [4, 1, 2, 5, 6] }
    };

    const state = {
        showFab: Config.get('show-fab', true),
        enableCache: Config.get('enable-cache', true),
        forceOpus: Config.get('force-opus', true),
        disableAutoPause: Config.get('disable-auto-pause', true),
        enableAdBlock: Config.get('enable-ad-block', true),
        modernUI: Config.get('modern-ui', true),
        theme: Config.get('theme', 'aurora'),
        customPrimary: Config.get('custom-bg', '#f8fafc'),
        customAccent: Config.get('custom-accent', '#2563eb'),
        preamp: Config.get('preamp', 1.0),
        eqPreset: Config.get('eq-preset', 'flat'),
        eqGains: Config.get('eq-gains', [0, 0, 0, 0, 0]),
        fabX: Config.get('fab-x', -1),
        fabY: Config.get('fab-y', -1)
    };

    // 预设主题色板（5 款暗黑主题 + 4 款高对比度日间主题 + 自定义）
    const THEMES = {
        // --- 暗黑主题 ---
        default: {
            mode: 'dark',
            c1: '#09090b', c2: '#ff0033',
            accent: '#ff0033', accentSoft: 'rgba(255, 0, 51, 0.18)',
            bgPrimary: '#030303', bgSecondary: '#0f0f0f', bgSurface: '#1c1c1f', bgGlass: 'rgba(15, 15, 18, 0.92)',
            textPrimary: '#ffffff', textSecondary: '#a1a1aa', border: 'rgba(255, 255, 255, 0.14)'
        },
        aurora: {
            mode: 'dark',
            c1: '#130f24', c2: '#a855f7',
            accent: '#a855f7', accentSoft: 'rgba(168, 85, 247, 0.22)',
            bgPrimary: '#0b0813', bgSecondary: '#130e21', bgSurface: '#1f1735', bgGlass: 'rgba(19, 14, 33, 0.92)',
            textPrimary: '#f5f3ff', textSecondary: '#c4b5fd', border: 'rgba(168, 85, 247, 0.22)'
        },
        ocean: {
            mode: 'dark',
            c1: '#091926', c2: '#06b6d4',
            accent: '#06b6d4', accentSoft: 'rgba(6, 182, 212, 0.22)',
            bgPrimary: '#060d14', bgSecondary: '#0b1622', bgSurface: '#13263a', bgGlass: 'rgba(11, 22, 34, 0.92)',
            textPrimary: '#ecfeff', textSecondary: '#67e8f9', border: 'rgba(6, 182, 212, 0.22)'
        },
        emerald: {
            mode: 'dark',
            c1: '#091c15', c2: '#10b981',
            accent: '#10b981', accentSoft: 'rgba(16, 185, 129, 0.22)',
            bgPrimary: '#060e0b', bgSecondary: '#0b1813', bgSurface: '#132a21', bgGlass: 'rgba(11, 24, 19, 0.92)',
            textPrimary: '#ecfdf5', textSecondary: '#6ee7b7', border: 'rgba(16, 185, 129, 0.22)'
        },
        sunset: {
            mode: 'dark',
            c1: '#240c15', c2: '#f43f5e',
            accent: '#f43f5e', accentSoft: 'rgba(244, 63, 94, 0.22)',
            bgPrimary: '#12060a', bgSecondary: '#1f0b12', bgSurface: '#33121e', bgGlass: 'rgba(31, 11, 18, 0.92)',
            textPrimary: '#fff1f2', textSecondary: '#fda4af', border: 'rgba(244, 63, 94, 0.22)'
        },

        // --- 日间主题 ---
        daylight: {
            mode: 'light',
            c1: '#ffffff', c2: '#2563eb',
            accent: '#2563eb', accentSoft: 'rgba(37, 99, 235, 0.14)',
            bgPrimary: '#f8fafc', bgSecondary: '#ffffff', bgSurface: '#e2e8f0', bgGlass: 'rgba(255, 255, 255, 0.94)',
            textPrimary: '#0f172a', textSecondary: '#475569', border: 'rgba(15, 23, 42, 0.16)'
        },
        sakura: {
            mode: 'light',
            c1: '#fff5f7', c2: '#db2777',
            accent: '#db2777', accentSoft: 'rgba(219, 39, 119, 0.14)',
            bgPrimary: '#fff8fa', bgSecondary: '#ffffff', bgSurface: '#fce7f3', bgGlass: 'rgba(255, 250, 252, 0.94)',
            textPrimary: '#3b0724', textSecondary: '#831843', border: 'rgba(131, 24, 67, 0.18)'
        },
        latte: {
            mode: 'light',
            c1: '#fefcf6', c2: '#d97706',
            accent: '#d97706', accentSoft: 'rgba(217, 119, 6, 0.15)',
            bgPrimary: '#faf6ee', bgSecondary: '#fffdf9', bgSurface: '#ede4d3', bgGlass: 'rgba(255, 252, 245, 0.94)',
            textPrimary: '#291d12', textSecondary: '#6b4f35', border: 'rgba(41, 29, 18, 0.18)'
        },
        matcha: {
            mode: 'light',
            c1: '#f2fbf7', c2: '#059669',
            accent: '#059669', accentSoft: 'rgba(5, 150, 105, 0.14)',
            bgPrimary: '#f4fbf7', bgSecondary: '#ffffff', bgSurface: '#d1fae5', bgGlass: 'rgba(248, 253, 250, 0.94)',
            textPrimary: '#062e22', textSecondary: '#115e46', border: 'rgba(6, 46, 34, 0.18)'
        }
    };

    function hexToRgb(hex) {
        const clean = (hex || '#000000').replace('#', '');
        const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16) || 0;
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    function hexToRgba(hex, alpha) {
        const { r, g, b } = hexToRgb(hex);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function isColorLight(hex) {
        const { r, g, b } = hexToRgb(hex);
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return lum > 0.58;
    }

    function adjustBrightness(hex, delta) {
        const { r, g, b } = hexToRgb(hex);
        const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
        const nr = clamp(r + delta), ng = clamp(g + delta), nb = clamp(b + delta);
        return `#${[nr, ng, nb].map(x => x.toString(16).padStart(2, '0')).join('')}`;
    }

    function getActiveThemeObject() {
        if (state.theme !== 'custom') {
            return THEMES[state.theme] || THEMES.aurora;
        }
        const bg = state.customPrimary || '#f8fafc';
        const acc = state.customAccent || '#2563eb';
        const light = isColorLight(bg);
        const bgSec = light ? adjustBrightness(bg, 10) : adjustBrightness(bg, 12);
        const bgSurf = light ? adjustBrightness(bg, -16) : adjustBrightness(bg, 26);
        const { r: ar, g: ag, b: ab } = hexToRgb(acc);
        const { r: br, g: bgG, b: bb } = hexToRgb(bgSec);
        return {
            mode: light ? 'light' : 'dark',
            c1: bg,
            c2: acc,
            accent: acc,
            accentSoft: `rgba(${ar}, ${ag}, ${ab}, ${light ? 0.15 : 0.22})`,
            bgPrimary: bg,
            bgSecondary: bgSec,
            bgSurface: bgSurf,
            bgGlass: `rgba(${br}, ${bgG}, ${bb}, 0.94)`,
            textPrimary: light ? '#0f172a' : '#f8fafc',
            textSecondary: light ? '#475569' : '#cbd5e1',
            border: light ? 'rgba(15, 23, 42, 0.18)' : `rgba(${ar}, ${ag}, ${ab}, 0.24)`
        };
    }

    // =========================================================================
    // 1. 强制 Opus 编码器劫持 (拦截 mp4a/aac 迫使优先拉取 WebM/Opus 251)
    // =========================================================================
    try {
        if (window.MediaSource && typeof window.MediaSource.isTypeSupported === 'function') {
            const origIsTypeSupported = window.MediaSource.isTypeSupported.bind(window.MediaSource);
            window.MediaSource.isTypeSupported = function (mimeType) {
                if (state.forceOpus && typeof mimeType === 'string') {
                    const lower = mimeType.toLowerCase();
                    if (lower.includes('mp4a') || lower.includes('aac')) {
                        return false;
                    }
                }
                return origIsTypeSupported(mimeType);
            };
        }

        if (window.HTMLMediaElement && window.HTMLMediaElement.prototype.canPlayType) {
            const origCanPlayType = window.HTMLMediaElement.prototype.canPlayType;
            window.HTMLMediaElement.prototype.canPlayType = function (mimeType) {
                if (state.forceOpus && typeof mimeType === 'string') {
                    const lower = mimeType.toLowerCase();
                    if (lower.includes('mp4a') || lower.includes('aac')) {
                        return '';
                    }
                }
                return origCanPlayType.call(this, mimeType);
            };
        }
    } catch (e) {}

    // =========================================================================
    // 2. 本地音频流缓存引擎 (IndexedDB 持久化最近播放音频分片)
    // =========================================================================
    const CACHE_DB_NAME = 'YTMusicProAudioCacheDB';
    const CACHE_STORE_NAME = 'audioChunks';
    const MAX_CACHE_BYTES = 500 * 1024 * 1024; // 500MB 容量上限

    let cacheDBPromise = null;
    let cacheStats = {
        hits: 0,
        savedBytes: 0,
        totalStoredBytes: 0
    };
    let currentVideoId = 'unknown';

    function getCurrentVideoId() {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.get('v')) return urlParams.get('v');
            const player = document.getElementById('movie_player');
            if (player && typeof player.getVideoData === 'function') {
                const data = player.getVideoData();
                if (data && data.video_id) return data.video_id;
            }
        } catch (e) {}
        return currentVideoId || 'unknown';
    }

    function openCacheDB() {
        if (cacheDBPromise) return cacheDBPromise;
        cacheDBPromise = new Promise((resolve, reject) => {
            if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
            const req = window.indexedDB.open(CACHE_DB_NAME, 1);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(CACHE_STORE_NAME)) {
                    const store = db.createObjectStore(CACHE_STORE_NAME, { keyPath: 'key' });
                    store.createIndex('timestamp', 'timestamp', { unique: false });
                    store.createIndex('videoId', 'videoId', { unique: false });
                }
            };
            req.onsuccess = (e) => {
                const db = e.target.result;
                refreshTotalCacheSize(db);
                resolve(db);
            };
            req.onerror = (e) => reject(e.target.error);
        });
        return cacheDBPromise;
    }

    function refreshTotalCacheSize(db) {
        try {
            const tx = db.transaction(CACHE_STORE_NAME, 'readonly');
            const store = tx.objectStore(CACHE_STORE_NAME);
            const req = store.openCursor();
            let total = 0;
            req.onsuccess = (e) => {
                const cursor = e.target.result;
                if (cursor) {
                    total += (cursor.value.size || 0);
                    cursor.continue();
                } else {
                    cacheStats.totalStoredBytes = total;
                    updateStatsUI();
                }
            };
        } catch (e) {}
    }

    async function getCachedChunk(key) {
        try {
            const db = await openCacheDB();
            return await new Promise((resolve) => {
                const tx = db.transaction(CACHE_STORE_NAME, 'readonly');
                const req = tx.objectStore(CACHE_STORE_NAME).get(key);
                req.onsuccess = () => resolve(req.result || null);
                req.onerror = () => resolve(null);
            });
        } catch (e) {
            return null;
        }
    }

    async function saveCachedChunk(key, videoId, buffer, contentType) {
        try {
            if (!buffer || buffer.byteLength < 1024 || buffer.byteLength > 25 * 1024 * 1024) return;
            const db = await openCacheDB();
            const size = buffer.byteLength;

            if (cacheStats.totalStoredBytes + size > MAX_CACHE_BYTES) {
                await evictOldestChunks(db, (cacheStats.totalStoredBytes + size) - MAX_CACHE_BYTES + 30 * 1024 * 1024);
            }

            await new Promise((resolve) => {
                const tx = db.transaction(CACHE_STORE_NAME, 'readwrite');
                tx.objectStore(CACHE_STORE_NAME).put({
                    key,
                    videoId,
                    buffer,
                    size,
                    contentType: contentType || 'audio/webm',
                    timestamp: Date.now()
                });
                tx.oncomplete = () => {
                    cacheStats.totalStoredBytes += size;
                    updateStatsUI();
                    resolve();
                };
                tx.onerror = () => resolve();
            });
        } catch (e) {}
    }

    function evictOldestChunks(db, bytesToFree) {
        return new Promise((resolve) => {
            try {
                const tx = db.transaction(CACHE_STORE_NAME, 'readwrite');
                const index = tx.objectStore(CACHE_STORE_NAME).index('timestamp');
                const req = index.openCursor();
                let freed = 0;
                req.onsuccess = (e) => {
                    const cursor = e.target.result;
                    if (cursor && freed < bytesToFree) {
                        freed += (cursor.value.size || 0);
                        cacheStats.totalStoredBytes = Math.max(0, cacheStats.totalStoredBytes - (cursor.value.size || 0));
                        cursor.delete();
                        cursor.continue();
                    } else {
                        resolve();
                    }
                };
                req.onerror = () => resolve();
            } catch (e) {
                resolve();
            }
        });
    }

    async function clearAllAudioCache() {
        try {
            const db = await openCacheDB();
            const tx = db.transaction(CACHE_STORE_NAME, 'readwrite');
            tx.objectStore(CACHE_STORE_NAME).clear();
            tx.oncomplete = () => {
                cacheStats.totalStoredBytes = 0;
                cacheStats.hits = 0;
                cacheStats.savedBytes = 0;
                updateStatsUI();
            };
        } catch (e) {}
    }

    function parseAudioStreamRequest(urlString) {
        try {
            if (!urlString || !urlString.includes('/videoplayback')) return null;
            const url = new URL(urlString, window.location.origin);
            const mime = url.searchParams.get('mime') || '';
            if (!mime.startsWith('audio/')) return null;

            const itag = url.searchParams.get('itag') || '';
            const range = url.searchParams.get('range') || 'full';
            const clen = url.searchParams.get('clen') || '0';
            const vid = getCurrentVideoId();
            const cacheKey = `${vid}_itag${itag}_clen${clen}_range${range}`;
            return { key: cacheKey, videoId: vid, mime };
        } catch (e) {
            return null;
        }
    }

    const origFetch = window.fetch;
    window.fetch = async function (input, init) {
        const urlString = typeof input === 'string' ? input : (input && input.url ? input.url : '');
        const audioInfo = state.enableCache ? parseAudioStreamRequest(urlString) : null;

        if (audioInfo && (!init || !init.method || init.method === 'GET')) {
            const cached = await getCachedChunk(audioInfo.key);
            if (cached && cached.buffer) {
                cacheStats.hits++;
                cacheStats.savedBytes += cached.size || cached.buffer.byteLength;
                updateStatsUI();
                return new Response(cached.buffer.slice(0), {
                    status: 200,
                    headers: {
                        'Content-Type': cached.contentType || audioInfo.mime || 'audio/webm',
                        'Content-Length': String(cached.buffer.byteLength),
                        'Access-Control-Allow-Origin': '*'
                    }
                });
            }

            const response = await origFetch.apply(this, arguments);
            if (response && response.ok && response.status === 200) {
                const clone = response.clone();
                const contentType = response.headers.get('Content-Type') || audioInfo.mime;
                clone.arrayBuffer().then((buffer) => {
                    saveCachedChunk(audioInfo.key, audioInfo.videoId, buffer, contentType);
                }).catch(() => {});
            }
            return response;
        }

        return origFetch.apply(this, arguments);
    };

    const origXhrOpen = XMLHttpRequest.prototype.open;
    const origXhrSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.open = function (method, url) {
        this._ytmUrl = url;
        this._ytmMethod = method;
        return origXhrOpen.apply(this, arguments);
    };

    XMLHttpRequest.prototype.send = function (body) {
        const xhr = this;
        const audioInfo = (state.enableCache && (xhr._ytmMethod === 'GET' || !xhr._ytmMethod))
            ? parseAudioStreamRequest(xhr._ytmUrl)
            : null;

        if (audioInfo && xhr.responseType === 'arraybuffer') {
            getCachedChunk(audioInfo.key).then((cached) => {
                if (cached && cached.buffer) {
                    cacheStats.hits++;
                    cacheStats.savedBytes += cached.size || cached.buffer.byteLength;
                    updateStatsUI();

                    Object.defineProperty(xhr, 'readyState', { value: 4, configurable: true });
                    Object.defineProperty(xhr, 'status', { value: 200, configurable: true });
                    Object.defineProperty(xhr, 'response', { value: cached.buffer.slice(0), configurable: true });
                    xhr.dispatchEvent(new Event('readystatechange'));
                    xhr.dispatchEvent(new ProgressEvent('load'));
                    xhr.dispatchEvent(new ProgressEvent('loadend'));
                } else {
                    xhr.addEventListener('load', function () {
                        if (xhr.status === 200 && xhr.response instanceof ArrayBuffer) {
                            saveCachedChunk(audioInfo.key, audioInfo.videoId, xhr.response.slice(0), audioInfo.mime);
                        }
                    }, { once: true });
                    origXhrSend.call(xhr, body);
                }
            }).catch(() => {
                origXhrSend.call(xhr, body);
            });
            return;
        }

        return origXhrSend.apply(this, arguments);
    };

    // =========================================================================
    // 3. 默认内置：无缝单曲循环引擎
    // =========================================================================
    let lastSeekTime = 0;
    const LOOP_THRESHOLD_SECONDS = 0.18;
    const DEBOUNCE_MS = 1000;

    function isRepeatOneActive() {
        const playerBar = document.querySelector('ytmusic-player-bar');
        if (playerBar) {
            const repeatMode = (
                playerBar.getAttribute('repeat-mode') ||
                playerBar.repeatMode ||
                (playerBar.polymerController && playerBar.polymerController.repeatMode) ||
                (playerBar.inst && playerBar.inst.repeatMode) ||
                ''
            ).toString().trim().toUpperCase();
            if (repeatMode) {
                return repeatMode === 'ONE' || repeatMode === 'REPEAT_ONE';
            }
        }

        const repeatRenderer = document.querySelector('ytmusic-player-bar ytmusic-repeat-button-renderer') ||
                               document.querySelector('ytmusic-repeat-button-renderer');
        if (repeatRenderer) {
            const stateAttr = (
                repeatRenderer.getAttribute('state') ||
                repeatRenderer.state ||
                ''
            ).toString().trim().toUpperCase();
            if (stateAttr) {
                return stateAttr === 'ONE' || stateAttr === 'REPEAT_ONE';
            }
        }

        const repeatOneIcon = document.querySelector(
            'ytmusic-player-bar tp-yt-paper-icon-button.repeat [icon*="repeat-one"], ' +
            'ytmusic-player-bar tp-yt-paper-icon-button.repeat [icon*="repeat_one"], ' +
            'ytmusic-player-bar tp-yt-paper-icon-button.repeat[icon*="repeat-one"], ' +
            'ytmusic-player-bar tp-yt-paper-icon-button.repeat[icon*="repeat_one"], ' +
            'ytmusic-repeat-button-renderer [icon*="repeat-one"], ' +
            'ytmusic-repeat-button-renderer [icon*="repeat_one"]'
        );
        return Boolean(repeatOneIcon);
    }

    function doSeamlessLoop(video) {
        const now = performance.now();
        if (now - lastSeekTime < DEBOUNCE_MS) return;
        lastSeekTime = now;

        const player = document.getElementById('movie_player');
        if (player && typeof player.seekTo === 'function') {
            player.seekTo(0, true);
            if (typeof player.playVideo === 'function') player.playVideo();
        } else if (video) {
            video.currentTime = 0;
            video.play().catch(() => {});
        }
    }

    const origLoopDesc = (typeof HTMLVideoElement !== 'undefined' && Object.getOwnPropertyDescriptor(HTMLVideoElement.prototype, 'loop')) || {
        get() { return Boolean(this.hasAttribute && this.hasAttribute('loop')); },
        set(val) {
            if (!this.setAttribute || !this.removeAttribute) return;
            val ? this.setAttribute('loop', '') : this.removeAttribute('loop');
        }
    };

    function syncVideoLoopState(video) {
        const active = isRepeatOneActive();
        const targets = video ? [video] : Array.from(document.querySelectorAll('video'));
        targets.forEach((v) => {
            if (!v) return;
            try {
                if (origLoopDesc.get.call(v) !== active) {
                    origLoopDesc.set.call(v, active);
                }
            } catch (e) {}
        });
        return active;
    }

    try {
        Object.defineProperty(HTMLVideoElement.prototype, 'loop', {
            get() {
                const active = isRepeatOneActive();
                if (!active && origLoopDesc.get.call(this)) {
                    origLoopDesc.set.call(this, false);
                }
                return active;
            },
            set(val) {
                if (isRepeatOneActive()) {
                    origLoopDesc.set.call(this, true);
                } else {
                    origLoopDesc.set.call(this, false);
                }
            },
            configurable: true,
            enumerable: true
        });
    } catch (e) {}

    const boundVideos = new WeakSet();

    function bindVideoEvents(video) {
        if (!video || boundVideos.has(video)) return;
        boundVideos.add(video);
        syncVideoLoopState(video);

        video.addEventListener('ended', (e) => {
            if (isRepeatOneActive()) {
                e.stopImmediatePropagation();
                e.preventDefault();
                doSeamlessLoop(video);
            } else {
                syncVideoLoopState(video);
            }
        }, true);

        video.addEventListener('timeupdate', () => {
            if (!isRepeatOneActive()) {
                syncVideoLoopState(video);
                return;
            }
            const duration = video.duration;
            const currentTime = video.currentTime;
            if (duration && duration > 0 && currentTime > 0 && (duration - currentTime <= LOOP_THRESHOLD_SECONDS)) {
                doSeamlessLoop(video);
            }
        }, { passive: true });

        video.addEventListener('play', () => {
            currentVideoId = getCurrentVideoId();
            syncVideoLoopState(video);
        }, { passive: true });
    }

    // =========================================================================
    // 4. 新增整合模块 A：禁止自动暂停引擎 (Disable YouTube Music AutoPause - 源自 CY Fung)
    //    彻底拦截「视频已暂停。是否继续观看？」和「仍在观看？视频即将暂停」弹窗与自动断流
    // =========================================================================
    const SafePromise = (async () => {})().constructor;
    const youThereDataHashMapPauseDelay = new WeakMap();
    const youThereDataHashMapPromptDelay = new WeakMap();
    const youThereDataHashMapLactThreshold = new WeakMap();
    const autoPauseSymbol = Symbol('ytmProAutoPauseHook');
    let psChangeRid = 0;
    let messagesRunnerRid = 0;

    const insp = (o) => (o ? (o.polymerController || o.inst || o || 0) : (o || 0));

    function defineAutoPauseProp1(youThereData, key, retType, constVal, hashMap) {
        Object.defineProperty(youThereData, key, {
            enumerable: true,
            configurable: true,
            get() {
                if (!state.disableAutoPause) {
                    return hashMap.get(this);
                }
                const ret = constVal;
                return retType === 2 ? `${ret}` : ret;
            },
            set(newValue) {
                hashMap.set(this, newValue);
                return true;
            }
        });
    }

    function defineAutoPauseProp2(youThereData, key, qKey) {
        Object.defineProperty(youThereData, key, {
            enumerable: true,
            configurable: true,
            get() {
                const r = this[qKey];
                if (state.disableAutoPause && (r || 0).length >= 1) {
                    r.length = 0;
                }
                return r;
            },
            set() {
                return true;
            }
        });
    }

    function hookYouThereData(youThereData) {
        if (!youThereData || youThereDataHashMapPauseDelay.has(youThereData)) return;
        const retPauseDelay = youThereData.playbackPauseDelayMs;
        const retPromptDelay = youThereData.promptDelaySec;
        const retLactThreshold = youThereData.lactThresholdMs;
        const tenPU = Math.floor(Number.MAX_SAFE_INTEGER * 0.1);
        const mPU = Math.floor(tenPU / 1000);

        if ('playbackPauseDelayMs' in youThereData && retPauseDelay >= 0 && retPauseDelay < 4 * tenPU) {
            youThereDataHashMapPauseDelay.set(youThereData, retPauseDelay);
            const retType = typeof retPauseDelay === 'string' ? 2 : +(typeof retPauseDelay === 'number');
            if (retType >= 1) {
                defineAutoPauseProp1(youThereData, 'playbackPauseDelayMs', retType, 5 * tenPU, youThereDataHashMapPauseDelay);
            }
            if (typeof ((youThereData.showPausedActions || 0).length) === 'number' && !youThereData.tvTyh) {
                youThereData.tvTyh = [];
                defineAutoPauseProp2(youThereData, 'showPausedActions', 'tvTyh');
            }
        }

        if ('promptDelaySec' in youThereData && retPromptDelay >= 0 && retPromptDelay < 4 * mPU) {
            youThereDataHashMapPromptDelay.set(youThereData, retPromptDelay);
            const retType = typeof retPromptDelay === 'string' ? 2 : +(typeof retPromptDelay === 'number');
            if (retType >= 1) {
                defineAutoPauseProp1(youThereData, 'promptDelaySec', retType, 5 * mPU, youThereDataHashMapPromptDelay);
            }
        }

        if ('lactThresholdMs' in youThereData && retLactThreshold >= 0 && retLactThreshold < 4 * tenPU) {
            youThereDataHashMapLactThreshold.set(youThereData, retLactThreshold);
            const retType = typeof retLactThreshold === 'string' ? 2 : +(typeof retLactThreshold === 'number');
            if (retType >= 1) {
                defineAutoPauseProp1(youThereData, 'lactThresholdMs', retType, 5 * tenPU, youThereDataHashMapLactThreshold);
            }
        }
    }

    function messageHook() {
        if (!state.disableAutoPause) return;
        const listOfMessages = new Set();

        const playerElm = document.querySelector('#player') || 0;
        try {
            const playerData = playerElm && (insp(playerElm).__data || playerElm.__data || 0);
            const response = playerData.playerResponse_ || playerData.playerResponse;
            if (response && response.messages) listOfMessages.add(response.messages);
        } catch (e) {}

        const playerApi = playerElm && (insp(playerElm).playerApi_ || playerElm.playerApi_ || insp(playerElm).playerApi || playerElm.playerApi || 0);
        if (playerApi && typeof playerApi.getPlayerResponse === 'function') {
            try {
                const response = playerApi.getPlayerResponse();
                if (response && response.messages) listOfMessages.add(response.messages);
            } catch (e) {}
        }

        const moviePlayerElm = document.querySelector('#movie_player') || 0;
        const moviePlayerApi = moviePlayerElm && (insp(moviePlayerElm).getPlayerResponse ? insp(moviePlayerElm) : moviePlayerElm);
        if (moviePlayerApi && typeof moviePlayerApi.getPlayerResponse === 'function') {
            try {
                const response = moviePlayerApi.getPlayerResponse();
                if (response && response.messages) listOfMessages.add(response.messages);
            } catch (e) {}
        }

        const youThereDataSet = new Set();
        for (const messages of listOfMessages) {
            if (messages && messages.length > 0) {
                for (const message of messages) {
                    if (message && message.youThereRenderer) {
                        try {
                            const youThereData = message.youThereRenderer.configData.youThereData;
                            if (youThereData) youThereDataSet.add(youThereData);
                        } catch (e) {}
                        break;
                    }
                }
            }
        }

        for (const youThereData of youThereDataSet) {
            hookYouThereData(youThereData);
        }
    }

    function onPlayerStateChange(evtValue) {
        if (!state.disableAutoPause) return;
        if (evtValue == 1 || evtValue == 3) {
            const tid = psChangeRid = (psChangeRid & 1073741823) + 1;
            requestAnimationFrame(() => {
                if (tid !== psChangeRid) return;
                messageHook();
            });
        }
    }

    function messagesRunner() {
        if (!state.disableAutoPause) return;
        messageHook();

        const playerElm = document.querySelector('#player') || 0;
        const playerApi = insp(playerElm).playerApi_ || playerElm.playerApi_ || insp(playerElm).playerApi || playerElm.playerApi || 0;
        if (playerApi && typeof playerApi === 'object') {
            if (typeof playerApi[autoPauseSymbol] === 'undefined' && typeof playerApi.getPlayerState === 'function') {
                playerApi[autoPauseSymbol] = playerApi.getPlayerState;
                playerApi.getPlayerState = function () {
                    const res = this[autoPauseSymbol](...arguments);
                    if (state.disableAutoPause && (res == 1 || res == 3)) {
                        try {
                            messageHook();
                        } catch (e) {}
                    }
                    return res;
                };
            }
            if ('removeEventListener' in playerApi && 'addEventListener' in playerApi) {
                playerApi.removeEventListener('onStateChange', onPlayerStateChange, false);
                playerApi.addEventListener('onStateChange', onPlayerStateChange, false);
            }
        }

        // 双重保险：如果页面已经弹出 ytmusic-you-there-renderer 确认框，自动点击确认并恢复播放
        const youTherePopup = document.querySelector('ytmusic-you-there-renderer');
        if (youTherePopup) {
            const btn = youTherePopup.querySelector('yt-button-shape button, tp-yt-paper-button, button');
            if (btn) btn.click();
            const dialog = youTherePopup.closest('tp-yt-paper-dialog');
            if (dialog && typeof dialog.close === 'function') dialog.close();
        }
    }

    async function canplayHandlerAsync() {
        const tid = messagesRunnerRid = (messagesRunnerRid & 1073741823) + 1;
        await SafePromise.resolve(0);
        if (tid !== messagesRunnerRid) return;
        messagesRunner();

        await new SafePromise(r => setTimeout(r, 3200));
        if (tid !== messagesRunnerRid) return;
        messagesRunner();

        await new SafePromise(r => setTimeout(r, 5400));
        if (tid !== messagesRunnerRid) return;
        messagesRunner();
    }

    document.addEventListener('canplay', (evt) => {
        if (! evt.target || evt.target.nodeName !== 'VIDEO') return;
        canplayHandlerAsync();
    }, true);

    // =========================================================================
    // 5. 新增整合模块 B：无感跳过广告与移除推广弹窗引擎 (AdBlocker & Ad Skipper - 源自 gv3dev 并针对 YTM 安全优化)
    // =========================================================================
    let manualPause = false;
    let wasAdPlaying = false;
    let savedMutedBeforeAd = false;
    let savedPlaybackRateBeforeAd = 1;

    try {
        if (!('playing' in HTMLMediaElement.prototype)) {
            Object.defineProperty(HTMLMediaElement.prototype, 'playing', {
                configurable: true,
                get: function () {
                    return !!(this.currentTime > 0 && !this.paused && !this.ended && this.readyState > 2);
                }
            });
        }
    } catch (e) {}

    document.addEventListener('keydown', (event) => {
        if (event.code === 'Space') {
            manualPause = true;
        }
    }, true);

    document.addEventListener('play', () => {
        manualPause = false;
    }, true);

    document.addEventListener('pause', () => {
        if (!wasAdPlaying) {
            manualPause = true;
        }
    }, true);

    function resumeVideoIfPausedByEnforcement() {
        const video = document.querySelector('video');
        if (video && !video.playing && !manualPause && video.currentTime < 1) {
            video.play().catch(() => {});
        }
    }

    function simulateNativeClick(element) {
        if (!element) return;
        try {
            const rect = element.getBoundingClientRect();
            const eventInit = {
                bubbles: true,
                cancelable: true,
                view: window,
                clientX: rect.left + rect.width / 2,
                clientY: rect.top + rect.height / 2,
                button: 0
            };
            element.dispatchEvent(new MouseEvent('mousedown', eventInit));
            element.dispatchEvent(new MouseEvent('mouseup', eventInit));
            element.dispatchEvent(new MouseEvent('click', eventInit));
        } catch (e) {}
    }

    function simulateNativeTouch(element) {
        if (!element || typeof Touch === 'undefined' || typeof TouchEvent === 'undefined') return;
        try {
            const touchPoint = new Touch({
                identifier: Date.now(),
                target: element,
                clientX: 12,
                clientY: 34,
                radiusX: 56,
                radiusY: 78,
                rotationAngle: 0,
                force: 1
            });
            element.dispatchEvent(new TouchEvent('touchstart', {
                bubbles: true,
                cancelable: true,
                view: window,
                touches: [touchPoint],
                targetTouches: [touchPoint],
                changedTouches: [touchPoint]
            }));
            element.dispatchEvent(new TouchEvent('touchend', {
                bubbles: true,
                cancelable: true,
                view: window,
                touches: [],
                targetTouches: [],
                changedTouches: [touchPoint]
            }));
        } catch (e) {}
    }

    const AD_MANIP_RULES = [
        { selector: 'tp-yt-paper-dialog:has(#feedback.ytd-enforcement-message-view-model)', action: 'remove-resume' },
        { selector: '.ytp-ad-overlay-close-button', action: 'click' },
        { selector: '.ytp-ad-message-container', action: 'hide' },
        { selector: '.style-scope.ytd-companion-slot-renderer', action: 'remove' },
        { selector: '#masthead-ad', action: 'remove' },
        { selector: 'ytd-ad-slot-renderer', action: 'remove' },
        { selector: 'ytd-player-legacy-desktop-watch-ads-renderer', action: 'hide' },
        { selector: '.ytp-ad-player-overlay-layout', action: 'hide' },
        { selector: 'ytd-in-feed-ad-layout-renderer', action: 'remove' },
        { selector: "ytd-engagement-panel-section-list-renderer[target-id='engagement-panel-ads']", action: 'hide' },
        { selector: "ytd-popup-container:has(a[href*='/premium'])", action: 'hide' },
        { selector: 'yt-mealbar-promo-renderer, ytmusic-mealbar-promo-renderer', action: 'hide' }
    ];

    function runAdBlockCycle() {
        if (!state.enableAdBlock) return;
        try {
            // 1. 清理推广横幅、贴片广告容器与反广告拦截警告窗
            for (let i = 0; i < AD_MANIP_RULES.length; i++) {
                const { selector, action } = AD_MANIP_RULES[i];
                const elements = document.querySelectorAll(selector);
                for (let j = 0; j < elements.length; j++) {
                    const el = elements[j];
                    if (!el || el.style.display === 'none') continue;
                    if (action === 'remove') {
                        el.remove();
                    } else if (action === 'hide') {
                        el.style.display = 'none';
                    } else if (action === 'click') {
                        el.click();
                    } else if (action === 'remove-resume') {
                        el.remove();
                        resumeVideoIfPausedByEnforcement();
                    }
                }
            }

            // 2. 检测当前是否正在播放音频/视频流广告
            const videoStream = document.querySelector('video');
            const moviePlayer = document.getElementById('movie_player');
            const adModule = document.querySelector('.video-ads.ytp-ad-module');
            const adShowingPlayer = document.querySelector('.ad-showing, .ad-interrupting, .ytp-exp-ppp-update.ad-created.ad-showing.ad-interrupting');
            const isAdActive = Boolean(
                (moviePlayer && (moviePlayer.classList.contains('ad-showing') || moviePlayer.classList.contains('ad-interrupting'))) ||
                adShowingPlayer ||
                (adModule && adModule.childElementCount > 0)
            );

            if (videoStream) {
                if (isAdActive) {
                    if (!wasAdPlaying) {
                        wasAdPlaying = true;
                        savedMutedBeforeAd = videoStream.muted;
                        savedPlaybackRateBeforeAd = (videoStream.playbackRate && videoStream.playbackRate <= 4) ? videoStream.playbackRate : 1;
                    }
                    videoStream.muted = true;
                    videoStream.playbackRate = 16;
                    if (!isNaN(videoStream.duration) && isFinite(videoStream.duration) &&
                        !isNaN(videoStream.currentTime) && isFinite(videoStream.currentTime) &&
                        videoStream.duration > 0) {
                        videoStream.currentTime = videoStream.duration;
                    }
                } else if (wasAdPlaying) {
                    // 广告结束，立即恢复用户原本的静音状态与正常播放倍速（仅在广告刚结束时触发一次，绝不干扰正常听歌）
                    wasAdPlaying = false;
                    videoStream.muted = savedMutedBeforeAd;
                    videoStream.playbackRate = savedPlaybackRateBeforeAd || 1;
                }
            }

            // 3. 自动触发跳过广告按钮
            const skipAdButton = document.querySelector(
                '.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-ad-skip-button-slot button'
            );
            if (skipAdButton) {
                skipAdButton.click();
                simulateNativeClick(skipAdButton);
                simulateNativeTouch(skipAdButton);
            }
        } catch (e) {}
    }

    setInterval(runAdBlockCycle, 50);

    // =========================================================================
    // 6. WebAudio 5 段专业图形均衡器 (EQ) 引擎
    // =========================================================================
    let audioCtx, audioSource, preampNode;
    let eqFilters = [];
    let isAudioInited = false;

    function initAudioEngine() {
        const video = document.querySelector('video');
        if (!video || isAudioInited) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContextClass();
            audioSource = audioCtx.createMediaElementSource(video);

            preampNode = audioCtx.createGain();
            preampNode.gain.value = state.preamp;

            eqFilters = EQ_FREQS.map((freq, idx) => {
                const filter = audioCtx.createBiquadFilter();
                if (idx === 0) {
                    filter.type = 'lowshelf';
                } else if (idx === EQ_FREQS.length - 1) {
                    filter.type = 'highshelf';
                } else {
                    filter.type = 'peaking';
                    filter.Q.value = 1.2;
                }
                filter.frequency.value = freq;
                filter.gain.value = Number(state.eqGains[idx]) || 0;
                return filter;
            });

            audioSource.connect(preampNode);
            let prevNode = preampNode;
            eqFilters.forEach((f) => {
                prevNode.connect(f);
                prevNode = f;
            });
            prevNode.connect(audioCtx.destination);

            isAudioInited = true;
        } catch (e) {}
    }

    function syncAudioEngine() {
        initAudioEngine();
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        if (preampNode) {
            preampNode.gain.value = state.preamp;
        }
        eqFilters.forEach((f, idx) => {
            f.gain.value = Number(state.eqGains[idx]) || 0;
        });
    }

    // =========================================================================
    // 7. 原生 CSS 变量级主题引擎 + 5 大 UI Bug 彻底修复
    // =========================================================================
    /**
     * 精准检测当前是否打开了「歌曲播放页 (ytmusic-player-page)」
     * 解决 BUG 2：进入歌曲播放页面时 UI 依然是透明、且底层音乐人背景图穿透的问题
     */
    function isPlayerPageOpen() {
        const appLayout = document.querySelector('ytmusic-app-layout');
        if (appLayout) {
            if (appLayout.hasAttribute('player-page-open')) return true;
            const uiState = appLayout.getAttribute('player-ui-state') || '';
            if (uiState === 'PLAYER_PAGE_OPEN' || uiState === 'FULLSCREEN') return true;
        }
        const playerPage = document.querySelector('ytmusic-player-page');
        if (playerPage) {
            if (playerPage.hasAttribute('player-page-open') || playerPage.hasAttribute('opened')) return true;
            const style = window.getComputedStyle(playerPage);
            if (style.display !== 'none' && style.visibility !== 'hidden' && parseFloat(style.opacity || '1') > 0.1) {
                const rect = playerPage.getBoundingClientRect();
                // 当播放页展开时，其顶部位于导航栏下方 (约 64px)，收起时被 translate3d 移出屏幕底部
                if (rect.height > 200 && rect.top < window.innerHeight * 0.45 && rect.bottom > 250) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * 同步音乐人沉浸式头部大图、处理播放页状态与透明顶栏点击穿透
     * 解决 BUG 1 (透明时顶栏/侧边栏按钮失效) & BUG 2 (进入歌曲播放页面时 UI 依然透明)
     */
    function syncImmersiveArtistHeaderDOM() {
        const t = getActiveThemeObject();
        const isLight = t.mode === 'light';
        const playerOpen = isPlayerPageOpen();
        const appLayout = document.querySelector('ytmusic-app-layout');
        const isScrolled = Boolean(
            (appLayout && (appLayout.hasAttribute('content-scrolled') || appLayout.classList.contains('content-scrolled'))) ||
            window.scrollY > 20
        );

        let hasVisibleImmersive = false;

        // A. 处理音乐人主页沉浸式大图头部 (ytmusic-immersive-header-renderer / ytmusic-visual-header-renderer)
        // 核心原则：严格保持 <ytmusic-fullbleed-thumbnail-renderer> 原生的 z-index: -1 背景层定位，
        // 绝不将其提升到 z-index: 0，也绝不给内容容器设置 pointer-events: none，保证页面所有按钮与歌曲 100% 原生可交互！
        const immersiveHeaders = document.querySelectorAll(
            'ytmusic-immersive-header-renderer, ytmusic-visual-header-renderer'
        );

        immersiveHeaders.forEach((header) => {
            if (header.offsetParent !== null) {
                hasVisibleImmersive = true;
            }

            const thumb = header.querySelector('ytmusic-fullbleed-thumbnail-renderer');
            const gradContainer = header.querySelector('.gradient-container');
            const contentWrapper = header.querySelector('.content-container-wrapper');
            const contentContainer = header.querySelector('.content-container');

            if (thumb) {
                thumb.style.removeProperty('position');
                thumb.style.removeProperty('z-index');
                const oldOverlay = thumb.querySelector('.ytm-pro-immersive-overlay');
                if (oldOverlay) oldOverlay.remove();
            }

            // 彻底清理之前版本可能残留在内容容器上的 pointer-events / position / z-index 属性，恢复 100% 原生点击交互
            if (contentWrapper) {
                contentWrapper.style.removeProperty('position');
                contentWrapper.style.removeProperty('z-index');
                contentWrapper.style.removeProperty('pointer-events');
            }
            if (contentContainer) {
                contentContainer.style.removeProperty('position');
                contentContainer.style.removeProperty('z-index');
                contentContainer.style.removeProperty('pointer-events');
            }
            if (gradContainer) {
                gradContainer.style.removeProperty('pointer-events');
            }

            if (state.theme === 'default') {
                if (thumb) {
                    thumb.style.removeProperty('visibility');
                    thumb.style.removeProperty('opacity');
                    thumb.style.removeProperty('-webkit-mask-image');
                    thumb.style.removeProperty('mask-image');
                    const mask = (thumb.shadowRoot && thumb.shadowRoot.querySelector('.image-mask')) || thumb.querySelector('.image-mask');
                    if (mask) {
                        mask.style.removeProperty('background');
                        mask.style.removeProperty('display');
                    }
                }
                if (gradContainer) {
                    gradContainer.style.removeProperty('background');
                    gradContainer.style.removeProperty('background-image');
                }
                if (contentWrapper) {
                    contentWrapper.style.removeProperty('background');
                    contentWrapper.style.removeProperty('background-image');
                }
                return;
            }

            if (gradContainer) {
                gradContainer.style.setProperty('background', 'transparent', 'important');
                gradContainer.style.setProperty('background-image', 'none', 'important');
            }
            if (contentWrapper) {
                contentWrapper.style.setProperty('background', 'transparent', 'important');
                contentWrapper.style.setProperty('background-image', 'none', 'important');
            }

            if (thumb) {
                if (playerOpen) {
                    thumb.style.setProperty('visibility', 'hidden', 'important');
                    thumb.style.setProperty('opacity', '0', 'important');
                } else {
                    thumb.style.setProperty('visibility', 'visible', 'important');
                    thumb.style.setProperty('opacity', '1', 'important');
                }

                const innerMask = (thumb.shadowRoot && thumb.shadowRoot.querySelector('.image-mask')) || thumb.querySelector('.image-mask');
                if (innerMask) {
                    innerMask.style.setProperty('background', 'transparent', 'important');
                    innerMask.style.setProperty('display', 'none', 'important');
                }

                const alphaMask = isLight
                    ? 'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.96) 22%, rgba(0,0,0,0.88) 50%, rgba(0,0,0,0.36) 76%, rgba(0,0,0,0.06) 91%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%)'
                    : 'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.76) 24%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.22) 78%, rgba(0,0,0,0.04) 92%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%)';

                thumb.style.setProperty('-webkit-mask-image', alphaMask, 'important');
                thumb.style.setProperty('mask-image', alphaMask, 'important');
            }
        });

        // B. 处理首页顶部氛围背景图
        // 保持其原生 z-index: -1（绝不设为 0，防止盖住首页的标签按钮和歌曲卡片！），
        // 夜间模式降低不透明度与亮度以对齐原版质感；日间模式提亮并降低不透明度，消除灰暗感！
        const homeAlphaMask = isLight
            ? 'linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.48) 28%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.04) 84%, rgba(0,0,0,0) 100%)'
            : 'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 30%, rgba(0,0,0,0.28) 65%, rgba(0,0,0,0.05) 88%, rgba(0,0,0,0) 100%)';

        const homeBgThumbs = document.querySelectorAll(
            'ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *)'
        );

        homeBgThumbs.forEach((homeThumb) => {
            homeThumb.style.removeProperty('z-index');
            const img = (homeThumb.shadowRoot && homeThumb.shadowRoot.querySelector('img')) || homeThumb.querySelector('img');
            const hasValidImg = Boolean(img && (img.getAttribute('src') || img.currentSrc));
            if (homeThumb.offsetParent !== null && hasValidImg) {
                hasVisibleImmersive = true;
            }

            if (state.theme === 'default') {
                homeThumb.style.removeProperty('visibility');
                homeThumb.style.removeProperty('opacity');
                homeThumb.style.removeProperty('-webkit-mask-image');
                homeThumb.style.removeProperty('mask-image');
                if (img) {
                    img.style.removeProperty('filter');
                    img.style.removeProperty('opacity');
                }
                const innerMask = (homeThumb.shadowRoot && homeThumb.shadowRoot.querySelector('.image-mask')) || homeThumb.querySelector('.image-mask');
                if (innerMask) {
                    innerMask.style.removeProperty('background');
                    innerMask.style.removeProperty('display');
                }
                return;
            }

            if (playerOpen) {
                homeThumb.style.setProperty('visibility', 'hidden', 'important');
                homeThumb.style.setProperty('opacity', '0', 'important');
            } else {
                homeThumb.style.setProperty('visibility', 'visible', 'important');
                homeThumb.style.setProperty('opacity', isLight ? '0.32' : '0.68', 'important');
            }

            if (img) {
                img.style.setProperty('opacity', '1', 'important');
                img.style.setProperty('visibility', 'visible', 'important');
                img.style.setProperty(
                    'filter',
                    isLight ? 'brightness(2.15) contrast(0.88) saturate(1.25)' : 'brightness(0.72) contrast(1.05)',
                    'important'
                );
            }

            const innerMask = (homeThumb.shadowRoot && homeThumb.shadowRoot.querySelector('.image-mask')) || homeThumb.querySelector('.image-mask');
            if (innerMask) {
                innerMask.style.setProperty('background', 'transparent', 'important');
                innerMask.style.setProperty('display', 'none', 'important');
            }

            homeThumb.style.setProperty('-webkit-mask-image', homeAlphaMask, 'important');
            homeThumb.style.setProperty('mask-image', homeAlphaMask, 'important');
        });

        const homeGradEls = document.querySelectorAll('.background-gradient.ytmusic-browse-response');
        homeGradEls.forEach((gradEl) => {
            gradEl.style.removeProperty('z-index');
            if (state.theme === 'default') {
                gradEl.style.removeProperty('background');
                gradEl.style.removeProperty('background-image');
                return;
            }
            gradEl.style.setProperty('background', 'transparent', 'important');
            gradEl.style.setProperty('background-image', 'none', 'important');
        });

        const shouldUseTransparentChrome = hasVisibleImmersive && !playerOpen && !isScrolled;
        document.documentElement.classList.toggle('ytm-pro-has-immersive', shouldUseTransparentChrome);
        document.documentElement.classList.toggle('ytm-pro-player-open', playerOpen);
    }

    function clearInlineThemeStyles(el) {
        if (!el || !el.style) return;
        el.style.removeProperty('background');
        el.style.removeProperty('background-color');
        el.style.removeProperty('color');
        el.style.removeProperty('fill');
        el.style.removeProperty('border');
        el.style.removeProperty('border-radius');
        el.style.removeProperty('box-shadow');
        el.style.removeProperty('opacity');
        if (el.tagName === 'YT-TOUCH-FEEDBACK-SHAPE') {
            el.style.removeProperty('display');
        }
    }

    function styleThemeElementsInDOM() {
        const t = getActiveThemeObject();
        const isLight = t.mode === 'light';
        syncImmersiveArtistHeaderDOM();

        // 1. 区分「亮色主按钮 (随机播放/合辑)」与「暗色次级胶囊按钮 (已订阅/新建播放列表/更多)」，复刻原版「亮、亮、暗」层次感
        const pillButtons = document.querySelectorAll(
            'ytmusic-guide-renderer yt-button-shape button, ' +
            'ytmusic-guide-renderer yt-button-shape a, ' +
            'ytmusic-guide-renderer tp-yt-paper-button, ' +
            'ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape button, ' +
            'ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape a, ' +
            'ytmusic-carousel-shelf-basic-header-renderer .more-button tp-yt-paper-button, ' +
            'ytmusic-immersive-header-renderer yt-button-shape button, ' +
            'ytmusic-immersive-header-renderer yt-button-shape a, ' +
            'ytmusic-immersive-header-renderer ytmusic-subscribe-button-renderer tp-yt-paper-button, ' +
            'ytmusic-visual-header-renderer yt-button-shape button, ' +
            'ytmusic-visual-header-renderer yt-button-shape a, ' +
            'ytmusic-data-bound-header-renderer yt-button-shape button, ' +
            'ytmusic-data-bound-header-renderer yt-button-shape a, ' +
            'ytmusic-responsive-header-renderer yt-button-shape button, ' +
            'ytmusic-responsive-header-renderer yt-button-shape a, ' +
            'ytmusic-detail-header-renderer yt-button-shape button, ' +
            'ytmusic-detail-header-renderer yt-button-shape a, ' +
            'ytmusic-card-shelf-renderer yt-button-shape button, ' +
            'ytmusic-card-shelf-renderer yt-button-shape a, ' +
            'ytmusic-card-shelf-renderer tp-yt-paper-button, ' +
            'ytmusic-immersive-carousel-shelf-renderer yt-button-shape button, ' +
            'ytmusic-immersive-carousel-shelf-renderer yt-button-shape a, ' +
            'ytmusic-immersive-carousel-shelf-renderer tp-yt-paper-button, ' +
            'yt-button-shape .yt-spec-button-shape-next--filled, ' +
            'yt-button-shape .yt-spec-button-shape-next--tonal, ' +
            'yt-button-shape .yt-spec-button-shape-next--outline'
        );

        pillButtons.forEach((btn) => {
            // 切换回原版主题时：彻底清除按钮自身及所有子节点的残留内联颜色与背景！
            if (state.theme === 'default') {
                clearInlineThemeStyles(btn);
                btn.querySelectorAll('*').forEach(clearInlineThemeStyles);
                return;
            }

            if (btn.closest('ytmusic-menu-renderer') || btn.closest('ytmusic-sort-filter-button-renderer') || btn.closest('ytmusic-player-bar')) {
                return;
            }

            // 判断是否为「随机播放 / 合辑」等主高亮实心按钮 (原版亮色按钮)
            const isPrimaryBrightBtn = Boolean(
                btn.classList.contains('yt-spec-button-shape-next--filled') ||
                (
                    (btn.closest('ytmusic-immersive-header-renderer') || btn.closest('ytmusic-visual-header-renderer') || btn.closest('ytmusic-data-bound-header-renderer')) &&
                    !btn.closest('ytmusic-subscribe-button-renderer') &&
                    !btn.closest('ytmusic-toggle-button-renderer') &&
                    !btn.classList.contains('yt-spec-button-shape-next--outline') &&
                    !btn.classList.contains('yt-spec-button-shape-next--tonal')
                )
            );

            let btnBg, btnFg, btnBorder;
            if (isPrimaryBrightBtn) {
                // 主按钮（如「随机播放」、「合辑」）：保持明亮高对比度，形成「亮、亮、暗」视觉层次
                if (isLight) {
                    btnBg = '#ffffff';
                    btnFg = t.textPrimary;
                    btnBorder = `1.5px solid ${t.accent}`;
                } else {
                    btnBg = t.textPrimary;
                    btnFg = t.bgPrimary;
                    btnBorder = `1.5px solid ${t.textPrimary}`;
                }
            } else {
                // 次级按钮（如「已订阅」、「+ 新建播放列表」、「更多」）：使用深色/柔和表面色
                btnBg = t.bgSurface;
                btnFg = t.textPrimary;
                btnBorder = `1.5px solid ${t.border}`;
            }

            btn.style.setProperty('background', btnBg, 'important');
            btn.style.setProperty('background-color', btnBg, 'important');
            btn.style.setProperty('color', btnFg, 'important');
            btn.style.setProperty('border', btnBorder, 'important');
            btn.style.setProperty('border-radius', '999px', 'important');

            btn.querySelectorAll('*').forEach((child) => {
                if (child.tagName === 'YT-TOUCH-FEEDBACK-SHAPE') {
                    child.style.setProperty('display', 'none', 'important');
                } else {
                    child.style.setProperty('color', btnFg, 'important');
                    child.style.setProperty('fill', btnFg, 'important');
                }
            });
        });

        // 2. 处理无气泡按钮（如歌单排序按钮、三点菜单按钮），并在切换回原版主题时彻底清理子元素内联样式
        const flatButtons = document.querySelectorAll(
            'ytmusic-sort-filter-button-renderer, ' +
            'ytmusic-sort-filter-button-renderer button, ' +
            'button.ytmusic-sort-filter-button-renderer, ' +
            'ytmusic-menu-renderer tp-yt-paper-icon-button, ' +
            'ytmusic-menu-renderer yt-button-shape button'
        );

        flatButtons.forEach((el) => {
            if (state.theme === 'default') {
                clearInlineThemeStyles(el);
                el.querySelectorAll('*').forEach(clearInlineThemeStyles);
                return;
            }
            el.style.setProperty('background', 'transparent', 'important');
            el.style.setProperty('background-color', 'transparent', 'important');
            el.style.setProperty('border', 'none', 'important');
            el.style.setProperty('box-shadow', 'none', 'important');

            const inOverlay = Boolean(el.closest('ytmusic-item-thumbnail-overlay-renderer'));
            const targetColor = inOverlay ? '#ffffff' : t.textPrimary;
            el.style.setProperty('color', targetColor, 'important');
            el.querySelectorAll('*').forEach((child) => {
                child.style.setProperty('color', targetColor, 'important');
                child.style.setProperty('fill', targetColor, 'important');
            });
        });

        // 3. 修复右上角头像设置菜单 (ytd-multi-page-menu-renderer)、歌单排序下拉菜单与右键菜单在日间/自定义主题下的配色
        const dropdownMenus = document.querySelectorAll(
            'ytd-multi-page-menu-renderer, ' +
            'ytd-active-account-header-renderer, ' +
            'yt-multi-page-menu-section-renderer, ' +
            'ytmusic-multi-select-menu-renderer, ' +
            'ytmusic-menu-popup-renderer, ' +
            'tp-yt-paper-listbox#items, ' +
            '#contentWrapper.tp-yt-iron-dropdown > *'
        );

        dropdownMenus.forEach((menu) => {
            if (state.theme === 'default') {
                clearInlineThemeStyles(menu);
                menu.querySelectorAll('*').forEach(clearInlineThemeStyles);
                return;
            }
            menu.style.setProperty('background', t.bgSecondary, 'important');
            menu.style.setProperty('background-color', t.bgSecondary, 'important');
            menu.style.setProperty('color', t.textPrimary, 'important');
            if (menu.tagName === 'YTD-MULTI-PAGE-MENU-RENDERER' || menu.tagName === 'YTMUSIC-MULTI-SELECT-MENU-RENDERER' || menu.tagName === 'YTMUSIC-MENU-POPUP-RENDERER') {
                menu.style.setProperty('border', `1px solid ${t.border}`, 'important');
                menu.style.setProperty('border-radius', '12px', 'important');
            }

            menu.querySelectorAll(
                '#container, #header, #sections, ' +
                'ytd-active-account-header-renderer, ' +
                'yt-multi-page-menu-section-renderer, ' +
                'ytd-compact-link-renderer, ' +
                'ytd-toggle-theme-compact-link-renderer, ' +
                'ytmusic-multi-select-menu-item-renderer, ' +
                'ytmusic-menu-service-item-renderer, ' +
                'ytmusic-menu-navigation-item-renderer, ' +
                'ytmusic-toggle-menu-service-item-renderer, ' +
                'ytmusic-dropdown-item-renderer, ' +
                'tp-yt-paper-item, tp-yt-paper-icon-item, ' +
                'button, yt-formatted-string, span, label, yt-icon, tp-yt-iron-icon'
            ).forEach((item) => {
                if (item.id === 'manage-account' || item.closest('#manage-account')) {
                    item.style.setProperty('color', t.accent, 'important');
                    return;
                }
                if (item.id === 'container' || item.id === 'header' || item.id === 'sections' ||
                    item.tagName === 'YTD-ACTIVE-ACCOUNT-HEADER-RENDERER' ||
                    item.tagName === 'YT-MULTI-PAGE-MENU-SECTION-RENDERER') {
                    item.style.setProperty('background', t.bgSecondary, 'important');
                    item.style.setProperty('background-color', t.bgSecondary, 'important');
                }
                item.style.setProperty('color', t.textPrimary, 'important');
                if (item.tagName === 'YT-ICON' || item.tagName === 'TP-YT-IRON-ICON') {
                    item.style.setProperty('fill', t.textPrimary, 'important');
                }
            });
        });

        // 4. 轮播区标题右侧的【左右翻页圆形箭头按钮】
        const arrowBtns = document.querySelectorAll(
            'tp-yt-paper-icon-button.previous-items-button, ' +
            'tp-yt-paper-icon-button.next-items-button, ' +
            '.previous-items-button.ytmusic-carousel, ' +
            '.next-items-button.ytmusic-carousel'
        );

        arrowBtns.forEach((arrow) => {
            if (state.theme === 'default') {
                clearInlineThemeStyles(arrow);
                if (arrow.shadowRoot) {
                    arrow.shadowRoot.querySelectorAll('*').forEach(clearInlineThemeStyles);
                }
                arrow.querySelectorAll('*').forEach(clearInlineThemeStyles);
                return;
            }
            const isDisabled = arrow.hasAttribute('disabled') || arrow.getAttribute('aria-disabled') === 'true';
            arrow.style.setProperty('background', t.bgSurface, 'important');
            arrow.style.setProperty('background-color', t.bgSurface, 'important');
            arrow.style.setProperty('border', `1.5px solid ${t.border}`, 'important');
            arrow.style.setProperty('border-radius', '50%', 'important');
            arrow.style.setProperty('color', t.textPrimary, 'important');
            arrow.style.setProperty('opacity', isDisabled ? '0.45' : '1', 'important');

            if (arrow.shadowRoot) {
                const innerBtn = arrow.shadowRoot.querySelector('button, #icon');
                if (innerBtn) {
                    innerBtn.style.setProperty('color', t.textPrimary, 'important');
                    innerBtn.style.setProperty('fill', t.textPrimary, 'important');
                }
            }
            arrow.querySelectorAll('*').forEach((child) => {
                child.style.setProperty('color', t.textPrimary, 'important');
                child.style.setProperty('fill', t.textPrimary, 'important');
            });
        });

        // 5. 修复网页自带「设置」中 tp-yt-paper-toggle-button 关闭（灭掉）后在日间模式下看不清的问题
        const nativeToggles = document.querySelectorAll('tp-yt-paper-toggle-button');
        nativeToggles.forEach((toggle) => {
            const bar = (toggle.shadowRoot && toggle.shadowRoot.querySelector('#toggleBar, .toggle-bar')) || toggle.querySelector('#toggleBar, .toggle-bar');
            const btn = (toggle.shadowRoot && toggle.shadowRoot.querySelector('#toggleButton, .toggle-button')) || toggle.querySelector('#toggleButton, .toggle-button');
            if (state.theme === 'default') {
                if (bar) clearInlineThemeStyles(bar);
                if (btn) clearInlineThemeStyles(btn);
                return;
            }
            const isChecked = toggle.hasAttribute('checked') || toggle.getAttribute('aria-pressed') === 'true';
            if (bar) {
                bar.style.setProperty('background-color', isChecked ? t.accent : (isLight ? '#94a3b8' : 'rgba(255, 255, 255, 0.32)'), 'important');
                bar.style.setProperty('opacity', isChecked ? '0.85' : '1', 'important');
                bar.style.setProperty('border', isChecked ? 'none' : `1px solid ${isLight ? '#64748b' : 'rgba(255,255,255,0.4)'}`, 'important');
            }
            if (btn) {
                btn.style.setProperty('background-color', isChecked ? t.accent : '#ffffff', 'important');
                btn.style.setProperty('box-shadow', '0 1px 4px rgba(0, 0, 0, 0.38)', 'important');
                btn.style.setProperty('border', isChecked ? `2px solid #ffffff` : (isLight ? '1.5px solid #64748b' : 'none'), 'important');
            }
        });

        // 6. 基于 v6.7 与 v6.8 差异分析，彻底修复搜索结果大卡片 (ytmusic-card-shelf-renderer) 与我的频道电台卡片样式：
        // 原因对比：
        // - 在 v6.7 中，.main-card-container 被设为 t.bgSecondary，成功将卡片左半区变为浅色，但因为 .undercard-container、.card-content-container、.backdrop-container 被设为 transparent，导致右半区与右侧菜单区露出黑底（形成左白右黑）；
        // - 在 v6.8 中，把 .main-card-container 也改成了 transparent，同时 .card-content-container / .backdrop-container 仍被 CSS 强制为 transparent，导致整张卡片彻底退回黑灰渐变！
        // 终极方案：
        // 将外层容器 (outerCardBox / .backdrop-container / .card-content-container) 与内层左右分栏 (.main-card-container / .undercard-container / .menu) 全部统一设为 t.bgSecondary 实心主题卡片色，
        // 内层分栏取消独立圆角 (border-radius: 0)，仅由最外层容器统一裁剪 16px 圆角与边框，实现 100% 严丝合缝的浅色/主题色整卡！
        const specialCards = document.querySelectorAll(
            'ytmusic-card-shelf-renderer, ' +
            'ytmusic-immersive-carousel-shelf-renderer, ' +
            'ytmusic-statement-banner-renderer'
        );

        specialCards.forEach((card) => {
            if (state.theme === 'default') {
                clearInlineThemeStyles(card);
                card.querySelectorAll('*').forEach((el) => {
                    clearInlineThemeStyles(el);
                    el.style.removeProperty('background-image');
                    el.style.removeProperty('filter');
                    el.style.removeProperty('display');
                    el.style.removeProperty('visibility');
                    if (el.shadowRoot) {
                        el.shadowRoot.querySelectorAll('*').forEach((sEl) => {
                            clearInlineThemeStyles(sEl);
                            sEl.style.removeProperty('background-image');
                            sEl.style.removeProperty('display');
                            sEl.style.removeProperty('visibility');
                        });
                    }
                });
                return;
            }

            const mainCard = card.querySelector('.main-card-container');
            const outerCardBox = (mainCard && mainCard.parentElement && mainCard.parentElement !== card)
                ? mainCard.parentElement
                : (card.querySelector('.backdrop-container, .card-content-container, .card-container, .content-wrapper, .container') || card);

            // 1) 最外层完整卡片容器：统一主题卡片背景 + 16px 圆角 + 边框 + 溢出裁剪
            outerCardBox.style.setProperty('background', t.bgSecondary, 'important');
            outerCardBox.style.setProperty('background-color', t.bgSecondary, 'important');
            outerCardBox.style.setProperty('background-image', 'none', 'important');
            outerCardBox.style.setProperty('border', `1.5px solid ${t.border}`, 'important');
            outerCardBox.style.setProperty('border-radius', '16px', 'important');
            outerCardBox.style.setProperty('box-shadow', isLight ? '0 4px 16px rgba(0, 0, 0, 0.05)' : '0 6px 20px rgba(0, 0, 0, 0.22)', 'important');
            outerCardBox.style.setProperty('overflow', 'hidden', 'important');

            // 2) 左半区 (.main-card-container) 与右半区 (.undercard-container) 及右侧三点菜单区：
            // 同步使用完全相同的 t.bgSecondary 背景色，且 border-radius: 0，彻底消除「一半白一半黑」与黑底透出！
            if (mainCard) {
                mainCard.style.setProperty('background', t.bgSecondary, 'important');
                mainCard.style.setProperty('background-color', t.bgSecondary, 'important');
                mainCard.style.setProperty('background-image', 'none', 'important');
                mainCard.style.setProperty('border', 'none', 'important');
                mainCard.style.setProperty('border-radius', '0', 'important');
                mainCard.style.setProperty('box-shadow', 'none', 'important');
            }

            const underCard = card.querySelector('.undercard-container');
            if (underCard) {
                underCard.style.setProperty('background', t.bgSecondary, 'important');
                underCard.style.setProperty('background-color', t.bgSecondary, 'important');
                underCard.style.setProperty('background-image', 'none', 'important');
                underCard.style.setProperty('border-left', `1px solid ${t.border}`, 'important');
                underCard.style.setProperty('border-radius', '0', 'important');
                underCard.style.setProperty('box-shadow', 'none', 'important');
            }

            // 3) 隐藏卡片内部自带的纯黑背景渐变组件
            card.querySelectorAll(
                'ytmusic-background-overlay-renderer, .background-overlay, ' +
                'ytmusic-fullbleed-thumbnail-renderer, .image-mask, .linear-gradient, .radial-gradient, ' +
                '.background-gradient, .overlay, .gradient-overlay'
            ).forEach((overlayEl) => {
                if (overlayEl.closest('ytmusic-thumbnail-renderer') || overlayEl.closest('ytmusic-item-thumbnail-overlay-renderer')) {
                    return;
                }
                overlayEl.style.setProperty('display', 'none', 'important');
                overlayEl.style.setProperty('opacity', '0', 'important');
                overlayEl.style.setProperty('visibility', 'hidden', 'important');
                overlayEl.style.setProperty('background', 'transparent', 'important');
                overlayEl.style.setProperty('background-image', 'none', 'important');
            });

            // 4) 确保卡片内的主标题、副标题、歌手链接清晰可读
            card.querySelectorAll('.title, .header-title, .card-title').forEach((tEl) => {
                tEl.style.setProperty('color', t.textPrimary, 'important');
                tEl.querySelectorAll('*').forEach((c) => c.style.setProperty('color', t.textPrimary, 'important'));
            });
            card.querySelectorAll('.subtitle, .description').forEach((sEl) => {
                sEl.style.setProperty('color', t.textSecondary, 'important');
                sEl.querySelectorAll('*').forEach((c) => c.style.setProperty('color', t.textSecondary, 'important'));
            });
        });
    }

    function applyThemeVariables() {
        const t = getActiveThemeObject();
        const root = document.documentElement;

        root.style.setProperty('--ytm-pro-accent', t.accent);
        root.style.setProperty('--ytm-pro-accent-soft', t.accentSoft);
        root.style.setProperty('--ytm-pro-bg-primary', t.bgPrimary);
        root.style.setProperty('--ytm-pro-bg-secondary', t.bgSecondary);
        root.style.setProperty('--ytm-pro-bg-surface', t.bgSurface);
        root.style.setProperty('--ytm-pro-bg-glass', t.bgGlass);
        root.style.setProperty('--ytm-pro-text-primary', t.textPrimary);
        root.style.setProperty('--ytm-pro-text-secondary', t.textSecondary);
        root.style.setProperty('--ytm-pro-border', t.border);
        root.style.setProperty('--ytm-pro-c1', t.c1);
        root.style.setProperty('--ytm-pro-c2', t.c2);

        if (state.theme !== 'default') {
            root.style.setProperty('--ytmusic-color-black1', t.bgSecondary);
            root.style.setProperty('--ytmusic-color-black2', t.bgSecondary);
            root.style.setProperty('--ytmusic-color-black3', t.bgPrimary);
            root.style.setProperty('--ytmusic-color-black4', t.bgPrimary);
            root.style.setProperty('--ytmusic-color-blackpure', t.bgPrimary);
            root.style.setProperty('--ytmusic-background', t.bgPrimary);
            root.style.setProperty('--ytmusic-brand-background-solid', t.bgSecondary);
            root.style.setProperty('--yt-spec-menu-background', t.bgSecondary);
            root.style.setProperty('--yt-spec-raised-background', t.bgSecondary);
            root.style.setProperty('--yt-spec-brand-background-solid', t.bgSecondary);
            root.style.setProperty('--yt-spec-brand-background-primary', t.bgSecondary);
            root.style.setProperty('--yt-spec-brand-background-secondary', t.bgPrimary);
            root.style.setProperty('--yt-spec-general-background-a', t.bgPrimary);
            root.style.setProperty('--yt-spec-general-background-b', t.bgSecondary);
        } else {
            root.style.removeProperty('--ytmusic-color-black1');
            root.style.removeProperty('--ytmusic-color-black2');
            root.style.removeProperty('--ytmusic-color-black3');
            root.style.removeProperty('--ytmusic-color-black4');
            root.style.removeProperty('--ytmusic-color-blackpure');
            root.style.removeProperty('--ytmusic-background');
            root.style.removeProperty('--ytmusic-brand-background-solid');
            root.style.removeProperty('--yt-spec-menu-background');
            root.style.removeProperty('--yt-spec-raised-background');
            root.style.removeProperty('--yt-spec-brand-background-solid');
            root.style.removeProperty('--yt-spec-brand-background-primary');
            root.style.removeProperty('--yt-spec-brand-background-secondary');
            root.style.removeProperty('--yt-spec-general-background-a');
            root.style.removeProperty('--yt-spec-general-background-b');
        }

        if (t.mode === 'light') {
            root.style.setProperty('--yt-spec-text-primary', t.textPrimary);
            root.style.setProperty('--yt-spec-text-secondary', t.textSecondary);
            root.style.setProperty('--yt-spec-text-primary-inverse', t.bgPrimary);
            root.style.setProperty('--yt-spec-icon-active-other', t.textPrimary);
            root.style.setProperty('--yt-spec-icon-inactive', t.textSecondary);
            root.style.setProperty('--yt-spec-icon-disabled', '#64748b');
            root.style.setProperty('--yt-spec-badge-chip-background', t.bgSurface);
            root.style.setProperty('--yt-spec-button-chip-background-hover', t.accentSoft);
            root.style.setProperty('--yt-spec-10-percent-layer', t.border);
            root.style.setProperty('--yt-spec-outline', t.border);
            root.style.setProperty('--ytmusic-color-white1', t.textPrimary);
            root.style.setProperty('--ytmusic-color-grey1', t.textSecondary);
            root.style.setProperty('--ytmusic-color-grey2', t.textSecondary);
        } else {
            root.style.removeProperty('--yt-spec-text-primary');
            root.style.removeProperty('--yt-spec-text-secondary');
            root.style.removeProperty('--yt-spec-text-primary-inverse');
            root.style.removeProperty('--yt-spec-icon-active-other');
            root.style.removeProperty('--yt-spec-icon-inactive');
            root.style.removeProperty('--yt-spec-icon-disabled');
            root.style.removeProperty('--yt-spec-badge-chip-background');
            root.style.removeProperty('--yt-spec-button-chip-background-hover');
            root.style.removeProperty('--yt-spec-10-percent-layer');
            root.style.removeProperty('--yt-spec-outline');
            root.style.removeProperty('--ytmusic-color-white1');
            root.style.removeProperty('--ytmusic-color-grey1');
            root.style.removeProperty('--ytmusic-color-grey2');
        }

        root.classList.toggle('ytm-pro-modern-ui', state.modernUI);
        root.classList.toggle('ytm-pro-custom-theme', state.theme !== 'default');
        root.classList.toggle('ytm-pro-light-mode', t.mode === 'light');
        root.classList.toggle('ytm-pro-adblock-enabled', state.enableAdBlock);
        root.classList.toggle('ytm-pro-hide-fab', !state.showFab);

        styleThemeElementsInDOM();
    }

    function injectGlobalStyles() {
        let style = document.getElementById('ytm-pro4-styles');
        if (!style) {
            style = document.createElement('style');
            style.id = 'ytm-pro4-styles';
            (document.head || document.documentElement).appendChild(style);
        }

        style.textContent = `
            :root {
                --ytm-pro-accent: #a855f7;
                --ytm-pro-accent-soft: rgba(168, 85, 247, 0.22);
                --ytm-pro-bg-primary: #0b0813;
                --ytm-pro-bg-secondary: #130e21;
                --ytm-pro-bg-surface: #1f1735;
                --ytm-pro-bg-glass: rgba(19, 14, 33, 0.92);
                --ytm-pro-text-primary: #f5f3ff;
                --ytm-pro-text-secondary: #c4b5fd;
                --ytm-pro-border: rgba(168, 85, 247, 0.22);
                --ytm-pro-c1: #130f24;
                --ytm-pro-c2: #a855f7;
            }

            /* =================================================================
               0. 广告容器与弹窗静音隐藏 (AdBlocker CSS)
               ================================================================= */
            html.ytm-pro-adblock-enabled ytd-rich-item-renderer:has(ytd-ad-slot-renderer),
            html.ytm-pro-adblock-enabled #player-ads,
            html.ytm-pro-adblock-enabled #panels:has(ytd-ads-engagement-panel-content-renderer),
            html.ytm-pro-adblock-enabled ytd-ad-slot-renderer,
            html.ytm-pro-adblock-enabled #masthead-ad,
            html.ytm-pro-adblock-enabled ytd-reel-video-renderer:has(ytd-ad-slot-renderer),
            html.ytm-pro-adblock-enabled tp-yt-paper-dialog:has(#feedback.ytd-enforcement-message-view-model),
            html.ytm-pro-adblock-enabled .yt-mealbar-promo-renderer,
            html.ytm-pro-adblock-enabled ytmusic-mealbar-promo-renderer,
            html.ytm-pro-adblock-enabled .ytp-ad-overlay-container,
            html.ytm-pro-adblock-enabled .ytp-ad-message-container {
                visibility: hidden !important;
                display: none !important;
                height: 0 !important;
                margin: 0 !important;
                padding: 0 !important;
            }

            /* =================================================================
               1. 修复 BUG 5：鼠标悬停歌曲封面时保留原图、自然变暗 (rgba(0,0,0,0.48)) + 缩放动效 + 白色播放/菜单图标
               为什么此前悬停时封面会消失变成纯色块？
               因为 YTM 原生将封面遮罩 #background.ytmusic-item-thumbnail-overlay-renderer 的背景色设为了 var(--ytmusic-color-blackpure) / var(--ytmusic-background)，
               而日间主题下这两个变量被改成了浅色背景且不透明度为 1，导致鼠标一指上去就用纯白/浅绿实心色块把封面彻底盖住了！
               ================================================================= */
            ytmusic-item-thumbnail-overlay-renderer,
            ytmusic-item-thumbnail-overlay-renderer #background,
            .background.ytmusic-item-thumbnail-overlay-renderer {
                background: rgba(0, 0, 0, 0.45) !important;
                background-color: rgba(0, 0, 0, 0.45) !important;
                background-image: none !important;
                transition: opacity 0.22s ease !important;
            }

            /* 非悬停且非播放状态时隐藏封面半透明黑底遮罩 */
            ytmusic-two-row-item-renderer:not(:hover) ytmusic-item-thumbnail-overlay-renderer:not([play-button-state="playing"]):not([play-button-state="loading"]),
            ytmusic-two-row-item-renderer:not(:hover) ytmusic-item-thumbnail-overlay-renderer:not([play-button-state="playing"]):not([play-button-state="loading"]) #background,
            ytmusic-responsive-list-item-renderer:not(:hover) ytmusic-item-thumbnail-overlay-renderer:not([play-button-state="playing"]):not([play-button-state="loading"]) #background {
                opacity: 0 !important;
            }

            /* 悬停或正在播放时，呈现原版柔和变暗遮罩，绝不遮盖底层封面图像 */
            ytmusic-two-row-item-renderer:hover ytmusic-item-thumbnail-overlay-renderer,
            ytmusic-two-row-item-renderer:hover ytmusic-item-thumbnail-overlay-renderer #background,
            ytmusic-responsive-list-item-renderer:hover ytmusic-item-thumbnail-overlay-renderer,
            ytmusic-responsive-list-item-renderer:hover ytmusic-item-thumbnail-overlay-renderer #background {
                opacity: 1 !important;
                background: rgba(0, 0, 0, 0.46) !important;
                background-color: rgba(0, 0, 0, 0.46) !important;
            }

            /* 确保任何状态下歌曲封面图片本身始终 100% 可见，悬停时微缩放 + 丝滑过渡 */
            ytmusic-thumbnail-renderer img,
            ytmusic-two-row-item-renderer ytmusic-thumbnail-renderer img,
            ytmusic-responsive-list-item-renderer ytmusic-thumbnail-renderer img {
                opacity: 1 !important;
                visibility: visible !important;
                transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), filter 0.24s ease !important;
            }

            ytmusic-two-row-item-renderer:hover ytmusic-thumbnail-renderer img {
                transform: scale(1.04) !important;
            }

            /* 播放小三角默认隐藏，悬停或播放时优雅浮现 */
            ytmusic-play-button-renderer.ytmusic-item-thumbnail-overlay-renderer,
            ytmusic-two-row-item-renderer ytmusic-play-button-renderer,
            ytmusic-responsive-list-item-renderer ytmusic-play-button-renderer,
            ytmusic-list-item-renderer ytmusic-play-button-renderer {
                opacity: 0 !important;
                transform: scale(0.86) !important;
                transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1) !important;
                --ytmusic-play-button-icon-color: #ffffff !important;
            }

            ytmusic-two-row-item-renderer:hover ytmusic-play-button-renderer,
            ytmusic-responsive-list-item-renderer:hover ytmusic-play-button-renderer,
            ytmusic-list-item-renderer:hover ytmusic-play-button-renderer,
            ytmusic-thumbnail-renderer:hover ytmusic-play-button-renderer,
            ytmusic-play-button-renderer:hover,
            ytmusic-play-button-renderer[state="playing"],
            ytmusic-play-button-renderer[state="loading"] {
                opacity: 1 !important;
                transform: scale(1) !important;
            }

            /* 保持封面遮罩上的播放三角与右上角三点菜单图标为纯净白色（无多余气泡框） */
            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer ytmusic-play-button-renderer,
            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer ytmusic-play-button-renderer .content-wrapper,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer .menu tp-yt-paper-icon-button,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer .menu yt-button-shape button {
                background: transparent !important;
                background-color: transparent !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer yt-icon,
            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer tp-yt-iron-icon,
            html.ytm-pro-custom-theme ytmusic-item-thumbnail-overlay-renderer svg,
            html.ytm-pro-custom-theme ytmusic-play-button-renderer .icon.ytmusic-play-button-renderer,
            html.ytm-pro-custom-theme ytmusic-play-button-renderer yt-icon,
            html.ytm-pro-custom-theme ytmusic-play-button-renderer tp-yt-iron-icon,
            html.ytm-pro-custom-theme ytmusic-play-button-renderer svg,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer:hover .menu yt-icon,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer:hover .menu tp-yt-iron-icon,
            html.ytm-pro-custom-theme ytmusic-two-row-item-renderer:hover .menu svg {
                color: #ffffff !important;
                fill: #ffffff !important;
                filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45)) !important;
            }

            /* =================================================================
               2. 主页面背景、歌曲播放页不透明隔离与首页/音乐人背景大图融合
               核心设计：
               - 将主题底色设置在最底层 html / body / ytmusic-app 上；
               - 中间层容器 (ytmusic-app-layout / #browse-page / ytmusic-immersive-header-renderer) 保持 background: transparent；
               - 背景大图组件 <ytmusic-fullbleed-thumbnail-renderer> 保持其原生的 z-index: -1，
                 这样它既能直接显示在 ytmusic-app 主题底色之上，又天然位于所有按钮、芯片、歌曲列表之下，绝不拦截任何鼠标交互！
               ================================================================= */
            html.ytm-pro-custom-theme,
            html.ytm-pro-custom-theme body,
            html.ytm-pro-custom-theme ytmusic-app,
            html.ytm-pro-custom-theme ytmusic-player-page,
            html.ytm-pro-custom-theme ytmusic-search-page {
                background: var(--ytm-pro-bg-primary) !important;
                background-color: var(--ytm-pro-bg-primary) !important;
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-app-layout,
            html.ytm-pro-custom-theme #browse-page,
            html.ytm-pro-custom-theme ytmusic-browse-response,
            html.ytm-pro-custom-theme ytmusic-section-list-renderer,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer {
                background: transparent !important;
                background-color: transparent !important;
            }

            /* 清除原版写死的纯黑渐变遮罩层，改用 mask-image 让背景大图自己渐隐融入任意主题底色 */
            html.ytm-pro-custom-theme .background-gradient.ytmusic-browse-response,
            html.ytm-pro-custom-theme .background-gradient.ytmusic-immersive-carousel-shelf-renderer,
            html.ytm-pro-custom-theme ytmusic-background-overlay-renderer,
            html.ytm-pro-custom-theme ytmusic-fullbleed-thumbnail-renderer .image-mask,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer .gradient-container,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer .gradient-container,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer .content-container-wrapper,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer .content-container-wrapper,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer .content-container,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer .content-container {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-fullbleed-thumbnail-renderer {
                background: transparent !important;
                pointer-events: none !important;
            }

            /* 当打开歌曲播放页面时，隐藏底层的全屏背景图，防止在顶栏/侧栏透出 */
            html.ytm-pro-custom-theme.ytm-pro-player-open ytmusic-fullbleed-thumbnail-renderer,
            html.ytm-pro-custom-theme ytmusic-app-layout[player-page-open] ytmusic-fullbleed-thumbnail-renderer {
                visibility: hidden !important;
                opacity: 0 !important;
            }

            /* --- A. 音乐人主页大图 (ytmusic-immersive-header-renderer) 日夜渐隐与亮度控制 --- */
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-immersive-header-renderer ytmusic-fullbleed-thumbnail-renderer,
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-visual-header-renderer ytmusic-fullbleed-thumbnail-renderer {
                -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.76) 24%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.22) 78%, rgba(0,0,0,0.04) 92%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%) !important;
                mask-image: linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.76) 24%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.22) 78%, rgba(0,0,0,0.04) 92%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%) !important;
            }

            html.ytm-pro-light-mode ytmusic-immersive-header-renderer ytmusic-fullbleed-thumbnail-renderer,
            html.ytm-pro-light-mode ytmusic-visual-header-renderer ytmusic-fullbleed-thumbnail-renderer {
                -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.96) 22%, rgba(0,0,0,0.88) 50%, rgba(0,0,0,0.36) 76%, rgba(0,0,0,0.06) 91%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%) !important;
                mask-image: linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.96) 22%, rgba(0,0,0,0.88) 50%, rgba(0,0,0,0.36) 76%, rgba(0,0,0,0.06) 91%, rgba(0,0,0,0) 99%, rgba(0,0,0,0) 100%) !important;
            }

            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-immersive-header-renderer ytmusic-fullbleed-thumbnail-renderer img,
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-visual-header-renderer ytmusic-fullbleed-thumbnail-renderer img {
                filter: brightness(0.68) contrast(1.04) !important;
            }

            html.ytm-pro-light-mode ytmusic-immersive-header-renderer ytmusic-fullbleed-thumbnail-renderer img,
            html.ytm-pro-light-mode ytmusic-visual-header-renderer ytmusic-fullbleed-thumbnail-renderer img {
                filter: brightness(1.03) saturate(1.04) !important;
            }

            /* --- B. 首页顶部氛围图 (ytmusic-browse-response) 日夜渐隐与亮度控制 ---
               夜间模式：适度压暗至与原版一致的深邃质感；
               日间模式：大幅提亮暗色调背景图并降低不透明度至 0.32，保持日间主题明亮通透、绝不发灰变暗！ */
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *) {
                opacity: 0.68 !important;
                -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 30%, rgba(0,0,0,0.28) 65%, rgba(0,0,0,0.05) 88%, rgba(0,0,0,0) 100%) !important;
                mask-image: linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 30%, rgba(0,0,0,0.28) 65%, rgba(0,0,0,0.05) 88%, rgba(0,0,0,0) 100%) !important;
            }

            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode) ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *) img {
                filter: brightness(0.72) contrast(1.05) !important;
            }

            html.ytm-pro-light-mode ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *) {
                opacity: 0.32 !important;
                -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.48) 28%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.04) 84%, rgba(0,0,0,0) 100%) !important;
                mask-image: linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.48) 28%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.04) 84%, rgba(0,0,0,0) 100%) !important;
            }

            html.ytm-pro-light-mode ytmusic-browse-response ytmusic-fullbleed-thumbnail-renderer:not(ytmusic-immersive-header-renderer *):not(ytmusic-visual-header-renderer *) img {
                filter: brightness(2.15) contrast(0.88) saturate(1.25) !important;
            }

            /* --- 常规页面（以及歌曲播放页打开时、或已向下滚动后）的顶栏与侧边栏实心毛玻璃样式 --- */
            html.ytm-pro-custom-theme ytmusic-nav-bar,
            html.ytm-pro-custom-theme #nav-bar-background.ytmusic-app-layout,
            html.ytm-pro-custom-theme .center-content.ytmusic-nav-bar,
            html.ytm-pro-custom-theme ytmusic-guide-renderer,
            html.ytm-pro-custom-theme #guide-wrapper.ytmusic-app-layout,
            html.ytm-pro-custom-theme #mini-guide-background.ytmusic-app-layout,
            html.ytm-pro-custom-theme #contentContainer.tp-yt-app-drawer {
                background: var(--ytm-pro-bg-glass) !important;
                background-color: var(--ytm-pro-bg-glass) !important;
                backdrop-filter: blur(22px) saturate(180%) !important;
                -webkit-backdrop-filter: blur(22px) saturate(180%) !important;
                border-color: var(--ytm-pro-border) !important;
                transition: background 0.22s ease, border-color 0.22s ease !important;
            }

            /* 修复 BUG 1：确保顶栏与左侧导航栏始终拥有高优先级层级与 pointer-events: auto，透明时所有按钮 100% 可点击 */
            ytmusic-nav-bar,
            #guide-wrapper.ytmusic-app-layout,
            #mini-guide.ytmusic-app-layout,
            ytmusic-guide-renderer {
                z-index: 100 !important;
                pointer-events: auto !important;
            }

            #nav-bar-background.ytmusic-app-layout,
            #nav-bar-divider.ytmusic-app-layout,
            #mini-guide-background.ytmusic-app-layout {
                pointer-events: none !important;
            }

            /* 仅当处于音乐人主页、未打开播放页 (:not(.ytm-pro-player-open):not([player-page-open])) 且未滚动 (:not([content-scrolled])) 时，顶栏和侧边栏才透明 */
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) ytmusic-nav-bar,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #nav-bar-background.ytmusic-app-layout,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #nav-bar-divider.ytmusic-app-layout,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) .center-content.ytmusic-nav-bar,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) ytmusic-guide-renderer,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #guide-wrapper.ytmusic-app-layout,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #mini-guide,
            html.ytm-pro-custom-theme.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]):not(.content-scrolled) #mini-guide-background.ytmusic-app-layout {
                background: transparent !important;
                background-color: transparent !important;
                border-color: transparent !important;
                box-shadow: none !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }

            /* 确保外层 <ytmusic-search-box> 宿主节点在任何状态下均无边框、无背景、无直角方框 */
            html.ytm-pro-custom-theme ytmusic-search-box,
            html.ytm-pro-custom-theme ytmusic-search-box:not([opened]) .search-container.ytmusic-search-box {
                background: transparent !important;
                background-color: transparent !important;
                border: none !important;
                box-shadow: none !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
            }

            /* 夜间模式下未滚动时的半透明深色磨砂胶囊搜索框（仅作用于内部圆角 .search-box） */
            html.ytm-pro-custom-theme:not(.ytm-pro-light-mode).ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]) ytmusic-search-box:not([opened]) .search-box.ytmusic-search-box {
                background: rgba(15, 15, 22, 0.48) !important;
                background-color: rgba(15, 15, 22, 0.48) !important;
                backdrop-filter: blur(14px) !important;
                -webkit-backdrop-filter: blur(14px) !important;
                border: 1px solid rgba(255, 255, 255, 0.18) !important;
                border-radius: 999px !important;
                box-shadow: none !important;
            }

            /* 日间模式下未滚动时的半透明浅色磨砂胶囊搜索框（仅作用于内部圆角 .search-box） */
            html.ytm-pro-light-mode.ytm-pro-has-immersive:not(.ytm-pro-player-open) ytmusic-app-layout:not([player-page-open]):not([content-scrolled]) ytmusic-search-box:not([opened]) .search-box.ytmusic-search-box {
                background: rgba(255, 255, 255, 0.68) !important;
                background-color: rgba(255, 255, 255, 0.68) !important;
                backdrop-filter: blur(14px) !important;
                -webkit-backdrop-filter: blur(14px) !important;
                border: 1px solid rgba(0, 0, 0, 0.14) !important;
                border-radius: 999px !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-player-bar,
            html.ytm-pro-custom-theme #player-bar-background.ytmusic-app-layout,
            html.ytm-pro-custom-theme ytmusic-player-expanding-menu {
                background: var(--ytm-pro-bg-glass) !important;
                background-color: var(--ytm-pro-bg-glass) !important;
                backdrop-filter: blur(24px) saturate(180%) !important;
                -webkit-backdrop-filter: blur(24px) saturate(180%) !important;
                border-top: 1px solid var(--ytm-pro-border) !important;
            }

            /* 进度条与选中强调色 */
            html.ytm-pro-custom-theme #progress-bar.ytmusic-player-bar,
            html.ytm-pro-custom-theme .volume-slider.ytmusic-player-bar,
            html.ytm-pro-custom-theme .expand-volume-slider.ytmusic-player-bar {
                --paper-slider-active-color: var(--ytm-pro-accent) !important;
                --paper-slider-knob-color: var(--ytm-pro-accent) !important;
                --paper-slider-knob-start-color: var(--ytm-pro-accent) !important;
                --paper-slider-knob-start-border-color: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-custom-theme #primaryProgress.tp-yt-paper-progress {
                background-color: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-custom-theme tp-yt-paper-tab.iron-selected,
            html.ytm-pro-custom-theme ytmusic-guide-entry-renderer[active] .title.ytmusic-guide-entry-renderer,
            html.ytm-pro-custom-theme ytmusic-guide-entry-renderer[active] tp-yt-iron-icon,
            html.ytm-pro-custom-theme ytmusic-guide-entry-renderer[active] yt-icon {
                color: var(--ytm-pro-accent) !important;
                fill: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-custom-theme tp-yt-paper-tabs {
                --paper-tabs-selection-bar-color: var(--ytm-pro-accent) !important;
            }

            /* =================================================================
               3. 修复 BUG 4：仅对原版带胶囊的按钮应用气泡，严格保持「排序」与普通图标按钮无气泡
               ================================================================= */
            html.ytm-pro-custom-theme ytmusic-chip-cloud-chip-renderer a,
            html.ytm-pro-custom-theme ytmusic-chip-cloud-chip-renderer button,
            html.ytm-pro-custom-theme a.ytmusic-content-update-chip,
            html.ytm-pro-custom-theme ytmusic-navigation-button-renderer button,
            html.ytm-pro-custom-theme ytmusic-guide-renderer yt-button-shape button,
            html.ytm-pro-custom-theme ytmusic-guide-renderer yt-button-shape a,
            html.ytm-pro-custom-theme ytmusic-guide-renderer tp-yt-paper-button,
            html.ytm-pro-custom-theme ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape button,
            html.ytm-pro-custom-theme ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape a,
            html.ytm-pro-custom-theme ytmusic-carousel-shelf-basic-header-renderer .more-button tp-yt-paper-button,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer yt-button-shape button:not(ytmusic-menu-renderer *),
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer yt-button-shape a:not(ytmusic-menu-renderer *),
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer ytmusic-subscribe-button-renderer tp-yt-paper-button,
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer yt-button-shape button:not(ytmusic-menu-renderer *),
            html.ytm-pro-custom-theme ytmusic-visual-header-renderer yt-button-shape a:not(ytmusic-menu-renderer *),
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--filled,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--tonal,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--outline {
                background: var(--ytm-pro-bg-surface) !important;
                background-color: var(--ytm-pro-bg-surface) !important;
                color: var(--ytm-pro-text-primary) !important;
                border: 1.5px solid var(--ytm-pro-border) !important;
                border-radius: 999px !important;
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05) !important;
                transition: all 0.18s ease !important;
            }

            /* 严格保持歌单「排序」按钮、底部播放栏按钮、三点菜单按钮、纯文本按钮【无气泡】 */
            html.ytm-pro-custom-theme ytmusic-sort-filter-button-renderer,
            html.ytm-pro-custom-theme button.ytmusic-sort-filter-button-renderer,
            html.ytm-pro-custom-theme ytmusic-menu-renderer tp-yt-paper-icon-button,
            html.ytm-pro-custom-theme ytmusic-menu-renderer yt-button-shape button,
            html.ytm-pro-custom-theme yt-button-shape button.yt-spec-button-shape-next--text,
            html.ytm-pro-custom-theme yt-button-shape button.yt-spec-button-shape-next--icon-only-default,
            html.ytm-pro-custom-theme ytmusic-player-bar yt-button-shape button,
            html.ytm-pro-custom-theme ytmusic-player-bar tp-yt-paper-button,
            html.ytm-pro-custom-theme ytmusic-player-bar tp-yt-paper-icon-button {
                background: transparent !important;
                background-color: transparent !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-sort-filter-button-renderer,
            html.ytm-pro-custom-theme button.ytmusic-sort-filter-button-renderer,
            html.ytm-pro-custom-theme button.ytmusic-sort-filter-button-renderer *,
            html.ytm-pro-custom-theme yt-button-shape button,
            html.ytm-pro-custom-theme yt-button-shape a.yt-spec-button-shape-next,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next__button-text-content,
            html.ytm-pro-custom-theme yt-button-shape yt-formatted-string,
            html.ytm-pro-custom-theme yt-button-shape span,
            html.ytm-pro-custom-theme yt-button-shape yt-icon,
            html.ytm-pro-custom-theme yt-button-shape svg,
            html.ytm-pro-custom-theme tp-yt-paper-button,
            html.ytm-pro-custom-theme tp-yt-paper-button yt-formatted-string {
                color: var(--ytm-pro-text-primary) !important;
                fill: currentColor !important;
            }

            /* 仅针对轮播区右侧的【左右翻页圆形箭头按钮】(.previous-items-button / .next-items-button) */
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.previous-items-button,
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.next-items-button,
            html.ytm-pro-custom-theme .previous-items-button.ytmusic-carousel,
            html.ytm-pro-custom-theme .next-items-button.ytmusic-carousel {
                background: var(--ytm-pro-bg-surface) !important;
                background-color: var(--ytm-pro-bg-surface) !important;
                color: var(--ytm-pro-text-primary) !important;
                border: 1.5px solid var(--ytm-pro-border) !important;
                border-radius: 50% !important;
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06) !important;
                opacity: 1 !important;
            }

            html.ytm-pro-custom-theme tp-yt-paper-icon-button.previous-items-button[disabled],
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.next-items-button[disabled],
            html.ytm-pro-custom-theme .previous-items-button.ytmusic-carousel[disabled],
            html.ytm-pro-custom-theme .next-items-button.ytmusic-carousel[disabled] {
                opacity: 0.45 !important;
                background: var(--ytm-pro-bg-surface) !important;
                border: 1.5px solid var(--ytm-pro-border) !important;
            }

            /* 胶囊按钮悬停态 */
            html.ytm-pro-custom-theme ytmusic-chip-cloud-chip-renderer:hover a,
            html.ytm-pro-custom-theme ytmusic-chip-cloud-chip-renderer[is-selected] a,
            html.ytm-pro-custom-theme ytmusic-navigation-button-renderer:hover button,
            html.ytm-pro-custom-theme ytmusic-guide-renderer yt-button-shape button:hover,
            html.ytm-pro-custom-theme ytmusic-carousel-shelf-basic-header-renderer .more-button yt-button-shape button:hover,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--filled:hover,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--tonal:hover,
            html.ytm-pro-custom-theme yt-button-shape .yt-spec-button-shape-next--outline:hover,
            html.ytm-pro-custom-theme ytmusic-immersive-header-renderer yt-button-shape a:hover,
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.previous-items-button:not([disabled]):hover,
            html.ytm-pro-custom-theme tp-yt-paper-icon-button.next-items-button:not([disabled]):hover {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
                border-color: var(--ytm-pro-accent) !important;
                color: var(--ytm-pro-accent) !important;
            }

            /* =================================================================
               4. 日间模式 (Light Mode) 与排序下拉菜单、弹出框文字对比度全方位适配
               ================================================================= */
            html.ytm-pro-light-mode {
                --ytmusic-text-primary: var(--ytm-pro-text-primary) !important;
                --ytmusic-text-secondary: var(--ytm-pro-text-secondary) !important;
                --ytmusic-text-disabled: #64748b !important;
                --ytmusic-divider: var(--ytm-pro-border) !important;
                --iron-icon-fill-color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-light-mode yt-touch-feedback-shape,
            html.ytm-pro-light-mode .yt-spec-touch-feedback-shape__hover,
            html.ytm-pro-light-mode .yt-spec-touch-feedback-shape__fill {
                display: none !important;
            }

            /* 主标题、歌名、导航栏文字 */
            html.ytm-pro-light-mode yt-formatted-string,
            html.ytm-pro-light-mode .title,
            html.ytm-pro-light-mode .song-title,
            html.ytm-pro-light-mode .title.ytmusic-player-bar,
            html.ytm-pro-light-mode .title.ytmusic-carousel-shelf-basic-header-renderer,
            html.ytm-pro-light-mode .title.ytmusic-immersive-header-renderer,
            html.ytm-pro-light-mode .title.ytmusic-header-renderer,
            html.ytm-pro-light-mode .tab-content.tp-yt-paper-tab,
            html.ytm-pro-light-mode .yt-core-attributed-string {
                color: var(--ytm-pro-text-primary) !important;
            }

            /* 副标题、歌手名、底部播放栏歌手链接 */
            html.ytm-pro-light-mode .subtitle,
            html.ytm-pro-light-mode .byline,
            html.ytm-pro-light-mode .byline.ytmusic-player-bar,
            html.ytm-pro-light-mode .byline.ytmusic-player-bar a,
            html.ytm-pro-light-mode .byline.ytmusic-player-bar yt-formatted-string,
            html.ytm-pro-light-mode .content-info-wrapper.ytmusic-player-bar .byline,
            html.ytm-pro-light-mode .content-info-wrapper.ytmusic-player-bar a.yt-simple-endpoint,
            html.ytm-pro-light-mode ytmusic-two-row-item-renderer .subtitle,
            html.ytm-pro-light-mode ytmusic-two-row-item-renderer .subtitle a,
            html.ytm-pro-light-mode ytmusic-two-row-item-renderer .subtitle yt-formatted-string,
            html.ytm-pro-light-mode .secondary-flex-columns yt-formatted-string,
            html.ytm-pro-light-mode .secondary-flex-columns a,
            html.ytm-pro-light-mode .fixed-columns yt-formatted-string,
            html.ytm-pro-light-mode .time-info.ytmusic-player-bar,
            html.ytm-pro-light-mode .strapline.ytmusic-carousel-shelf-basic-header-renderer,
            html.ytm-pro-light-mode .description.ytmusic-immersive-header-renderer {
                color: var(--ytm-pro-text-secondary) !important;
            }

            /* 全站常规 SVG 图标深色化（排除封面悬浮遮罩内的白色图标） */
            html.ytm-pro-light-mode yt-icon:not(ytmusic-item-thumbnail-overlay-renderer *):not(ytmusic-play-button-renderer *),
            html.ytm-pro-light-mode .yt-icon-shape:not(ytmusic-item-thumbnail-overlay-renderer *):not(ytmusic-play-button-renderer *),
            html.ytm-pro-light-mode tp-yt-iron-icon:not(ytmusic-item-thumbnail-overlay-renderer *):not(ytmusic-play-button-renderer *),
            html.ytm-pro-light-mode tp-yt-paper-icon-button:not(ytmusic-item-thumbnail-overlay-renderer *),
            html.ytm-pro-light-mode button.yt-icon-button:not(ytmusic-item-thumbnail-overlay-renderer *) {
                color: var(--ytm-pro-text-primary) !important;
                fill: var(--ytm-pro-text-primary) !important;
            }

            /* 修复日间模式下搜索框点开后出现多余直角阴影框的问题 */
            html.ytm-pro-light-mode ytmusic-search-box {
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box:not([opened]) .search-container.ytmusic-search-box {
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box:not([opened]) .search-box.ytmusic-search-box {
                background: var(--ytm-pro-bg-secondary) !important;
                border: 1px solid var(--ytm-pro-border) !important;
                border-radius: 999px !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box[opened] .search-container.ytmusic-search-box {
                background: var(--ytm-pro-bg-secondary) !important;
                border: 1px solid var(--ytm-pro-border) !important;
                border-radius: 16px !important;
                overflow: hidden !important;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14) !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box[opened] .search-box.ytmusic-search-box {
                background: var(--ytm-pro-bg-secondary) !important;
                border: none !important;
                border-bottom: 1px solid var(--ytm-pro-border) !important;
                border-radius: 0 !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box input,
            html.ytm-pro-light-mode ytmusic-search-box #input {
                color: var(--ytm-pro-text-primary) !important;
                caret-color: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box input::placeholder,
            html.ytm-pro-light-mode ytmusic-search-box #input::placeholder {
                color: var(--ytm-pro-text-secondary) !important;
            }

            html.ytm-pro-light-mode ytmusic-search-box[opened] #suggestions,
            html.ytm-pro-light-mode ytmusic-search-suggestion {
                background: var(--ytm-pro-bg-secondary) !important;
                color: var(--ytm-pro-text-primary) !important;
                border: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-light-mode ytmusic-search-suggestion:hover {
                background: var(--ytm-pro-accent-soft) !important;
            }

            /* 修复头像设置小菜单 (ytd-multi-page-menu-renderer)、歌单「排序」下拉菜单与右键菜单在所有主题下的背景与字体对比度 */
            html.ytm-pro-custom-theme ytd-multi-page-menu-renderer,
            html.ytm-pro-custom-theme #container.ytd-multi-page-menu-renderer,
            html.ytm-pro-custom-theme #header.ytd-multi-page-menu-renderer,
            html.ytm-pro-custom-theme #sections.ytd-multi-page-menu-renderer,
            html.ytm-pro-custom-theme ytd-active-account-header-renderer,
            html.ytm-pro-custom-theme yt-multi-page-menu-section-renderer,
            html.ytm-pro-custom-theme ytd-compact-link-renderer,
            html.ytm-pro-custom-theme ytd-toggle-theme-compact-link-renderer,
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-renderer,
            html.ytm-pro-custom-theme #items.ytmusic-multi-select-menu-renderer,
            html.ytm-pro-custom-theme ytmusic-menu-popup-renderer,
            html.ytm-pro-custom-theme tp-yt-paper-listbox,
            html.ytm-pro-custom-theme #items.ytmusic-menu-popup-renderer,
            html.ytm-pro-custom-theme .dropdown-content.ytmusic-dropdown-renderer,
            html.ytm-pro-custom-theme ytmusic-dropdown-item-renderer,
            html.ytm-pro-custom-theme #contentWrapper.tp-yt-iron-dropdown > *,
            html.ytm-pro-custom-theme ytmusic-dialog #content.ytmusic-dialog > * {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                color: var(--ytm-pro-text-primary) !important;
                border-color: var(--ytm-pro-border) !important;
            }

            html.ytm-pro-custom-theme ytd-multi-page-menu-renderer *,
            html.ytm-pro-custom-theme ytd-active-account-header-renderer *,
            html.ytm-pro-custom-theme ytd-compact-link-renderer *,
            html.ytm-pro-custom-theme ytd-toggle-theme-compact-link-renderer * {
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytd-active-account-header-renderer #manage-account,
            html.ytm-pro-custom-theme ytd-active-account-header-renderer #manage-account * {
                color: var(--ytm-pro-accent) !important;
            }

            html.ytm-pro-custom-theme ytd-compact-link-renderer:hover,
            html.ytm-pro-custom-theme ytd-compact-link-renderer tp-yt-paper-item:hover,
            html.ytm-pro-custom-theme ytd-toggle-theme-compact-link-renderer:hover {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
            }

            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer,
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer *,
            html.ytm-pro-custom-theme ytmusic-menu-navigation-item-renderer,
            html.ytm-pro-custom-theme ytmusic-menu-navigation-item-renderer *,
            html.ytm-pro-custom-theme ytmusic-menu-service-item-renderer,
            html.ytm-pro-custom-theme ytmusic-menu-service-item-renderer *,
            html.ytm-pro-custom-theme ytmusic-toggle-menu-service-item-renderer,
            html.ytm-pro-custom-theme ytmusic-toggle-menu-service-item-renderer *,
            html.ytm-pro-custom-theme ytmusic-dropdown-item-renderer,
            html.ytm-pro-custom-theme ytmusic-dropdown-item-renderer * {
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer[selected],
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer[is-selected],
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer.iron-selected,
            html.ytm-pro-custom-theme ytmusic-multi-select-menu-item-renderer:hover,
            html.ytm-pro-custom-theme ytmusic-menu-navigation-item-renderer:hover,
            html.ytm-pro-custom-theme ytmusic-menu-service-item-renderer:hover,
            html.ytm-pro-custom-theme ytmusic-toggle-menu-service-item-renderer:hover,
            html.ytm-pro-custom-theme ytmusic-dropdown-item-renderer:hover {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
            }

            /* =================================================================
               4.5 全站多页面 UI 统一适配（搜索结果页、我的频道、探索页、专辑/歌单详情页、播放队列与弹窗）
               ================================================================= */

            /* A. 搜索结果页顶部标签栏与向下滚动吸顶横栏
               修复 v6.7/v6.8 回归问题：未吸顶的 ytmusic-header-renderer 与 ytmusic-chip-cloud-renderer（如首页上方的心情标签栏）必须保持完全透明，绝不画出实心矩形色块！ */
            html.ytm-pro-custom-theme ytmusic-header-renderer:not([is-stuck]),
            html.ytm-pro-custom-theme ytmusic-header-renderer:not([is-stuck]) .header.ytmusic-header-renderer,
            html.ytm-pro-custom-theme ytmusic-chip-cloud-renderer:not([is-stuck]),
            html.ytm-pro-custom-theme ytmusic-chip-cloud-renderer:not([is-stuck]) .container.ytmusic-chip-cloud-renderer {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-tabs,
            html.ytm-pro-custom-theme ytmusic-tabs.stuck,
            html.ytm-pro-custom-theme ytmusic-tabs[stuck],
            html.ytm-pro-custom-theme .tab-container.ytmusic-tabs,
            html.ytm-pro-custom-theme #tabs.ytmusic-tabbed-search-results-renderer,
            html.ytm-pro-custom-theme ytmusic-header-renderer[is-stuck],
            html.ytm-pro-custom-theme ytmusic-header-renderer[is-stuck] .header.ytmusic-header-renderer,
            html.ytm-pro-custom-theme ytmusic-chip-cloud-renderer[is-stuck],
            html.ytm-pro-custom-theme ytmusic-chip-cloud-renderer[is-stuck] .container.ytmusic-chip-cloud-renderer {
                background: var(--ytm-pro-bg-primary) !important;
                background-color: var(--ytm-pro-bg-primary) !important;
                background-image: none !important;
                border-bottom-color: var(--ytm-pro-border) !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-tabs .tab.ytmusic-tabs,
            html.ytm-pro-custom-theme tp-yt-paper-tab {
                color: var(--ytm-pro-text-secondary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-tabs .tab.selected.ytmusic-tabs,
            html.ytm-pro-custom-theme tp-yt-paper-tab.iron-selected,
            html.ytm-pro-custom-theme tp-yt-paper-tab.iron-selected .tab-content {
                color: var(--ytm-pro-accent) !important;
                font-weight: 600 !important;
            }

            html.ytm-pro-custom-theme ytmusic-tabs .tab.selected.ytmusic-tabs {
                border-bottom-color: var(--ytm-pro-accent) !important;
            }

            /* B. 搜索结果「最佳匹配」大卡片 (ytmusic-card-shelf-renderer) 与我的频道「个性化电台」横幅 (ytmusic-immersive-carousel-shelf-renderer)
               外层容器统一 16px 圆角边框，内层 .main-card-container 与 .undercard-container 同步使用 var(--ytm-pro-bg-secondary) 且无独立圆角，彻底消除左白右黑或黑灰渐变！ */
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .backdrop-container,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .card-container,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .card-content-container,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .container,
            html.ytm-pro-custom-theme ytmusic-statement-banner-renderer {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                background-image: none !important;
                border: 1.5px solid var(--ytm-pro-border) !important;
                border-radius: 16px !important;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05) !important;
                overflow: hidden !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .main-card-container,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .undercard-container,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .content-wrapper {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                background-image: none !important;
                border: none !important;
                border-radius: 0 !important;
                box-shadow: none !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .undercard-container {
                border-left: 1px solid var(--ytm-pro-border) !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .overlay,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .linear-gradient,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .radial-gradient,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .image-mask,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .background-gradient,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .background-gradient,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .linear-gradient,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .radial-gradient,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .image-mask {
                background: transparent !important;
                background-color: transparent !important;
                background-image: none !important;
            }

            /* 彻底隐藏卡片内部自带的纯黑渐变遮罩组件 ytmusic-background-overlay-renderer 与背景层 */
            html.ytm-pro-custom-theme ytmusic-background-overlay-renderer,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer ytmusic-background-overlay-renderer,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer ytmusic-background-overlay-renderer,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer ytmusic-fullbleed-thumbnail-renderer,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer ytmusic-fullbleed-thumbnail-renderer {
                display: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .title,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .header-title,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .title,
            html.ytm-pro-custom-theme ytmusic-data-bound-header-renderer .title {
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .subtitle,
            html.ytm-pro-custom-theme ytmusic-card-shelf-renderer .subtitle *,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .subtitle,
            html.ytm-pro-custom-theme ytmusic-immersive-carousel-shelf-renderer .description,
            html.ytm-pro-custom-theme ytmusic-data-bound-header-renderer .subtitle,
            html.ytm-pro-custom-theme ytmusic-data-bound-header-renderer .subscriber-count {
                color: var(--ytm-pro-text-secondary) !important;
            }

            /* C. 探索页导航块 (新发行 / 排行榜 / 心情和流派)、专辑与歌单详情页头部 */
            html.ytm-pro-custom-theme ytmusic-navigation-button-renderer button {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                border: 1px solid var(--ytm-pro-border) !important;
                border-radius: 12px !important;
                color: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-navigation-button-renderer button * {
                color: var(--ytm-pro-text-primary) !important;
                fill: var(--ytm-pro-text-primary) !important;
            }

            html.ytm-pro-custom-theme ytmusic-responsive-header-renderer,
            html.ytm-pro-custom-theme ytmusic-detail-header-renderer,
            html.ytm-pro-custom-theme ytmusic-editable-playlist-detail-header-renderer,
            html.ytm-pro-custom-theme ytmusic-data-bound-header-renderer,
            html.ytm-pro-custom-theme ytmusic-two-column-browse-results-renderer {
                background: transparent !important;
                background-color: transparent !important;
            }

            /* D. 播放页右侧队列 (接下来播放 / 歌词 / 相关内容) 与正在播放高亮行 */
            html.ytm-pro-custom-theme ytmusic-player-queue-item {
                border-radius: 10px !important;
                border-bottom: 1px solid var(--ytm-pro-border) !important;
            }

            html.ytm-pro-custom-theme ytmusic-player-queue-item[selected],
            html.ytm-pro-custom-theme ytmusic-player-queue-item[play-button-state="playing"],
            html.ytm-pro-custom-theme ytmusic-player-queue-item:hover {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
            }

            html.ytm-pro-custom-theme ytmusic-tab-renderer,
            html.ytm-pro-custom-theme ytmusic-Queue-header-renderer,
            html.ytm-pro-custom-theme .autoplay.ytmusic-tab-renderer {
                background: transparent !important;
                color: var(--ytm-pro-text-primary) !important;
            }

            /* E. 全站弹窗 (新建歌单、添加到播放列表、设置弹窗、底部提示条 Toast) */
            html.ytm-pro-custom-theme tp-yt-paper-dialog,
            html.ytm-pro-custom-theme ytmusic-dialog,
            html.ytm-pro-custom-theme ytmusic-add-to-playlist-renderer,
            html.ytm-pro-custom-theme ytmusic-new-playlist-service-form-renderer,
            html.ytm-pro-custom-theme ytmusic-settings-page,
            html.ytm-pro-custom-theme tp-yt-paper-toast {
                background: var(--ytm-pro-bg-secondary) !important;
                background-color: var(--ytm-pro-bg-secondary) !important;
                color: var(--ytm-pro-text-primary) !important;
                border: 1px solid var(--ytm-pro-border) !important;
                border-radius: 16px !important;
            }

            html.ytm-pro-custom-theme tp-yt-paper-dialog *,
            html.ytm-pro-custom-theme ytmusic-add-to-playlist-renderer *,
            html.ytm-pro-custom-theme ytmusic-new-playlist-service-form-renderer *,
            html.ytm-pro-custom-theme tp-yt-paper-toast * {
                color: var(--ytm-pro-text-primary) !important;
            }

            /* 底部播放栏未加载缓冲轨道 */
            html.ytm-pro-light-mode #progressContainer.tp-yt-paper-progress {
                background: rgba(0, 0, 0, 0.12) !important;
            }
            html.ytm-pro-light-mode #secondaryProgress.tp-yt-paper-progress {
                background: rgba(0, 0, 0, 0.22) !important;
            }

            html.ytm-pro-light-mode ytmusic-logo img.logo {
                filter: invert(0.88) hue-rotate(180deg) !important;
            }

            /* =================================================================
               5. 修复 BUG 3：现代圆角去除外层容器背景与阴影边框，透明边缘图片绝不产生多余外框
               ================================================================= */
            html.ytm-pro-custom-theme ytmusic-thumbnail-renderer,
            html.ytm-pro-custom-theme yt-img-shadow,
            html.ytm-pro-custom-theme #song-image.ytmusic-player,
            html.ytm-pro-custom-theme #song-image.ytmusic-player yt-img-shadow,
            html.ytm-pro-custom-theme #song-media-window.ytmusic-player,
            html.ytm-pro-custom-theme ytmusic-player {
                background: transparent !important;
                background-color: transparent !important;
                box-shadow: none !important;
                border: none !important;
            }

            html.ytm-pro-modern-ui ytmusic-thumbnail-renderer,
            html.ytm-pro-modern-ui ytmusic-thumbnail-renderer img,
            html.ytm-pro-modern-ui a.image-wrapper.ytmusic-two-row-item-renderer,
            html.ytm-pro-modern-ui .image-wrapper.ytmusic-two-row-item-renderer,
            html.ytm-pro-modern-ui #song-image.ytmusic-player,
            html.ytm-pro-modern-ui #song-image.ytmusic-player img,
            html.ytm-pro-modern-ui .image.ytmusic-two-row-item-renderer {
                border-radius: 12px !important;
                overflow: hidden !important;
                background: transparent !important;
                background-color: transparent !important;
                box-shadow: none !important;
                border: none !important;
            }

            /* 修复鼠标指向视频/歌曲时变暗遮罩变成方角的问题：让遮罩层与缩略图保持完全一致的圆角裁剪 */
            html.ytm-pro-modern-ui ytmusic-item-thumbnail-overlay-renderer,
            html.ytm-pro-modern-ui ytmusic-item-thumbnail-overlay-renderer #background,
            html.ytm-pro-modern-ui .background.ytmusic-item-thumbnail-overlay-renderer {
                border-radius: 12px !important;
                overflow: hidden !important;
            }

            html.ytm-pro-modern-ui ytmusic-responsive-list-item-renderer {
                border-radius: 10px !important;
                margin: 2px 0 !important;
                transition: background-color 0.18s ease !important;
            }

            html.ytm-pro-modern-ui ytmusic-responsive-list-item-renderer:hover {
                background-color: var(--ytm-pro-accent-soft) !important;
            }

            /* =================================================================
               6. 悬浮球 (FAB) 与控制面板样式
               ================================================================= */
            #ytm-pro-fab {
                position: fixed;
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: linear-gradient(135deg, var(--ytm-pro-c1) 0%, var(--ytm-pro-accent) 100%);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35), 0 0 0 1.5px rgba(255, 255, 255, 0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: grab;
                z-index: 2147483646;
                user-select: none;
                transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, opacity 0.2s ease;
                opacity: 0.9;
            }

            #ytm-pro-fab:active {
                cursor: grabbing;
            }

            #ytm-pro-fab:hover {
                transform: scale(1.08);
                opacity: 1;
            }

            #ytm-pro-fab.active {
                transform: rotate(90deg) scale(1.05);
                opacity: 1;
            }

            #ytm-pro-fab svg {
                width: 21px;
                height: 21px;
                fill: #ffffff;
                pointer-events: none;
                filter: drop-shadow(0 1px 3px rgba(0,0,0,0.45));
            }

            #ytm-pro-panel {
                position: fixed;
                width: 320px;
                max-height: calc(100vh - 24px);
                overflow-y: auto;
                overscroll-behavior: contain;
                touch-action: pan-y;
                box-sizing: border-box;
                background: rgba(18, 18, 24, 0.94);
                backdrop-filter: blur(26px) saturate(180%);
                -webkit-backdrop-filter: blur(26px) saturate(180%);
                border: 1px solid rgba(255, 255, 255, 0.14);
                border-radius: 18px;
                padding: 15px 16px;
                color: #f3f4f6;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
                z-index: 2147483645;
                opacity: 0;
                transform: scale(0.95);
                pointer-events: none;
                transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
                user-select: none;
            }

            #ytm-pro-panel::-webkit-scrollbar {
                width: 4px;
            }
            #ytm-pro-panel::-webkit-scrollbar-thumb {
                background: rgba(255,255,255,0.2);
                border-radius: 4px;
            }

            #ytm-pro-panel.open {
                opacity: 1;
                transform: scale(1);
                pointer-events: auto;
            }

            .ytm-pro-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 10px;
                padding-bottom: 8px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            }

            .ytm-pro-title {
                font-size: 13.5px;
                font-weight: 700;
                color: #ffffff;
                letter-spacing: 0.3px;
            }

            .ytm-pro-badge {
                font-size: 10px;
                font-weight: 600;
                padding: 2px 7px;
                border-radius: 99px;
                background: var(--ytm-pro-accent-soft);
                color: #ffffff;
                border: 1px solid var(--ytm-pro-accent);
            }

            .ytm-pro-section-title {
                font-size: 11px;
                font-weight: 600;
                color: #9ca3af;
                margin: 9px 0 6px 0;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }

            /* --- 纯图标拼色主题球网格 (无文字) --- */
            .ytm-pro-swatches {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                padding: 4px 2px;
            }

            .ytm-pro-swatch {
                width: 24px;
                height: 24px;
                border-radius: 50%;
                cursor: pointer;
                position: relative;
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35), inset 0 0 0 1px rgba(255, 255, 255, 0.25);
                transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
                flex-shrink: 0;
            }

            .ytm-pro-swatch:hover {
                transform: scale(1.16);
            }

            .ytm-pro-swatch.active {
                transform: scale(1.18);
                box-shadow: 0 0 0 2px #121218, 0 0 0 4px var(--ytm-pro-accent);
            }

            /* 自定义调色盘展开栏 */
            .ytm-pro-custom-picker {
                display: none;
                align-items: center;
                justify-content: space-between;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
                padding: 6px 10px;
                margin-top: 8px;
                font-size: 11.5px;
            }

            .ytm-pro-custom-picker.show {
                display: flex;
            }

            .ytm-pro-color-item {
                display: flex;
                align-items: center;
                gap: 6px;
                color: #d1d5db;
            }

            .ytm-pro-color-item input[type="color"] {
                -webkit-appearance: none;
                border: none;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                cursor: pointer;
                background: none;
                padding: 0;
            }

            .ytm-pro-color-item input[type="color"]::-webkit-color-swatch-wrapper {
                padding: 0;
            }

            .ytm-pro-color-item input[type="color"]::-webkit-color-swatch {
                border: 1px solid rgba(255,255,255,0.3);
                border-radius: 50%;
            }

            /* --- 专业均衡器 (Equalizer) 样式 --- */
            .ytm-pro-eq-presets {
                display: flex;
                gap: 5px;
                margin-bottom: 7px;
                flex-wrap: wrap;
            }

            .ytm-pro-eq-chip {
                padding: 3px 8px;
                border-radius: 8px;
                font-size: 11px;
                background: rgba(255, 255, 255, 0.06);
                color: #d1d5db;
                border: 1px solid rgba(255, 255, 255, 0.08);
                cursor: pointer;
                transition: all 0.15s ease;
            }

            .ytm-pro-eq-chip:hover {
                background: rgba(255, 255, 255, 0.12);
            }

            .ytm-pro-eq-chip.active {
                background: var(--ytm-pro-accent-soft);
                color: #ffffff;
                border-color: var(--ytm-pro-accent);
                font-weight: 600;
            }

            .ytm-pro-eq-rack {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: rgba(0, 0, 0, 0.28);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 12px;
                padding: 9px 12px 7px 12px;
            }

            .ytm-pro-eq-band {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
            }

            .ytm-pro-eq-val {
                font-size: 10px;
                color: #e5e7eb;
                font-variant-numeric: tabular-nums;
                height: 12px;
            }

            .ytm-pro-eq-slider-wrap {
                height: 74px;
                width: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .ytm-pro-eq-slider {
                -webkit-appearance: none;
                width: 68px;
                height: 4px;
                background: rgba(255, 255, 255, 0.16);
                border-radius: 4px;
                transform: rotate(-90deg);
                cursor: pointer;
            }

            .ytm-pro-eq-slider::-webkit-slider-thumb {
                -webkit-appearance: none;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: var(--ytm-pro-accent);
                box-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
            }

            .ytm-pro-eq-freq {
                font-size: 10px;
                color: #9ca3af;
            }

            /* 前置音量增益滑块 */
            .ytm-pro-preamp-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-top: 6px;
                font-size: 11.5px;
                color: #d1d5db;
            }

            .ytm-pro-preamp-slider {
                flex: 1;
                margin: 0 10px;
                -webkit-appearance: none;
                height: 4px;
                background: rgba(255, 255, 255, 0.15);
                border-radius: 4px;
                cursor: pointer;
            }

            .ytm-pro-preamp-slider::-webkit-slider-thumb {
                -webkit-appearance: none;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: var(--ytm-pro-accent);
            }

            /* 开关行 */
            .ytm-pro-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 4.5px 0;
                font-size: 12px;
                color: #e5e7eb;
            }

            .ytm-pro-switch {
                position: relative;
                width: 36px;
                height: 20px;
                background: rgba(100, 116, 139, 0.42);
                border: 1px solid rgba(100, 116, 139, 0.55);
                box-sizing: border-box;
                border-radius: 99px;
                cursor: pointer;
                transition: background 0.2s ease, border-color 0.2s ease;
                flex-shrink: 0;
            }

            .ytm-pro-switch.checked {
                border-color: var(--ytm-pro-accent);
            }

            /* 原生设置开关 tp-yt-paper-toggle-button 未选中状态在日间模式下的清晰对比度 */
            html.ytm-pro-custom-theme tp-yt-paper-toggle-button {
                --paper-toggle-button-checked-bar-color: var(--ytm-pro-accent) !important;
                --paper-toggle-button-checked-button-color: var(--ytm-pro-accent) !important;
                --paper-toggle-button-unchecked-bar-color: #94a3b8 !important;
                --paper-toggle-button-unchecked-button-color: #ffffff !important;
            }

            .ytm-pro-switch.checked {
                background: var(--ytm-pro-accent);
            }

            .ytm-pro-switch::after {
                content: '';
                position: absolute;
                top: 2px;
                left: 2px;
                width: 14px;
                height: 14px;
                background: #ffffff;
                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
                border-radius: 50%;
                transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
            }

            .ytm-pro-switch.checked::after {
                transform: translateX(16px);
            }

            /* 修复原生「设置」弹窗左侧选中项在日间模式下的深灰黑底看不清问题 */
            html.ytm-pro-custom-theme ytmusic-settings-page tp-yt-paper-item.category-menu-item.iron-selected,
            html.ytm-pro-custom-theme ytmusic-settings-page tp-yt-paper-item.category-menu-item.ytm-pro-active-tab {
                background: var(--ytm-pro-accent-soft) !important;
                background-color: var(--ytm-pro-accent-soft) !important;
                color: var(--ytm-pro-accent) !important;
                font-weight: 600 !important;
            }

            html.ytm-pro-custom-theme ytmusic-settings-page tp-yt-paper-item.category-menu-item {
                color: var(--ytm-pro-text-primary) !important;
                border-radius: 8px !important;
                margin: 2px 6px !important;
            }

            /* 隐藏悬浮球状态 */
            html.ytm-pro-hide-fab #ytm-pro-fab,
            html.ytm-pro-hide-fab #ytm-pro-panel {
                display: none !important;
            }

            /* 原生「设置 -> ✨ 增强套件」内嵌面板样式 */
            #ytm-pro-native-settings-pane {
                padding: 18px 24px 28px 24px;
                color: var(--ytm-pro-text-primary, #ffffff);
                font-family: Roboto, Noto Naskh Arabic UI, Arial, sans-serif;
                box-sizing: border-box;
                width: 100%;
            }

            .ytm-pro-ns-group-title {
                font-size: 12px;
                font-weight: 600;
                color: var(--ytm-pro-accent, #a855f7);
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin: 18px 0 8px 0;
            }

            .ytm-pro-ns-group-title:first-child {
                margin-top: 0;
            }

            .ytm-pro-ns-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 13px 0;
                border-bottom: 1px solid var(--ytm-pro-border, rgba(255,255,255,0.12));
                gap: 16px;
            }

            .ytm-pro-ns-item-info {
                display: flex;
                flex-direction: column;
                gap: 3px;
            }

            .ytm-pro-ns-item-title {
                font-size: 14px;
                font-weight: 500;
                color: var(--ytm-pro-text-primary, #ffffff);
            }

            .ytm-pro-ns-item-desc {
                font-size: 12px;
                color: var(--ytm-pro-text-secondary, #9ca3af);
            }

            .ytm-pro-ns-btn {
                padding: 6px 14px;
                border-radius: 999px;
                font-size: 12px;
                font-weight: 600;
                cursor: pointer;
                background: var(--ytm-pro-bg-surface, #1f1735);
                color: var(--ytm-pro-text-primary, #ffffff);
                border: 1px solid var(--ytm-pro-border, rgba(255,255,255,0.2));
                transition: all 0.15s ease;
            }

            .ytm-pro-ns-btn:hover {
                background: var(--ytm-pro-accent-soft);
                border-color: var(--ytm-pro-accent);
                color: var(--ytm-pro-accent);
            }

            /* 底部缓存状态栏 */
            .ytm-pro-footer {
                margin-top: 8px;
                padding-top: 8px;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 11px;
                color: #9ca3af;
            }

            .ytm-pro-clear-btn {
                padding: 3px 9px;
                border-radius: 7px;
                background: rgba(239, 68, 68, 0.16);
                color: #fca5a5;
                border: 1px solid rgba(239, 68, 68, 0.3);
                cursor: pointer;
                font-size: 10.5px;
                font-weight: 600;
            }

            .ytm-pro-clear-btn:hover {
                background: rgba(239, 68, 68, 0.3);
                color: #ffffff;
            }
        `;
        applyThemeVariables();
    }

    // =========================================================================
    // 8. 构建悬浮球与控制面板 (含严格屏幕边缘碰撞停止机制)
    // =========================================================================
    function updateStatsUI() {
        const storedMB = (cacheStats.totalStoredBytes / (1024 * 1024)).toFixed(1);
        const savedMB = (cacheStats.savedBytes / (1024 * 1024)).toFixed(1);
        const text = `缓存 ${storedMB}MB · 已省 ${savedMB}MB`;
        const statsEl = document.getElementById('ytm-pro-cache-stats');
        if (statsEl) statsEl.textContent = text;
        const nsStatsEl = document.getElementById('ytm-pro-ns-cache-stats');
        if (nsStatsEl) nsStatsEl.textContent = `当前已缓存音频 ${storedMB} MB · 累计节省流量 ${savedMB} MB（上限 500 MB）`;
    }

    function syncAllSettingsUI() {
        document.querySelectorAll('.ytm-pro-switch[data-setting-key]').forEach((sw) => {
            const key = sw.dataset.settingKey;
            if (key in state) {
                sw.classList.toggle('checked', Boolean(state[key]));
            }
        });
        document.querySelectorAll('.ytm-pro-swatch[data-theme-key]').forEach((dot) => {
            dot.classList.toggle('active', dot.dataset.themeKey === state.theme);
        });
        document.querySelectorAll('.ytm-pro-custom-picker').forEach((picker) => {
            picker.classList.toggle('show', state.theme === 'custom');
        });
        updateStatsUI();
    }

    function createToggleRow(label, key, onChange) {
        const row = document.createElement('div');
        row.className = 'ytm-pro-row';

        const text = document.createElement('span');
        text.textContent = label;

        const sw = document.createElement('div');
        sw.className = 'ytm-pro-switch' + (state[key] ? ' checked' : '');
        sw.dataset.settingKey = key;
        sw.onclick = (e) => {
            e.stopPropagation();
            state[key] = !state[key];
            Config.set(key.replace(/([A-Z])/g, '-$1').toLowerCase(), state[key]);
            syncAllSettingsUI();
            if (onChange) onChange(state[key]);
        };

        row.append(text, sw);
        return row;
    }

    function injectFloatingUI() {
        if (!document.body) return;

        // Collapse stale/duplicate nodes and keep both UI elements directly under body.
        const fabs = Array.from(document.querySelectorAll('#ytm-pro-fab'));
        const panels = Array.from(document.querySelectorAll('#ytm-pro-panel'));
        const existingFab = fabs[0];
        const existingPanel = panels[0];
        fabs.slice(1).forEach((el) => el.remove());
        panels.slice(1).forEach((el) => el.remove());
        if (existingFab && existingPanel) {
            if (existingFab.parentElement !== document.body) document.body.appendChild(existingFab);
            if (existingPanel.parentElement !== document.body) document.body.appendChild(existingPanel);
            return;
        }
        if (existingFab) existingFab.remove();
        if (existingPanel) existingPanel.remove();

        ['ytm-ultimate-control-bar'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.remove();
        });

        const fab = document.createElement('div');
        fab.id = 'ytm-pro-fab';
        const fabSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        fabSvg.setAttribute('viewBox', '0 0 24 24');
        const fabPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        fabPath.setAttribute('d', 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z');
        fabSvg.appendChild(fabPath);
        fab.appendChild(fabSvg);

        const panel = document.createElement('div');
        panel.id = 'ytm-pro-panel';

        const stopProp = (e) => e.stopPropagation();
        panel.addEventListener('mousedown', stopProp);
        panel.addEventListener('click', stopProp);
        panel.addEventListener('wheel', stopProp, { passive: true });
        panel.addEventListener('touchmove', stopProp, { passive: true });

        const header = document.createElement('div');
        header.className = 'ytm-pro-header';
        const headerTitle = document.createElement('span');
        headerTitle.className = 'ytm-pro-title';
        headerTitle.textContent = 'YTM 终极控制中心';
        const headerBadge = document.createElement('span');
        headerBadge.className = 'ytm-pro-badge';
        headerBadge.textContent = 'Opus · 免打扰 · 无缝循环';
        header.append(headerTitle, headerBadge);
        panel.appendChild(header);

        // --- A. 纯图标拼色主题选择区 ---
        const themeTitle = document.createElement('div');
        themeTitle.className = 'ytm-pro-section-title';
        const themeTitleSpan = document.createElement('span');
        themeTitleSpan.textContent = '主题配色';
        themeTitle.appendChild(themeTitleSpan);
        panel.appendChild(themeTitle);

        const swatchBar = document.createElement('div');
        swatchBar.className = 'ytm-pro-swatches';

        const customPickerRow = document.createElement('div');
        customPickerRow.className = 'ytm-pro-custom-picker' + (state.theme === 'custom' ? ' show' : '');

        Object.entries(THEMES).forEach(([key, t]) => {
            const dot = document.createElement('div');
            dot.className = 'ytm-pro-swatch' + (state.theme === key ? ' active' : '');
            dot.dataset.themeKey = key;
            dot.style.background = `linear-gradient(135deg, ${t.c1} 50%, ${t.c2} 50%)`;
            dot.onclick = () => {
                state.theme = key;
                Config.set('theme', key);
                swatchBar.querySelectorAll('.ytm-pro-swatch').forEach(s => s.classList.toggle('active', s.dataset.themeKey === key));
                customPickerRow.classList.remove('show');
                applyThemeVariables();
                clampPanelAndFabPosition();
            };
            swatchBar.appendChild(dot);
        });

        const customDot = document.createElement('div');
        customDot.className = 'ytm-pro-swatch' + (state.theme === 'custom' ? ' active' : '');
        customDot.dataset.themeKey = 'custom';
        customDot.style.background = 'conic-gradient(#f43f5e, #f59e0b, #10b981, #06b6d4, #6366f1, #a855f7, #f43f5e)';
        customDot.onclick = () => {
            state.theme = 'custom';
            Config.set('theme', 'custom');
            swatchBar.querySelectorAll('.ytm-pro-swatch').forEach(s => s.classList.toggle('active', s.dataset.themeKey === 'custom'));
            customPickerRow.classList.add('show');
            applyThemeVariables();
            clampPanelAndFabPosition();
        };
        swatchBar.appendChild(customDot);
        panel.appendChild(swatchBar);

        const bgLabel = document.createElement('label');
        bgLabel.className = 'ytm-pro-color-item';
        const bgSpan = document.createElement('span');
        bgSpan.textContent = '背景';
        const bgColorInput = document.createElement('input');
        bgColorInput.type = 'color';
        bgColorInput.id = 'ytm-pro-col-bg';
        bgColorInput.value = state.customPrimary;
        bgLabel.append(bgSpan, bgColorInput);

        const accLabel = document.createElement('label');
        accLabel.className = 'ytm-pro-color-item';
        const accSpan = document.createElement('span');
        accSpan.textContent = '强调色';
        const accColorInput = document.createElement('input');
        accColorInput.type = 'color';
        accColorInput.id = 'ytm-pro-col-acc';
        accColorInput.value = state.customAccent;
        accLabel.append(accSpan, accColorInput);

        customPickerRow.append(bgLabel, accLabel);
        panel.appendChild(customPickerRow);

        const bgInput = customPickerRow.querySelector('#ytm-pro-col-bg');
        const accInput = customPickerRow.querySelector('#ytm-pro-col-acc');
        bgInput.oninput = (e) => {
            state.customPrimary = e.target.value;
            Config.set('custom-bg', state.customPrimary);
            applyThemeVariables();
        };
        accInput.oninput = (e) => {
            state.customAccent = e.target.value;
            Config.set('custom-accent', state.customAccent);
            applyThemeVariables();
        };

        // --- B. 5 段图形均衡器 (Equalizer) 与预设方案 ---
        const eqTitle = document.createElement('div');
        eqTitle.className = 'ytm-pro-section-title';
        const eqTitleSpan = document.createElement('span');
        eqTitleSpan.textContent = '均衡器音效 (EQ)';
        eqTitle.appendChild(eqTitleSpan);
        panel.appendChild(eqTitle);

        const presetRow = document.createElement('div');
        presetRow.className = 'ytm-pro-eq-presets';

        const eqSliderEls = [];
        const eqValEls = [];

        function applyEqPreset(presetKey) {
            const preset = EQ_PRESETS[presetKey];
            if (!preset) return;
            state.eqPreset = presetKey;
            state.eqGains = [...preset.gains];
            Config.set('eq-preset', presetKey);
            Config.set('eq-gains', state.eqGains);

            presetRow.querySelectorAll('.ytm-pro-eq-chip').forEach(c => {
                c.classList.toggle('active', c.dataset.preset === presetKey);
            });

            state.eqGains.forEach((g, idx) => {
                if (eqSliderEls[idx]) eqSliderEls[idx].value = g;
                if (eqValEls[idx]) eqValEls[idx].textContent = (g > 0 ? `+${g}` : `${g}`);
            });

            syncAudioEngine();
        }

        Object.entries(EQ_PRESETS).forEach(([key, p]) => {
            const chip = document.createElement('div');
            chip.className = 'ytm-pro-eq-chip' + (state.eqPreset === key ? ' active' : '');
            chip.dataset.preset = key;
            chip.textContent = p.name;
            chip.onclick = () => applyEqPreset(key);
            presetRow.appendChild(chip);
        });
        panel.appendChild(presetRow);

        const eqRack = document.createElement('div');
        eqRack.className = 'ytm-pro-eq-rack';

        EQ_FREQS.forEach((freq, idx) => {
            const band = document.createElement('div');
            band.className = 'ytm-pro-eq-band';

            const valSpan = document.createElement('span');
            valSpan.className = 'ytm-pro-eq-val';
            const initGain = Number(state.eqGains[idx]) || 0;
            valSpan.textContent = initGain > 0 ? `+${initGain}` : `${initGain}`;
            eqValEls.push(valSpan);

            const sliderWrap = document.createElement('div');
            sliderWrap.className = 'ytm-pro-eq-slider-wrap';

            const slider = document.createElement('input');
            slider.type = 'range';
            slider.className = 'ytm-pro-eq-slider';
            slider.min = -12;
            slider.max = 12;
            slider.step = 1;
            slider.value = initGain;
            eqSliderEls.push(slider);

            slider.oninput = (e) => {
                const v = parseInt(e.target.value, 10);
                state.eqGains[idx] = v;
                state.eqPreset = 'custom';
                Config.set('eq-preset', 'custom');
                Config.set('eq-gains', state.eqGains);
                valSpan.textContent = v > 0 ? `+${v}` : `${v}`;
                presetRow.querySelectorAll('.ytm-pro-eq-chip').forEach(c => c.classList.remove('active'));
                syncAudioEngine();
            };

            sliderWrap.appendChild(slider);

            const freqSpan = document.createElement('span');
            freqSpan.className = 'ytm-pro-eq-freq';
            freqSpan.textContent = EQ_LABELS[idx];

            band.append(valSpan, sliderWrap, freqSpan);
            eqRack.appendChild(band);
        });
        panel.appendChild(eqRack);

        // 前置音量增益滑块
        const preampRow = document.createElement('div');
        preampRow.className = 'ytm-pro-preamp-row';
        const preampLbl = document.createElement('span');
        preampLbl.textContent = '音量增益';
        const preampSlider = document.createElement('input');
        preampSlider.type = 'range';
        preampSlider.className = 'ytm-pro-preamp-slider';
        preampSlider.min = 1.0;
        preampSlider.max = 4.0;
        preampSlider.step = 0.1;
        preampSlider.value = state.preamp;
        const preampVal = document.createElement('span');
        preampVal.textContent = `${state.preamp.toFixed(1)}x`;
        preampSlider.oninput = (e) => {
            const v = parseFloat(e.target.value);
            state.preamp = v;
            Config.set('preamp', v);
            preampVal.textContent = `${v.toFixed(1)}x`;
            syncAudioEngine();
        };
        preampRow.append(preampLbl, preampSlider, preampVal);
        panel.appendChild(preampRow);

        // --- C. 功能开关区 ---
        const featTitle = document.createElement('div');
        featTitle.className = 'ytm-pro-section-title';
        featTitle.textContent = '播放增强与界面设置';
        panel.appendChild(featTitle);

        panel.appendChild(createToggleRow('显示桌面悬浮球 (可在网页设置中重开)', 'showFab', () => {
            applyThemeVariables();
        }));
        panel.appendChild(createToggleRow('禁止自动暂停询问 (不间断播放)', 'disableAutoPause', (val) => {
            if (val) messagesRunner();
        }));
        panel.appendChild(createToggleRow('自动跳过广告与移除推广弹窗', 'enableAdBlock', () => applyThemeVariables()));
        panel.appendChild(createToggleRow('现代圆角与悬停动效', 'modernUI', () => applyThemeVariables()));
        panel.appendChild(createToggleRow('本地缓存最近播放歌曲', 'enableCache'));
        panel.appendChild(createToggleRow('强制 Opus 高码率音质', 'forceOpus'));

        const footer = document.createElement('div');
        footer.className = 'ytm-pro-footer';
        const statsSpan = document.createElement('span');
        statsSpan.id = 'ytm-pro-cache-stats';
        statsSpan.textContent = '缓存 0.0MB · 已省 0.0MB';
        const clearBtn = document.createElement('button');
        clearBtn.className = 'ytm-pro-clear-btn';
        clearBtn.textContent = '清空缓存';
        clearBtn.onclick = () => clearAllAudioCache();
        footer.append(statsSpan, clearBtn);
        panel.appendChild(footer);

        document.body.append(fab, panel);

        // =====================================================================
        // 严格边界碰撞约束：悬浮球与悬浮面板底端/四边接触屏幕边缘时立即停止，绝不超出屏幕
        // =====================================================================
        const EDGE_MARGIN = 14;
        const FAB_SIZE = 44;

        // 实时计算页面核心 UI 安全区域（自动避开顶部导航栏、左侧导航栏、底部播放条与右侧滚动条）
        function getSafeUIBounds() {
            const navBar = document.querySelector('ytmusic-nav-bar');
            const playerBar = document.querySelector('ytmusic-player-bar');
            const miniGuide = document.querySelector('#mini-guide');
            const guideWrapper = document.querySelector('#guide-wrapper');

            let safeTop = EDGE_MARGIN;
            if (navBar) {
                const navRect = navBar.getBoundingClientRect();
                if (navRect.bottom > 0 && navRect.bottom < 120) {
                    safeTop = Math.max(EDGE_MARGIN, Math.ceil(navRect.bottom + 10));
                }
            }

            let safeBottom = window.innerHeight - EDGE_MARGIN;
            if (playerBar) {
                const barRect = playerBar.getBoundingClientRect();
                if (barRect.height > 0 && barRect.top < window.innerHeight) {
                    safeBottom = Math.min(safeBottom, Math.floor(barRect.top - 10));
                }
            }

            let safeLeft = EDGE_MARGIN;
            const activeGuide = (guideWrapper && guideWrapper.offsetWidth > 0) ? guideWrapper : miniGuide;
            if (activeGuide) {
                const gRect = activeGuide.getBoundingClientRect();
                if (gRect.right > 0 && gRect.right < 300) {
                    safeLeft = Math.max(EDGE_MARGIN, Math.ceil(gRect.right + 10));
                }
            }

            const safeRight = window.innerWidth - 18;
            return { safeTop, safeBottom, safeLeft, safeRight };
        }

        function setFabPositionClamped(x, y) {
            const { safeTop, safeBottom, safeLeft, safeRight } = getSafeUIBounds();
            const maxX = Math.max(safeLeft, safeRight - FAB_SIZE);
            const maxY = Math.max(safeTop, safeBottom - FAB_SIZE);
            const clampedX = Math.max(safeLeft, Math.min(maxX, x));
            const clampedY = Math.max(safeTop, Math.min(maxY, y));
            fab.style.left = `${clampedX}px`;
            fab.style.top = `${clampedY}px`;
            fab.style.right = 'auto';
            fab.style.bottom = 'auto';
            state.fabX = clampedX;
            state.fabY = clampedY;
        }

        function clampPanelAndFabPosition() {
            const { safeTop, safeBottom, safeLeft, safeRight } = getSafeUIBounds();
            const initX = state.fabX >= 0 ? state.fabX : (safeRight - FAB_SIZE - 8);
            const initY = state.fabY >= 0 ? state.fabY : Math.round((safeTop + safeBottom - FAB_SIZE) * 0.42);
            setFabPositionClamped(initX, initY);

            // 动态限制悬浮窗最大高度，确保绝不压住顶部搜索栏或底部播放控制条
            const availableHeight = Math.max(260, safeBottom - safeTop);
            panel.style.maxHeight = `${availableHeight}px`;

            const fabRect = fab.getBoundingClientRect();
            const panelWidth = panel.offsetWidth || 320;
            const panelHeight = Math.min(panel.offsetHeight || 440, availableHeight);

            // 优先将悬浮窗放置在悬浮球的【左侧或右侧 12px 处】，确保悬浮球绝不遮挡面板内部的按钮（如 ACG 按钮）！
            const isFabOnRightHalf = (fabRect.left + fabRect.width / 2) >= (window.innerWidth / 2);
            let targetLeft;
            if (isFabOnRightHalf) {
                targetLeft = fabRect.left - panelWidth - 12;
                if (targetLeft < safeLeft) {
                    targetLeft = Math.max(safeLeft, safeRight - panelWidth);
                }
            } else {
                targetLeft = fabRect.right + 12;
                if (targetLeft + panelWidth > safeRight) {
                    targetLeft = Math.max(safeLeft, safeRight - panelWidth);
                }
            }

            // 垂直方向跟随悬浮球居中展开，并严格钳制在 [safeTop, safeBottom - panelHeight] 安全区内，自动避开顶栏与底部播放栏
            let targetTop = Math.round(fabRect.top + (fabRect.height / 2) - (panelHeight / 2));
            const maxPanelTop = Math.max(safeTop, safeBottom - panelHeight);
            targetTop = Math.max(safeTop, Math.min(maxPanelTop, targetTop));

            panel.style.left = `${targetLeft}px`;
            panel.style.top = `${targetTop}px`;
            panel.style.right = 'auto';
            panel.style.bottom = 'auto';
        }

        clampPanelAndFabPosition();

        let isDragging = false;
        let hasMoved = false;
        let startX = 0, startY = 0, origLeft = 0, origTop = 0;

        fab.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            isDragging = true;
            hasMoved = false;
            startX = e.clientX;
            startY = e.clientY;
            const rect = fab.getBoundingClientRect();
            origLeft = rect.left;
            origTop = rect.top;
            e.preventDefault();
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
                hasMoved = true;
                setFabPositionClamped(origLeft + dx, origTop + dy);
                if (panel.classList.contains('open')) {
                    clampPanelAndFabPosition();
                }
            }
        });

        window.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            if (hasMoved) {
                Config.set('fab-x', state.fabX);
                Config.set('fab-y', state.fabY);
            }
        });

        window.addEventListener('resize', () => {
            clampPanelAndFabPosition();
        });

        const setPanelOpen = (open) => {
            panel.classList.toggle('open', open);
            fab.classList.toggle('active', open);
            if (open) {
                clampPanelAndFabPosition();
                updateStatsUI();
            }
        };

        fab.addEventListener('click', (e) => {
            e.stopPropagation();
            if (hasMoved) return;
            setPanelOpen(!panel.classList.contains('open'));
        });

        document.addEventListener('click', () => {
            if (panel.classList.contains('open')) setPanelOpen(false);
        });

        updateStatsUI();
    }

    // =========================================================================
    // 8.5 注入网页自带「设置 (ytmusic-settings-page)」专属菜单页 (✨ 增强套件)
    // =========================================================================
    function createNativeSettingToggleItem(titleText, descText, key, onChange) {
        const item = document.createElement('div');
        item.className = 'ytm-pro-ns-item';

        const info = document.createElement('div');
        info.className = 'ytm-pro-ns-item-info';

        const title = document.createElement('div');
        title.className = 'ytm-pro-ns-item-title';
        title.textContent = titleText;

        const desc = document.createElement('div');
        desc.className = 'ytm-pro-ns-item-desc';
        desc.textContent = descText;

        info.append(title, desc);

        const sw = document.createElement('div');
        sw.className = 'ytm-pro-switch' + (state[key] ? ' checked' : '');
        sw.dataset.settingKey = key;
        sw.onclick = (e) => {
            e.stopPropagation();
            state[key] = !state[key];
            Config.set(key.replace(/([A-Z])/g, '-$1').toLowerCase(), state[key]);
            syncAllSettingsUI();
            if (onChange) onChange(state[key]);
        };

        item.append(info, sw);
        return item;
    }

    function injectNativeSettingsIntegration() {
        const settingsPage = document.querySelector('ytmusic-settings-page');
        if (!settingsPage) return;

        const categoryMenu = settingsPage.querySelector('#category-menu, tp-yt-paper-listbox.category-menu, tp-yt-paper-listbox');
        const categoryRenderer = settingsPage.querySelector('ytmusic-setting-category-collection-renderer');
        if (!categoryMenu || !categoryRenderer || !categoryRenderer.parentElement) return;

        const contentHost = categoryRenderer.parentElement;

        // 1. 注入右侧设置内容面板 #ytm-pro-native-settings-pane
        let customPane = contentHost.querySelector('#ytm-pro-native-settings-pane');
        if (!customPane) {
            customPane = document.createElement('div');
            customPane.id = 'ytm-pro-native-settings-pane';
            customPane.style.display = 'none';

            // --- 分组 1：悬浮球与主题外观 ---
            const g1 = document.createElement('div');
            g1.className = 'ytm-pro-ns-group-title';
            g1.textContent = '悬浮球与主题配色';
            customPane.appendChild(g1);

            customPane.appendChild(createNativeSettingToggleItem(
                '显示桌面悬浮球图标',
                '关闭后将隐藏页面上的悬浮球，你随时可以在当前「设置 → ✨ 增强套件」中重新开启或调整所有功能',
                'showFab',
                () => applyThemeVariables()
            ));

            // 重置悬浮球位置行
            const posItem = document.createElement('div');
            posItem.className = 'ytm-pro-ns-item';
            const posInfo = document.createElement('div');
            posInfo.className = 'ytm-pro-ns-item-info';
            const posTitle = document.createElement('div');
            posTitle.className = 'ytm-pro-ns-item-title';
            posTitle.textContent = '悬浮球位置管理';
            const posDesc = document.createElement('div');
            posDesc.className = 'ytm-pro-ns-item-desc';
            posDesc.textContent = '将桌面悬浮球恢复至右侧默认安全位置，或立即展开悬浮调音面板';
            posInfo.append(posTitle, posDesc);

            const posBtnGroup = document.createElement('div');
            posBtnGroup.style.display = 'flex';
            posBtnGroup.style.gap = '8px';

            const resetPosBtn = document.createElement('button');
            resetPosBtn.className = 'ytm-pro-ns-btn';
            resetPosBtn.textContent = '重置位置';
            resetPosBtn.onclick = () => {
                state.fabX = -1;
                state.fabY = -1;
                Config.set('fab-x', -1);
                Config.set('fab-y', -1);
                state.showFab = true;
                Config.set('show-fab', true);
                applyThemeVariables();
                syncAllSettingsUI();
                window.dispatchEvent(new Event('resize'));
            };

            posBtnGroup.appendChild(resetPosBtn);
            posItem.append(posInfo, posBtnGroup);
            customPane.appendChild(posItem);

            // 主题配色选择行
            const themeItem = document.createElement('div');
            themeItem.className = 'ytm-pro-ns-item';
            themeItem.style.flexDirection = 'column';
            themeItem.style.alignItems = 'stretch';

            const themeTop = document.createElement('div');
            themeTop.style.display = 'flex';
            themeTop.style.alignItems = 'center';
            themeTop.style.justifyContent = 'space-between';

            const themeInfo = document.createElement('div');
            themeInfo.className = 'ytm-pro-ns-item-info';
            const themeLbl = document.createElement('div');
            themeLbl.className = 'ytm-pro-ns-item-title';
            themeLbl.textContent = '全局日夜主题色板';
            const themeSub = document.createElement('div');
            themeSub.className = 'ytm-pro-ns-item-desc';
            themeSub.textContent = '支持 5 款暗黑主题、4 款高对比度日间主题与自定义调色盘';
            themeInfo.append(themeLbl, themeSub);

            const nsSwatchBar = document.createElement('div');
            nsSwatchBar.className = 'ytm-pro-swatches';
            nsSwatchBar.style.gap = '8px';

            const nsCustomPicker = document.createElement('div');
            nsCustomPicker.className = 'ytm-pro-custom-picker' + (state.theme === 'custom' ? ' show' : '');

            Object.entries(THEMES).forEach(([key, t]) => {
                const dot = document.createElement('div');
                dot.className = 'ytm-pro-swatch' + (state.theme === key ? ' active' : '');
                dot.dataset.themeKey = key;
                dot.style.background = `linear-gradient(135deg, ${t.c1} 50%, ${t.c2} 50%)`;
                dot.onclick = () => {
                    state.theme = key;
                    Config.set('theme', key);
                    syncAllSettingsUI();
                    applyThemeVariables();
                };
                nsSwatchBar.appendChild(dot);
            });

            const nsCustomDot = document.createElement('div');
            nsCustomDot.className = 'ytm-pro-swatch' + (state.theme === 'custom' ? ' active' : '');
            nsCustomDot.dataset.themeKey = 'custom';
            nsCustomDot.style.background = 'conic-gradient(#f43f5e, #f59e0b, #10b981, #06b6d4, #6366f1, #a855f7, #f43f5e)';
            nsCustomDot.onclick = () => {
                state.theme = 'custom';
                Config.set('theme', 'custom');
                syncAllSettingsUI();
                applyThemeVariables();
            };
            nsSwatchBar.appendChild(nsCustomDot);

            themeTop.append(themeInfo, nsSwatchBar);

            const bgLabel = document.createElement('label');
            bgLabel.className = 'ytm-pro-color-item';
            const bgSpan = document.createElement('span');
            bgSpan.textContent = '自定义背景色';
            const bgColorInput = document.createElement('input');
            bgColorInput.type = 'color';
            bgColorInput.value = state.customPrimary;
            bgColorInput.oninput = (e) => {
                state.customPrimary = e.target.value;
                Config.set('custom-bg', state.customPrimary);
                applyThemeVariables();
            };
            bgLabel.append(bgSpan, bgColorInput);

            const accLabel = document.createElement('label');
            accLabel.className = 'ytm-pro-color-item';
            const accSpan = document.createElement('span');
            accSpan.textContent = '自定义强调色';
            const accColorInput = document.createElement('input');
            accColorInput.type = 'color';
            accColorInput.value = state.customAccent;
            accColorInput.oninput = (e) => {
                state.customAccent = e.target.value;
                Config.set('custom-accent', state.customAccent);
                applyThemeVariables();
            };
            accLabel.append(accSpan, accColorInput);

            nsCustomPicker.append(bgLabel, accLabel);
            themeItem.append(themeTop, nsCustomPicker);
            customPane.appendChild(themeItem);

            // --- 分组 2：播放增强与自动化 ---
            const g2 = document.createElement('div');
            g2.className = 'ytm-pro-ns-group-title';
            g2.textContent = '播放增强与免打扰';
            customPane.appendChild(g2);

            customPane.appendChild(createNativeSettingToggleItem(
                '禁止自动暂停询问 (Disable AutoPause)',
                '彻底屏蔽「视频已暂停。是否继续观看？」弹窗，支持全天候后台不间断听歌',
                'disableAutoPause',
                (val) => { if (val) messagesRunner(); }
            ));

            customPane.appendChild(createNativeSettingToggleItem(
                '自动跳过广告与移除推广弹窗 (Ad Skipper)',
                '自动静音加速跳过音频/视频贴片广告，并隐藏页面推广横幅与反拦截提示',
                'enableAdBlock',
                () => applyThemeVariables()
            ));

            customPane.appendChild(createNativeSettingToggleItem(
                '现代圆角与封面悬停动效',
                '为专辑封面与歌单列表启用柔和圆角及鼠标悬停变暗缩放动效',
                'modernUI',
                () => applyThemeVariables()
            ));

            customPane.appendChild(createNativeSettingToggleItem(
                '强制 Opus 高码率音质',
                '屏蔽 AAC 低码率音频流，优先请求 WebM/Opus (251) 高解析度音频流',
                'forceOpus'
            ));

            // --- 分组 3：本地缓存管理 ---
            const g3 = document.createElement('div');
            g3.className = 'ytm-pro-ns-group-title';
            g3.textContent = '本地音频缓存 (IndexedDB)';
            customPane.appendChild(g3);

            customPane.appendChild(createNativeSettingToggleItem(
                '本地缓存最近播放歌曲',
                '将已播放的音频分片缓存在本地浏览器 IndexedDB 中，单曲循环或重播时零流量秒加载',
                'enableCache'
            ));

            const cacheManageItem = document.createElement('div');
            cacheManageItem.className = 'ytm-pro-ns-item';
            const cacheInfo = document.createElement('div');
            cacheInfo.className = 'ytm-pro-ns-item-info';
            const cacheTitle = document.createElement('div');
            cacheTitle.className = 'ytm-pro-ns-item-title';
            cacheTitle.textContent = '缓存空间占用与清理';
            const cacheDesc = document.createElement('div');
            cacheDesc.className = 'ytm-pro-ns-item-desc';
            cacheDesc.id = 'ytm-pro-ns-cache-stats';
            cacheDesc.textContent = '当前已缓存音频 0.0 MB · 累计节省流量 0.0 MB（上限 500 MB）';
            cacheInfo.append(cacheTitle, cacheDesc);

            const nsClearBtn = document.createElement('button');
            nsClearBtn.className = 'ytm-pro-ns-btn';
            nsClearBtn.textContent = '清空本地缓存';
            nsClearBtn.onclick = () => clearAllAudioCache();

            cacheManageItem.append(cacheInfo, nsClearBtn);
            customPane.appendChild(cacheManageItem);

            contentHost.appendChild(customPane);
        }

        // 2. 在左侧分类菜单注入「✨ 增强套件」入口项
        let menuTab = categoryMenu.querySelector('#ytm-pro-settings-menu-item');
        if (!menuTab) {
            menuTab = document.createElement('tp-yt-paper-item');
            menuTab.id = 'ytm-pro-settings-menu-item';
            menuTab.className = 'category-menu-item style-scope ytmusic-settings-page';
            menuTab.setAttribute('role', 'option');
            menuTab.setAttribute('tabindex', '0');
            menuTab.style.cursor = 'pointer';
            menuTab.textContent = '✨ 增强套件';

            menuTab.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();

                // 取消原生分类选中态，激活「✨ 增强套件」选中态
                categoryMenu.querySelectorAll('tp-yt-paper-item.category-menu-item').forEach((item) => {
                    if (item !== menuTab) {
                        item.classList.remove('iron-selected');
                        item.removeAttribute('aria-selected');
                    }
                });
                menuTab.classList.add('iron-selected', 'ytm-pro-active-tab');

                categoryRenderer.style.display = 'none';
                customPane.style.display = 'block';
                syncAllSettingsUI();
                styleThemeElementsInDOM();
            }, true);

            // 点击左侧任何原生分类项时，自动切回原生设置内容面板
            categoryMenu.addEventListener('click', (e) => {
                const clickedNativeItem = e.target && e.target.closest('tp-yt-paper-item.category-menu-item:not(#ytm-pro-settings-menu-item)');
                if (clickedNativeItem) {
                    menuTab.classList.remove('iron-selected', 'ytm-pro-active-tab');
                    customPane.style.display = 'none';
                    categoryRenderer.style.display = '';
                }
            }, true);

            categoryMenu.appendChild(menuTab);
        }
    }

    // =========================================================================
    // 9. 全局初始化与监听
    // =========================================================================
    let styleDebounceTimer = null;
    function tick() {
        if (!document.getElementById('ytm-pro4-styles')) {
            injectGlobalStyles();
        }
        document.querySelectorAll('video').forEach(bindVideoEvents);
        syncVideoLoopState();
        injectFloatingUI();
        injectNativeSettingsIntegration();

        clearTimeout(styleDebounceTimer);
        styleDebounceTimer = setTimeout(() => {
            styleThemeElementsInDOM();
            injectNativeSettingsIntegration();
            messagesRunner();
        }, 60);
    }

    const observer = new MutationObserver(() => {
        tick();
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['player-page-open', 'player-ui-state', 'content-scrolled', 'opened', 'repeat-mode', 'state']
    });

    window.addEventListener('scroll', () => {
        syncImmersiveArtistHeaderDOM();
    }, { passive: true });

    window.addEventListener('yt-navigate-finish', () => {
        setTimeout(() => {
            styleThemeElementsInDOM();
            messagesRunner();
        }, 80);
    });

    document.addEventListener('mousedown', () => {
        syncAudioEngine();
        if (navigator.storage && navigator.storage.persist) {
            navigator.storage.persist().catch(() => {});
        }
    }, { once: true });

    openCacheDB().catch(() => {});

    if (document.readyState !== 'loading') {
        injectGlobalStyles();
        tick();
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            injectGlobalStyles();
            tick();
        });
    }

    console.log(`${LOG_PREFIX} 终极增强套件 v7.0 已加载`);
})();
    }

    async function runAutoplayOff() {
// ==UserScript==
// @name         efem360 YouTube Otomatik Oynatmayı Kapat
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube'da oynatma listeleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts videolarında otomatik oynatmayı devre dışı bırakır.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js
// @run-at       document-idle
// ==/UserScript==

"use strict";

const querySelectorAsync = (function () {
	const callbacks = new Set();
	const observer = new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			for (const node of mutation.addedNodes) {
				if (node.nodeType !== Node.ELEMENT_NODE) continue;
				for (const entry of Array.from(callbacks)) {
					const match = node.matches(entry.selector) ? node : node.querySelector(entry.selector);
					if (!match) continue;
					clearTimeout(entry.timer);
					callbacks.delete(entry);
					entry.resolve(match);
				}
				if (!callbacks.size) observer.disconnect();
			}
		}
	});

	return function (selector, timeoutMs = 10000) {
		const existing = document.querySelector(selector);
		if (existing) return Promise.resolve(existing);
		return new Promise((resolve, reject) => {
			const entry = { selector, resolve, timer: null };
			entry.timer = setTimeout(() => {
				callbacks.delete(entry);
				if (!callbacks.size) observer.disconnect();
				reject(new Error('Element wait timed out: ' + selector));
			}, timeoutMs);
			callbacks.add(entry);
			observer.observe(document, { childList: true, subtree: true });
		});
	};
})();

const button = document.createElement("button");
button.classList.add("ytp-button");
button.style.width = "40px";
button.style.height = "100%";
const container = document.createElement("div");
container.classList.add("ytp-autonav-toggle-button-container");
const inner = document.createElement("div");
inner.classList.add("ytp-autonav-toggle-button");
inner.style.margin = "0 auto";
button.appendChild(container).appendChild(inner);

const manager = await querySelectorAsync("yt-playlist-manager", 10000);
const originalAutoAdvance = manager.canAutoAdvance_;
let state = false;
const channelPlayers = new Map();
let preview = null;
let previewParent = null;
let previewNextSibling = null;
let shorts = null;
let originalShortsLoop = null;
let shortsObserver = null;

function setState(newState) {
	state = newState;
	manager.set("canAutoAdvance_", state);
	inner.setAttribute("aria-checked", state.toString());
}

const onButtonClick = () => setState(!state);
const onPageDataUpdated = (ev) => {
	// For miniplayer, the URL doesn't reflect it's a playlist.
	setState(state);
	if (ev.detail?.pageType === "watch" && /\?(?:.*&)?list=.*/.test(location.search)) {
		document.querySelector("#playlist-actions #end-actions #flexible-item-buttons")?.replaceChildren(button);
	} else if (ev.detail?.pageType === "channel") {
		const player = document.querySelector("ytd-channel-video-player-renderer")?.player;
		if (player && !channelPlayers.has(player)) {
			const onChannelPlay = (event) => {
				event.currentTarget.pause();
				event.currentTarget.removeEventListener("play", onChannelPlay, true);
				channelPlayers.delete(event.currentTarget);
			};
			player.addEventListener("play", onChannelPlay, true);
			channelPlayers.set(player, onChannelPlay);
		}
	}
};
const onPopupOpened = (ev) => {
	if (ev.target?.is !== "ytd-sponsorships-offer-renderer") return;
	ev.target.playerElement?.pause();
};
button.addEventListener("click", onButtonClick);
document.addEventListener("yt-page-data-updated", onPageDataUpdated);
document.addEventListener("yt-popup-opened", onPopupOpened);

// These are route-specific optional elements. A missing element must not leave
// the module runner pending forever.
preview = await querySelectorAsync("#video-preview", 2500).catch(() => null);
if (preview) {
	previewParent = preview.parentNode;
	previewNextSibling = preview.nextSibling;
	preview.remove();
}

// The Shorts player is lazily created until watching a Shorts.
shorts = await querySelectorAsync("#shorts-player video", 2500).catch(() => null);
if (shorts) {
	originalShortsLoop = shorts.loop;
	shortsObserver = new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (!mutation.removedNodes.length) mutation.target.loop = false;
		}
	});
	shortsObserver.observe(shorts, { attributes: true, attributeFilter: ["loop"] });
}

return () => {
	button.removeEventListener("click", onButtonClick);
	document.removeEventListener("yt-page-data-updated", onPageDataUpdated);
	document.removeEventListener("yt-popup-opened", onPopupOpened);
	for (const [player, listener] of channelPlayers) player.removeEventListener("play", listener, true);
	channelPlayers.clear();
	shortsObserver?.disconnect();
	if (shorts && originalShortsLoop !== null) shorts.loop = originalShortsLoop;
	if (preview && previewParent?.isConnected) {
		if (previewNextSibling?.parentNode === previewParent) previewParent.insertBefore(preview, previewNextSibling);
		else previewParent.appendChild(preview);
	}
	button.remove();
	manager.set("canAutoAdvance_", originalAutoAdvance);
};
    }

    async function runAutoSummarize() {
// ==UserScript==
// @name         efem360 YouTube Otomatik Özetleyici
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube izleme sayfasında Soru/Ask panelini otomatik açar, seçilen dilde özet istemi gönderir ve kısayollarla panel/sohbet kontrolü sunar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        *://www.youtube.com/*
// @match        *://youtube.com/*
// @match        *://m.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js
// @run-at       document-idle
// @noframes
// ==/UserScript==

// youtu.be needs no @match: it redirect-navigates to www.youtube.com/watch,
// which is already covered.
//
// Hotkeys:
//   Alt+S        turn auto summarize on/off
//   Alt+R        run now (same as clicking the status pill; ignores playlist "once")
//   Alt+X        close the Ask panel
//   Alt+C        hide/show live chat (YouTube's own control)
//   Alt+Shift+C  hide/show live chat for this video only
//   Alt+P        custom prompt (empty = auto)
//   Alt+O        playlist mode: every video / once per list
//   Alt+H        print diagnostics to the console
//   Alt+Q        remove the first queue item (no confirmation)
//
// Runs never scroll the page, and the Ask input / chat buttons never keep
// focus, so player shortcuts (L/J/K, Space) keep working.

(function() {
    'use strict';
    if (window.__ytAutoSumLoaded) return;
    window.__ytAutoSumLoaded = true;
    if (document.prerendering) {
        const bootOnActive = () => { if (!window.__ytAutoSumBooted) { window.__ytAutoSumBooted = true; boot(); } };
        document.addEventListener('prerenderingchange', () => setTimeout(bootOnActive, 800), { once: true });
        document.addEventListener('visibilitychange', () => { if (!document.prerendering) setTimeout(bootOnActive, 800); });
        setTimeout(() => { if (!document.prerendering) bootOnActive(); }, 10000);
        return;
    }
    boot();

    function boot() {
        if (window.__ytAutoSumBooted) return;
        window.__ytAutoSumBooted = true;
        const VERSION = '0.19';
        const KEY = 'yt-auto-summarize-enabled';
        const LABEL_KEY = 'yt-auto-summarize-labels';
        const PROMPT_KEY = 'yt-auto-summarize-prompt';
        const PLAYLIST_KEY = 'yt-auto-summarize-playlist';
        const CHAT_KEY = 'yt-auto-summarize-hide-chat';
        const PILL_ID = 'yt-auto-sum-pill';
        const PILL_LIVE_ID = 'yt-auto-sum-live';
        const CHAT_CSS_ID = 'yt-auto-sum-chat-css';
        const CHAT_HIDDEN_CLASS = 'yt-auto-sum-chat-hidden';
        const TIMING = { ask: 8000, ready: 5000, sum: 8000, input: 10000, send: 6000, done: 8000, video: 15000, actions: 5000, close: 3000, menu: 2000, queue: 2500 };
        // Single source of truth for DOM hooks: YouTube renames these freely.
        const SEL = {
            askScope: 'ytd-watch-metadata,#actions,ytd-menu-renderer,ytd-watch-flexy,ytd-engagement-panel-section-list-renderer',
            ask: 'button,ytd-button-renderer,[role="button"],yt-button-shape,chip-shape',
            panel: ['ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ask"]',
                'ytd-engagement-panel-section-list-renderer[target-id="PAyouchat"]'],
            panelMarkers: '.ytwYouChatChipsDataChip,.chatInputViewModelChatInput',
            ext: '[id*="vidiq" i],[class*="vidiq" i],[data-vidiq],[id*="tubebuddy" i],[class*="tubebuddy" i]',
            official: 'ytd-watch-metadata,#actions,ytd-menu-renderer,ytd-engagement-panel-section-list-renderer',
            commentScope: 'ytd-comments,#comments,ytd-live-chat-frame',
            composer: 'textarea.chatInputViewModelChatInput'
        };
        const HOTKEYS = new Set(['KeyS', 'KeyR', 'KeyX', 'KeyC', 'KeyP', 'KeyO', 'KeyH', 'KeyQ']);

        // ---- multilingual labels (best effort; loose roots cover the rest) ----
        // Labels: English + Japanese exact forms. Other locales are covered by
        // generic roots, learned labels, and English fallback prompts.
        const ASK = ['Soru', '質問する'];
        const SUMMARIZE = ['Summarize the video', 'Summarize this video', 'Summarize',
            '動画を要約', '動画を要約して', 'この動画を要約して', '動画の要約', '要約する'];
        const SUM_ROOTS = ['summar', '要約', 'resumen', 'resuma', 'resumir', 'résumer', 'resumer',
            'resume el', 'resume este', 'zusammenfass', 'samenvat', 'riassum', 'podsum',
            'streszczenie', 'souhrn', 'shrnutí', 'rezumat', 'кратк', 'содержан', 'ozet',
            'ringkas', '요약', '总结', '摘要', '總結', '概述', 'สรุป', 'tom tat', 'tóm lược',
            'перескаж', 'коротко', 'opsumme', 'opsummer', 'rezuma', 'shrn', 'zhrn',
            'συνοψε', 'סכם', 'foglald',
            'ملخص', 'خلاصة', 'सारांश', 'संक्षेप', 'περίληψη', 'σύνοψη', 'תקציר', 'סיכום',
            'összefoglaló', 'összegzés', 'sammanfattning', 'sammanfatta', 'sammenfat',
            'sammendrag', 'oppsummer', 'tiivistelmä', 'yhteenveto', 'zhrnutie',
            'обобщение', 'sažetak'];
        // Prompt follows the page language without a translation table:
        // Japanese UI gets Japanese; English UI gets English; anything else gets
        // an English prompt asking for a response in the page language
        // (resolved via Intl.DisplayNames, no table needed).
        const PROMPTS = { ja: 'この動画を要約して', en: 'Summarize this video' };
        const SEND_LABELS = ['send', '送信', '投稿', 'enviar', 'envoyer', 'senden', 'invia', 'verzenden',
            'wyślij', 'отправить', 'gönder', 'إرسال', 'भेजें', 'kirim', 'ส่ง', 'gửi', '보내기', '发送', '發送',
            'skicka', 'lähetä', 'odeslat', 'odeslať', 'trimite', 'надіслати', 'изпрати',
            'pošalji', 'envia', 'küldés', 'αποστολή', 'שליחה'];

        const store = {
            get(k) { try { return localStorage.getItem(k || KEY); } catch { return null; } },
            set(k, v) { try { if (v === undefined) { v = k; k = KEY; } localStorage.setItem(k, v); } catch {} }
        };
        let enabled = store.get() !== '0';
        let lastKey = '';
        let pendingKey = '';
        let processing = false;
        let runningKey = '';
        let retryInfo = {};
        let lastUrl = '';
        let pill = null;
        let idleTicks = 0;

        const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f\u3099-\u309a\u1ab0-\u1aff\u1dc0-\u1dff\u20d0-\u20ff\ufe20-\ufe2f]/g, '')
            .trim().replace(/\s+/g, ' ').toLowerCase();
        const dbg = (...a) => { try { console.log('[Auto Summarize]', ...a); } catch {} };
        const SUM_NORMS = SUM_ROOTS.map(norm);
        const SEND_NORMS = SEND_LABELS.map(norm);
        const visible = el => {
            if (!el || !el.isConnected) return false;
            try {
                const r = el.getBoundingClientRect();
                if (r.width <= 0 || r.height <= 0) return false;
                const cs = getComputedStyle(el);
                return cs.visibility !== 'hidden' && cs.display !== 'none';
            } catch { return false; }
        };
        const labelOf = el => {
            const aria = norm(el.getAttribute?.('aria-label'));
            if (aria) return aria;
            const leaf = el.querySelector?.('yt-formatted-string');
            if (leaf && norm(leaf.textContent)) return norm(leaf.textContent);
            // Polymer icon buttons often keep the label on the inner <button>.
            // Stay in the light DOM / host shadow root; never enter an iframe.
            try {
                const inner = el.shadowRoot?.querySelector?.('button, [role="button"]');
                const innerAria = norm(inner?.getAttribute?.('aria-label'));
                if (innerAria) return innerAria;
            } catch {}
            return norm(el.textContent);
        };
        const matchList = (el, list) => list.some(t => labelOf(el) === norm(t));
        // Official Ask button first, document-wide fallback (extensions excluded)
        function isThirdParty(el) {
            try {
                if (el.matches?.(SEL.ext)) return true;
                if (el.closest?.('iframe')) return true;
                const nearest = el.closest?.(SEL.ext + ',' + SEL.official);
                if (!nearest) return false;
                return nearest.matches?.(SEL.ext) === true;
            } catch { return false; }
        }
        const isOwn = el => { try { return !!el.closest?.('#' + PILL_ID); } catch { return false; } };
        const usable = el => !isOwn(el) && !isThirdParty(el) && visible(el)
            && !el.disabled && el.getAttribute?.('aria-disabled') !== 'true';
        const inScope = (el, scope) => { try { return !!el.closest?.(scope); } catch { return false; } };
        const clickable = el => {
            if (!el) return null;
            if (el.tagName === 'BUTTON' || el.tagName === 'A') return el;
            return el.querySelector?.('button,a') || el;
        };
        // Realistic mouse sequence without el.click(): dispatching click AND
        // calling el.click() fires twice, which cancels out toggle buttons.
        // Pointer/mouse fields mimic a real primary press (some handlers ignore
        // isPrimary:false or buttons:0 events).
        // Single activation: synthetic press events for stateful handlers,
        // then one el.click() for the activation behavior (default action).
        // (Dispatching click AND calling el.click() fires twice and cancels toggles.)
        // Synthetic activation does not need the element on screen. Scrolling
        // it into view (as 0.16.1 did) nudged the page down on every run, so
        // the viewport is now left exactly where the user put it. The few
        // helpers that do need a scroll (lazy rendering) restore it via
        // keepViewport().
        const viewportPos = () => ({ x: window.scrollX, y: window.scrollY });
        function keepViewport(pos) {
            if (!pos) return;
            try {
                if (window.scrollX === pos.x && window.scrollY === pos.y) return;
                // "instant" matters: a page with scroll-behavior:smooth would
                // otherwise animate the restore and still visibly move.
                window.scrollTo({ left: pos.x, top: pos.y, behavior: 'instant' });
            } catch {
                try { window.scrollTo(pos.x, pos.y); } catch {}
            }
        }
        function fireClick(el) {
            if (!el) return;
            if (el.disabled || el.getAttribute?.('aria-disabled') === 'true') return;
            const view = window;
            try {
                el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, composed: true, view, pointerId: 1, isPrimary: true, buttons: 1, button: 0 }));
                el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, composed: true, view, button: 0, buttons: 1 }));
                el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, composed: true, view, pointerId: 1, isPrimary: true, buttons: 0, button: 0 }));
                el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, composed: true, view, button: 0, buttons: 0 }));
                el.click();
            } catch {}
        }
        function deepAll(root, sel, out = []) {
            try {
                root.querySelectorAll?.(sel).forEach(e => out.push(e));
                root.querySelectorAll?.('*').forEach(e => {
                    if (e.shadowRoot) deepAll(e.shadowRoot, sel, out);
                    if (e.tagName === 'IFRAME' && !isExcludedIframe(e)) {
                        try { if (e.contentDocument) deepAll(e.contentDocument, sel, out); } catch {}
                    }
                });
            } catch {}
            return out;
        }
        function isExcludedIframe(el) {
            try {
                const cls = typeof el.className === 'string' ? el.className : (el.className?.baseVal || '');
                const hay = `${el.src || ''} ${el.id || ''} ${el.name || ''} ${cls || ''}`.toLowerCase();
                return hay.includes('vidiq') || hay.includes('tubebuddy');
            } catch { return false; }
        }

        // ---- Ask ----
        // Prefer the deepest match (a container can match via descendant text
        // and resolve to the wrong inner button)
        function deepest(els) {
            let best = null, depth = -1;
            for (const el of els) {
                let d = 0;
                try { let n = el; while ((n = n.parentElement)) d++; } catch {}
                if (d >= depth) { depth = d; best = el; }
            }
            return best;
        }
        // `accept` (optional) filters candidates — the close path uses it to
        // reject matches inside the open panel, which are not real toggles.
        function findAsk(accept) {
            const ok = el => usable(el) && !inScope(el, SEL.commentScope) && (!accept || accept(el));
            const scoped = [...document.querySelectorAll(SEL.askScope)]
                .flatMap(r => [r, ...r.querySelectorAll(SEL.ask)]);
            const vis = scoped.filter(ok);
            return deepest(vis.filter(el => matchList(el, ASK)))
                || deepest(vis.filter(matchAskLoose))
                || deepest([...document.querySelectorAll(SEL.ask)].filter(el => ok(el) && matchList(el, ASK)))
                || null;
        }
        function matchAskLoose(el) {
            const label = labelOf(el);
            if (!label || label.length > 48 || label.startsWith('#')) return false;
            if (label.includes('質問')) return true;
            return /(^|[^a-z])ask([^a-z]|$)/.test(label);
        }
        async function revealHiddenAsk() {
            // Reveal is only a hint for lazy renderers. Do nothing when a usable
            // Ask is already present. The scroll is performed and undone in the
            // same task (no rAF), so it works in hidden tabs too and the whole
            // run can never be stranded on a frame that never comes.
            if (findAsk()) return false;
            try {
                const cands = [...document.querySelectorAll(SEL.ask)]
                    .filter(el => !isOwn(el) && !isThirdParty(el) && !visible(el) && matchList(el, ASK));
                if (!cands.length) return false;
                const target = cands[0];
                // display:none has no box: scrolling cannot reveal it, and
                // scrollIntoView would be a no-op anyway.
                if (!target.getClientRects().length) return false;
                const pos = viewportPos();
                target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
                // Force the layout read lazy renderers wait for, then restore in
                // the same task: the move is never painted.
                void document.documentElement.offsetHeight;
                keepViewport(pos);
                await new Promise(r => setTimeout(r, 600));
                return visible(target);
            } catch { return false; }
        }

        // ---- panel / chat ----
        function askPanel() {
            for (const sel of SEL.panel) {
                const p = document.querySelector(sel);
                if (p) return p;
            }
            const m = document.querySelector(SEL.panelMarkers);
            return m?.closest('ytd-engagement-panel-section-list-renderer') || null;
        }
        // The element exposes visibility as a live property; reading it (not
        // just the attribute) keeps us in sync with YouTube's own state after
        // a forced close.
        const panelVisibility = p => {
            if (!p) return null;
            try {
                if (typeof p.visibility === 'string') return p.visibility;
            } catch {}
            try { return p.getAttribute('visibility'); } catch { return null; }
        };
        const panelOpen = () => {
            const p = askPanel();
            const v = panelVisibility(p);
            return !!p && v != null && v !== 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN';
        };
        // Close button inside the panel (fallback when Ask toggle does not close it).
        const CLOSE_LABELS = ['close', '閉じる', '关闭', '關閉', 'fermer', 'cerrar', 'schließen',
            'fechar', 'chiudi', 'sluiten', 'zamknij', 'закрыть', 'kapat', '닫기', 'إغلاق',
            'बंद करें', 'tutup', 'ปิด', 'đóng'];
        const CLOSE_NORMS = CLOSE_LABELS.map(norm);
        function findPanelCloser() {
            const panel = askPanel();
            if (!panel) return null;
            const btns = deepAll(panel, 'button,[role="button"]')
                .filter(el => !isOwn(el) && !isThirdParty(el) && visible(el)
                    && !el.disabled && el.getAttribute?.('aria-disabled') !== 'true');
            return btns.find(el => CLOSE_NORMS.includes(norm(el.getAttribute?.('aria-label'))))
                || btns.find(el => CLOSE_NORMS.includes(labelOf(el)))
                || btns.find(el => /(^|[^a-z])close([^a-z]|$)|閉じる|关闭|關閉/.test(norm(el.getAttribute?.('aria-label') || '')))
                || null;
        }
        // Close the Ask panel: panel close button, Escape, Ask toggle,
        // then direct state set as the last resort. Each step is verified,
        // and waits happen only after an action was taken.
        // Order is deliberate: the panel's own close control is authoritative
        // and closes in one shot, while a *second* click on the Ask toggle
        // usually does nothing — that mismatch used to stall Alt+X for the
        // whole timeout before any fallback ran. Escape is tried next because
        // it can only close the panel, never reopen it.
        async function closeAskPanel() {
            if (!panelOpen()) { disarmFocusGuard(); setStatus('Closed', '#616161'); return true; }
            setStatus('Closing', '#1565c0');
            const closedSoon = () => waitFor(() => !panelOpen() ? true : null, TIMING.close);
            const closer = findPanelCloser();
            if (closer) {
                dbg('close via panel button');
                fireClick(clickable(closer));
                if (await closedSoon()) return doneClose();
            } else {
                dbg('no panel close button');
            }
            if (!panelOpen()) return doneClose();
            dbg('close via Escape');
            try {
                const o = { bubbles: true, cancelable: true, composed: true, view: window };
                document.dispatchEvent(new KeyboardEvent('keydown', { ...o, key: 'Escape', code: 'Escape', keyCode: 27 }));
                document.dispatchEvent(new KeyboardEvent('keyup', { ...o, key: 'Escape', code: 'Escape', keyCode: 27 }));
            } catch {}
            if (await closedSoon()) return doneClose();
            if (!panelOpen()) return doneClose();
            // Only an Ask control outside the panel is a real toggle: while the
            // panel is open, in-panel matches (e.g. an "Ask ..." chip in the
            // panel) are not toggles and clicking them is a no-op.
            const ask = findAsk(el => !withinPanel(el, askPanel()));
            if (ask) {
                dbg('close via Ask toggle');
                fireClick(clickable(ask));
                if (await closedSoon()) return doneClose();
            }
            if (!panelOpen()) return doneClose();
            // Last resort: drive YouTube's own visibility state. Setting the
            // property (not only the attribute) keeps the element's internal
            // state in sync — an attribute-only override leaves the page
            // convinced the panel is still open, and the next open can stamp
            // another composer into it.
            dbg('close via state override');
            try {
                const p = askPanel();
                if (p) {
                    // Two independent writes: a throwing property assignment
                    // must not stop the attribute fallback from running.
                    try { p.visibility = 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN'; } catch {}
                    try {
                        if (p.getAttribute('visibility') !== 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN') {
                            p.setAttribute('visibility', 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN');
                        }
                    } catch {}
                }
            } catch {}
            await new Promise(r => setTimeout(r, 500));
            if (panelOpen()) {
                dbg('panel not closed'); setStatus('Close failed', '#c62828', true); return false;
            }
            await new Promise(r => setTimeout(r, 1500));
            if (!panelOpen()) { dbg('panel force-closed'); disarmFocusGuard(); releaseFocus(); setStatus('Closed (forced)', '#616161'); return true; }
            dbg('panel not closed'); setStatus('Close failed', '#c62828', true); return false;
        }
        function doneClose() {
            dbg('panel closed');
            disarmFocusGuard();
            releaseFocus();
            setStatus('Closed', '#616161');
            return true;
        }
        // ---- composer duplicates ----
        // Long autoplay runs can leave old Ask composers stacked in the panel
        // (each open/close cycle risks one more). They still render and eat the
        // answer area, so collapse every composer but the newest. Hiding rather
        // than removing keeps YouTube's own nodes (and state) intact.
        const composerHost = el => {
            try { return el.closest('yt-chat-input-view-model') || el.parentElement || el; }
            catch { return el; }
        };
        // Pair each composer textarea with the block that owns it: the host can
        // be a zero-box wrapper, so visibility is judged on the textarea.
        function composerPairs(panel) {
            if (!panel) return [];
            const pairs = [];
            try {
                panel.querySelectorAll(SEL.composer).forEach(ta => {
                    const host = composerHost(ta);
                    if (host && !pairs.some(p => p.host === host)) pairs.push({ host, ta });
                });
            } catch {}
            return pairs;
        }
        // The exact inline display the page had is remembered per host, so
        // restoring puts back YouTube's own value (and priority) instead of
        // blanking a style the page set itself.
        const prevDisplay = new WeakMap();
        function hideComposerHost(host, hide) {
            if (!host) return;
            if (hide) {
                try {
                    if (!prevDisplay.has(host)) {
                        prevDisplay.set(host, {
                            value: host.style.getPropertyValue('display'),
                            priority: host.style.getPropertyPriority('display')
                        });
                    }
                    host.setAttribute('data-yt-auto-sum-hide', '1');
                } catch {}
                try { host.style.setProperty('display', 'none', 'important'); } catch {}
                return;
            }
            let prev = null;
            try { prev = prevDisplay.get(host) || null; } catch {}
            try {
                host.removeAttribute('data-yt-auto-sum-hide');
                prevDisplay.delete(host);
                if (prev && prev.value) host.style.setProperty('display', prev.value, prev.priority || '');
                else host.style.removeProperty('display');
            } catch {}
        }
        const markedHidden = host => {
            try { return !!host && host.getAttribute('data-yt-auto-sum-hide') === '1'; } catch { return false; }
        };
        let dupComposerCount = 0;
        function healDuplicateComposers(panel) {
            if (!panel) return 0;
            const pairs = composerPairs(panel);
            const vis = pairs.filter(p => visible(p.ta));
            if (!vis.length && pairs.length) {
                // Nothing left visible: YouTube re-rendered onto a node we
                // collapsed. Give the newest one back instead of leaving the
                // panel impossible to type into — but only if we hid it. A
                // composer YouTube hides itself must be left alone, otherwise
                // this fights the page on every tick and strips its display.
                const last = pairs[pairs.length - 1];
                if (markedHidden(last.host)) hideComposerHost(last.host, false);
                return 0;
            }
            if (vis.length < 2) { dupComposerCount = 0; return 0; }
            const keepPair = vis[vis.length - 1];
            const keep = keepPair.host;
            const active = deepActive();
            const hidden = [];
            for (const p of vis) {
                if (p.host === keep) continue;
                // Never touch the composer the user is working in: hiding it
                // would blur a focused input (the next keystroke then goes to
                // the player) or discard a half-typed prompt.
                try { if (active && p.host.contains(active)) continue; } catch {}
                if (inputText(p.ta)) continue;
                hideComposerHost(p.host, true);
                hidden.push(p.host);
            }
            // Never leave the panel untypeable. findChatInput can fall back to
            // an unrelated text input, so verify the composer we kept itself.
            if (!visible(keepPair.ta)) {
                for (const h of hidden) hideComposerHost(h, false);
                dupComposerCount = 0;
                return 0;
            }
            if (hidden.length !== dupComposerCount) {
                dupComposerCount = hidden.length;
                dbg(`duplicate composers: ${vis.length} visible, collapsed ${hidden.length}`);
            }
            return hidden.length;
        }
        function findChatInput(panel) {
            if (!panel) return null;
            const cands = deepAll(panel, 'textarea,input[type="text"],input:not([type]),div[contenteditable="true"],div[role="textbox"]');
            const ok = el => {
                if (isOwn(el) || isThirdParty(el)) return false;
                if (el.disabled || el.getAttribute?.('aria-disabled') === 'true') return false;
                if (el.tagName === 'INPUT' && ['hidden', 'checkbox', 'radio', 'button', 'submit'].includes(el.type)) return false;
                return visible(el);
            };
            // Prefer the official input; when YouTube left duplicates stacked,
            // the newest (last) one is the live composer.
            const official = cands.filter(el => {
                try {
                    const cls = (el.className?.baseVal ?? el.className ?? '').toString();
                    return cls.includes('chatInputViewModelChatInput') && ok(el);
                } catch { return false; }
            });
            if (official.length) return official[official.length - 1];
            for (const el of cands) {
                if (ok(el)) return el;
            }
            return null;
        }
        function findSendButton(panel) {
            if (!panel) return null;
            const btns = deepAll(panel, 'button,[role="button"]')
                .filter(el => !isOwn(el) && !isThirdParty(el) && visible(el));
            return btns.find(el => SEND_NORMS.includes(norm(el.getAttribute?.('aria-label'))))
                || btns.find(el => SEND_NORMS.includes(labelOf(el)))
                || null;
        }
        const inputText = input => {
            if (!input) return '';
            if (input.isContentEditable || input.getAttribute?.('role') === 'textbox') return (input.textContent || '').trim();
            return (input.value || '').trim();
        };
        // Whitespace-insensitive text comparison: rich inputs may normalize
        // what we wrote (nbsp, trailing <br>), and only real extra characters
        // mean somebody typed into the box.
        const sameText = (a, b) => norm(a) === norm(b);
        function setInputText(input, text) {
            // NOTE: no focus() here — focusing steals YouTube shortcuts (e.g. J/K).
            try {
                if (input.isContentEditable || input.getAttribute?.('role') === 'textbox') {
                    input.textContent = text;
                    input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, data: text }));
                } else {
                    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value')?.set;
                    try { if (setter) setter.call(input, text); else input.value = text; }
                    catch { try { input.value = text; } catch {} }
                    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
                }
            } catch {}
        }

        // ---- focus guard ----
        // document.activeElement stops at the shadow host, so walk down to the
        // element that really holds focus (the Ask input may live in a shadow
        // root), and test containment the same way back up.
        function deepActive() {
            let el = document.activeElement;
            try { while (el && el.shadowRoot && el.shadowRoot.activeElement) el = el.shadowRoot.activeElement; } catch {}
            return el;
        }
        function withinPanel(el, panel) {
            if (!el || !panel) return false;
            try {
                let n = el;
                while (n) {
                    if (panel.contains(n)) return true;
                    const root = n.getRootNode?.();
                    if (!root || root === document || !root.host) return false;
                    n = root.host;
                }
            } catch {}
            return false;
        }

        // Release focus taken inside the Ask panel so page shortcuts keep working.
        function releaseFocus() {
            try {
                const a = deepActive();
                const p = askPanel();
                if (a && p && withinPanel(a, p)) a.blur();
            } catch {}
        }

        // YouTube focuses the Ask chat input when the panel opens (and again
        // when a reply lands). While an auto-opened panel is up that steals the
        // page's keyboard shortcuts: pressing L to skip 10s types "l" into the
        // prompt box, and the Enter that follows would post it. So programmatic
        // focus inside the panel is dropped again for as long as the guard is
        // armed — from the moment a run opens the panel until that panel is
        // gone. It is released when the panel closes (however it was closed),
        // when the user presses inside the panel to type, or when the user
        // reaches the panel with Tab.
        let focusGuard = false;
        let focusGuardSawOpen = false;
        let focusGuardHits = 0;
        let focusGuardWindow = 0;
        let focusGuardQuietUntil = 0;
        let panelTabAt = 0;
        const armFocusGuard = () => {
            focusGuard = true;
            focusGuardSawOpen = false;
            focusGuardHits = 0;
            focusGuardWindow = 0;
            focusGuardQuietUntil = 0;
        };
        const disarmFocusGuard = () => { focusGuard = false; };
        function guardPanelFocus() {
            if (!focusGuard) return;
            if (Date.now() < focusGuardQuietUntil) return;
            try {
                const p = askPanel();
                if (!p) return;
                const a = deepActive();
                if (!a || a === document.body || !withinPanel(a, p)) return;
                // Tab focus means the user wants to type: hand the panel back.
                if (Date.now() - panelTabAt < 200) { disarmFocusGuard(); return; }
                // Safety valve: never get into a refocus fight with the page.
                // A burst makes the guard go quiet for a few seconds instead of
                // switching itself off for good, so it comes back by itself.
                const now = Date.now();
                if (now - focusGuardWindow > 1000) { focusGuardWindow = now; focusGuardHits = 0; }
                if (++focusGuardHits > 3) {
                    dbg('focus guard backing off (page keeps refocusing)');
                    focusGuardQuietUntil = now + 5000;
                    focusGuardHits = 0;
                    return;
                }
                a.blur();
            } catch {}
        }
        // Release the guard as soon as the panel it was armed for is gone.
        // Watching the state (instead of the close paths we happen to own)
        // covers panels closed by Escape, by YouTube itself, or by the Ask
        // toggle in the actions bar. The panel must have been seen open first,
        // so the short gap before it appears cannot disarm the guard early.
        function focusGuardTick() {
            if (!focusGuard) return;
            if (panelOpen()) { focusGuardSawOpen = true; return; }
            if (focusGuardSawOpen) disarmFocusGuard();
        }
        document.addEventListener('focusin', guardPanelFocus, true);
        // Hand the panel back only on genuine interaction *with the panel*:
        // a real press inside it (typing on purpose) or Tab (keyboard users).
        // Synthetic presses from our own fireClick are not trusted, and presses
        // outside the panel (player, seek bar, page scroll) must not disarm.
        const pressedInPanel = e => {
            if (!e.isTrusted) return false;
            const p = askPanel();
            if (!p) return false;
            const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
            return path.some(n => withinPanel(n, p));
        };
        document.addEventListener('pointerdown', e => { if (pressedInPanel(e)) disarmFocusGuard(); }, true);
        document.addEventListener('keydown', e => { if (e.isTrusted && e.key === 'Tab') panelTabAt = Date.now(); }, true);

        // ---- summarize chips (+ learned labels) ----
        function learnedLabels() {
            try {
                const a = JSON.parse(store.get(LABEL_KEY) || '[]');
                return Array.isArray(a) ? a : [];
            } catch { return []; }
        }
        function learnLabel(label) {
            try {
                const l = norm(label);
                if (!l || l.length > 48) return false;
                const arr = learnedLabels();
                if (arr.includes(l)) return false;
                arr.unshift(l);
                store.set(LABEL_KEY, JSON.stringify(arr.slice(0, 10)));
                return true;
            } catch { return false; }
        }
        const isChipLike = el => {
            try {
                const tag = (el.tagName || '').toLowerCase();
                if (tag.includes('chip')) return true;
                const cls = (el.className?.baseVal ?? el.className ?? '').toString().toLowerCase();
                return cls.includes('chip') || !!el.closest?.('[class*="chip" i],chip-shape,yt-chip-cloud-chip-renderer');
            } catch { return false; }
        };
        function findSummarize() {
            const panel = askPanel();
            if (!panel) return null;
            const vis = [...panel.querySelectorAll('button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next')]
                .filter(el => !isOwn(el) && visible(el) && !isThirdParty(el)
                    && !el.disabled && el.getAttribute?.('aria-disabled') !== 'true');
            const learned = learnedLabels();
            const hit = deepest(vis.filter(el => matchList(el, SUMMARIZE)))
                || (learned.length ? deepest(vis.filter(el => isChipLike(el) && learned.some(t => labelOf(el) === t))) : null)
                || (() => {
                    const loose = deepest(vis.filter(el => isChipLike(el) && SUM_NORMS.some(r => labelOf(el).includes(r))));
                    if (loose && learnLabel(labelOf(loose))) dbg('chip label learned:', norm(labelOf(loose)));
                    return loose;
                })()
                || null;
            return hit;
        }
        const panelChips = panel => {
            if (!panel) return [];
            return [...panel.querySelectorAll('button,chip-shape,yt-chip-cloud-chip-renderer,ytd-button-renderer,.yt-spec-button-shape-next')]
                .filter(el => !isOwn(el) && visible(el) && !isThirdParty(el) && isChipLike(el)
                    && !el.disabled && el.getAttribute?.('aria-disabled') !== 'true');
        };

        // ---- waiting ----
        function waitFor(fn, timeout = 12000) {
            return new Promise(resolve => {
                const safe = () => { try { return fn(); } catch { return null; } };
                const hit = safe();
                if (hit) return resolve(hit);
                let done = false, pending = false;
                const finish = v => { if (!done) { done = true; obs.disconnect(); clearTimeout(timer); resolve(v); } };
                const obs = new MutationObserver(() => {
                    if (pending) return;
                    pending = true;
                    setTimeout(() => {
                        pending = false;
                        if (done) return;
                        const h = safe();
                        if (h) finish(h);
                    }, 200);
                });
                obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true });
                const timer = setTimeout(() => finish(safe()), timeout);
            });
        }
        const panelBodyLen = panel => { try { return (panel?.innerText || '').length; } catch { return 0; } };
        const countOcc = (panel, s) => {
            if (!panel || !s) return 0;
            try {
                let body = norm(panel.innerText);
                // Exclude the input text itself (may be our own draft)
                const v = norm(inputText(findChatInput(panel)));
                if (v) body = body.split(v).join('');
                return body.split(s).length - 1;
            } catch { return 0; }
        };
        function submitSignals(panel, base) {
            if (!panel || !base) return false;
            try {
                if (panelChips(panel).length < base.chips) return true;
                const cur = inputText(findChatInput(panel));
                if (cur && cur !== (base.typed ?? '')) return true;
                if (panelBodyLen(panel) - base.body > 120) return true;
                if (base.label && countOcc(panel, base.label) > base.occ) return true;
                return false;
            } catch { return false; }
        }
        function waitForSubmitted(base, timeout = TIMING.done) {
            const sig = () => { try { return submitSignals(askPanel(), base); } catch { return false; } };
            if (sig()) return Promise.resolve(true);
            return new Promise(resolve => {
                let done = false, pending = false;
                const finish = v => { if (!done) { done = true; obs.disconnect(); clearTimeout(timer); resolve(v); } };
                const obs = new MutationObserver(() => {
                    if (pending) return;
                    pending = true;
                    setTimeout(() => { pending = false; if (!done && sig()) finish(true); }, 200);
                });
                obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true });
                const timer = setTimeout(() => finish(sig()), timeout);
            });
        }

        // ---- submit ----
        // UI language priority: explicit YouTube setting (PREF hl) > page lang > browser.
        // NOTE: window.ytcfg HL exists but is invisible from the userscript sandbox.
        function uiLang() {
            try {
                const m = document.cookie.match(/(?:^|;\s*)PREF=([^;]*)/);
                if (m) {
                    const hl = m[1].match(/(?:^|[?&;])hl=([^&;]*)/);
                    if (hl && hl[1]) {
                        try { return decodeURIComponent(hl[1]).toLowerCase(); }
                        catch { return hl[1].toLowerCase(); }
                    }
                }
            } catch {}
            try {
                return (document.documentElement?.lang || navigator.language || 'en').toLowerCase();
            } catch { return 'en'; }
        }
        const customPrompt = () => {
            try { return (store.get(PROMPT_KEY) || '').trim().slice(0, 500); }
            catch { return ''; }
        };
        function promptText() {
            const custom = customPrompt();
            if (custom) return custom;
            const lang = uiLang();
            if (lang.startsWith('ja')) return PROMPTS.ja;
            if (lang.startsWith('en')) return PROMPTS.en;
            const name = langName(lang);
            if (!name) return PROMPTS.en;
            return `${PROMPTS.en}. Please respond in ${name}.`;
        }
        function langName(lang) {
            try {
                const dn = new Intl.DisplayNames(['en'], { type: 'language' });
                let n = '';
                try { n = dn.of(lang) || ''; } catch {}
                if ((!n || n === lang) && /[-_]/.test(lang)) {
                    try { n = dn.of(lang.split(/[-_]/)[0]) || ''; } catch {}
                }
                return cleanLangName(n, lang.split(/[-_]/)[0]);
            } catch { return ''; }
        }
        // CLDR names only: reject code echoes like 'xx' or short lowercase codes.
        function cleanLangName(n, code) {
            const s = String(n || '').replace(/\s*\(.*?\)\s*/g, '').trim();
            if (!s) return '';
            if (s.toLowerCase() === String(code || '').toLowerCase()) return '';
            if (/^[a-z]{2,3}([-_][a-z0-9]+)?$/i.test(s)) return '';
            return s;
        }
        async function submitPrompt(text, base) {
            healDuplicateComposers(askPanel());
            const input = await waitFor(() => findChatInput(askPanel()), TIMING.input);
            if (!input) return false;
            try { if (base && submitSignals(askPanel(), base)) return 'skipped'; } catch {}
            setInputText(input, text);
            // Post nothing but our own prompt: a player shortcut pressed while
            // the box held focus (e.g. L) would otherwise ride along. Extra
            // characters are accidental by definition here, so re-setting is
            // safer than submitting them.
            if (!sameText(inputText(input), text)) {
                await new Promise(r => setTimeout(r, 150));
                if (!sameText(inputText(input), text)) setInputText(input, text);
                if (!sameText(inputText(input), text)) { dbg('input text is not ours, abort'); return false; }
            }
            const o = { bubbles: true, cancelable: true, composed: true, view: window };
            input.dispatchEvent(new KeyboardEvent('keydown', { ...o, key: 'Enter', code: 'Enter', keyCode: 13 }));
            input.dispatchEvent(new KeyboardEvent('keyup', { ...o, key: 'Enter', code: 'Enter', keyCode: 13 }));
            const send = await waitFor(() => {
                const p = askPanel();
                const s = p && findSendButton(p);
                return (s && !s.disabled && s.getAttribute?.('aria-disabled') !== 'true') ? s : null;
            }, TIMING.send);
            // Waiting for the send button left a window for stray typing, so
            // re-check before clicking: Enter may already have posted, and a
            // skipped click is harmless, unlike posting someone else's text.
            if (send && sameText(inputText(input), text)) fireClick(clickable(send));
            else if (!send) dbg('send button timeout');
            // Verify posting (ignore text we typed ourselves)
            const sent = await waitFor(() => submitDone(askPanel(), base) ? true : null, TIMING.done);
            return !!sent;
        }

        // Post verification for direct submits (ignore leftover input text)
        function submitDone(panel, base) {
            if (!panel) return false;
            try {
                if (panelChips(panel).length < (base?.chips ?? 0)) return true;
                if (panelBodyLen(panel) - (base?.body ?? 0) > 120) return true;
                if (base?.label && countOcc(panel, base.label) > base.occ) return true;
                const inp = findChatInput(panel);
                if (inp && !inputText(inp) && panelBodyLen(panel) > (base?.body ?? 0)) return true;
                return false;
            } catch { return false; }
        }

        // ---- status UI ----
        // Pill always leads with the feature state; activity is appended.
        // Every status auto-hides (failures get a longer read window) and the
        // pill is a real button so keyboard users can trigger the retry.
        let pillTimer = 0;
        let pillLive = null;
        function hidePill() {
            try { if (pill) pill.style.display = 'none'; } catch {}
        }
        function setStatus(activity, bg, sticky) {
            try {
                if (!pill || !pill.isConnected) {
                    if (!document.body) return;
                    pill = document.createElement('button');
                    pill.type = 'button';
                    pill.id = PILL_ID;
                    pill.title = `YouTube Auto Summarize v${VERSION} (Alt+S toggle, Alt+R run, Alt+X close, Alt+C chat, Alt+Shift+C this video, Alt+P prompt, Alt+O playlist, Alt+H diagnostics, Alt+Q queue, click to retry)`;
                    pill.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:99999;padding:6px 10px;border:0;border-radius:999px;font-family:inherit;font-size:12px;cursor:pointer;opacity:.92;color:#fff;display:none;';
                    pill.addEventListener('click', () => {
                        hidePill();
                        if (!enabled) return;
                        if (processing) setStatus('Busy', '#1565c0');
                        runNow();
                    });
                    document.body.appendChild(pill);
                }
                // Separate live region: a focusable button is not a reliable
                // announcement target, and text written while hidden is lost.
                if (!pillLive || !pillLive.isConnected) {
                    pillLive = document.createElement('div');
                    pillLive.id = PILL_LIVE_ID;
                    pillLive.setAttribute('aria-live', 'polite');
                    pillLive.setAttribute('aria-atomic', 'true');
                    pillLive.style.cssText = 'position:fixed;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;';
                    document.body.appendChild(pillLive);
                }
                pill.style.display = 'block';
                pill.textContent = `Auto Summarize: ${enabled ? 'ON' : 'OFF'}` + (activity ? ` — ${activity}` : '');
                pill.style.background = bg || '#616161';
                pillLive.textContent = pill.textContent;
                clearTimeout(pillTimer);
                // Nothing is allowed to sit on the page forever: failures keep
                // a longer read window, everything else disappears quickly.
                pillTimer = setTimeout(hidePill, sticky ? 8000 : 4000);
            } catch {}
        }
        // ---- live chat hiding (Alt+C / Alt+Shift+C) ----
        // On live watch pages the chat shares the right column with the Ask
        // panel. The saved state is re-applied on every SPA navigation.
        // Alt+Shift+C overrides it for the current video only; that override is
        // dropped when the video changes.
        //
        // Why drive YouTube's own control: hiding with CSS alone leaves the page
        // convinced the chat is still there, so entering fullscreen keeps an
        // empty column on the right and a smaller video. Clicking what the page
        // itself clicks (the × / hide chat control) updates that layout state.
        // The CSS class stays as the fallback for markup where no control can
        // be found, so nothing regresses on unfamiliar layouts.
        let tempChatHidden = null;
        const chatHidden = () => {
            try { return store.get(CHAT_KEY) === '1'; }
            catch { return false; }
        };
        const chatHiddenNow = () => tempChatHidden === null ? chatHidden() : tempChatHidden;
        function applyChatHiddenClass(hidden) {
            try { document.documentElement.classList.toggle(CHAT_HIDDEN_CLASS, hidden); } catch {}
        }
        function applyChatHidden() {
            // A manual "show" is authoritative until the next video: applying
            // the cloak here would hide the chat the user just opened (and the
            // watchdog would then keep it closed).
            if (chatUserOverride === 'shown') { applyChatHiddenClass(false); return; }
            syncChatCloak(false);
        }
        function installChatCss() {
            try {
                if (document.getElementById(CHAT_CSS_ID)) return;
                const st = document.createElement('style');
                st.id = CHAT_CSS_ID;
                // The :has() guard keeps an engagement panel that lives inside
                // the chat slot visible (layouts differ on where Ask opens).
                // If :has() is unsupported that rule is dropped and the frame
                // is still hidden by the rule above.
                st.textContent = `
html.${CHAT_HIDDEN_CLASS} ytd-live-chat-frame,
html.${CHAT_HIDDEN_CLASS} ytm-live-chat-frame { display: none !important; }
html.${CHAT_HIDDEN_CLASS} #chat-container:not(:has(ytd-engagement-panel-section-list-renderer)) { display: none !important; }
html.${CHAT_HIDDEN_CLASS} ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-live-chat"],
html.${CHAT_HIDDEN_CLASS} ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-live-chat-replay"] { display: none !important; }
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen] #chat,
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen] #chat-container,
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen] #panels:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])),
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen] #panels-full-bleed-container:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])) {
    display: none !important;
}
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen]:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])) #full-bleed-container,
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen]:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])) #primary,
html.${CHAT_HIDDEN_CLASS} ytd-watch-flexy[fullscreen]:not(:has([target-id="engagement-panel-ask"])):not(:has([target-id="PAyouchat"])) #player {
    max-width: 100% !important;
    width: 100% !important;
}`;
                (document.head || document.documentElement).appendChild(st);
            } catch {}
        }
        // Labels are compared after norm(), which decomposes voiced kana
        // (閉じる -> 閉しる) and strips the mark. Raw regexes therefore never
        // matched the Japanese "閉じる" × even though they listed it, so keep
        // normalized word lists. `label` is always norm() output.
        const CHAT_HIDE_WORDS = [
            'close', 'hide', 'collapse', 'minimize', 'minimise',
            'ausblenden', 'verbergen', 'schließen', 'schliessen',
            'masquer', 'fermer', 'ocultar', 'cerrar', 'esconder', 'fechar',
            'nascondi', 'chiudi', 'sluiten', 'verberg', 'ukryj', 'zamknij',
            'gizle', 'kapat', 'скрыть', 'закрыть', '숨기기', '닫기',
            'إخفاء', 'إغلاق', 'sembunyikan', 'tutup', 'ซ่อน', 'ปิด',
            'đóng', 'ẩn',
            '閉じる', '閉じ', '非表示', '最小化',
            '关闭', '關閉', '隐藏', '隱藏',
        ];
        const CHAT_SHOW_WORDS = [
            'show', 'open', 'expand', 'unfold',
            'anzeigen', 'einblenden', 'öffnen', 'afficher', 'ouvrir',
            'mostrar', 'abrir', 'exibir', 'mostra', 'apri',
            'tonen', 'weergeven', 'pokaz', 'otworz', 'goster',
            'показать', 'открыть', '표시', '보기', '열기',
            'إظهار', 'فتح', 'tampilkan', 'buka', 'แสดง', 'เปิด',
            'hiện', 'mở',
            '表示', '開く', '展開', '显示', '顯示', '展开',
        ];
        const CHAT_WORD_WORDS = [
            'chat', 'чат', 'チャット', '聊天', '채팅', 'الدردشة',
            'แชท', 'sohbet', 'czat',
        ];
        const CHAT_EXACT_WORDS = [
            'live chat', 'live-chat', 'livechat', 'chat',
            'chat en direct', 'chat en vivo',
            'ライブ チャット', 'チャット', '聊天', '채팅', 'الدردشة',
        ];
        // Authoritative close words, preferred over collapse/minimize.
        const CHAT_CLOSE_WORDS = [
            'close', 'hide', 'schließen', 'schliessen', 'masquer', 'fermer',
            'ocultar', 'cerrar', 'esconder', 'fechar', 'chiudi', 'sluiten',
            'ukryj', 'zamknij', 'kapat', 'закрыть', 'скрыть', '숨기기', '닫기',
            'إخفاء', 'إغلاق', 'sembunyikan', 'tutup', 'ซ่อน', 'ปิด', 'đóng', 'ẩn',
            '閉じる', '閉じ', '非表示', '关闭', '關閉', '隐藏', '隱藏',
        ];
        const wordsOf = list => list.map(norm).filter(Boolean);
        const CHAT_HIDE_NORMS = wordsOf(CHAT_HIDE_WORDS);
        const CHAT_SHOW_NORMS = wordsOf(CHAT_SHOW_WORDS);
        const CHAT_WORD_NORMS = wordsOf(CHAT_WORD_WORDS);
        const CHAT_EXACT_NORMS = wordsOf(CHAT_EXACT_WORDS);
        const CHAT_CLOSE_NORMS = wordsOf(CHAT_CLOSE_WORDS);
        const hasWord = (label, norms) => !!label && norms.some(w => label.includes(w));
        const chatHideLabel = label => hasWord(label, CHAT_HIDE_NORMS);
        const chatShowLabel = label => hasWord(label, CHAT_SHOW_NORMS);
        const chatWordLabel = label => hasWord(label, CHAT_WORD_NORMS);
        const chatExactLabel = label => CHAT_EXACT_NORMS.includes(label);
        const CHAT_FRAME_SEL = 'ytd-live-chat-frame, ytm-live-chat-frame';
        // Live chat panel ids contain "live-chat" (e.g.
        // engagement-panel-live-chat, -live-chat-replay). The Ask panel is also
        // a *chat*-named engagement panel ("PAyouchat"), so a loose
        // [target-id*="chat"] match would mistake it for the live chat and
        // close the summary panel instead. Both known Ask ids are excluded
        // individually: only one of them is what askPanel() happens to return.
        const CHAT_PANEL_ID_RE = /live[-_ ]?chat|engagement-panel-chat/;
        const ASK_PANEL_TARGETS = new Set(['engagement-panel-ask', 'payouchat']);
        const panelIdAt = el => {
            try {
                const p = el?.closest?.('ytd-engagement-panel-section-list-renderer[target-id]');
                return p ? (p.getAttribute('target-id') || '').toLowerCase() : '';
            } catch { return ''; }
        };
        const inAskPanel = (el, ask = askPanel()) => {
            try {
                if (ASK_PANEL_TARGETS.has(panelIdAt(el))) return true;
                return !!ask && withinPanel(el, ask);
            } catch { return false; }
        };
        function chatPanels() {
            const out = [];
            const replay = [];
            try {
                const ask = askPanel();
                for (const p of document.querySelectorAll('ytd-engagement-panel-section-list-renderer[target-id]')) {
                    const id = (p.getAttribute('target-id') || '').toLowerCase();
                    if (p === ask || ASK_PANEL_TARGETS.has(id)) continue;
                    if (!CHAT_PANEL_ID_RE.test(id)) continue;
                    // Keep replay last: restore/hide should prefer the live one.
                    (/replay/.test(id) ? replay : out).push(p);
                }
            } catch {}
            return [...out, ...replay];
        }
        const isReplayPanel = p => /replay/i.test(p?.getAttribute?.('target-id') || '');
        const chatPanelShown = p => {
            if (!p) return false;
            try {
                const v = panelVisibility(p);
                return v !== 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN'
                    && v !== 'ENGAGEMENT_PANEL_VISIBILITY_MINIMIZED'
                    && visible(p);
            } catch { return false; }
        };
        function chatPanelEl() {
            const panels = chatPanels();
            // Prefer the panel that is actually open: a fullscreen layout can
            // keep a hidden watch-page panel in the DOM, and choosing the
            // first match would then report "chat closed" while one is shown.
            return panels.find(chatPanelShown) || panels[0] || null;
        }
        // Our CSS class is a visual cloak, not YouTube's state. Measure (and
        // operate) with the class off for an instant: no paint happens in
        // between, so this neither flashes nor fights the fallback.
        function withoutChatCloak(fn) {
            const root = document.documentElement;
            const had = root.classList.contains(CHAT_HIDDEN_CLASS);
            if (had) root.classList.remove(CHAT_HIDDEN_CLASS);
            try { return fn(); } finally { if (had) root.classList.add(CHAT_HIDDEN_CLASS); }
        }
        // A collapsed chat still occupies a slim bar; the CSS fallback is needed
        // there even though the page already considers the chat "not open".
        function chatFrameVisible() {
            try {
                for (const el of document.querySelectorAll(CHAT_FRAME_SEL)) if (visible(el)) return true;
            } catch {}
            return false;
        }
        // One place decides whether the CSS cloak is needed: only while the
        // saved state is "hidden" AND the page itself is not already keeping the
        // chat closed (or a collapsed bar is still on screen). Measuring
        // `leftover` must ignore the cloak itself, otherwise an already-applied
        // class would always report "nothing left".
        //
        // `pageHidesChat` must mean "the page is positively hiding it" (our
        // click worked, or YouTube exposes its own reopen control). Merely not
        // rendered yet is NOT that: dropping the cloak there would flash the
        // chat until the next watchdog tick.
        function syncChatCloak(pageHidden) {
            const leftover = withoutChatCloak(chatFrameVisible);
            applyChatHiddenClass(chatHiddenNow() && (!!leftover || !pageHidden));
        }
        // "Open" as the page sees it: CSS-hidden chat still counts as open.
        function pageChatOpen() {
            return withoutChatCloak(() => {
                try {
                    for (const el of document.querySelectorAll(CHAT_FRAME_SEL)) {
                        try { if (el.collapsed) continue; } catch {}
                        if (el.hasAttribute?.('collapsed') || el.hidden) continue;
                        if (visible(el)) return true;
                    }
                } catch {}
                try {
                    return chatPanels().some(chatPanelShown);
                } catch {}
                return false;
            });
        }
        // The chat's own header (and the fullscreen engagement panel) hold the
        // hide control; once it is gone the page exposes a "show chat" control
        // in the player / watch layout instead.
        function findChatControl(hide) {
            const panel = chatPanelEl();
            const ask = askPanel();
            const roots = [];
            // `bare` = this subtree is unambiguously the chat itself, so a bare
            // "Close"/"閉じる" label is the chat's own ×. The generic
            // #chat-container also hosts other panels, so it needs the word.
            const add = (el, bare) => {
                if (!el || el === ask) return;
                if (ASK_PANEL_TARGETS.has(panelIdAt(el))) return;
                roots.push({ el, bare });
            };
            // 'container' = bare labels only when the candidate is not wrapped
            // in another engagement panel (Ask is filtered out separately).
            add(document.querySelector('#chat-container'), 'container');
            add(panel, true);
            add(document.querySelector('#panels-full-bleed-container'), 'container');
            add(document.querySelector('#panels'), 'container');
            add(document.querySelector('ytd-live-chat-frame'), true);
            add(document.querySelector('ytm-live-chat-frame'), true);
            if (!hide) {
                // Show controls live outside the chat container once it is gone.
                add(document.querySelector('#player'), false);
                add(document.querySelector('ytd-watch-flexy'), false);
            }
            const seen = new Set();
            let best = null, bestScore = 0;
            return withoutChatCloak(() => {
                for (const { el: root, bare } of roots) {
                    const sel = 'button, [role="button"], yt-icon-button, yt-button-renderer, ytd-button-renderer, ytd-toggle-button-renderer, yt-button-shape, tp-yt-paper-icon-button';
                    // Light DOM only: the chat iframe holds message/emoji
                    // controls with "Show …"/"Close" labels that are not the
                    // chat toggle, and the real header controls are outside it.
                    const nodes = [...root.querySelectorAll(sel)];
                    for (const el of nodes) {
                        // Do not mark as seen before the filters below: the
                        // same element can be reached first through
                        // #chat-container (where a bare "Close" is rejected)
                        // and then through the chat panel root (where it is
                        // the chat's own ×). Marking early loses that second
                        // chance and leaves fullscreen chat open.
                        if (seen.has(el)) continue;
                        // Never treat an Ask control as a chat control, even if
                        // the Ask panel shares the chat column. Checked per
                        // candidate by panel id, not just via askPanel().
                        if (inAskPanel(el, ask)) continue;
                        if (!usable(el)) continue;
                        const label = labelOf(el);
                        if (!label || label.length > 60) continue;
                        const hideFlag = chatHideLabel(label);
                        const showFlag = chatShowLabel(label);
                        const exactFlag = chatExactLabel(label);
                        // Show must not pick a hide/collapse label that also
                        // contains "表示" (e.g. "非表示").
                        if (!hide && hideFlag) continue;
                        const matches = hide ? hideFlag : (showFlag || exactFlag);
                        if (!matches) continue;
                        // Only a subtree that is unambiguously the chat accepts
                        // a bare "Close"/"閉じる". Elsewhere the label must
                        // name the chat, so a page "Close" or the emoji picker's
                        // "Show ..." is never clicked.
                        const bareOk = bare === true
                            || (bare === 'container' && (!panelIdAt(el) || CHAT_PANEL_ID_RE.test(panelIdAt(el))));
                        if (!bareOk && !chatWordLabel(label)) continue;
                        // Accepted: remember it so a second root cannot pick
                        // the same (possibly lower-scoring) element again.
                        seen.add(el);
                        // Prefer the authoritative close/show control over a
                        // generic collapse/minimize toggle (which can leave a
                        // slim chat bar around and keep the column reserved).
                        let score = 1;
                        if (hide) {
                            if (hasWord(label, CHAT_CLOSE_NORMS)) score += 2;
                            if (chatWordLabel(label)) score += 1;
                        } else if (showFlag) {
                            score += 2;
                        }
                        if (el.closest?.('ytd-engagement-panel-title-header-renderer')) score += 2;
                        // Prefer the element that actually activates on click.
                        if (el.tagName === 'BUTTON' || el.getAttribute?.('role') === 'button') score += 1;
                        if (score > bestScore) { bestScore = score; best = el; }
                    }
                }
                return best;
            });
        }
        function blurSoon(el) {
            // A focused × button turns Space into "press me again" (hiding or
            // showing chat) instead of play/pause. Release it after the click,
            // whether that click came from the script or from the user.
            setTimeout(() => {
                try {
                    const a = deepActive();
                    // Focus often sits on an inner button/host, not on `el`.
                    if (a && (a === el || withinPanel(a, el))) a.blur();
                    else el?.blur?.();
                } catch {}
            }, 0);
        }
        // Wrapper hosts (yt-icon-button / ytd-button-renderer) do not activate
        // when the host itself is clicked; descend to the real button.
        function chatClickTarget(el) {
            if (!el) return null;
            if (el.tagName === 'BUTTON' || el.tagName === 'A') return el;
            try {
                return el.shadowRoot?.querySelector('button, a')
                    || el.querySelector?.('button, a')
                    || el;
            } catch { return el; }
        }
        function dismissChatPanel() {
            // Direct state override for closing: ensures the fullscreen panel
            // and frame are hidden even if YouTube provides no usable button.
            try {
                for (const p of chatPanels()) {
                    try { p.visibility = 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN'; } catch {}
                    try {
                        if (p.getAttribute('visibility') !== 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN') {
                            p.setAttribute('visibility', 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN');
                        }
                    } catch {}
                }
                for (const f of document.querySelectorAll(CHAT_FRAME_SEL)) {
                    try { if (!f.collapsed) f.collapsed = true; } catch {}
                    try { f.setAttribute('collapsed', ''); } catch {}
                }
            } catch {}
        }
        function restoreChatPanel() {
            // Last resort for showing: the fullscreen chat panel and the
            // collapsed frame both expose their state, so flip it back.
            try {
                // Never open a chat *replay* panel as a substitute for the
                // live chat the user asked for.
                const p = chatPanels().find(x => !isReplayPanel(x)) || null;
                if (p) {
                    try { p.visibility = 'ENGAGEMENT_PANEL_VISIBILITY_EXPANDED'; } catch {}
                    try {
                        if (p.getAttribute('visibility') === 'ENGAGEMENT_PANEL_VISIBILITY_HIDDEN') {
                            p.setAttribute('visibility', 'ENGAGEMENT_PANEL_VISIBILITY_EXPANDED');
                        }
                    } catch {}
                }
                for (const f of document.querySelectorAll(CHAT_FRAME_SEL)) {
                    try { if (f.collapsed) f.collapsed = false; } catch {}
                    try { f.removeAttribute('collapsed'); } catch {}
                }
            } catch {}
        }
        // Click YouTube's control until the page agrees. Returns true when the
        // desired state is reached without the CSS fallback.
        async function driveChat(hide, attempts) {
            const reached = () => hide === !pageChatOpen();
            for (let i = 0; i < attempts; i++) {
                if (reached()) return true;
                // If the page removed its show control, a still-connected hide
                // control is usually the same toggle and reopens the panel.
                const el = findChatControl(hide)
                    || (!hide && chatLastHideControl?.isConnected ? chatLastHideControl : null);
                if (!el) {
                    if (hide) {
                        dismissChatPanel();
                        if (await waitFor(() => reached() ? true : null, 400)) return true;
                    }
                    break;
                }
                dbg(`chat ${hide ? 'hide' : 'show'} via`, labelOf(el));
                withoutChatCloak(() => fireClick(chatClickTarget(el)));
                blurSoon(el);
                // Give YouTube a moment to update its layout state (the whole
                // point of using the official control instead of CSS).
                if (await waitFor(() => reached() ? true : null, 1200)) {
                    if (hide) chatLastHideControl = el;
                    return true;
                }
                await new Promise(r => setTimeout(r, 200));
            }
            if (hide && !reached()) {
                dismissChatPanel();
            }
            return reached();
        }
        let chatReconcileUrl = '';
        let chatWatchAt = 0;
        let chatClosedByUs = false;
        let chatClosedAtUrl = '';
        let chatLastHideControl = null;
        let chatPress = null;
        // A genuine user click on the page's own chat control wins over the
        // saved state until the next navigation or Alt+C: automatic reconcile
        // must not undo what the user just did.
        let chatUserOverride = null;
        // How many times we have tried to re-show the chat on a fresh video.
        // YouTube sometimes mounts it late, so one attempt is not enough.
        let chatShowRetries = 0;
        // Every chat state change, manual or automatic, goes through one queue:
        // a late automatic hide must not undo the user's "show" (or vice versa).
        let chatQueue = Promise.resolve();
        function enqueueChat(fn) {
            const run = () => Promise.resolve().then(fn).catch(e => dbg('chat action failed', e));
            chatQueue = chatQueue.then(run, run);
            return chatQueue;
        }
        // One pending timer per delay: repeated fullscreen toggles must not
        // stack reconciles, but the early and late passes both survive.
        const chatTimers = new Map();
        function scheduleChatReconcile(force, delay = 1200) {
            const url = location.href;
            if (!force && chatReconcileUrl === url) return;
            chatReconcileUrl = url;
            chatWatchAt = 0;
            clearTimeout(chatTimers.get(delay));
            chatTimers.set(delay, setTimeout(() => {
                chatTimers.delete(delay);
                void reconcileChat();
            }, delay));
        }
        // Cheap "is there a chat area here at all" test: without this the
        // watchdog would scan the whole watch page every second on VODs where
        // the saved state happens to be "hidden".
        function chatAreaPresent() {
            try {
                return !!document.querySelector('#chat-container')
                    || !!document.querySelector(CHAT_FRAME_SEL)
                    || !!chatPanelEl()
                    || !!document.querySelector('ytd-watch-flexy[is-live]');
            } catch { return false; }
        }
        // Yield / show controls live outside the chat container, so searching
        // them is the expensive part; a short cache keeps the watchdog cheap.
        let chatShowProbe = { at: 0, el: null, url: '' };
        function chatShowControl() {
            const now = Date.now();
            const c = chatShowProbe;
            // Measure with the cloak off: our class hides the control, so a
            // cached element would look gone while it is merely covered.
            if (c.el && c.el.isConnected && c.url === location.href && now - c.at < 1000
                && withoutChatCloak(() => visible(c.el))) return c.el;
            const el = findChatControl(false);
            chatShowProbe = { at: now, el, url: location.href };
            return el;
        }
        // Whether this page has a live chat at all. A closed chat often loses
        // its frame/panel entirely and leaves only YouTube's own "show chat"
        // control, so that control counts too: otherwise Alt+C could never
        // reopen the chat again after a manual ×.
        function hasChatOnPage() {
            try {
                return !!document.querySelector(CHAT_FRAME_SEL) || !!chatPanelEl() || !!chatShowControl();
            } catch { return false; }
        }
        // The page itself is keeping the chat closed. Only a real show control
        // or a close we performed on *this* URL counts: an unrendered frame
        // must keep the CSS cloak, and a close from the previous video must
        // not leak into the next one.
        function pageHidesChat() {
            if (pageChatOpen()) return false;
            if (chatShowControl()) return true;
            // Closed through the page on *this* URL. A frame that is merely
            // not painted yet is covered by `chatFrameVisible()` inside
            // syncChatCloak, so no extra "frame exists" guard is needed; after
            // a navigation chatClosedAtUrl no longer matches and the cloak
            // stays until the new page proves its state.
            return chatClosedByUs && chatClosedAtUrl === keyOf(location.href);
        }
        function markChatClosedByUs(closed) {
            chatClosedByUs = closed;
            // Keyed like tempChatHidden: a `&t=` change on the same video must
            // not invalidate the proof that we closed the chat.
            chatClosedAtUrl = closed ? keyOf(location.href) : '';
        }
        // Bring the page back to the saved state after SPA navigation /
        // fullscreen changes, where YouTube rebuilds the chat and forgets it
        // was closed by us. The CSS cloak is re-derived on every exit path so
        // the page state and the fallback never disagree.
        function reconcileChat() {
            return enqueueChat(async () => {
                if (chatUserOverride !== null) return;
                if (!hasChatOnPage()) {
                    // The fresh page may not have mounted its chat yet. If the
                    // saved state says "shown" and we closed it on the previous
                    // video, keep retrying instead of leaving it closed.
                    if (!chatHiddenNow() && chatClosedByUs && chatShowRetries < 3) {
                        chatShowRetries += 1;
                        scheduleChatReconcile(true, 1800);
                    }
                    return;
                }
                if (chatHiddenNow()) {
                    if (pageChatOpen() && await driveChat(true, 1)) {
                        markChatClosedByUs(true);
                        dbg('chat hidden via page control');
                    }
                    syncChatCloak(pageHidesChat());
                    return;
                }
                // A per-video hide must not survive into the next video: reopen
                // only when we are the ones who closed it.
                if (!chatClosedByUs) { syncChatCloak(false); return; }
                if (!(await driveChat(false, 1))) restoreChatPanel();
                if (!pageChatOpen()) await waitFor(() => pageChatOpen() ? true : null, 800);
                if (pageChatOpen()) {
                    markChatClosedByUs(false);
                    chatShowRetries = 0;
                    dbg('chat restored after video change');
                } else if (chatShowRetries < 3) {
                    // The fresh page may not have mounted its chat yet: try
                    // again instead of leaving the previous video's hide.
                    chatShowRetries += 1;
                    scheduleChatReconcile(true, 1800);
                }
                syncChatCloak(false);
            });
        }
        // The first reconcile can run before YouTube renders the live chat. Keep
        // checking while the saved state says hidden, but back off when this
        // layout offers no control (the CSS fallback still applies).
        function chatWatchTick() {
            if (chatUserOverride !== null || !chatHiddenNow()) return;
            const now = Date.now();
            if (now < chatWatchAt) return;
            // Without a chat there is nothing to look at: poll slowly instead
            // of scanning the page on every heartbeat.
            if (!chatAreaPresent()) { chatWatchAt = now + 5000; return; }
            if (!hasChatOnPage()) { chatWatchAt = now + 2000; return; }
            chatWatchAt = now + 2000;
            void enqueueChat(async () => {
                if (chatUserOverride !== null || !chatHiddenNow()) return;
                let hid = false;
                if (pageChatOpen()) {
                    hid = await driveChat(true, 1);
                    if (hid) dbg('chat hidden via page control');
                    // The page refuses to close it: back off; CSS keeps it out
                    // of sight in the meantime.
                    else chatWatchAt = Date.now() + 60000;
                }
                if (pageHidesChat()) markChatClosedByUs(true);
                syncChatCloak(pageHidesChat());
                // Settled (hidden either by the page or by us): a slow recheck
                // is enough for late remounts.
                if (hid || !pageChatOpen()) chatWatchAt = Date.now() + 5000;
            });
        }
        function toggleLiveChat(temporary) {
            return enqueueChat(() => applyChatToggle(temporary));
        }
        async function applyChatToggle(temporary) {
            let detail = '';
            // Nothing to drive on this video: leave the saved preference alone.
            // Flipping it here would silently turn "hidden" on for the next
            // live stream just because Alt+C was pressed on a normal video.
            // The manual override is kept too: the user will return to the
            // live page where it still applies.
            if (!hasChatOnPage()) {
                // Keep any "we closed it" memory: it still applies to the live
                // page the user returns to.
                setStatus('Live chat (not on this page)', '#616161');
                return;
            }
            // A deliberate Alt+C supersedes whatever the page did by hand.
            chatUserOverride = null;
            // Decide from what is actually on screen, not from the saved flag:
            // a per-video override or a manual page toggle can make the saved
            // value point the opposite way, which would make Alt+C do nothing.
            const next = pageChatOpen() && !document.documentElement.classList.contains(CHAT_HIDDEN_CLASS);
            if (temporary) {
                // No reason to keep an override that matches the saved state.
                tempChatHidden = next === chatHidden() ? null : next;
                detail = ' (this video)';
            } else {
                tempChatHidden = null;
                try { store.set(CHAT_KEY, next ? '1' : '0'); } catch {}
            }
            chatShowRetries = 0;
            let official = false;
            try { official = await driveChat(next, 2); } catch {}
            if (!next) {
                if (!official) restoreChatPanel();
                // restoreChatPanel only writes state; YouTube applies it later.
                const shown = official || await waitFor(() => pageChatOpen() ? true : null, 800);
                markChatClosedByUs(!shown);
                if (shown) chatLastHideControl = null;
                syncChatCloak(false);
                // Never claim success while the chat is still hidden: the saved
                // preference says shown, but this page did not comply.
                setStatus(shown ? `Live chat shown${detail}` : 'Live chat show failed', shown ? '#616161' : '#c62828', !shown);
                return;
            }
            markChatClosedByUs(official);
            // The CSS class is the fallback, not a second layer on top of a
            // successful page action (that would hide YouTube's own "show chat"
            // entry point and keep the double state alive). A collapsed bar that
            // is still on screen is the exception: it has to go too.
            syncChatCloak(official);
            if (!official) dbg('chat hide: no usable page control, using CSS');
            // The CSS fallback covers frames and bars, but not a fullscreen
            // chat *panel*. Only that case is a real failure (measuring
            // pageChatOpen() here would also flag a successfully cloaked frame).
            if (!official && chatPanels().some(chatPanelShown)) {
                setStatus(`Live chat hide failed${detail}`, '#c62828', true);
                return;
            }
            setStatus(`Live chat hidden${detail}${official ? '' : ' (CSS fallback)'}`, '#616161');
        }
        // A real click inside the chat area (the page's ×, or its show control)
        // must not leave focus on that button: Space would re-activate it
        // instead of the player. This is the manual-click counterpart of Alt+C.
        // Label matching alone is not enough: YouTube's × is often a bare
        // "Close"/"閉じる", so any trusted click on a control inside the chat
        // area qualifies.
        // null = no user-visible change worth latching. Pure so the truth table
        // can be exercised from the tests.
        function chatLatchTarget(before, after, url, nowUrl) {
            if (url !== nowUrl || after === before) return null;
            return after ? 'shown' : 'hidden';
        }
        // Some YouTube toggles flip on pointerdown, which would make the state
        // captured at click time already the "after" value. Remember the state
        // before the press (only around the chat / player area).
        document.addEventListener('pointerdown', e => {
            if (!e.isTrusted) return;
            try {
                const near = !!e.target?.closest?.(`#chat-container, ${CHAT_FRAME_SEL}, #player, #secondary, #panels-full-bleed-container, #panels`);
                if (near) {
                    // A manual toggle may take a few hundred ms to show up in
                    // the DOM. Keep the watchdog from closing the chat the user
                    // just opened during the sampling window below.
                    chatWatchAt = Math.max(chatWatchAt, Date.now() + 2500);
                    chatPress = { open: pageChatOpen(), url: location.href, at: Date.now() };
                } else {
                    chatPress = null;
                }
            } catch { chatPress = null; }
        }, true);
        document.addEventListener('click', e => {
            if (!e.isTrusted) return;
            try {
                const btn = e.target?.closest?.('button, [role="button"], [role="menuitem"], yt-icon-button, yt-button-renderer, ytd-button-renderer, ytd-menu-service-item-renderer, tp-yt-paper-icon-button, tp-yt-paper-item, a');
                if (!btn) return;
                // Our own status pill mentions "live chat" but is not a control.
                if (isOwn(btn)) return;
                // The Ask panel can share #chat-container; never treat it as chat.
                if (inAskPanel(btn)) return;
                const panel = chatPanelEl();
                // composedPath covers shadow roots (closest does not cross them)
                // and still works when chatPanelEl() cannot resolve a panel.
                const inChat = !!(e.target.closest?.(`#chat-container, ${CHAT_FRAME_SEL}, #panels-full-bleed-container, #panels`)
                    || (panel && withinPanel(e.target, panel))
                    || (e.composedPath?.() || []).some(n => n?.matches?.(`#chat-container, ${CHAT_FRAME_SEL}, #panels-full-bleed-container, #panels`)));
                if (!inChat) {
                    // Video cards / queue items are links outside the player;
                    // their titles can mention chat ("How to show chat") and
                    // must not latch the watchdog off. Narrow on purpose: a
                    // mobile "show chat" control may itself be an <a>.
                    if (btn.matches?.('a[href]') && !btn.closest?.('#player')
                        && btn.closest?.('ytd-rich-item-renderer, ytd-compact-video-renderer, ytd-video-renderer, ytd-playlist-panel-video-renderer, ytd-grid-video-renderer, ytm-video-with-context-renderer, ytm-compact-video-renderer')) return;
                    const label = labelOf(btn);
                    if (label.length > 60) return;
                    // The player's toggle is often just "Live chat"/"チャット",
                    // so an exact label counts as a chat control too.
                    const named = chatWordLabel(label)
                        && (chatHideLabel(label) || chatShowLabel(label) || chatExactLabel(label));
                    if (!named) return;
                }
                // The user just changed the chat themselves: remember what they
                // chose so the automatic watchdog does not revert it moments
                // later. Only a real state change counts, so chat menu/filter
                // clicks do not latch the watchdog off. Cleared on navigation
                // and on the next Alt+C.
                const url = location.href;
                const pressed = chatPress;
                const before = pressed && pressed.url === url && Date.now() - pressed.at < 1000
                    ? pressed.open
                    : pageChatOpen();
                chatPress = null;
                // The page may reflect the change slowly (lazy frame mount), so
                // sample a few times and latch on the first real difference.
                // Missing it would let the watchdog close the chat the user
                // just opened.
                let latched = false;
                const sample = () => {
                    if (latched) return;
                    try {
                        const target = chatLatchTarget(before, pageChatOpen(), url, location.href);
                        if (!target) return;
                        latched = true;
                        chatUserOverride = target;
                        // A manual change is authoritative: drop the CSS cloak
                        // when the page now shows the chat, and re-derive it when
                        // the page closed it (leftover bars still get covered).
                        if (target === 'shown') applyChatHiddenClass(false);
                        else syncChatCloak(pageHidesChat());
                    } catch {}
                };
                for (const delay of [150, 400, 900, 1800]) setTimeout(sample, delay);
                blurSoon(btn);
            } catch {}
        }, true);

        // ---- diagnostics (Alt+H) ----
        // Read-only snapshot of every DOM hook the script depends on, for when
        // YouTube changes its markup. Console output + a global entry point.
        function collectDiagnostics() {
            const panel = askPanel();
            const input = findChatInput(panel);
            const ask = findAsk();
            const composers = composerPairs(panel).map((p, i) => {
                const cls = (p.ta.className?.baseVal ?? p.ta.className ?? '').toString();
                return {
                    index: i,
                    tag: p.ta.tagName.toLowerCase(),
                    official: cls.includes('chatInputViewModelChatInput'),
                    visible: visible(p.ta),
                    hiddenByScript: markedHidden(p.host),
                    chars: inputText(p.ta).length
                };
            });
            const data = {
                version: VERSION,
                href: location.href,
                enabled,
                processing,
                runningKey,
                pendingKey,
                lastKey,
                retry: { ...retryInfo },
                playlist: { mode: playlistMode(), lastList },
                chat: {
                    globalHidden: chatHidden(),
                    thisVideoOverride: tempChatHidden,
                    classApplied: document.documentElement.classList.contains(CHAT_HIDDEN_CLASS),
                    pageOpen: pageChatOpen(),
                    control: (() => {
                        const c = findChatControl(!chatHiddenNow());
                        return c ? labelOf(c) : null;
                    })()
                },
                panel: {
                    found: !!panel,
                    targetId: panel?.getAttribute('target-id') || null,
                    visibility: panelVisibility(panel),
                    open: panelOpen()
                },
                askButton: ask ? { tag: ask.tagName.toLowerCase(), label: labelOf(ask) } : null,
                input: input ? {
                    tag: input.tagName.toLowerCase(),
                    official: /chatInputViewModelChatInput/.test((input.className?.baseVal ?? input.className ?? '').toString()),
                    chars: inputText(input).length,
                    visible: visible(input)
                } : null,
                composers,
                queue: (() => {
                    const p = queuePanel();
                    const popups = visiblePopups();
                    return {
                        visible: !!p,
                        title: queueTitleText(p),
                        queueContext: isQueueContext(p),
                        listParam: listIdOf(location.href),
                        menuOpen: popups.length > 0,
                        menuLabels: popups.length ? queueMenuLabels(popups[popups.length - 1]) : []
                    };
                })(),
                chips: panelChips(panel).length,
                panelBodyChars: panelBodyLen(panel),
                language: uiLang(),
                prompt: promptText().slice(0, 120),
                focusGuard: {
                    armed: focusGuard,
                    sawOpen: focusGuardSawOpen,
                    hits: focusGuardHits,
                    quietUntil: focusGuardQuietUntil
                },
                doc: { hidden: document.hidden, prerendering: !!document.prerendering }
            };
            try {
                console.groupCollapsed(`[Auto Summarize] diagnostics v${VERSION}`);
                console.log(data);
                if (composers.length) console.table(composers);
                console.groupEnd();
            } catch {}
            return data;
        }
        try { window.__ytAutoSumDiagnostics = collectDiagnostics; } catch {}

        // ---- queue: remove the first item (Alt+Q) ----
        // Only YouTube's queue is touched. The queue is rendered by the same
        // panel as a saved playlist and, on current builds, its item menu says
        // "再生リストから削除" (the queue is a temporary playlist). That label is
        // therefore accepted only when the panel is known to be the queue:
        // no list= in the URL, or a queue title. Manual key, no confirmation.
        const QUEUE_PANEL_SEL = 'ytd-playlist-panel-renderer#playlist';
        const QUEUE_ITEM_SEL = 'ytd-playlist-panel-video-renderer';
        const QUEUE_REMOVE_LABELS = ['キューから削除', 'キューから削除する', 'キューから外す',
            'Remove from queue', 'Remove from Queue', 'Remove from the queue',
            'Aus der Warteschlange entfernen', 'Retirer de la file d\'attente',
            'Quitar de la cola', 'Rimuovi dalla coda', 'Verwijderen uit wachtrij',
            'Usuń z kolejki', 'Удалить из очереди', 'Kuyruktan kaldır', '큐에서 삭제',
            '从队列中移除', '從佇列中移除', 'Lös ut ur kön', 'Fjern fra køen', 'Poista jonosta'];
        const QUEUE_REMOVE_NORMS = QUEUE_REMOVE_LABELS.map(norm);
        const QUEUE_REMOVE_RE = /キュー.*(削除|外)|(remove|delete).*queue|queue.*(remove|delete)/;
        const QUEUE_TITLE_LABELS = ['キュー', 'Queue', 'Warteschlange', 'File d\'attente', 'Cola', 'Coda',
            'Wachtrij', 'Kolejka', 'Очередь', 'Kuyruk', '대기열', '队列', '佇列', 'Kö', 'Kø', 'Jono'];
        const QUEUE_TITLE_NORMS = QUEUE_TITLE_LABELS.map(norm);
        const QUEUE_PLAYLIST_REMOVE_LABELS = ['再生リストから削除', 'Remove from playlist', 'Remove from Playlist',
            'Aus der Playlist entfernen', 'Retirer de la playlist', 'Quitar de la lista de reproducción',
            'Rimuovi dalla playlist', 'Verwijderen uit afspeellijst', 'Usuń z playlisty',
            'Удалить из плейлиста', 'Oynatma listesinden kaldır', '재생목록에서 삭제',
            '从播放列表中移除', '從播放清單中移除'];
        const QUEUE_PLAYLIST_REMOVE_NORMS = QUEUE_PLAYLIST_REMOVE_LABELS.map(norm);
        const QUEUE_PLAYLIST_REMOVE_RE = /(再生リスト|プレイリスト).*削除|(remove|delete).*playlist|playlist.*(remove|delete)/;
        function queuePanel() {
            try {
                const p = document.querySelector(QUEUE_PANEL_SEL);
                return p && visible(p) ? p : null;
            } catch { return null; }
        }
        function queueTitleText(panel) {
            try {
                const el = panel?.querySelector('#header-description h3') || panel?.querySelector('#header-description');
                return norm(el?.textContent || '');
            } catch { return ''; }
        }
        function isQueueContext(panel) {
            if (!panel) return false;
            // A saved playlist / radio always carries list= in the URL; the
            // queue does not. The title check covers opening the queue while a
            // playlist video is playing. Exact match only: prefix matching on
            // short localized words ("Cola", "Ko") would be too loose.
            if (!listIdOf(location.href)) return true;
            const t = queueTitleText(panel);
            return QUEUE_TITLE_NORMS.includes(t);
        }
        function queueMenuItems(root) {
            return deepAll(root || document, 'ytd-menu-popup-renderer [role="menuitem"], ytd-menu-popup-renderer ytd-menu-service-item-renderer, ytd-menu-popup-renderer ytd-menu-navigation-item-renderer, tp-yt-iron-dropdown [role="menuitem"], [role="menuitem"]')
                .filter(el => !isOwn(el) && visible(el));
        }
        function queueMenuLabels(root) {
            try { return [...new Set(queueMenuItems(root).map(el => labelOf(el)).filter(Boolean))]; }
            catch { return []; }
        }
        function visiblePopups() {
            try {
                // Actual dropdowns only: a generic [role="menu"] can belong to
                // the Ask panel and must not block or be mistaken for the
                // item menu.
                return [...document.querySelectorAll('ytd-menu-popup-renderer, tp-yt-iron-dropdown')]
                    .filter(el => !isOwn(el) && visible(el));
            } catch { return []; }
        }
        function menuPopupOpen() {
            return visiblePopups().length > 0;
        }
        function queueMenuTarget(el) {
            try {
                if (!el) return el;
                // The node may already be the clickable item; do not descend
                // into an unrelated nested button in that case.
                if (el.matches?.('tp-yt-paper-item, a, button')) return el;
                return el.querySelector?.('tp-yt-paper-item, a, button')
                    || el.closest?.('tp-yt-paper-item,[role="menuitem"]')
                    || el;
            } catch { return el; }
        }
        function queueFirstMenuButton(item) {
            try {
                // Prefer the item's own menu; the button[aria-label] fallback is
                // separate so a non-menu button earlier in the DOM cannot win.
                // Visibility is not required: YouTube reveals the "..." button
                // on hover, and its click handler works while it is CSS-hidden.
                return item.querySelector('ytd-menu-renderer button, ytd-menu-renderer yt-icon-button, #menu button')
                    || item.querySelector('button[aria-label]');
            } catch { return null; }
        }
        function wakeQueueItem(item) {
            // Hovering/scroll-revealing a queue row is internal plumbing; the
            // page behind the queue panel must not move because of it.
            const pos = viewportPos();
            try {
                item.scrollIntoView({ block: 'nearest' });
                // Put the viewport back before anything is painted; the timers
                // below only cover late layout passes.
                keepViewport(pos);
                const o = { bubbles: true, cancelable: true, composed: true, view: window };
                item.dispatchEvent(new PointerEvent('pointerover', { ...o, pointerId: 1, isPrimary: true }));
                item.dispatchEvent(new PointerEvent('pointerenter', { ...o, pointerId: 1, isPrimary: true, bubbles: false }));
                item.dispatchEvent(new MouseEvent('mouseover', o));
                item.dispatchEvent(new MouseEvent('mouseenter', { ...o, bubbles: false }));
                item.dispatchEvent(new MouseEvent('mousemove', o));
            } catch {}
            finally {
                // Hidden tabs never fire rAF, so a timer is the safety net:
                // the menu still gets its frame before the page is restored.
                requestAnimationFrame(() => keepViewport(pos));
                setTimeout(() => keepViewport(pos), 50);
            }
        }
        function findQueueRemoveItem(root) {
            const items = queueMenuItems(root);
            const direct = items.find(el => QUEUE_REMOVE_NORMS.includes(labelOf(el)))
                || items.find(el => QUEUE_REMOVE_RE.test(labelOf(el)));
            if (direct) return direct;
            if (!isQueueContext(queuePanel())) return null;
            return items.find(el => QUEUE_PLAYLIST_REMOVE_NORMS.includes(labelOf(el)))
                || items.find(el => QUEUE_PLAYLIST_REMOVE_RE.test(labelOf(el)))
                || null;
        }
        let queueBusy = false;
        let queueLastAt = 0;
        // Only a menu this script opened for the chosen item may be used: a
        // menu the user opened for another item must never decide what gets
        // deleted (there is no confirmation).
        let queuePopup = null;
        let queuePopupItem = null;
        function clearQueuePopup() {
            queuePopup = null;
            queuePopupItem = null;
        }
        async function removeFirstQueueItem() {
            if (queueBusy) { setStatus('Queue: busy', '#1565c0'); return false; }
            // No confirmation by design, so a double-tap must not eat two.
            if (Date.now() - queueLastAt < 700) { setStatus('Queue: wait', '#ef6c00'); return false; }
            queueBusy = true;
            try {
                const panel = queuePanel();
                if (!panel) { dbg('queue panel not visible'); setStatus('Queue: not visible', '#ef6c00', true); return false; }
                const item = [...panel.querySelectorAll(QUEUE_ITEM_SEL)].find(visible);
                if (!item) { dbg('queue is empty'); setStatus('Queue: empty', '#ef6c00', true); return false; }
                const count = panel.querySelectorAll(QUEUE_ITEM_SEL).length;
                wakeQueueItem(item);
                const btn = queueFirstMenuButton(item);
                if (!btn) { dbg('queue item menu not found'); setStatus('Queue: no menu', '#c62828', true); return false; }
                setStatus('Queue: removing', '#1565c0');
                let popup = null;
                if (queuePopup && queuePopup.isConnected && visible(queuePopup) && queuePopupItem === item) {
                    popup = queuePopup;
                } else if (menuPopupOpen()) {
                    // Some other menu is already open (another item, share
                    // dialog, ...). Refuse instead of guessing.
                    dbg('another menu is open; close it first');
                    setStatus('Queue: close menu first', '#ef6c00', true);
                    return false;
                } else {
                    fireClick(clickable(btn));
                    popup = await waitFor(() => visiblePopups()[0] || null, TIMING.menu);
                    if (popup) {
                        queuePopup = popup;
                        queuePopupItem = item;
                    }
                }
                if (!popup) {
                    const q = isQueueContext(panel);
                    dbg('queue menu did not open', { isQueue: q, title: queueTitleText(panel) });
                    setStatus(q ? 'Queue: menu unknown' : 'Queue: not a queue', '#ef6c00', true);
                    return false;
                }
                const remove = await waitFor(() => findQueueRemoveItem(popup), TIMING.menu);
                if (!remove) {
                    // Leave the menu open: it is useful for a manual click and
                    // its labels are the next debugging clue. Never press
                    // Escape here (it would close the Ask panel too).
                    const q = isQueueContext(panel);
                    dbg('queue remove item not found', { isQueue: q, title: queueTitleText(panel), labels: queueMenuLabels(popup) });
                    setStatus(q ? 'Queue: menu unknown' : 'Queue: not a queue', '#ef6c00', true);
                    return false;
                }
                fireClick(queueMenuTarget(remove));
                const gone = await waitFor(() => {
                    const p = queuePanel();
                    if (!p) return true;
                    return p.querySelectorAll(QUEUE_ITEM_SEL).length < count ? true : null;
                }, TIMING.queue);
                if (!gone) { dbg('queue item did not disappear'); setStatus('Queue: not removed', '#c62828', true); return false; }
                clearQueuePopup();
                dbg('first queue item removed');
                queueLastAt = Date.now();
                setStatus('Queue: removed', '#2e7d32');
                return true;
            } finally {
                queueBusy = false;
            }
        }
        // Custom prompt (Alt+P): stored text wins over the auto prompt.
        // Empty clears it back to auto.
        function editCustomPrompt() {
            let cur = '';
            try { cur = store.get(PROMPT_KEY) || ''; } catch {}
            let next = null;
            try { next = window.prompt('Custom summarize prompt (empty = auto):', cur); } catch { return; }
            if (next === null) return;
            try { store.set(PROMPT_KEY, next.trim().slice(0, 500)); } catch {}
            setStatus(next.trim() ? `Prompt: custom` : 'Prompt: auto', '#616161');
        }
        // Playlist mode (Alt+O): 'each' summarizes every video, 'once' only the
        // first video of each list. Manual Alt+R bypasses 'once'.
        let bypassOnce = false;
        const playlistMode = () => {
            try { return store.get(PLAYLIST_KEY) === 'once' ? 'once' : 'each'; }
            catch { return 'each'; }
        };
        function togglePlaylistMode() {
            const next = playlistMode() === 'once' ? 'each' : 'once';
            try { store.set(PLAYLIST_KEY, next); } catch {}
            setStatus(`Playlist: ${next}`, '#616161');
        }
        const listIdOf = href => {
            try { return new URL(href).searchParams.get('list') || ''; } catch { return ''; }
        };
        let lastList = '';
        // Simple on/off toggle with no side effects.
        function toggle() {
            enabled = !enabled;
            store.set(enabled ? '1' : '0');
            setStatus('', '#616161');
        }
        // Manual run: same as pill click (reset state, run now).
        // Bypasses the runningKey guard so an explicit request is never dropped,
        // but dedupes while one is already queued.
        function runNow() {
            dbg('manual run');
            lastKey = ''; clearRetry();
            bypassOnce = true;
            if (processing) { if (!pendingKey) pendingKey = keyOf(location.href); return; }
            requestRun();
        }
        window.addEventListener('keydown', e => {
            if (!e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
            // Shift only means something for the per-video chat override.
            if (e.shiftKey && e.code !== 'KeyC') return;
            if (!HOTKEYS.has(e.code)) return;
            const t = e.target;
            if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
            e.preventDefault();
            if (e.code === 'KeyS') toggle();
            else if (e.code === 'KeyR') runNow();
            else if (e.code === 'KeyP') editCustomPrompt();
            else if (e.code === 'KeyO') togglePlaylistMode();
            else if (e.code === 'KeyC') void toggleLiveChat(e.shiftKey);
            else if (e.code === 'KeyH') { collectDiagnostics(); setStatus('Diagnostics in console', '#616161'); }
            else if (e.code === 'KeyQ') void removeFirstQueueItem().catch(() => {});
            else void closeAskPanel().catch(() => {});
        });
        // Background tabs throttle timers; re-check when visible again.
        document.addEventListener('visibilitychange', () => {
            if (!document.prerendering && document.visibilityState === 'visible') {
                idleTicks = 0;
                onUrlChange();
                requestRun();
            }
        });

        // ---- main flow ----
        const isWatchUrl = href => {
            try {
                const u = new URL(href, location.origin);
                return u.pathname === '/watch' || u.pathname === '/shorts' || u.pathname.startsWith('/shorts/');
            }
            catch { return (href || '').includes('/watch'); }
        };
        const keyOf = href => {
            try {
                const u = new URL(href);
                return u.searchParams.get('v') || u.pathname.split('/').filter(Boolean).pop() || href;
            } catch { return href; }
        };
        // A manual chat choice belongs to one video. Only a real video change
        // may drop it: `&t=` / queue parameters on the same id must not, or the
        // watchdog would undo a manual "show" moments later.
        function shouldResetChatOverride(prev, cur) {
            return keyOf(cur) !== keyOf(prev);
        }
        function scheduleRetry(key) {
            try {
                const now = Date.now();
                const info = retryInfo[key] || { count: 0, first: now };
                if (now - info.first > 60000) { info.count = 0; info.first = now; }
                info.count += 1;
                retryInfo[key] = info;
                if (info.count <= 2) {
                    const k = key;
                    setTimeout(() => {
                        try { if (keyOf(location.href) !== k) delete retryInfo[k]; } catch {}
                        requestRun();
                    }, 5000);
                    return true;
                }
            } catch {}
            return false;
        }
        function clearRetry(key) {
            try { delete retryInfo[key || keyOf(location.href)]; } catch {}
        }
        function requestRun() {
            if (!enabled) return;
            const k = keyOf(location.href);
            if (processing) {
                if (k !== lastKey && k !== runningKey) pendingKey = k;
                if (pendingKey) setStatus('Queued', '#1565c0');
                return;
            }
            void runAutoSummarize().catch(() => {});
        }
        const flexyVideoId = () => {
            try { return document.querySelector('ytd-watch-flexy')?.getAttribute('video-id') || null; }
            catch { return null; }
        };
        async function waitForVideoReady(vid) {
            if (!vid || !document.querySelector('ytd-watch-flexy')) return true;
            return !!(await waitFor(() => flexyVideoId() === vid ? true : null, TIMING.video));
        }
        const playerError = () => {
            try {
                const e = document.querySelector('ytd-player-error-message-renderer');
                return (e && visible(e)) ? (norm(e.textContent).slice(0, 80) || 'player error') : null;
            } catch { return null; }
        };
        // Logged-out users never get Ask. Used for an actionable status hint.
        function isLoggedIn() {
            try { return !!document.querySelector('button#avatar-btn'); }
            catch { return true; }
        }
        function askReady() {
            if (panelOpen()) return askPanel();
            if (findSummarize()) return askPanel();
            const p = askPanel();
            if (p && findChatInput(p)) return p;
            return null;
        }

        async function runAutoSummarize() {
            if (!enabled || processing) return;
            if (!isWatchUrl(location.href)) return;
            const key = keyOf(location.href);
            if (lastKey === key) return;
            // Manual runs (Alt+R / pill click) bypass it. Consumed immediately at
            // read so an early return cannot leak the flag into a later auto run.
            // (A failed manual run's auto-retry is the same key, which never
            // hits the once-skip since unclaimed lists aren't recorded.)
            const manual = bypassOnce;
            bypassOnce = false;
            const listId = listIdOf(location.href);
            let claimed = false;
            if (!manual && playlistMode() === 'once' && listId && lastList === listId) {
                dbg('playlist once, skip', key);
                setStatus('Playlist once, skipped', '#616161');
                lastKey = key;
                return;
            }
            processing = true;
            runningKey = key;
            try {
                dbg(`v${VERSION} start`, location.href);
                setStatus('Running', '#1565c0');
                if (!await waitForVideoReady(key)) {
                    dbg('video DOM not ready, retryable');
                    setStatus('Idle (retryable)', '#ef6c00');
                    if (!scheduleRetry(key)) lastKey = key;
                    return;
                }
                const perrBefore = playerError();
                setStatus('Waiting for buttons', '#1565c0');
                await waitFor(() => {
                    try {
                        const els = document.querySelectorAll('ytd-watch-metadata button,#actions button,ytd-watch-metadata [role="button"],#actions [role="button"]');
                        for (const el of els) { if (!isOwn(el) && !isThirdParty(el) && visible(el)) return true; }
                        return null;
                    } catch { return null; }
                }, TIMING.actions);
                const perrAfter = playerError();
                if (perrBefore && perrAfter) {
                    dbg('unplayable, skip', perrAfter);
                    setStatus('Unplayable, skipped', '#616161');
                    lastKey = key;
                    return;
                }
                if (!perrBefore && perrAfter) {
                    dbg('unplayable detected, retry');
                    setStatus('Idle (retryable)', '#ef6c00');
                    if (!scheduleRetry(key)) lastKey = key;
                    return;
                }
                // New video with the previous chat still open: close it fully
                // (verified) so the old summary cannot linger and block the new
                // post. A bare toggle is not enough — stale sessions survive it.
                if (panelOpen()) {
                    dbg('reset stale chat');
                    setStatus('Refreshing chat', '#1565c0');
                    await closeAskPanel().catch(() => false);
                    // Let the close animation settle before re-opening; an
                    // immediate toggle is a classic miss on the real site.
                    await new Promise(r => setTimeout(r, 800));
                }
                // Arm the focus guard right before the panel opens: that is
                // where YouTube focuses the chat input. It is re-armed here
                // (not earlier) because closing a stale chat disarms it.
                armFocusGuard();
                guardPanelFocus();
                // The entry point is a toggle, so clicking it while the panel
                // is open closes it instead. Never do that: it starts an
                // open/close churn, and every cycle risks one more stacked
                // composer. Reuse whatever is open.
                let opened = panelOpen() ? askPanel() : null;
                if (opened) dbg('panel still open, reusing it');
                else await revealHiddenAsk();
                let askSeen = false;
                for (let attempt = 1; attempt <= 3 && !opened; attempt++) {
                    // A late open from the previous click must not be toggled
                    // shut by the retry.
                    if (panelOpen()) { opened = askPanel(); break; }
                    const ask = await waitFor(findAsk, TIMING.ask);
                    if (!ask) { dbg('Ask not found, check retry'); break; }
                    askSeen = true;
                    dbg(`Ask found (try ${attempt})`, labelOf(ask));
                    fireClick(clickable(ask));
                    opened = await waitFor(askReady, TIMING.ready);
                    if (!opened) dbg(`panel not open (try ${attempt})`);
                }
                if (!opened) {
                    if (scheduleRetry(key)) {
                        dbg('panel not open, retry in 5s');
                        setStatus('Retrying', '#ef6c00');
                        return;
                    }
                    dbg('panel not open, give up');
                    if (askSeen) {
                        setStatus('Failed (panel)', '#c62828', true);
                    } else if (!isLoggedIn()) {
                        dbg('not logged in? Ask needs login');
                        setStatus('Login required?', '#c62828', true);
                    } else {
                        setStatus('No Ask button', '#ef6c00', true);
                    }
                    lastKey = key;
                    return;
                }
                const custom = customPrompt();
                // Custom posts first without waiting for chips; the chip path
                // (and its wait) is only a fallback for direct-post failures.
                let sum = null;
                if (!custom) {
                    sum = await waitFor(findSummarize, TIMING.sum);
                }
                const panel = askPanel();
                healDuplicateComposers(panel);
                const chipLabel = sum ? labelOf(sum) : '';
                const base = { chips: panelChips(panel).length, body: panelBodyLen(panel), label: chipLabel, occ: countOcc(panel, chipLabel), typed: inputText(findChatInput(panel)) };
                // A custom prompt replaces the default chip instead of following it.
                if (sum) { dbg('chip found:', chipLabel); fireClick(clickable(sum)); }
                else if (custom) { dbg('custom prompt, skip chip'); }
                // Custom mode clicks no chip, so nothing is in flight: one
                // synchronous check suffices and saves the full submit timeout.
                // Only the chip path waits for async submit signals.
                let submitted = false;
                try { submitted = submitSignals(panel, base); }
                catch { submitted = false; }
                if (!submitted && !custom) {
                    try { submitted = await waitForSubmitted(base); }
                    catch { submitted = false; }
                }
                if (submitted) { dbg('already submitted, skip'); releaseFocus(); setStatus('Done', '#2e7d32'); if (listId) lastList = listId; lastKey = key; return; }
                // Claiming the list only on verified outcomes (already submitted or
                // posted): a failed first video must not mark the playlist done.
                let ok = false;
                try { ok = await submitPrompt(promptText(), base); }
                catch { ok = false; }
                if (!ok && custom) {
                    // Direct post failed: fall back to the default chip, looked up
                    // fresh and reported explicitly (never a silent substitution).
                    dbg('custom post failed, fallback to chip');
                    const fb = await waitFor(findSummarize, TIMING.sum);
                    const fbBtn = fb ? clickable(fb) : null;
                    if (fbBtn) {
                        fireClick(fbBtn);
                        if (await waitForSubmitted(base)) {
                            dbg('chip fallback submitted');
                            releaseFocus();
                            setStatus('Posted (default chip)', '#ef6c00');
                            claimed = true;
                            if (listId) lastList = listId;
                            lastKey = key;
                            return;
                        }
                    }
                }
                if (ok === 'skipped' || ok === true) { dbg(ok === true ? 'prompt posted' : 'already submitted, skip'); releaseFocus(); setStatus(ok === true ? 'Posted' : 'Done', '#2e7d32'); claimed = true; }
                else { dbg('not posted'); setStatus('Post unverified', '#c62828', true); }
                if (listId && claimed) lastList = listId;
                lastKey = key;
            } catch (e) {
                // Never die silently: the caller swallows the rejection.
                dbg('run failed', e);
                setStatus('Error (see console)', '#c62828', true);
            } finally {
                processing = false;
                runningKey = '';
                // The guard lives exactly as long as the panel a run opened:
                // with nothing open there is no focus left to protect.
                if (!panelOpen()) disarmFocusGuard();
                // Queued re-run request (e.g. manual run, next video): re-resolve
                // the key from the current URL instead of comparing with the
                // just-finished key, which would always discard same-video requests.
                const pend = pendingKey;
                pendingKey = '';
                if (pend && enabled && isWatchUrl(location.href)) {
                    lastKey = '';
                    void runAutoSummarize().catch(() => {});
                }
            }
        }

        // ---- SPA navigation ----
        // @match now covers all YouTube pages so the script stays alive across
        // SPA transitions (home/channel <-> watch). YouTube swaps content via
        // history.pushState without a document reload, so Tampermonkey never
        // re-injects: a watch-only @match leaves later watch pages dead.
        // Central handler: leaving /watch resets per-video state so returning
        // to the same video re-runs instead of hitting the lastKey guard.
        let navTimer = 0;
        function onUrlChange() {
            const cur = location.href;
            if (cur === lastUrl) return;
            const prev = lastUrl;
            const wasWatch = isWatchUrl(prev);
            const isWatch = isWatchUrl(cur);
            lastUrl = cur;
            // A per-video chat override must not leak into the next video, but
            // a `&t=` style change on the same video must keep it.
            const resetChat = shouldResetChatOverride(prev, cur);
            if (resetChat && tempChatHidden !== null) tempChatHidden = null;
            // A manual chat choice only covers the video it was made on (same
            // key: keep it, otherwise the watchdog would undo a manual show).
            if (resetChat) {
                chatUserOverride = null;
                chatShowRetries = 0;
            }
            // The chat-hiding state outlives SPA transitions, so re-apply the
            // style and class after every detected URL change (both are cheap
            // and idempotent).
            installChatCss();
            applyChatHidden();
            scheduleChatReconcile(false);
            if (wasWatch && !isWatch) {
                // Fresh DOM on return: same-video revisit must not be skipped.
                lastKey = '';
                pendingKey = '';
            }
            clearTimeout(navTimer);
            navTimer = setTimeout(requestRun, isWatch ? 500 : 0);
        }
        function hookHistory() {
            try {
                for (const m of ['pushState', 'replaceState']) {
                    const orig = history[m];
                    if (orig && !orig.__ytAutoSumHooked) {
                        const wrapped = function (...args) {
                            const r = orig.apply(this, args);
                            onUrlChange();
                            return r;
                        };
                        wrapped.__ytAutoSumHooked = true;
                        history[m] = wrapped;
                    }
                }
            } catch {}
        }
        lastUrl = location.href;
        installChatCss();
        applyChatHidden();
        // Saved hidden state on a fresh page: close the chat through the page
        // once it has rendered, so fullscreen starts from the same state as a
        // manual ×.
        scheduleChatReconcile(false);
        setStatus('', enabled ? '#616161' : '#9e9e9e');
        hookHistory();
        // One heartbeat: URL changes plus the focus-guard release check.
        setInterval(() => {
            // Hidden tabs still auto-advance, but nothing needs 500ms
            // attention off-screen: poll navigation every 4th tick instead.
            if (document.hidden) {
                if (++idleTicks % 4) return;
            } else {
                idleTicks = 0;
            }
            onUrlChange();
            focusGuardTick();
            chatWatchTick();
            if (enabled && panelOpen()) healDuplicateComposers(askPanel());
        }, 500);
        window.addEventListener('yt-navigate-finish', onUrlChange);
        document.addEventListener('yt-navigate-finish', onUrlChange);
        window.addEventListener('popstate', onUrlChange);
        window.addEventListener('yt-page-data-updated', onUrlChange);
        // Entering/leaving fullscreen rebuilds YouTube's layout state, which is
        // exactly where a CSS-only chat hide used to leave an empty column.
        for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) {
            document.addEventListener(ev, () => {
                // Once immediately (the empty column is visible right away) and
                // once after YouTube has re-rendered the fullscreen layout.
                if (chatHiddenNow()) dismissChatPanel();
                scheduleChatReconcile(true, 0);
                scheduleChatReconcile(true, 900);
            });
        }
        setTimeout(requestRun, 600);
    }
})();

    }

    async function runPremiumLogo() {
// ==UserScript==
// @name         efem360 YouTube Premium Logo
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Oturum açmış kullanıcılar için YouTube logosunu Premium görünümüyle değiştirir.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Premium%20Logo.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Premium%20Logo.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Premium%20Logo.js
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';
    
    // fix "TrustedError" on chrome[-ium], code snippet from zerodytrash/Simple-YouTube-Age-Restriction-Bypass@d2cbcc0
    if (window.trustedTypes && trustedTypes.createPolicy) {
        if (!trustedTypes.defaultPolicy) {
            const passThroughFn = (x) => x;
            trustedTypes.createPolicy('default', {
                createHTML: passThroughFn,
                createScriptURL: passThroughFn,
                createScript: passThroughFn,
            });
        }
    }
    
    // Add load event listener to only spawn MutationObserver when the web actually loaded
    window.addEventListener('load', () => {
        // Function to be called when the target element is found
        function modifyYtIcon(ytdLogos) {
            ytdLogos.forEach(ytdLogo => {
                const ytdLogoSvg = ytdLogo.querySelector("svg");
                ytdLogoSvg.setAttribute('width', '101');
                ytdLogoSvg.setAttribute('viewBox', '0 0 101 20');
                ytdLogoSvg.closest('ytd-logo').setAttribute('is-red-logo', '');
                ytdLogoSvg.innerHTML = '<g><path d="M14.4848 20C14.4848 20 23.5695 20 25.8229 19.4C27.0917 19.06 28.0459 18.08 28.3808 16.87C29 14.65 29 9.98 29 9.98C29 9.98 29 5.34 28.3808 3.14C28.0459 1.9 27.0917 0.94 25.8229 0.61C23.5695 0 14.4848 0 14.4848 0C14.4848 0 5.42037 0 3.17711 0.61C1.9286 0.94 0.954148 1.9 0.59888 3.14C0 5.34 0 9.98 0 9.98C0 9.98 0 14.65 0.59888 16.87C0.954148 18.08 1.9286 19.06 3.17711 19.4C5.42037 20 14.4848 20 14.4848 20Z" fill="#FF0033"/><path d="M19 10L11.5 5.75V14.25L19 10Z" fill="white"/></g><g id="youtube-paths_yt19"><path d="M32.1819 2.10016V18.9002H34.7619V12.9102H35.4519C38.8019 12.9102 40.5619 11.1102 40.5619 7.57016V6.88016C40.5619 3.31016 39.0019 2.10016 35.7219 2.10016H32.1819ZM37.8619 7.63016C37.8619 10.0002 37.1419 11.0802 35.4019 11.0802H34.7619V3.95016H35.4519C37.4219 3.95016 37.8619 4.76016 37.8619 7.13016V7.63016Z"/><path d="M41.982 18.9002H44.532V10.0902C44.952 9.37016 45.992 9.05016 47.302 9.32016L47.462 6.33016C47.292 6.31016 47.142 6.29016 47.002 6.29016C45.802 6.29016 44.832 7.20016 44.342 8.86016H44.162L43.952 6.54016H41.982V18.9002Z"/><path d="M55.7461 11.5002C55.7461 8.52016 55.4461 6.31016 52.0161 6.31016C48.7861 6.31016 48.0661 8.46016 48.0661 11.6202V13.7902C48.0661 16.8702 48.7261 19.1102 51.9361 19.1102C54.4761 19.1102 55.7861 17.8402 55.6361 15.3802L53.3861 15.2602C53.3561 16.7802 53.0061 17.4002 51.9961 17.4002C50.7261 17.4002 50.6661 16.1902 50.6661 14.3902V13.5502H55.7461V11.5002ZM51.9561 7.97016C53.1761 7.97016 53.2661 9.12016 53.2661 11.0702V12.0802H50.6661V11.0702C50.6661 9.14016 50.7461 7.97016 51.9561 7.97016Z"/><path d="M60.1945 18.9002V8.92016C60.5745 8.39016 61.1945 8.07016 61.7945 8.07016C62.5645 8.07016 62.8445 8.61016 62.8445 9.69016V18.9002H65.5045L65.4845 8.93016C65.8545 8.37016 66.4845 8.04016 67.1045 8.04016C67.7745 8.04016 68.1445 8.61016 68.1445 9.69016V18.9002H70.8045V9.49016C70.8045 7.28016 70.0145 6.27016 68.3445 6.27016C67.1845 6.27016 66.1945 6.69016 65.2845 7.67016C64.9045 6.76016 64.1545 6.27016 63.0845 6.27016C61.8745 6.27016 60.7345 6.79016 59.9345 7.76016H59.7845L59.5945 6.54016H57.5445V18.9002H60.1945Z"/><path d="M74.0858 4.97016C74.9858 4.97016 75.4058 4.67016 75.4058 3.43016C75.4058 2.27016 74.9558 1.91016 74.0858 1.91016C73.2058 1.91016 72.7758 2.23016 72.7758 3.43016C72.7758 4.67016 73.1858 4.97016 74.0858 4.97016ZM72.8658 18.9002H75.3958V6.54016H72.8658V18.9002Z"/><path d="M79.9516 19.0902C81.4116 19.0902 82.3216 18.4802 83.0716 17.3802H83.1816L83.2916 18.9002H85.2816V6.54016H82.6416V16.4702C82.3616 16.9602 81.7116 17.3202 81.1016 17.3202C80.3316 17.3202 80.0916 16.7102 80.0916 15.6902V6.54016H77.4616V15.8102C77.4616 17.8202 78.0416 19.0902 79.9516 19.0902Z"/><path d="M90.0031 18.9002V8.92016C90.3831 8.39016 91.0031 8.07016 91.6031 8.07016C92.3731 8.07016 92.6531 8.61016 92.6531 9.69016V18.9002H95.3131L95.2931 8.93016C95.6631 8.37016 96.2931 8.04016 96.9131 8.04016C97.5831 8.04016 97.9531 8.61016 97.9531 9.69016V18.9002H100.613V9.49016C100.613 7.28016 99.8231 6.27016 98.1531 6.27016C96.9931 6.27016 96.0031 6.69016 95.0931 7.67016C94.7131 6.76016 93.9631 6.27016 92.8931 6.27016C91.6831 6.27016 90.5431 6.79016 89.7431 7.76016H89.5931L89.4031 6.54016H87.3531V18.9002H90.0031Z"/></g>';
            });

            // Disconnect the observer once the element is found
            observer.disconnect();
        }

        // Function to check if the target element exists and call the modification function
        function checkYtIconExistence() {
            let ytdLogos = document.querySelectorAll("ytd-logo > yt-icon > span > div");
            const pfp = document.querySelector("#avatar-btn");
            const signInBtn = document.querySelector("a[href^='https://accounts.google.com']");

            if (pfp && ytdLogos.length == 4) {
                // run in the next event cycle to make sure the logo is fully loaded
                setTimeout(() => {
                    // grab it again just in case youtube swapped them
                    ytdLogos = document.querySelectorAll("ytd-logo > yt-icon > span > div");
                    modifyYtIcon(ytdLogos);
                }, 50)
            } else if (signInBtn) {
                // dont apply the premium logo to non-logged in user
                // and disconnect the observer
                observer.disconnect();
            };
        }
        
        // Observe changes in the DOM
        const observer = new MutationObserver(checkYtIconExistence);

        // Start observing the document
        observer.observe(document.body, {childList: true, subtree: true});

        // Call the function once at the beginning in case the element is already present
        checkYtIconExistence();
    });
})();
    }


    // ==================== RAINBOW THEME ====================
    function runRainbowTheme() {
        var css = [
        	"/* 👋🏽 Hello, fellow web developer! 👋🏽 */",
        	"",
        	"/* Initial setup */",
        	":root {",
        	"	--color-transition-duration: 10s;",
        	"	--standard-ease: cubic-bezier(0.4, 0.0, 0.2, 1)",
        	"}",
        	"",
        	"* {",
        	"	outline: revert;",
        	"}",
        	"",
        	"/* Scrollbar */",
        	"[dark] body::-webkit-scrollbar {",
        	"	width: 15px !important;",
        	"	height: 15px !important;",
        	"	display: block !important;",
        	"	background: #141414 !important;",
        	"	background-image: url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhLS0gQ3JlYXRlZCB3aXRoIElua3NjYXBlIChodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy8pIC0tPgoKPHN2ZwogICB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iCiAgIHhtbG5zOmNjPSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9ucyMiCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiCiAgIHhtbG5zOmlua3NjYXBlPSJodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy9uYW1lc3BhY2VzL2lua3NjYXBlIgogICB3aWR0aD0iMzIiCiAgIGhlaWdodD0iMzIiCiAgIHZpZXdCb3g9IjAgMCA4LjQ2NjY2NjYgOC40NjY2NjY2IgogICB2ZXJzaW9uPSIxLjEiCiAgIGlkPSJzdmc4IgogICBpbmtzY2FwZTp2ZXJzaW9uPSIwLjkyLjMgKDI0MDU1NDYsIDIwMTgtMDMtMTEpIgogICBzb2RpcG9kaTpkb2NuYW1lPSJ1cC5zdmciPgogIDxkZWZzCiAgICAgaWQ9ImRlZnMyIiAvPgogIDxzb2RpcG9kaTpuYW1lZHZpZXcKICAgICBpZD0iYmFzZSIKICAgICBwYWdlY29sb3I9IiNmZmZmZmYiCiAgICAgYm9yZGVyY29sb3I9IiM2NjY2NjYiCiAgICAgYm9yZGVyb3BhY2l0eT0iMS4wIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwLjAiCiAgICAgaW5rc2NhcGU6cGFnZXNoYWRvdz0iMiIKICAgICBpbmtzY2FwZTp6b29tPSI3LjkxOTU5NTkiCiAgICAgaW5rc2NhcGU6Y3g9IjUuNzM0NjA5NSIKICAgICBpbmtzY2FwZTpjeT0iMjAuODY3MDU3IgogICAgIGlua3NjYXBlOmRvY3VtZW50LXVuaXRzPSJweCIKICAgICBpbmtzY2FwZTpjdXJyZW50LWxheWVyPSJsYXllcjEiCiAgICAgc2hvd2dyaWQ9InRydWUiCiAgICAgdW5pdHM9InB4IgogICAgIGlua3NjYXBlOndpbmRvdy13aWR0aD0iMTM2NiIKICAgICBpbmtzY2FwZTp3aW5kb3ctaGVpZ2h0PSI3NDUiCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii04IgogICAgIGlua3NjYXBlOndpbmRvdy15PSItOCIKICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIj4KICAgIDxpbmtzY2FwZTpncmlkCiAgICAgICB0eXBlPSJ4eWdyaWQiCiAgICAgICBpZD0iZ3JpZDgxNSIKICAgICAgIGVtcHNwYWNpbmc9IjQiCiAgICAgICBkb3R0ZWQ9InRydWUiIC8+CiAgPC9zb2RpcG9kaTpuYW1lZHZpZXc+CiAgPG1ldGFkYXRhCiAgICAgaWQ9Im1ldGFkYXRhNSI+CiAgICA8cmRmOlJERj4KICAgICAgPGNjOldvcmsKICAgICAgICAgcmRmOmFib3V0PSIiPgogICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PgogICAgICAgIDxkYzp0eXBlCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4KICAgICAgICA8ZGM6dGl0bGU+PC9kYzp0aXRsZT4KICAgICAgPC9jYzpXb3JrPgogICAgPC9yZGY6UkRGPgogIDwvbWV0YWRhdGE+CiAgPGcKICAgICBpbmtzY2FwZTpsYWJlbD0iTGF5ZXIgMSIKICAgICBpbmtzY2FwZTpncm91cG1vZGU9ImxheWVyIgogICAgIGlkPSJsYXllcjEiCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCwtMjg4LjUzMzMzKSI+CiAgICA8cGF0aAogICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MC4yNjQ1ODMzMnB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjE7ZmlsbC1vcGFjaXR5OjEiCiAgICAgICBkPSJtIDIuMTE2NjY2NywyOTMuODI1IDQuMjMzMzMzMiwwIC0yLjExNjY2NjYsLTIuMTE2NjcgeiIKICAgICAgIGlkPSJwYXRoODE3IgogICAgICAgaW5rc2NhcGU6Y29ubmVjdG9yLWN1cnZhdHVyZT0iMCIKICAgICAgIHNvZGlwb2RpOm5vZGV0eXBlcz0iY2NjYyIgLz4KICA8L2c+Cjwvc3ZnPgo=), url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhLS0gQ3JlYXRlZCB3aXRoIElua3NjYXBlIChodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy8pIC0tPgoKPHN2ZwogICB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iCiAgIHhtbG5zOmNjPSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9ucyMiCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiCiAgIHhtbG5zOmlua3NjYXBlPSJodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy9uYW1lc3BhY2VzL2lua3NjYXBlIgogICB3aWR0aD0iMzIiCiAgIGhlaWdodD0iMzIiCiAgIHZpZXdCb3g9IjAgMCA4LjQ2NjY2NjYgOC40NjY2NjY2IgogICB2ZXJzaW9uPSIxLjEiCiAgIGlkPSJzdmc4IgogICBpbmtzY2FwZTp2ZXJzaW9uPSIwLjkyLjMgKDI0MDU1NDYsIDIwMTgtMDMtMTEpIgogICBzb2RpcG9kaTpkb2NuYW1lPSJkb3duLnN2ZyI+CiAgPGRlZnMKICAgICBpZD0iZGVmczIiIC8+CiAgPHNvZGlwb2RpOm5hbWVkdmlldwogICAgIGlkPSJiYXNlIgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzY2NjY2NiIKICAgICBib3JkZXJvcGFjaXR5PSIxLjAiCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAuMCIKICAgICBpbmtzY2FwZTpwYWdlc2hhZG93PSIyIgogICAgIGlua3NjYXBlOnpvb209IjcuOTE5NTk1OSIKICAgICBpbmtzY2FwZTpjeD0iNS43MzQ2MDk1IgogICAgIGlua3NjYXBlOmN5PSIyMC44NjcwNTciCiAgICAgaW5rc2NhcGU6ZG9jdW1lbnQtdW5pdHM9InB4IgogICAgIGlua3NjYXBlOmN1cnJlbnQtbGF5ZXI9ImxheWVyMSIKICAgICBzaG93Z3JpZD0idHJ1ZSIKICAgICB1bml0cz0icHgiCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxMzY2IgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9Ijc0NSIKICAgICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiCiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii04IgogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiPgogICAgPGlua3NjYXBlOmdyaWQKICAgICAgIHR5cGU9Inh5Z3JpZCIKICAgICAgIGlkPSJncmlkODE1IgogICAgICAgZW1wc3BhY2luZz0iNCIKICAgICAgIGRvdHRlZD0idHJ1ZSIgLz4KICA8L3NvZGlwb2RpOm5hbWVkdmlldz4KICA8bWV0YWRhdGEKICAgICBpZD0ibWV0YWRhdGE1Ij4KICAgIDxyZGY6UkRGPgogICAgICA8Y2M6V29yawogICAgICAgICByZGY6YWJvdXQ9IiI+CiAgICAgICAgPGRjOmZvcm1hdD5pbWFnZS9zdmcreG1sPC9kYzpmb3JtYXQ+CiAgICAgICAgPGRjOnR5cGUKICAgICAgICAgICByZGY6cmVzb3VyY2U9Imh0dHA6Ly9wdXJsLm9yZy9kYy9kY21pdHlwZS9TdGlsbEltYWdlIiAvPgogICAgICAgIDxkYzp0aXRsZT48L2RjOnRpdGxlPgogICAgICA8L2NjOldvcms+CiAgICA8L3JkZjpSREY+CiAgPC9tZXRhZGF0YT4KICA8ZwogICAgIGlua3NjYXBlOmxhYmVsPSJMYXllciAxIgogICAgIGlua3NjYXBlOmdyb3VwbW9kZT0ibGF5ZXIiCiAgICAgaWQ9ImxheWVyMSIKICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLC0yODguNTMzMzMpIj4KICAgIDxwYXRoCiAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDowLjI2NDU4MzMycHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIKICAgICAgIGQ9Ik0gMi4xMTY2NjY3LDI5MS43MDgzMyBIIDYuMzQ5OTk5OSBMIDQuMjMzMzMzMywyOTMuODI1IFoiCiAgICAgICBpZD0icGF0aDgxNyIKICAgICAgIGlua3NjYXBlOmNvbm5lY3Rvci1jdXJ2YXR1cmU9IjAiCiAgICAgICBzb2RpcG9kaTpub2RldHlwZXM9ImNjY2MiIC8+CiAgPC9nPgo8L3N2Zz4K) !important;",
        	"	background-position: top center, bottom center !important;",
        	"	background-size: contain !important;",
        	"	background-repeat: no-repeat !important;",
        	"}",
        	"",
        	"/* Thumb */",
        	"[dark] body::-webkit-scrollbar-thumb {",
        	"	background: #fff4 !important;",
        	"	border-left: 2px solid !important;",
        	"	border-right: 2px solid !important;",
        	"	border-color: #141414 !important;",
        	"}",
        	"",
        	"[dark] body::-webkit-scrollbar-thumb:hover {",
        	"	background: #fff5 !important;",
        	"}",
        	"",
        	"[dark] body::-webkit-scrollbar-thumb:active {",
        	"	background: #fff6 !important;",
        	"}",
        	"",
        	"/* Buttons */",
        	"[dark] body::-webkit-scrollbar-button:single-button {",
        	"	background-position: center center;",
        	"	background-size: contain;",
        	"  display: block;",
        	"  height: 16px;",
        	"  width: 16px;",
        	"	background: #14141488;",
        	"}",
        	"",
        	"[dark] body::-webkit-scrollbar-button:single-button:hover {",
        	"	background: #14141444;",
        	"}",
        	"",
        	"[dark] body::-webkit-scrollbar-button:single-button:active {",
        	"	background: #14141422;",
        	"}",
        	"",
        	"",
        	"/* Progress bar */",
        	".ytp-scrubber-button, .ytp-play-progress {",
        	"	        animation: BgTransition var(--color-transition-duration) linear infinite;",
        	"}",
        	"",
        	"/* Pop effect on videos */",
        	"ytd-compact-video-renderer, .ytp-show-tiles .ytp-videowall-still, ytd-thumbnail {",
        	"	transition: all 250ms cubic-bezier(0.175, 0.885, 0.32, 1.275) !important",
        	"}",
        	"",
        	"ytd-compact-video-renderer:hover, .ytp-show-tiles .ytp-videowall-still:hover, ytd-thumbnail:hover {",
        	"	transform: scale(1.025)",
        	"}",
        	"/* Make sure video tiles (shown after a video has finished) are above the others when they\'re hovered over */",
        	".ytp-show-tiles .ytp-videowall-still:hover ytd-thumbnail:hover {",
        	"	z-index: 1000",
        	"}",
        	"",
        	"/* KeyFrames for background color */",
        	"@keyframes BgTransition { ",
        	"	0% { background-color: #f00 }",
        	"	5% { background-color: #f00 }",
        	"	15% { background-color: #f80 }",
        	"	25% { background-color: #ff0 }",
        	"	35% { background-color: #8f0 }",
        	"	45% { background-color: #0f8 }",
        	"	55% { background-color: #08f }",
        	"	65% { background-color: #00f }",
        	"	75% { background-color: #80f }",
        	"	85% { background-color: #f08 }",
        	"	95% { background-color: #f00 }",
        	"	100% { background-color: #f00 }",
        	"}",
        	"",
        	"/* KeyFrames for text and currentColor */",
        	"@keyframes ColorTransition { ",
        	"	0% { color: #f00 }",
        	"	5% { color: #f00 }",
        	"	15% { color: #f80 }",
        	"	25% { color: #ff0 }",
        	"	35% { color: #8f0 }",
        	"	45% { color: #0f8 }",
        	"	55% { color: #08f }",
        	"	65% { color: #00f }",
        	"	75% { color: #80f }",
        	"	85% { color: #f08 }",
        	"	95% { color: #f00 }",
        	"	100% { color: #f00 }",
        	"}",
        	"",
        	"/* KeyFrames for SVG */",
        	"@keyframes FillTransition { ",
        	"	0% { fill: #f00 }",
        	"	5% { fill: #f00 }",
        	"	15% { fill: #f80 }",
        	"	25% { fill: #ff0 }",
        	"	35% { fill: #8f0 }",
        	"	45% { fill: #0f8 }",
        	"	55% { fill: #08f }",
        	"	65% { fill: #00f }",
        	"	75% { fill: #80f }",
        	"	85% { fill: #f08 }",
        	"	95% { fill: #f00 }",
        	"	100% { fill: #f00 }",
        	"}",
        	"",
        	"",
        	"/* Background Animation */",
        	"yt-live-chat-text-input-field-renderer[focused] #focused.yt-live-chat-text-input-field-renderer,",
        	".paper-input-container:not([v2]).paper-input-container .focused-line.paper-input-container,",
        	"#edit-buttons.ytd-c4-tabbed-header-renderer ytd-button-renderer.ytd-c4-tabbed-header-renderer,",
        	"paper-item.ytd-backstage-poll-renderer[selected] .progress-bar.ytd-backstage-poll-renderer,",
        	"paper-toggle-button[checked]:not([disabled]) .toggle-button.paper-toggle-button,",
        	".ytp-menuitem[aria-checked=\"true\"] .ytp-menuitem-toggle-checkbox,",
        	"ytd-notification-renderer.unread #new.ytd-notification-renderer,",
        	"paper-button.ytd-subscribe-button-renderer[subscribed]::before,",
        	".iv-branding .iv-branding-context-subscribe .ytp-sb-subscribe,",
        	"paper-button.ytd-subscribe-button-renderer:not([subscribed]),",
        	"ytd-thumbnail-overlay-resume-playback-renderer #progress,",
        	".badge-style-type-featured.ytd-badge-supported-renderer,",
        	"ytd-conversation-switcher-item-renderer.unread #bullet,",
        	"ytd-button-renderer.style-destructive[is-paper-button],",
        	".ytp-chrome-controls .ytp-button[aria-pressed]:after,",
        	"ytd-button-renderer.style-primary[is-paper-button],",
        	".ytp-settings-button.ytp-hd-quality-badge:after,",
        	".ytp-settings-button.ytp-4k-quality-badge:after,",
        	".ytp-settings-button.ytp-5k-quality-badge:after,",
        	".ytp-settings-button.ytp-8k-quality-badge:after,",
        	"yt-icon-button.yt-live-chat-item-list-renderer,",
        	"ytd-notification-renderer.unseen div#new,",
        	"#progress.yt-page-navigation-progress,",
        	"#newness-dot.ytd-guide-entry-renderer,",
        	".ytp-sb-subscribe, a.ytp-sb-subscribe,",
        	"yt-icon.yt-live-chat-ticker-renderer,",
        	".ytp-live-badge[disabled]::before,",
        	".ytp-sb-unsubscribe::before,",
        	"#notification-count,",
        	"a.ytp-sb-subscribe {",
        	"	animation: BgTransition var(--color-transition-duration) linear infinite;",
        	"}",
        	"",
        	"/* Text/currentcolor Animation */",
        	"ytd-conversation-item-heart-details-facepile-renderer[heart-display-style=\"SHOW\"] #heart.ytd-conversation-item-heart-details-facepile-renderer,",
        	" #playlist-actions ytd-toggle-button-renderer #button.ytd-toggle-button-renderer.style-default-active,",
        	"ytd-guide-entry-renderer[active] .guide-icon.ytd-guide-entry-renderer,",
        	".paper-input-container[v2] .focused-line.paper-input-container,",
        	"paper-toggle-button[checked] .toggle-ink.paper-toggle-button,",
        	"ytd-button-renderer #button.ytd-button-renderer.style-brand,",
        	".ytd-comment-action-buttons-renderer .style-default-active,",
        	".badge-style-type-live-now.ytd-badge-supported-renderer,",
        	"ytd-button-renderer.style-suggestive[is-paper-button],",
        	"ytd-button-renderer.style-blue-text[is-paper-button],",
        	"ytd-button-renderer.style-blue-text[is-icon-button],",
        	"yt-button-renderer.style-blue-text[is-paper-button],",
        	"yt-button-renderer.style-brand[is-paper-button],",
        	"#menu-container.ytd-video-primary-info-renderer,",
        	"yt-icon.checked.ytd-backstage-poll-renderer,",
        	".guide-entry-badge.ytd-guide-entry-renderer,",
        	".style-default-active + #vote-count-middle,",
        	"paper-radio-button[checked],",
        	".ytp-volume-slider-handle,",
        	"paper-checkbox[checked],",
        	"#main.ytd-commentbox,",
        	"sup.ytp-swatch-color {",
        	"	animation: ColorTransition var(--color-transition-duration) linear infinite;",
        	"}",
        	"",
        	"/* SVG Fill Color Animation */",
        	".ytp-large-play-button.ytp-touch-device .ytp-large-play-button-bg,",
        	".ytp-cued-thumbnail-overlay:hover .ytp-large-play-button-bg,",
        	"#heart-button button[aria-label=\"Remove heart\"] yt-icon,",
        	"#hearted.ytd-creator-heart-renderer,",
        	"path[fill=\"#FF0000\"],",
        	"path[fill=\"#ff0000\"],",
        	"path[fill=\"#f80000\"],",
        	"path[fill=\"#FF8983\"],",
        	"path[fill=\"#f00\"],",
        	"path[fill=\"#F00\"],",
        	"circle[fill=red] {",
        	"	animation: FillTransition var(--color-transition-duration) linear infinite",
        	"}",
        	"",
        	"",
        	"/* Forcing a default color on the like bar container */",
        	"#sentiment.ytd-video-primary-info-renderer #container.ytd-sentiment-bar-renderer {",
        	"	background-color: #aaa !important",
        	"}",
        	"",
        	"[dark] #sentiment.ytd-video-primary-info-renderer #container.ytd-sentiment-bar-renderer {",
        	"	background-color: #666 !important",
        	"}",
        	"",
        	"",
        	"/* Making sure that the animation isn\'t applied on non-red elements */",
        	"#main.ytd-commentbox .underline.is-highlighted.paper-input-container:not([v2]).paper-input-container .focused-line.paper-input-container,",
        	"#channel.ytd-grid-channel-renderer paper-button.ytd-subscribe-button-renderer:not([subscribed]),",
        	"ytd-mini-channel-renderer paper-button.ytd-subscribe-button-renderer:not([subscribed]),",
        	"ytd-mini-channel-renderer paper-button.ytd-subscribe-button-renderer::before {",
        	"	animation: none !important",
        	"}",
        	"",
        	"/* Ensuring `background-color` is always the same as the `currentcolor` for synchronization of animation */",
        	"#main.ytd-commentbox .underline.is-highlighted.paper-input-container:not([v2]).paper-input-container .focused-line.paper-input-container,",
        	"ytd-sentiment-bar-renderer #like-bar.ytd-sentiment-bar-renderer,",
        	"ytd-button-renderer.style-suggestive[is-paper-button]::before,",
        	".ytp-volume-slider-handle::before,",
        	"#checkbox.checked.paper-checkbox,",
        	"paper-ripple[animating] #waves,",
        	"#submit-button.ytd-commentbox,",
        	"#onRadio.paper-radio-button,",
        	".ytp-volume-slider-handle {",
        	"	background-color: currentcolor !important",
        	"}",
        	"",
        	"/* Ensuring `border-color` is always the same as the `currentcolor` for synchronization of animation */",
        	"ytd-button-renderer.style-suggestive[is-paper-button] paper-button.ytd-button-renderer,",
        	".paper-input-container[v2] .focused-line.paper-input-container,",
        	".badge-style-type-live-now.ytd-badge-supported-renderer,",
        	"ytd-button-renderer.style-suggestive[is-paper-button],",
        	"#checkbox.checked.paper-checkbox,",
        	"#offRadio.paper-radio-button {",
        	"	border-color: currentcolor !important",
        	"}",
        	"",
        	"/* Ensuring `color` is always inherited for synchronization of animation */",
        	"#main.ytd-comment-box .underline.is-highlighted.paper-input-container:not([v2]).paper-input-container .focused-line.paper-input-container,",
        	"ytd-toggle-button-renderer.style-default-active[is-icon-button] ytd-formatted-string,",
        	"ytd-toggle-button-renderer.style-default-active[is-icon-button],",
        	"#ink.paper-radio-button[checked],",
        	"#submit-button.ytd-commentbox,",
        	"#ink.paper-checkbox[checked] {",
        	"	color: inherit !important",
        	"}",
        	"",
        	"/* Ensuring `fill` is always the same as the `currentcolor` for synchronization of animation */",
        	"ytd-toggle-button-renderer.style-default-active[is-icon-button] yt-icon {",
        	"	fill: currentcolor !important",
        	"}",
        	"",
        	"",
        	"/* Forcing `color` to be white */",
        	"[dark] paper-item.ytd-backstage-poll-renderer[selected] .text-area.ytd-backstage-poll-renderer,",
        	".badge-style-type-featured.ytd-badge-supported-renderer,",
        	"ytd-button-renderer.style-primary[is-paper-button],",
        	"#submit-button.ytd-commentbox yt-formatted-string,",
        	"button[aria-label=\"More actions\"] + paper-ripple {",
        	"	color: #fff !important",
        	"}",
        	"",
        	"/* Forcing translucent white text color */",
        	"ytd-subscribe-button-renderer[new-subscribe-color] paper-button.ytd-subscribe-button-renderer[subscribed],",
        	"paper-button.ytd-subscribe-button-renderer[subscribed] .deemphasize.yt-formatted-string,",
        	"paper-button.ytd-subscribe-button-renderer[subscribed],",
        	".ytp-sb-unsubscribe {",
        	"	color: #fffc",
        	"}",
        	"",
        	"[dark] .more-button-exp.ytd-comment-renderer:hover,",
        	"[dark] .more-button-exp.ytd-comment-renderer:focus,",
        	"[dark] .less-button-exp.ytd-comment-renderer:hover,",
        	"[dark] .less-button-exp.ytd-comment-renderer:focus,",
        	"[dark] .more-button-exp.ytd-comment-renderer,",
        	"[dark] .less-button-exp.ytd-comment-renderer,",
        	"[dark] paper-radio-button {",
        	"	color: #fff8",
        	"}",
        	"",
        	".more-button-exp.ytd-comment-renderer:hover,",
        	".more-button-exp.ytd-comment-renderer:focus,",
        	".less-button-exp.ytd-comment-renderer:hover,",
        	".less-button-exp.ytd-comment-renderer:focus,",
        	".more-button.ytd-comment-replies-renderer,",
        	".less-button.ytd-comment-replies-renderer,",
        	".more-button-exp.ytd-comment-renderer,",
        	".less-button-exp.ytd-comment-renderer,",
        	"paper-radio-button {",
        	"	color: #888",
        	"}",
        	"",
        	".more-button-exp.ytd-comment-replies-renderer,",
        	".less-button-exp.ytd-comment-replies-renderer {",
        	"	color: var(--yt-spec-text-secondary)",
        	"}",
        	"",
        	"/* Making the paper ripple properly translucent and unobtrusive */",
        	"paper-ripple[animating] #waves {",
        	"	opacity: 0.15",
        	"}",
        	"",
        	"/* Fixing the layering of the volume slider */",
        	".ytp-volume-slider-handle::before {",
        	"	z-index: -1",
        	"}",
        	"",
        	"/* Added theming to the `COMPACT_GRAY` subscribe buttons */",
        	"ytd-subscribe-button-renderer[button-style=\"COMPACT_GRAY\"] paper-button.ytd-subscribe-button-renderer,",
        	"ytd-toggle-button-renderer.style-compact-gray[is-paper-button] {",
        	"	background-color: #eee !important;",
        	"  color: #1119 !important;",
        	"}",
        	"",
        	"[dark] ytd-subscribe-button-renderer[button-style=\"COMPACT_GRAY\"] paper-button.ytd-subscribe-button-renderer,",
        	"[dark] ytd-toggle-button-renderer.style-compact-gray[is-paper-button] {",
        	"	background-color: #222 !important;",
        	"  color: #eee9 !important;",
        	"}",
        	"",
        	"ytd-subscribe-button-renderer[button-style=\"COMPACT_GRAY\"] paper-button.ytd-subscribe-button-renderer::before {",
        	"	display: none;",
        	"}",
        	"",
        	"/* Defaut styling for both \"SUBSCIBE\" and \"VOTE\" buttons */",
        	"paper-button.ytd-subscribe-button-renderer[subscribed],",
        	"ytd-button-renderer.style-suggestive[is-paper-button],",
        	".ytp-sb-unsubscribe {",
        	"	background: transparent;",
        	"	position: relative;",
        	"	overflow: hidden",
        	"}",
        	"",
        	"paper-button.ytd-subscribe-button-renderer[subscribed]::before, ",
        	"ytd-button-renderer.style-suggestive[is-paper-button]::before,",
        	".ytp-sb-unsubscribe::before {",
        	"	content: \'\';",
        	"	display: block;",
        	"	height: 100%;",
        	"	position: absolute;",
        	"	width: 100%",
        	"}",
        	"",
        	"/* Making the \"SUBSCRIBE\" button have `BgTransition` at 50% brightness when subscribed */",
        	"paper-button.ytd-subscribe-button-renderer[subscribed]::before,",
        	".ytp-sb-unsubscribe::before  {",
        	"	left: 0;",
        	"	top: 0;",
        	"	filter: brightness(50%);",
        	"	z-index: -1",
        	"}",
        	"  ",
        	".ytp-sb-unsubscribe {",
        	"  z-index: 1",
        	"}",
        	"",
        	"/* Making the \"VOTE NOW\" and \"VIEW RESULTS\" button background translucent */",
        	"ytd-button-renderer.style-suggestive[is-paper-button]::before {",
        	"	opacity: 0.075",
        	"}",
        	"",
        	"/* Like/dislike bar ratio */",
        	"#sentiment.ytd-video-primary-info-renderer:not([activated_]) {",
        	"	color: #777 !important",
        	"}",
        	"",
        	"[dark] #sentiment.ytd-video-primary-info-renderer:not([activated_]) {",
        	"	color: #aaa !important",
        	"}",
        	"",
        	"/* Fixes */",
        	".badge-style-type-verified-artist.ytd-badge-supported-renderer yt-icon,",
        	".badge-style-type-verified.ytd-badge-supported-renderer yt-icon {",
        	"	width: var(--ytd-badge-icon-size, 13px);",
        	"  height: var(--ytd-badge-icon-size, 13px);",
        	"	color: var(--ytd-badge-icon-color, var(--ytd-owner-badge-color))",
        	"}",
        	"",
        	"#metadata-line.ytd-grid-video-renderer :first-child::after {",
        	"	content: \'•\';",
        	"  margin: 0 4px",
        	"}",
        	"",
        	"ytd-guide-renderer .paper-item.paper-item:focus:before,",
        	"ytd-guide-renderer paper-item:focus:before {",
        	"	opacity: 0 !important",
        	"}",
        	"",
        	"[dark] .dropdown-content.paper-menu-button {",
        	"	background-color: transparent !important;",
        	"}",
        	"",
        	"[dark] #hearted-border.ytd-creator-heart-renderer {",
        	"	fill: var(--app-drawer-content-container_-_background-color);",
        	"}",
        	"",
        	"/* Flattube Compatibility */",
        	".ytp-volume-slider-handle::after {",
        	"	background-color: #fff4 !important;",
        	"	opacity: 1;",
        	"	z-index: -1",
        	"}",
        	"",
        	"",
        	"/* \"WATCHED\" overlay */",
        	"yt-img-shadow.ytd-thumbnail[loaded] + #overlays.ytd-thumbnail {",
        	"	position: relative;",
        	"	width: 100%;",
        	"	height: 100%;",
        	"	display: flex;",
        	"	align-items: flex-end",
        	"}",
        	"",
        	"ytd-thumbnail-overlay-resume-playback-renderer {",
        	"	position: static;",
        	"	width: 100%",
        	"}",
        	"",
        	"#progress.ytd-thumbnail-overlay-resume-playback-renderer[style=\"width: 100%;\"]::before {",
        	"	content: \'WATCHED\';",
        	"	position: absolute;",
        	"	left: 0;",
        	"	top: 0;",
        	"	right: 0;",
        	"	bottom: 0;",
        	"	display: flex;",
        	"	align-items: center;",
        	"	justify-content: center;",
        	"	font-size: 1.5em;",
        	"	font-weight: 500;",
        	"	letter-spacing: 0.025em;",
        	"	background-color: rgba(0, 0, 0, 0.8);",
        	"	color: #fff;",
        	"	z-index: -1;",
        	"	transition: opacity 250ms var(--standard-ease)",
        	"}",
        	"",
        	"#overlays:hover #progress.ytd-thumbnail-overlay-resume-playback-renderer[style=\"width: 100%;\"]::before {",
        	"	opacity: 0",
        	"}",
        	"",
        	"ytd-thumbnail-overlay-playback-status-renderer {",
        	"	display: none;",
        	"}",
        	"",
        	"",
        	"/* Like/Dislike Animation */",
        	"@keyframes Like {",
        	"	0% {",
        	"		transform: rotate(5deg) scale(0.5);",
        	"		opacity: 0;",
        	"	}",
        	"  45% {",
        	"		transform: rotate(-7.5deg) scale(1.1);",
        	"	}",
        	"	65% {",
        	"		transform: rotate(5deg) scale(1);",
        	"		opacity: 1;",
        	"	}",
        	"	100% {",
        	"		transform: rotate(0deg);",
        	"	}",
        	"}",
        	"",
        	"@keyframes Dislike {",
        	"	0% {",
        	"		transform: rotate(5deg) scale(0.75);",
        	"		opacity: 0;",
        	"	}",
        	"  50% {",
        	"		transform: rotate(-7.5deg) scale(1);",
        	"		opacity: 1;",
        	"	}",
        	"	100% {",
        	"		transform: rotate(0deg);",
        	"	}",
        	"}",
        	"",
        	"#info ytd-toggle-button-renderer:nth-of-type(1) .style-default-active yt-icon,",
        	"#like-button .style-default-active yt-icon {",
        	"	transform-origin: bottom left;",
        	"	animation: Like 750ms var(--standard-ease) forwards",
        	"}",
        	"",
        	"#info ytd-toggle-button-renderer:nth-of-type(2) .style-default-active yt-icon,",
        	"#dislike-button .style-default-active yt-icon {",
        	"	transform-origin: center right;",
        	"	animation: Dislike 750ms var(--standard-ease) forwards",
        	"}",
        "@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }",
        ].join("\n");
        const node = document.createElement("style");
        node.id = "yt-master-rainbow-theme-style";
        node.type = "text/css";
        node.appendChild(document.createTextNode(css));
        const heads = document.getElementsByTagName("head");
        if (heads.length > 0) heads[0].appendChild(node);
        else document.documentElement.appendChild(node);
        return () => node.remove();
    }

    async function runAiFilter() {
// ==UserScript==
// @name         efem360 YouTube Yapay Zeka İçerik Filtresi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube videolarını ve Shorts içeriklerini "Yapay zeka ile oluşturuldu" (Made with AI) etiketine göre gizler, soluklaştırır veya yalnızca bu içerikleri gösterir.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// @license      GPL 3.0
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js
// ==/UserScript==

/* Slopout for YouTube — silently filters videos YouTube doesn't label as "Made with AI".
 *
 * Fork of Weedout for YouTube (MIT, masteranza/weedout-for-youtube), converted
 * from a Safari extension to a Tampermonkey userscript, with an added
 * "invert" direction that shows only AI-labeled content.
 *
 * How it works:
 *   YouTube only ships the AI-disclosure badge in *watch-page* data
 *   (videoPrimaryInfoRenderer.badges → metadataBadgeRenderer{icon:INFO, label:"AI"}).
 *   Feed/search/related list renderers carry no badge data at all, so for every
 *   video that shows up in a list we make one tiny lookup against YouTube's own
 *   InnerTube `next` endpoint with a `fields` mask (~0.4–1 KB per video, same
 *   origin, no API key needed), cache the verdict in userscript-manager storage,
 *   and collapse flagged items via CSS. Works for regular videos and Shorts alike.
 */
(() => {
  'use strict';

  // ----------------------------------------------------------- storage layer
  // Prefer the userscript-manager API; fall back to localStorage so the script
  // still degrades gracefully if run outside a GM-compatible manager.
  const useGM = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
  const useLS = !useGM && typeof localStorage !== 'undefined';
  const store = useGM
    ? { get: (k, d) => GM_getValue(k, d), set: (k, v) => GM_setValue(k, v) }
    : useLS
    ? {
        get(k, d) {
          try {
            const s = localStorage.getItem('slopout_' + k);
            return s == null ? d : JSON.parse(s);
          } catch (e) { return d; }
        },
        set(k, v) {
          try { localStorage.setItem('slopout_' + k, JSON.stringify(v)); } catch (e) { /* ignore */ }
        },
      }
    : null;
  if (!store) return; // nowhere to persist verdicts; refuse to run

  const KEY_SETTINGS = 'settings';
  const KEY_CACHE = 'cache_v1';
  const KEY_PULLED = 'totalPulled';
  const KEY_EPOCH = 'cacheEpoch';

  // ------------------------------------------------------------------ config
  const CONTAINERS = [
    'ytd-rich-item-renderer',            // home / subscriptions / channel grid
    'ytd-video-renderer',                // search results, history
    'ytd-compact-video-renderer',        // legacy related sidebar
    'ytd-grid-video-renderer',           // legacy channel grid
    'ytd-playlist-video-renderer',       // playlist page
    'ytd-playlist-panel-video-renderer', // queue / playlist panel on watch
    'ytd-reel-item-renderer',            // legacy Shorts shelf
    'yt-lockup-view-model',              // new related sidebar, grid lockups
    'ytm-shorts-lockup-view-model',      // Shorts shelves
    'ytm-shorts-lockup-view-model-v2',
    'ytm-video-with-context-renderer',   // m.youtube.com
    'ytm-compact-video-renderer',
    'ytm-rich-item-renderer'
  ];
  const CONTAINER_SEL = CONTAINERS.join(',');
  const FIELDS =
    'contents.twoColumnWatchNextResults.results.results.contents.videoPrimaryInfoRenderer.badges';
  const CONCURRENCY = 4;
  const CLEAN_TTL_DAYS = 30;    // re-check "clean" verdicts after this many days
  const FLAGGED_TTL_DAYS = 180; // re-check "AI" verdicts after this many days
  const CACHE_MAX = 30000;
  const DEFAULTS = { enabled: true, mode: 'hide', invert: true, skipShorts: true, v: 0 };

  // AI-badge test, locale-independent first (icon), label text as backup.
  const AI_LABEL_RE = /(^|\s)(AI|IA|KI|ИИ)(:|\s|$)|made with AI|synthetic|altered|generat|sztuczn|künstlich|generiert|génér|sintéti|sintetiz|yapay|生成|생성|人工知能/i;

  // --------------------------------------------------------------- css text
  // Items are marked by the script: [data-aib] = AI-labeled, [data-aib-clean] =
  // checked and *not* labeled. The root carries data-aib-on (master switch),
  // data-aib-mode (hide|dim) and, when inverted, data-aib-invert.
  const CONTENT_CSS = `
/* normal — remove mode: collapse AI-labeled items so the grid/list reflows */
html[data-aib-on][data-aib-mode="hide"]:not([data-aib-invert]) [data-aib] {
  display: none !important;
}

/* normal — dim mode: keep AI-labeled items visible but faded, tagged "AI" */
html[data-aib-on][data-aib-mode="dim"]:not([data-aib-invert]) [data-aib] {
  opacity: 0.15 !important;
  filter: grayscale(1);
  position: relative;
}
html[data-aib-on][data-aib-mode="dim"]:not([data-aib-invert]) [data-aib]:hover {
  opacity: 0.6 !important;
}

/* invert — remove mode: collapse non-AI items, keeping only labeled ones */
html[data-aib-on][data-aib-mode="hide"][data-aib-invert] [data-aib-clean] {
  display: none !important;
}

/* invert — dim mode: fade non-AI items, keep AI-labeled items at full strength */
html[data-aib-on][data-aib-mode="dim"][data-aib-invert] [data-aib-clean] {
  opacity: 0.15 !important;
  filter: grayscale(1);
  position: relative;
}
html[data-aib-on][data-aib-mode="dim"][data-aib-invert] [data-aib-clean]:hover {
  opacity: 0.6 !important;
}

/* dim mode (either direction): tag the AI-labeled items that stay prominent */
html[data-aib-on][data-aib-mode="dim"] [data-aib] { position: relative; }
html[data-aib-on][data-aib-mode="dim"] [data-aib]::after {
  content: "AI";
  position: absolute;
  top: 4px;
  left: 4px;
  z-index: 10;
  padding: 1px 5px;
  border-radius: 4px;
  background: #b91c1c;
  color: #fff;
  font: 700 11px/16px "Roboto", "Helvetica Neue", Arial, sans-serif;
  letter-spacing: 0.4px;
  pointer-events: none;
}
`;

  const PANEL_CSS = `
#slopout-fab {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 2147483647;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border: 1px solid rgba(128, 128, 128, 0.4);
  border-radius: 999px;
  background: rgba(28, 28, 28, 0.92);
  color: #f3f4f6;
  font: 600 12px/1 -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
}
#slopout-fab:hover { background: rgba(44, 44, 44, 0.95); }
#slopout-fab .slopout-dot { width: 8px; height: 8px; border-radius: 50%; background: #6b7280; }
#slopout-fab.on .slopout-dot { background: #4ade80; }

#slopout-panel {
  --so-bg: #ffffff; --so-fg: #111827; --so-muted: #6b7280; --so-line: #e5e7eb;
  --so-accent: #16a34a; --so-accent-weak: #dcfce7; --so-danger: #b91c1c;
  position: fixed;
  right: 16px;
  bottom: 60px;
  z-index: 2147483647;
  width: 280px;
  border-radius: 12px;
  background: var(--so-bg);
  color: var(--so-fg);
  border: 1px solid var(--so-line);
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.3);
  font: 13px/1.45 -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  user-select: none;
}
#slopout-panel[hidden] { display: none !important; }
@media (prefers-color-scheme: dark) {
  #slopout-panel {
    --so-bg: #171c19; --so-fg: #f3f4f6; --so-muted: #9ca3af; --so-line: #2b332e;
    --so-accent: #4ade80; --so-accent-weak: #14331f;
  }
}
@media (max-width: 700px) {
  #slopout-fab { bottom: 56px; }
  #slopout-panel { bottom: 100px; }
}
#slopout-panel .slopout-head,
#slopout-panel .slopout-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-bottom: 1px solid var(--so-line);
}
#slopout-panel .slopout-title { font-size: 14px; font-weight: 700; }
#slopout-panel .slopout-label { color: var(--so-fg); }
#slopout-panel .slopout-seg {
  display: flex;
  border: 1px solid var(--so-line);
  border-radius: 7px;
  overflow: hidden;
}
#slopout-panel .slopout-seg button {
  border: 0;
  background: transparent;
  color: var(--so-muted);
  font: inherit;
  font-size: 12px;
  padding: 4px 10px;
  cursor: pointer;
}
#slopout-panel .slopout-seg button.active {
  background: var(--so-accent-weak);
  color: var(--so-accent);
  font-weight: 600;
}
#slopout-panel .slopout-switch { position: relative; display: inline-block; width: 40px; height: 24px; }
#slopout-panel .slopout-switch.small { width: 36px; height: 21px; }
#slopout-panel .slopout-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
#slopout-panel .slopout-slider {
  position: absolute; inset: 0;
  background: var(--so-line);
  border-radius: 999px;
  transition: background 0.15s;
}
#slopout-panel .slopout-slider::before {
  content: "";
  position: absolute;
  height: 18px; width: 18px;
  left: 3px; top: 3px;
  background: #fff;
  border-radius: 50%;
  transition: transform 0.15s;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}
#slopout-panel .slopout-switch.small .slopout-slider::before { height: 15px; width: 15px; }
#slopout-panel .slopout-switch input:checked + .slopout-slider { background: var(--so-accent); }
#slopout-panel .slopout-switch input:checked + .slopout-slider::before { transform: translateX(16px); }
#slopout-panel .slopout-switch.small input:checked + .slopout-slider::before { transform: translateX(15px); }
#slopout-panel .slopout-stats {
  display: flex;
  text-align: center;
  padding: 12px 8px;
  border-bottom: 1px solid var(--so-line);
}
#slopout-panel .slopout-stats > div { flex: 1; }
#slopout-panel .slopout-stats b { display: block; font-size: 17px; color: var(--so-accent); }
#slopout-panel .slopout-stats span {
  color: var(--so-muted);
  font-size: 10.5px;
  line-height: 1.3;
  display: inline-block;
  margin-top: 2px;
}
#slopout-panel .slopout-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  gap: 8px;
}
#slopout-panel .slopout-hint { color: var(--so-muted); font-size: 10.5px; }
#slopout-panel .slopout-clear {
  border: 1px solid var(--so-line);
  background: transparent;
  color: var(--so-danger);
  font: inherit;
  font-size: 11px;
  border-radius: 6px;
  padding: 3px 8px;
  cursor: pointer;
  white-space: nowrap;
}
#slopout-panel .slopout-clear:hover { border-color: var(--so-danger); }
`;

  // ------------------------------------------------------------------- state
  let settings = { ...DEFAULTS };
  let cache = Object.create(null); // videoId -> [flag(0|1), dayStamp]
  let epoch = 0;                   // shared stamp bumped when the cache is cleared
  let storageReady = false;
  const elsById = new Map();       // videoId -> Set<Element> seen on this page
  const hiddenIds = new Set();     // unique filtered ids encountered this tab session
  const queued = new Set();
  const failed = new Map();        // videoId -> attempts (give up after 2)
  const queue = [];
  let running = 0;
  let backoffUntil = 0;
  let clientVersion = null;
  let scanScheduled = false;
  let saveTimer = null;
  let newPulled = 0;               // not-yet-persisted increment of the lifetime counter
  let lastShortsSkip = { id: null, t: 0 };
  let lastHref = location.href;

  const today = () => Math.floor(Date.now() / 86400000);
  // Does a verdict (0 = clean, 1 = AI) match what the current filter removes?
  const matchesHidden = (flag) => (settings.invert ? flag === 0 : flag === 1);

  // -------------------------------------------------------------- root attrs
  const applyRootAttrs = () => {
    const de = document.documentElement;
    if (!de) return;
    if (settings.enabled) de.setAttribute('data-aib-on', '');
    else de.removeAttribute('data-aib-on');
    de.setAttribute('data-aib-mode', settings.mode === 'dim' ? 'dim' : 'hide');
    if (settings.invert) de.setAttribute('data-aib-invert', '');
    else de.removeAttribute('data-aib-invert');
  };

  // ----------------------------------------------------------------- storage
  const loadStorage = async () => {
    settings = { ...DEFAULTS, ...(store.get(KEY_SETTINGS, null) || {}) };
    cache = store.get(KEY_CACHE, null) || Object.create(null);
    epoch = store.get(KEY_EPOCH, 0) || 0;
    storageReady = true;
    applyRootAttrs();
    ui.render();
    onNavigate(); // also schedules a scan; covers the initial page before any yt-navigate-finish
  };

  const pruneCache = () => {
    const ids = Object.keys(cache);
    if (ids.length <= CACHE_MAX) return;
    ids.sort((a, b) => (cache[a][1] || 0) - (cache[b][1] || 0)); // oldest first
    const drop = ids.length - Math.floor(CACHE_MAX * 0.8);
    for (let i = 0; i < drop; i++) delete cache[ids[i]];
  };

  const scheduleSave = () => {
    if (saveTimer) return;
    saveTimer = setTimeout(async () => {
      saveTimer = null;
      pruneCache();
      try {
        store.set(KEY_CACHE, cache);
        if (newPulled > 0) {
          const n = newPulled; newPulled = 0;
          const got = store.get(KEY_PULLED, 0);
          store.set(KEY_PULLED, (got || 0) + n);
        }
      } catch (e) { /* storage full or gone; try again next time */ }
    }, 2500);
  };

  // ------------------------------------------------------------ id extraction
  const idFromHref = (h) => {
    if (!h) return null;
    let m = h.match(/[?&]v=([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    m = h.match(/\/shorts\/([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  };

  const idOf = (el) => {
    const a = el.querySelector('a[href*="/watch?v="], a[href*="/shorts/"]');
    return a ? idFromHref(a.getAttribute('href')) : null;
  };

  // ------------------------------------------------------------------ marking
  // flag: 1 = AI-labeled, 0 = checked clean, null = unknown (strip both marks)
  const mark = (el, flag) => {
    if (flag === 1) { el.setAttribute('data-aib', ''); el.removeAttribute('data-aib-clean'); }
    else if (flag === 0) { el.removeAttribute('data-aib'); el.setAttribute('data-aib-clean', ''); }
    else { el.removeAttribute('data-aib'); el.removeAttribute('data-aib-clean'); }
  };

  const applyVerdict = (id, flag) => {
    const set = elsById.get(id);
    if (set) {
      for (const el of set) {
        if (el.isConnected) mark(el, flag);
        else set.delete(el);
      }
      if (matchesHidden(flag) && set.size > 0 && !hiddenIds.has(id)) {
        hiddenIds.add(id);
        newPulled++;
        scheduleSave();
      }
    }
  };

  const setVerdict = (id, flag) => {
    cache[id] = [flag ? 1 : 0, today()];
    scheduleSave();
    applyVerdict(id, flag ? 1 : 0);
  };

  // ------------------------------------------------------------------ lookups
  const scrapeClientVersion = () => {
    if (clientVersion) return clientVersion;
    try {
      for (const s of document.scripts) {
        const m = (s.textContent || '').match(/"INNERTUBE_CONTEXT_CLIENT_VERSION":"([^"]+)"/);
        if (m) { clientVersion = m[1]; break; }
      }
    } catch (e) { /* ignore */ }
    if (!clientVersion) clientVersion = '2.20250601.01.00'; // fallback; InnerTube accepts older versions
    return clientVersion;
  };

  const isAIResponse = (json) => {
    const cs = json?.contents?.twoColumnWatchNextResults?.results?.results?.contents;
    if (!Array.isArray(cs)) return false;
    for (const c of cs) {
      const badges = c?.videoPrimaryInfoRenderer?.badges;
      if (!Array.isArray(badges)) continue;
      for (const b of badges) {
        const mb = b?.metadataBadgeRenderer;
        if (!mb) continue;
        const label = (mb.label || '') + ' ' + (mb.accessibilityData?.label || '');
        if (mb.icon?.iconType === 'INFO') return true;
        if (AI_LABEL_RE.test(label)) return true;
      }
    }
    return false;
  };

  const fetchVerdict = async (id, useFields = true) => {
    const url = '/youtubei/v1/next?prettyPrint=false' +
      (useFields ? '&fields=' + encodeURIComponent(FIELDS) : '');
    const r = await fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        context: { client: { clientName: 'WEB', clientVersion: scrapeClientVersion() } },
        videoId: id
      })
    });
    if (r.status === 400 && useFields) return fetchVerdict(id, false); // mask rejected → full response works too
    if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; }
    return isAIResponse(await r.json());
  };

  const pump = () => {
    if (!settings.enabled) return;
    const now = Date.now();
    if (now < backoffUntil) {
      setTimeout(pump, backoffUntil - now + 50);
      return;
    }
    while (running < CONCURRENCY && queue.length > 0) {
      const id = queue.shift();
      queued.delete(id);
      running++;
      fetchVerdict(id)
        .then((flagged) => setVerdict(id, flagged))
        .catch((e) => {
          const attempts = (failed.get(id) || 0) + 1;
          failed.set(id, attempts);
          if (e.status === 429 || e.status >= 500) backoffUntil = Date.now() + 30000;
          if (attempts < 2 && !queued.has(id)) { queued.add(id); queue.push(id); }
        })
        .finally(() => { running--; pump(); });
    }
  };

  const enqueue = (id) => {
    if (queued.has(id) || (failed.get(id) || 0) >= 2) return;
    queued.add(id);
    queue.push(id);
    pump();
  };

  // ------------------------------------------------------------------- verdict
  // Returns 0/1 if known (and possibly schedules a background re-check), null if unknown.
  const cachedVerdict = (id) => {
    const entry = cache[id];
    if (!entry) return null;
    const [flag, ts] = entry;
    const age = today() - (ts || 0);
    if (age > (flag ? FLAGGED_TTL_DAYS : CLEAN_TTL_DAYS)) enqueue(id); // stale → re-check, keep old verdict meanwhile
    return flag;
  };

  // -------------------------------------------------------------------- scan
  const processElement = (el) => {
    const id = idOf(el);
    if (el.__aibId && el.__aibId !== id) {
      // recycled component now shows a different video
      const old = elsById.get(el.__aibId);
      if (old) old.delete(el);
      mark(el, null);
      el.__aibId = null;
    }
    if (!id) return;
    el.__aibId = id;
    let set = elsById.get(id);
    if (!set) { set = new Set(); elsById.set(id, set); }
    set.add(el);
    const v = cachedVerdict(id);
    if (v === null) enqueue(id);
    else mark(el, v);
  };

  const scan = () => {
    if (!storageReady || !settings.enabled || !document.body) return;
    for (const el of document.querySelectorAll(CONTAINER_SEL)) processElement(el);
    ui.refreshStats(); // keep an open panel live while verdicts resolve
  };

  const scheduleScan = () => {
    if (scanScheduled) return;
    scanScheduled = true;
    setTimeout(() => { scanScheduled = false; scan(); }, 250);
  };

  // -------------------------------------------------------------- navigation
  const currentWatchId = () => {
    if (location.pathname === '/watch') {
      return idFromHref(location.search);
    }
    const m = location.pathname.match(/^\/shorts\/([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  };

  // Click the Shorts down-navigation button to move past a short the filter removes.
  const maybeSkipShort = (id) => {
    if (!settings.enabled || !settings.skipShorts) return;
    const now = Date.now();
    if (lastShortsSkip.id === id && now - lastShortsSkip.t < 2500) return;
    lastShortsSkip = { id, t: now };
    // stable, non-localized hook: the down-navigation button of the Shorts player
    const btn = document.querySelector('#navigation-button-down button, [id="navigation-button-down"] yt-button-shape button');
    if (btn) btn.click();
  };

  const onNavigate = () => {
    if (!storageReady) return;
    clientVersion = null; // page scripts may have been replaced; re-scrape lazily
    const id = currentWatchId();
    if (id && settings.enabled) {
      // Warm the cache for the video being watched; skip Shorts the filter removes.
      const v = cachedVerdict(id);
      const isShort = location.pathname.startsWith('/shorts/');
      if (v != null) {
        if (isShort && matchesHidden(v)) maybeSkipShort(id);
      } else {
        fetchVerdict(id)
          .then((flagged) => {
            const f = flagged ? 1 : 0;
            setVerdict(id, f);
            if (f && isShort && matchesHidden(f) && currentWatchId() === id) maybeSkipShort(id);
          })
          .catch(() => { /* leave unknown */ });
      }
    }
    scheduleScan();
  };

  // --------------------------------------------------- cross-tab settings sync
  // Userscript managers expose no storage-change events, so poll a version stamp
  // (bumped on every save) and a cache-clear epoch.
  const syncSettings = () => {
    const got = store.get(KEY_SETTINGS, null);
    if (got && got.v !== settings.v) {
      const wasEnabled = settings.enabled;
      settings = { ...DEFAULTS, ...got };
      applyRootAttrs();
      if (settings.enabled && !wasEnabled) scheduleScan();
      ui.render();
    }
    const e = store.get(KEY_EPOCH, 0) || 0;
    if (e !== epoch) {
      epoch = e;
      cache = store.get(KEY_CACHE, null) || Object.create(null);
      hiddenIds.clear();
      failed.clear();
      for (const set of elsById.values()) for (const el of set) mark(el, null);
      if (settings.enabled) scheduleScan();
      ui.render();
    }
  };

  // --------------------------------------------------------------- settings UI
  // A floating pill + panel replaces the extension popup. Menu commands provide
  // quick toggles from the Tampermonkey menu.
  const ui = { built: false, render() {}, refreshStats() {} };

  let lastInvert = DEFAULTS.invert;
  const saveSettings = () => {
    if (lastInvert !== settings.invert) {
      // Direction flipped: count items already on the page that the new direction hides,
      // so the filtered counters stay honest without re-fetching known verdicts.
      for (const id of elsById.keys()) {
        const entry = cache[id];
        if (entry && matchesHidden(entry[0]) && !hiddenIds.has(id)) {
          hiddenIds.add(id);
          newPulled++;
        }
      }
      if (newPulled > 0) scheduleSave();
      lastInvert = settings.invert;
    }
    settings.v = (settings.v || 0) + 1;
    store.set(KEY_SETTINGS, settings);
    applyRootAttrs();
    ui.render();
    if (settings.enabled) scheduleScan();
  };

  const buildUI = () => {
    if (ui.built) return;
    ui.built = true;

    const $ = (id) => document.getElementById(id);

    const fab = document.createElement('button');
    fab.id = 'slopout-fab';
    fab.title = 'Slopout settings';
    fab.innerHTML = '<span class="slopout-dot"></span><span>Slopout</span>';
    fab.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = $('slopout-panel');
      if (p) { p.hidden = !p.hidden; if (!p.hidden) ui.render(); }
    });

    const panel = document.createElement('div');
    panel.id = 'slopout-panel';
    panel.hidden = true;
    panel.innerHTML = `
      <div class="slopout-head">
        <span class="slopout-title">Slopout</span>
        <label class="slopout-switch" title="Enable / disable filtering">
          <input type="checkbox" id="slopout-enabled"><span class="slopout-slider"></span>
        </label>
      </div>
      <div class="slopout-row">
        <span class="slopout-label">Direction</span>
        <div class="slopout-seg">
          <button id="slopout-dir-normal">Hide AI</button>
          <button id="slopout-dir-invert">AI only</button>
        </div>
      </div>
      <div class="slopout-row">
        <span class="slopout-label">Style</span>
        <div class="slopout-seg">
          <button id="slopout-style-hide">Remove</button>
          <button id="slopout-style-dim">Dim</button>
        </div>
      </div>
      <div class="slopout-row">
        <span class="slopout-label" id="slopout-skip-label">Auto-skip AI Shorts</span>
        <label class="slopout-switch small">
          <input type="checkbox" id="slopout-skipShorts"><span class="slopout-slider"></span>
        </label>
      </div>
      <div class="slopout-stats">
        <div><b id="slopout-stat-session">–</b><span>filtered<br>this page</span></div>
        <div><b id="slopout-stat-total">–</b><span>filtered<br>all-time</span></div>
        <div><b id="slopout-stat-cache">–</b><span>videos<br>checked</span></div>
      </div>
      <div class="slopout-foot">
        <span class="slopout-hint" id="slopout-hint">Hides YouTube&rsquo;s &ldquo;Made&nbsp;with&nbsp;AI&rdquo; videos</span>
        <button class="slopout-clear" id="slopout-clear" title="Forget all cached verdicts">Reset cache</button>
      </div>`;

    document.body.appendChild(fab);
    document.body.appendChild(panel);
    document.addEventListener('click', (e) => {
      const p = $('slopout-panel');
      const f = $('slopout-fab');
      if (!p || p.hidden) return;
      if (p.contains(e.target) || (f && f.contains(e.target))) return;
      p.hidden = true;
    });

    ui.render = () => {
      if (!ui.built) return;
      $('slopout-enabled').checked = settings.enabled;
      $('slopout-dir-normal').classList.toggle('active', !settings.invert);
      $('slopout-dir-invert').classList.toggle('active', settings.invert);
      $('slopout-style-hide').classList.toggle('active', settings.mode !== 'dim');
      $('slopout-style-dim').classList.toggle('active', settings.mode === 'dim');
      $('slopout-skipShorts').checked = settings.skipShorts;
      $('slopout-skip-label').textContent = settings.invert
        ? 'Auto-skip non-AI Shorts'
        : 'Auto-skip AI Shorts';
      $('slopout-hint').textContent = settings.invert
        ? 'Shows only YouTube’s “Made with AI” videos'
        : 'Hides YouTube’s “Made with AI” videos';
      const f = $('slopout-fab');
      if (f) f.classList.toggle('on', settings.enabled);
      ui.refreshStats();
    };

    ui.refreshStats = () => {
      if (!ui.built) return;
      $('slopout-stat-session').textContent = String(hiddenIds.size);
      $('slopout-stat-total').textContent = String((store.get(KEY_PULLED, 0) || 0) + newPulled);
      $('slopout-stat-cache').textContent = String(Object.keys(cache).length);
    };

    $('slopout-enabled').addEventListener('change', (e) => { settings.enabled = e.target.checked; saveSettings(); });
    $('slopout-dir-normal').addEventListener('click', () => { if (settings.invert) { settings.invert = false; saveSettings(); } });
    $('slopout-dir-invert').addEventListener('click', () => { if (!settings.invert) { settings.invert = true; saveSettings(); } });
    $('slopout-style-hide').addEventListener('click', () => { if (settings.mode !== 'hide') { settings.mode = 'hide'; saveSettings(); } });
    $('slopout-style-dim').addEventListener('click', () => { if (settings.mode !== 'dim') { settings.mode = 'dim'; saveSettings(); } });
    $('slopout-skipShorts').addEventListener('change', (e) => { settings.skipShorts = e.target.checked; saveSettings(); });
    $('slopout-clear').addEventListener('click', () => {
      epoch = (store.get(KEY_EPOCH, 0) || 0) + 1;
      store.set(KEY_EPOCH, epoch);
      store.set(KEY_CACHE, Object.create(null));
      store.set(KEY_PULLED, 0);
      cache = Object.create(null);
      hiddenIds.clear();
      failed.clear();
      newPulled = 0;
      for (const set of elsById.values()) for (const el of set) mark(el, null);
      scheduleScan();
      ui.render();
    });

    ui.render();
  };

  // // ------------------------------------------------------------- menu commands
  // if (typeof GM_registerMenuCommand === 'function') {
  //   GM_registerMenuCommand('Slopout: enable / disable', () => {
  //     settings.enabled = !settings.enabled;
  //     saveSettings();
  //   });
  //   GM_registerMenuCommand('Slopout: invert (AI only)', () => {
  //     settings.invert = !settings.invert;
  //     saveSettings();
  //   });
  // }

  // -------------------------------------------------------------------- boot
  const injectCss = (text) => {
    if (typeof GM_addStyle === 'function') { GM_addStyle(text); return; }
    const s = document.createElement('style');
    s.textContent = text;
    document.documentElement.appendChild(s);
  };
  injectCss(CONTENT_CSS);
  injectCss(PANEL_CSS);

  applyRootAttrs(); // defaults immediately, real settings right after storage read
  loadStorage();

  const observer = new MutationObserver(scheduleScan);
  const startObserver = () => {
    observer.observe(document.documentElement, { childList: true, subtree: true });
    buildUI();
    onNavigate();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  } else {
    startObserver();
  }

  // YouTube SPA navigation + safety-net polling (href watcher covers Shorts swipes)
  document.addEventListener('yt-navigate-finish', onNavigate);
  document.addEventListener('yt-page-data-updated', scheduleScan);
  setInterval(() => {
    if (storageReady) syncSettings();
    if (location.href !== lastHref) {
      lastHref = location.href;
      onNavigate();
    }
    scheduleScan();
  }, 1500);
})();

    }

    async function runCommenterNames() {
// ==UserScript==
// @name         efem360 YouTube Yorumcu İsimlerini Göster
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube, YouTube Music, YouTube Studio ve canlı sohbetlerde kullanıcı adları (@handle) yerine kanal isimlerini gösterir.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Yorumcu%20%C4%B0simlerini%20G%C3%B6ster.js
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @match        https://music.youtube.com/*
// @match        https://studio.youtube.com/*
// @exclude      https://www.youtube.com/persist_identity
// @exclude      https://studio.youtube.com/persist_identity
// @exclude      https://studio.youtube.com/ytscframe
// @exclude      https://www.youtube.com/embed/*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Yorumcu%20%C4%B0simlerini%20G%C3%B6ster.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Kaynaklar/efem360%20YouTube%20Yorumcu%20%C4%B0simlerini%20G%C3%B6ster.js
// @run-at       document-idle
// ==/UserScript==

"use strict";

const watchElm = (function () {
	const elmObserver = new MutationObserver(elmObserverCallback);
	elmObserver.observe(document, {childList: true, subtree: true});
	const callbacks = []; // Array is faster since we don't remove.

	function elmObserverCallback(mutations) {
		for (const mutation of mutations) {
			for (const node of mutation.addedNodes) {
				if (node.nodeType !== Node.ELEMENT_NODE)
					continue;
				for (const {selector, callback} of callbacks) {
					if (node.matches(selector))
						callback(node);
					for (const elm of node.querySelectorAll(selector))
						callback(elm);
				}
			}
		}
	}

	function elmCallback(observer, action, elm) {
		observer.observe(elm, {attributeFilter: ["id", "href", "whole-message-clickable"]});
		action(elm);
	}

	return (selector, action) => {
		const observer = new MutationObserver((mutations) => {
			for (const mutation of mutations)
				action(mutation.target);
		});
		const callback = elmCallback.bind(null, observer, action);
		for (const elm of document.querySelectorAll(selector))
			callback(elm);
		callbacks.push({selector, callback});
	};
})();

async function fetchInternalApi(endpoint, body) {
	const response = await fetch(
		`https://www.youtube.com/youtubei/v1/${endpoint}?key="LUTFEN API GIRINIZ"&prettyPrint=false`,
		{
			method: "POST",
			body: JSON.stringify({
				context: {client: {clientName: "WEB", clientVersion: "2.20240411.01.00"}},
				...body,
			}),
		},
	);
	return await response.json();
}

function cacheFunctionDecorator(fn) {
	const cache = new Map();
	const decoratedFn = (arg) => {
		let res = cache.get(arg);
		if (res === void 0) {
			res = fn(arg);
			cache.set(arg, res);
		}
		return res;
	};
	decoratedFn.cache = cache;
	return decoratedFn;
}

const getChannelId = cacheFunctionDecorator(async (handle) => {
	let json = await fetchInternalApi("navigation/resolve_url", {
		url: `https://www.youtube.com/${handle}`,
	});
	if (!json.endpoint.browseEndpoint) {
		// Workaround: Some channels such as @rayduenglish behave strange.  Normally GETing
		// channel pages result 303 and redirect to `/rayduenglish` for example; the internal
		// API responses similarly, the workaround is to resolve twice.  However, some are
		// impossible to resolve correctly; for example, requesting `/@Konata` redirected to
		// `/user/Konata`, and `/user/Konata` leads 404.  This is probably a bug of YouTube.
		json = await fetchInternalApi("navigation/resolve_url", json.endpoint.urlEndpoint);
	}
	return json.endpoint.browseEndpoint.browseId;
});

const getChannelName = cacheFunctionDecorator(async (id) => {
	const json = await fetchInternalApi("browse", {browseId: id});
	return json.metadata.channelMetadataRenderer.title;
});

function replaceText(elm, text) {
	elm.firstChild.textContent = text;
}

switch (true) {
	case location.pathname === "/live_chat":
		watchElm("yt-live-chat-participant-renderer", async (elm) => {
			let name;
			if (elm.data.authorBadges?.at(-1).liveChatAuthorBadgeRenderer.icon?.iconType === "OWNER")
				name = top.__lmn?.ownerName;
			else
				name = await getChannelName(elm.data.authorExternalChannelId);
			name && replaceText(elm.querySelector("#author-name"), name);
		});
		watchElm("yt-live-chat-banner-redirect-renderer", async (elm) => {
			const handle = elm.data.bannerMessage.runs.find((x) => x.bold).text;
			const name = await getChannelName(await getChannelId(handle));
			replaceText(elm.querySelector("#banner-text .bold"), name);
		});
		// fallthrough

	case location.pathname === "/live_chat_replay":
		watchElm("ytd-sponsorships-live-chat-gift-redemption-banner-renderer", async (elm) => {
			let idx = elm.data.headerText.runs.findIndex((x) => x.text[0] === "@");
			let name = await getChannelName(await getChannelId(elm.data.headerText.runs[idx].text));
			replaceText(elm.querySelector(`#header-text span:nth-child(${idx + 1})`), name);
			idx = elm.data.messageText.runs.findIndex((x) => x.text[0] === "@");
			if ((name = top.__lmn?.ownerName))
				replaceText(elm.querySelector(`#message-text span:nth-child(${idx + 1})`), name);
		});
		watchElm("yt-live-chat-ticker-paid-message-item-renderer", async (elm) => {
			const name = await getChannelName(elm.data.authorExternalChannelId);
			replaceText(elm.querySelector("span"), name);
		});
		watchElm(`yt-live-chat-text-message-renderer,
		          yt-live-chat-paid-message-renderer,
		          yt-live-chat-paid-sticker-renderer,
		          yt-live-chat-membership-item-renderer,
		          ytd-sponsorships-live-chat-gift-purchase-announcement-renderer,
		          ytd-sponsorships-live-chat-gift-redemption-announcement-renderer`, async (elm) => {
			let name = await getChannelName(elm.data.authorExternalChannelId);
			replaceText(elm.querySelector("#author-name"), name);
			// If the message is a reply.
			if (elm.data.beforeContentButtons?.at(-1).buttonViewModel.iconName !== "MESSAGE")
				return;
			name = await getChannelName(await getChannelId(elm.data.beforeContentButtons.at(-1).buttonViewModel.title));
			replaceText(elm.querySelector("#before-content-buttons > :last-child .ytSpecButtonShapeNextButtonTextContent"), name);
		});
		watchElm("yt-gift-message-view-model", async (elm) => {
			const name = await getChannelName(await getChannelId(elm.data.authorName.content));
			replaceText(elm.querySelector("#author-name-v2").firstElementChild.firstElementChild, name);
		});
		// Get handle only.
		watchElm("yt-live-chat-paid-message-renderer", (elm) => {
			const handle = elm.data.authorName.simpleText;
			if (!getChannelId.cache.has(handle))
				getChannelId.cache.set(handle, Promise.resolve(elm.data.authorExternalChannelId));
		});
		watchElm("ytd-sponsorships-live-chat-gift-purchase-announcement-renderer", (elm) => {
			const handle = elm.data.header.liveChatSponsorshipsHeaderRenderer.authorName.simpleText;
			if (!getChannelId.cache.has(handle))
				getChannelId.cache.set(handle, Promise.resolve(elm.data.authorExternalChannelId));
		});
		// Replace gifter name only.
		watchElm("ytd-sponsorships-live-chat-gift-redemption-announcement-renderer", async (elm) => {
			const gifter = elm.data.message.runs.find((x) => x.bold).text;
			const name = await getChannelName(await getChannelId(gifter));
			replaceText(elm.querySelector("#message .bold"), name);
		});
		break;

	case location.hostname === "www.youtube.com":
		window.__lmn = {};
		// Get video owner names without requesting.  Video owners likely have comments on their videos.
		document.addEventListener("yt-page-data-updated", (ev) => {
			if (ev.detail.pageType !== "watch")
				return;
			const videoOwner = ev.target.get("data").response.contents.twoColumnWatchNextResults
				.results.results.contents.find((x) => x.videoSecondaryInfoRenderer)
				.videoSecondaryInfoRenderer.owner.videoOwnerRenderer;
			if (videoOwner.title) {
				const id = videoOwner.title.runs[0].navigationEndpoint.browseEndpoint.browseId;
				const name = videoOwner.title.runs[0].text;
				if (!getChannelName.cache.has(id))
					getChannelName.cache.set(id, Promise.resolve(name));
				window.__lmn.ownerName = name;
			} else {
				// Collaborated videos.
				videoOwner.navigationEndpoint.showDialogCommand.panelLoadingStrategy.inlineContent
					.dialogViewModel.customContent.listViewModel.listItems
					.forEach(({listItemViewModel: {title}}) => {
						const id = title.commandRuns[0].onTap.innertubeCommand.browseEndpoint.browseId;
						if (!getChannelName.cache.has(id))
							getChannelName.cache.set(id, Promise.resolve(title.content));
					});
			}
		});
		// Mentions in titles.
		watchElm("#title.ytd-watch-metadata a.yt-simple-endpoint", async (elm) => {
			if (elm.pathname[1] !== "@")
				return;
			const name = await getChannelName(elm.data.browseEndpoint.browseId);
			replaceText(elm, name);
		});
		// fallthrough

	case location.hostname === "music.youtube.com":
		// Commenters.
		watchElm("#author-text.ytd-comment-view-model", async (elm) => {
			const name = await getChannelName(elm.data.browseEndpoint.browseId);
			replaceText(elm.firstElementChild, name);
		});
		watchElm("#name.ytd-author-comment-badge-renderer", async (elm) => {
			const name = await getChannelName(elm.data.browseEndpoint.browseId);
			replaceText(elm.querySelector("#text"), name);
		});
		// Mentions in comments.
		watchElm("#content-text.ytd-comment-view-model a", async (elm) => {
			// Skip non-mentions.  URLs with protocol begin with `http` only.
			// Channels begin with `/channel/`.
			if (elm.attributes.href.value[1] !== "c")
				return;
			const name = await getChannelName(elm.href.slice(elm.href.lastIndexOf("/") + 1));
			replaceText(elm, `\xA0${name}\xA0`);
		});
		break;

	default: {
		const observer = new IntersectionObserver(async (entries) => {
			for (const {isIntersecting, target} of entries) {
				if (!isIntersecting)
					continue;
				const name = await getChannelName(await getChannelId(target.data.authorText.simpleText));
				replaceText(target.querySelector(".author-text"), name);
			}
		});
		watchElm("ytcp-comment", (elm) => observer.observe(elm));
		watchElm("ytcp-author-comment-badge", async (elm) => {
			const name = await getChannelName(await getChannelId(elm.data.authorText.simpleText));
			replaceText(elm.firstElementChild.firstElementChild, name);
		});
	}
}

    }

    // ==================== ANA PANEL ====================
    function createMainPanel() {
        if (mainPanel) {
            if (mainPanelDragCleanup) { mainPanelDragCleanup(); mainPanelDragCleanup = null; }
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
            <span>⚡ v${VERSION}</span>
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
        footer.innerHTML = `Ctrl+Alt+Y ile aç/kapat • Sürüklenebilir • v${VERSION}`;
        mainPanel.appendChild(footer);

        document.body.appendChild(mainPanel);

        mainPanel.querySelector('#hub-close').onclick = () => {
            if (mainPanelDragCleanup) { mainPanelDragCleanup(); mainPanelDragCleanup = null; }
            mainPanel.remove();
            mainPanel = null;
        };

        mainPanelDragCleanup = makeDraggable(mainPanel, header);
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
            rainbowTheme: 'Oynatıcı, düğme ve simgelere gökkuşağı renk geçişleri ile beğeni animasyonları uygular. Azaltılmış hareket tercihini destekler.',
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
        const controller = new AbortController();
        let ox = 0, oy = 0, dragging = false, activePointerId = null;

        const onPointerDown = (e) => {
            if (e.button !== 0 || e.target.closest('button')) return;
            dragging = true;
            activePointerId = e.pointerId;
            ox = e.clientX - el.offsetLeft;
            oy = e.clientY - el.offsetTop;
            el.style.cursor = 'grabbing';
            e.preventDefault();
        };

        const onPointerMove = (e) => {
            if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
            el.style.left = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, e.clientX - ox)) + 'px';
            el.style.top = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, e.clientY - oy)) + 'px';
            el.style.right = 'auto';
        };

        const onPointerEnd = (e) => {
            if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
            dragging = false;
            activePointerId = null;
            el.style.cursor = '';
        };

        handle.addEventListener('pointerdown', onPointerDown, { signal: controller.signal });
        document.addEventListener('pointermove', onPointerMove, { signal: controller.signal });
        document.addEventListener('pointerup', onPointerEnd, { signal: controller.signal });
        document.addEventListener('pointercancel', onPointerEnd, { signal: controller.signal });

        return () => {
            controller.abort();
            dragging = false;
            activePointerId = null;
            el.style.cursor = '';
        };
    }

    // ==================== BAŞLATMA ====================
    loadModuleStates();

    const earlyModules = new Set(['liveChatHide', 'musicControl', 'aiFilter', 'rainbowTheme']);
    for (let key in moduleStates) {
        if (moduleStates[key] && MODULES[key].external && earlyModules.has(key)) startModule(key);
    }
    const startDeferredModules = () => {
        for (let key in moduleStates) if (moduleStates[key] && !moduleInstances[key]) startModule(key);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startDeferredModules, { once: true });
    else startDeferredModules();

    GM_registerMenuCommand('🎬 Giriş Panelini Aç/Kapat', () => createMainPanel());
    GM_registerMenuCommand('⚡ Tüm Modülleri Kapat', () => {
        for (let key in MODULES) if (moduleStates[key]) { saveModuleState(key, false); if (!MODULES[key].external) stopModule(key); }
        showNotification('Tüm modüller kapatıldı; sayfa yenileniyor.', 'info');
        setTimeout(() => location.reload(), 350);
    });

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.altKey && e.key === 'y') {
            e.preventDefault();
            createMainPanel();
        }
    });

    console.log(`✅ YouTube Master Control Hub v${VERSION} - Giriş yüklendi. Ctrl+Alt+Y ile açın.`);
})();