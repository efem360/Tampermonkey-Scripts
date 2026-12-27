// ==UserScript==
// @name         efem360 YouTube Akıllı Otomatik Beğeni
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  İzleme yüzdesi belirlenen seviyeye ulaştığında videoları otomatik olarak beğenir; hedef yüzdesini oynatıcı çubuğunda gösterir ve istatistik paneli sunar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20Ak%C4%B1ll%C4%B1%20Otomatik%20Be%C4%9Feni
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/watch?v=*
// @match        https://m.youtube.com/watch?v=*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Ak%C4%B1ll%C4%B1%20Otomatik%20Be%C4%9Feni/efem360%20YouTube%20Ak%C4%B1ll%C4%B1%20Otomatik%20Be%C4%9Feni.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Ak%C4%B1ll%C4%B1%20Otomatik%20Be%C4%9Feni/efem360%20YouTube%20Ak%C4%B1ll%C4%B1%20Otomatik%20Be%C4%9Feni.js
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    // ============ AYARLAR ============
    let LIKE_PERCENTAGE = GM_getValue('likePercentage', 50);
    let DEBUG = GM_getValue('debugMode', false);
    let alreadyLiked = false;
    let currentVideoId = null;

    // ============ İSTATİSTİKLER ============
    let stats = {
        likedCount: GM_getValue('likedCount', 0),
        totalWatchTime: GM_getValue('totalWatchTime', 0)
    };

    function saveStats() {
        GM_setValue('likedCount', stats.likedCount);
        GM_setValue('totalWatchTime', stats.totalWatchTime);
    }

    // ============ LOG ============
    function log(...args) {
        if (DEBUG) {
            console.log('[AutoLiker]', ...args);
        }
    }

    // ============ GÖSTERİŞLİ BİLDİRİM (ESKİ TOAST'IN GELİŞMİŞİ) ============
    function showNotification(message, type = 'success') {
        let notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #1e1e1e;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 999999;
            font-family: Arial, sans-serif;
            font-size: 14px;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            transform: translateX(400px);
            transition: transform 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
            border-left: 3px solid ${type === 'success' ? '#4CAF50' : '#FF9800'};
        `;

        let icon = document.createElement('span');
        icon.textContent = type === 'success' ? '👍' : '📊';
        icon.style.fontSize = '16px';

        let text = document.createElement('span');
        text.textContent = message;

        notification.appendChild(icon);
        notification.appendChild(text);
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);

        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // ============ VİDEO FONKSİYONLARI (ESKİ ÇALIŞAN) ============
    function getVideoId() {
        let url = window.location.href;
        let match = url.match(/[?&]v=([^&]+)/);
        return match ? match[1] : null;
    }

    function getWatchPercentage() {
        let video = document.querySelector('video');
        if (!video) return 0;
        let duration = video.duration;
        let currentTime = video.currentTime;
        if (!duration || duration === 0 || isNaN(duration)) return 0;
        return (currentTime / duration) * 100;
    }

    // ============ LİKE FONKSİYONLARI (ESKİ ÇALIŞAN) ============
    function findLikeButton() {
        let selectors = [
            '#like-button button',
            '#like-button > ytd-button-renderer > yt-button-shape > button',
            'ytd-segmented-like-dislike-button-renderer button:first-child',
            'ytd-like-button-renderer #button',
            'button[aria-label*="like this video"]',
            'button[aria-label*="beğen"]'
        ];

        for (let selector of selectors) {
            let btn = document.querySelector(selector);
            if (btn) return btn;
        }

        let allButtons = document.querySelectorAll('button');
        for (let btn of allButtons) {
            let ariaLabel = btn.getAttribute('aria-label') || '';
            if (ariaLabel.toLowerCase().includes('like') && !ariaLabel.includes('dislike')) {
                return btn;
            }
        }
        return null;
    }

    function isAlreadyLiked(button) {
        if (!button) return false;
        if (button.getAttribute('aria-pressed') === 'true') return true;
        if (button.classList.contains('style-default-active')) return true;
        return false;
    }

    function performLike() {
        let button = findLikeButton();
        if (!button) {
            log('Like butonu bulunamadı');
            return false;
        }

        if (isAlreadyLiked(button)) {
            log('Zaten beğenilmiş');
            alreadyLiked = true;
            return true;
        }

        log('Like atılıyor...');
        button.click();
        alreadyLiked = true;

        // İstatistik güncelle
        stats.likedCount++;
        saveStats();

        // Gösterişli bildirim
        showNotification(`✅ Video beğenildi! (Toplam: ${stats.likedCount})`, 'success');
        log('✓ Video beğenildi!');
        return true;
    }

    // ============ İLERLEME ÇUBUĞUNA İŞARET (Minimal) ============
    function addProgressMarker() {
        let existing = document.querySelector('#autoLikerMarker');
        if (existing) existing.remove();

        let targetPercent = GM_getValue('likePercentage', 50);

        let progressBar = document.querySelector('.ytp-progress-bar');
        if (!progressBar) {
            setTimeout(addProgressMarker, 1000);
            return;
        }

        progressBar.style.position = 'relative';

        let marker = document.createElement('div');
        marker.id = 'autoLikerMarker';
        marker.style.cssText = `
            position: absolute;
            top: 0;
            left: ${targetPercent}%;
            width: 3px;
            height: 100%;
            background: #ff0000;
            z-index: 100;
            transform: translateX(-50%);
            border-radius: 2px;
            opacity: 0.8;
        `;

        // Küçük tooltip
        let tooltip = document.createElement('div');
        tooltip.textContent = `🎯 %${targetPercent}`;
        tooltip.style.cssText = `
            position: absolute;
            bottom: 18px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.7);
            color: #ff0000;
            font-size: 9px;
            padding: 2px 5px;
            border-radius: 3px;
            white-space: nowrap;
            font-family: monospace;
            pointer-events: none;
        `;
        marker.appendChild(tooltip);
        progressBar.appendChild(marker);

        log('İşaret eklendi, hedef: %' + targetPercent);
    }

    // ============ ANA KONTROL ============
    function checkAndLike() {
        let newVideoId = getVideoId();

        if (newVideoId && newVideoId !== currentVideoId) {
            currentVideoId = newVideoId;
            alreadyLiked = false;
            log('Yeni video:', currentVideoId);
            setTimeout(addProgressMarker, 1000);
        }

        if (alreadyLiked) return;

        let currentPercent = getWatchPercentage();
        let targetPercent = GM_getValue('likePercentage', 50);

        if (currentPercent >= targetPercent) {
            log(`%${currentPercent.toFixed(1)} / Hedef %${targetPercent} - Beğeniliyor...`);
            performLike();
        }
    }

    // ============ İSTATİSTİK PANELİ ============
    function formatTime(seconds) {
        let hours = Math.floor(seconds / 3600);
        let minutes = Math.floor((seconds % 3600) / 60);
        if (hours > 0) return `${hours} saat ${minutes} dk`;
        if (minutes > 0) return `${minutes} dakika`;
        return `${Math.floor(seconds)} saniye`;
    }

    function openSettings() {
        let existingPanel = document.getElementById('autoLikerPanel');
        if (existingPanel) {
            existingPanel.remove();
            return;
        }

        let currentPercent = GM_getValue('likePercentage', 50);
        let currentDebug = GM_getValue('debugMode', false);

        let overlay = document.createElement('div');
        overlay.id = 'autoLikerPanel';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            z-index: 999999;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        let dialog = document.createElement('div');
        dialog.style.cssText = `
            background: #0f0f0f;
            color: #fff;
            border-radius: 16px;
            padding: 24px;
            min-width: 340px;
            font-family: Arial, sans-serif;
            box-shadow: 0 8px 24px rgba(0,0,0,0.5);
            border: 1px solid #272727;
        `;

        // Başlık
        let title = document.createElement('h2');
        title.textContent = '🎬 YouTube Otomatik Beğenci';
        title.style.cssText = 'margin: 0 0 16px 0; font-size: 20px; text-align: center;';
        dialog.appendChild(title);

        // === İSTATİSTİKLER ===
        let statsBox = document.createElement('div');
        statsBox.style.cssText = 'background: #1a1a1a; border-radius: 12px; padding: 16px; margin-bottom: 20px;';

        let statsTitle = document.createElement('h3');
        statsTitle.textContent = '📊 İstatistikler';
        statsTitle.style.cssText = 'margin: 0 0 12px 0; font-size: 15px; color: #3ea6ff;';
        statsBox.appendChild(statsTitle);

        let likedRow = document.createElement('div');
        likedRow.style.cssText = 'display: flex; justify-content: space-between; margin-bottom: 8px;';
        let likedLabel = document.createElement('span');
        likedLabel.textContent = '👍 Beğenilen:';
        let likedValue = document.createElement('span');
        likedValue.textContent = stats.likedCount;
        likedValue.style.color = '#3ea6ff';
        likedRow.appendChild(likedLabel);
        likedRow.appendChild(likedValue);
        statsBox.appendChild(likedRow);

        let timeRow = document.createElement('div');
        timeRow.style.cssText = 'display: flex; justify-content: space-between; margin-bottom: 12px;';
        let timeLabel = document.createElement('span');
        timeLabel.textContent = '⏱️ İzlenme:';
        let timeValue = document.createElement('span');
        timeValue.textContent = formatTime(stats.totalWatchTime);
        timeValue.style.color = '#3ea6ff';
        timeRow.appendChild(timeLabel);
        timeRow.appendChild(timeValue);
        statsBox.appendChild(timeRow);

        let resetBtn = document.createElement('button');
        resetBtn.textContent = 'Sıfırla';
        resetBtn.style.cssText = `
            background: #272727;
            color: #ff4444;
            border: none;
            padding: 6px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 12px;
            width: 100%;
        `;
        resetBtn.onclick = () => {
            if (confirm('İstatistikler sıfırlansın mı?')) {
                stats = { likedCount: 0, totalWatchTime: 0 };
                saveStats();
                showNotification('İstatistikler sıfırlandı', 'info');
                overlay.remove();
            }
        };
        statsBox.appendChild(resetBtn);
        dialog.appendChild(statsBox);

        // === AYARLAR ===
        let settingsBox = document.createElement('div');
        settingsBox.style.cssText = 'background: #1a1a1a; border-radius: 12px; padding: 16px; margin-bottom: 20px;';

        let settingsTitle = document.createElement('h3');
        settingsTitle.textContent = '⚙️ Ayarlar';
        settingsTitle.style.cssText = 'margin: 0 0 12px 0; font-size: 15px; color: #3ea6ff;';
        settingsBox.appendChild(settingsTitle);

        // Yüzde slider
        let percentDiv = document.createElement('div');
        percentDiv.style.marginBottom = '16px';

        let percentLabel = document.createElement('div');
        percentLabel.style.marginBottom = '8px';
        let percentText = document.createTextNode('Beğenme Yüzdesi: ');
        let percentSpan = document.createElement('span');
        percentSpan.textContent = currentPercent;
        percentSpan.style.color = '#3ea6ff';
        percentLabel.appendChild(percentText);
        percentLabel.appendChild(percentSpan);
        let percentSuffix = document.createTextNode('%');
        percentLabel.appendChild(percentSuffix);
        percentDiv.appendChild(percentLabel);

        let slider = document.createElement('input');
        slider.type = 'range';
        slider.min = 0;
        slider.max = 100;
        slider.value = currentPercent;
        slider.style.width = '100%';
        slider.oninput = function() {
            percentSpan.textContent = this.value;
        };
        percentDiv.appendChild(slider);
        settingsBox.appendChild(percentDiv);

        // Debug checkbox
        let debugDiv = document.createElement('div');
        let debugCheck = document.createElement('input');
        debugCheck.type = 'checkbox';
        debugCheck.id = 'debugChk';
        debugCheck.checked = currentDebug;
        debugCheck.style.marginRight = '8px';
        let debugLabel = document.createElement('label');
        debugLabel.htmlFor = 'debugChk';
        debugLabel.textContent = 'Hata Ayıklama Modu';
        debugDiv.appendChild(debugCheck);
        debugDiv.appendChild(debugLabel);
        settingsBox.appendChild(debugDiv);

        dialog.appendChild(settingsBox);

        // Butonlar
        let btnDiv = document.createElement('div');
        btnDiv.style.display = 'flex';
        btnDiv.style.gap = '12px';

        let saveBtn = document.createElement('button');
        saveBtn.textContent = 'Kaydet';
        saveBtn.style.cssText = `
            background: #3ea6ff;
            color: #0f0f0f;
            border: none;
            padding: 10px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
            flex: 1;
        `;

        let closeBtn = document.createElement('button');
        closeBtn.textContent = 'Kapat';
        closeBtn.style.cssText = `
            background: #272727;
            color: white;
            border: none;
            padding: 10px;
            border-radius: 8px;
            cursor: pointer;
            flex: 1;
        `;

        btnDiv.appendChild(saveBtn);
        btnDiv.appendChild(closeBtn);
        dialog.appendChild(btnDiv);

        overlay.appendChild(dialog);
        document.body.appendChild(overlay);

        overlay.onclick = (e) => {
            if (e.target === overlay) overlay.remove();
        };

        saveBtn.onclick = () => {
            let newPercent = parseInt(slider.value);
            let newDebug = debugCheck.checked;
            GM_setValue('likePercentage', newPercent);
            GM_setValue('debugMode', newDebug);
            DEBUG = newDebug;
            overlay.remove();
            showNotification(`✅ %${newPercent} olarak ayarlandı`, 'success');
            setTimeout(addProgressMarker, 500);
        };

        closeBtn.onclick = () => overlay.remove();
    }

    // ============ BAŞLATMA ============
    GM_registerMenuCommand('⚙️ Auto Liker Ayarları', openSettings);

    log('Script başlatıldı - Beğenme yüzdesi:', GM_getValue('likePercentage', 50));

    // Her saniye kontrol et
    setInterval(checkAndLike, 1000);

    // URL değişimini izle
    let lastUrl = window.location.href;
    new MutationObserver(() => {
        if (window.location.href !== lastUrl) {
            lastUrl = window.location.href;
            currentVideoId = null;
            alreadyLiked = false;
            log('URL değişti, sıfırlandı');
            setTimeout(addProgressMarker, 1500);
        }
    }).observe(document, { subtree: true, childList: true });

    // Video seek olayı
    setTimeout(() => {
        let video = document.querySelector('video');
        if (video) {
            video.addEventListener('seeked', () => {
                log('İleri sarma yapıldı, yeniden kontrol');
                checkAndLike();
            });
        }
        addProgressMarker();
    }, 2000);

})();