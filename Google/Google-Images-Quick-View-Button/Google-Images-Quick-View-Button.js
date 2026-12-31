// ==UserScript==
// @name         Google Images Quick Viewer
// @namespace    https://github.com/efem360
// @version      1.1.1
// @description  Adds F1-activated quick-view buttons to Google Images to open an original image in a new tab.
// @description:tr Google Görseller'e F1 tuşuyla hızlı görüntüleme butonları ekler. Tek tıkla orijinal görseli açın.
// @author       Kemal Kalender
// @copyright    2026, Kemal Kalender (efem360)
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/Google-Images-Quick-View-Button
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.google.com/search*
// @match        https://www.google.com.tr/search*
// @match        https://google.com/search*
// @match        https://google.com.tr/search*
// @license      GPL-3.0-only
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    const isImageSearch = () => {
        const params = new URLSearchParams(location.search);
        return location.pathname === '/search' && (params.get('tbm') === 'isch' || params.get('udm') === '2');
    };
    if (!isImageSearch()) return;

    let processed = new Set(); // İşlenen linkleri hatırla
    let totalAdded = 0;

    let statusInfo, statusTimer;
    function showStatus(text, timeout) {
        if (statusInfo) statusInfo.remove();
        clearTimeout(statusTimer);
        statusInfo = document.createElement('div');
        statusInfo.textContent = text;
        statusInfo.setAttribute('role', 'status');
        statusInfo.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#1a73e8;color:white;padding:8px 16px;border-radius:8px;font:13px Arial;z-index:10000;';
        document.body.appendChild(statusInfo);
        statusTimer = setTimeout(() => statusInfo.remove(), timeout);
    }

    function butonlariEkle() {
        let added = 0;
        let links = document.querySelectorAll('a[href*="imgurl"]');

        links.forEach(link => {
            // Daha önce işlendiyse atla
            if (processed.has(link)) return;

            if (!isImageSearch()) return;
            let url;
            try {
                const candidate = new URL(link.href).searchParams.get('imgurl');
                if (!candidate || !/^https?:\/\//i.test(candidate)) return;
                const parsed = new URL(candidate);
                if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password || parsed.hostname.includes('gstatic')) return;
                url = parsed.href;
            } catch {
                return;
            }

            // İşlendi olarak işaretle
            processed.add(link);

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = '📷';
            btn.title = 'Resmi Görüntüle';
            btn.className = 'google-view-btn';
            btn.style.cssText = `
                position: absolute;
                right: 2px;
                bottom: 2px;
                background: rgba(0,0,0,0.7);
                color: white;
                border: none;
                padding: 2px 5px;
                border-radius: 10px;
                font-size: 12px;
                cursor: pointer;
                z-index: 999;
                transition: all 0.2s;
            `;

            btn.onmouseenter = () => btn.style.background = 'rgba(0,0,0,0.9)';
            btn.onmouseleave = () => btn.style.background = 'rgba(0,0,0,0.7)';

            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (isImageSearch()) window.open(url, '_blank', 'noopener,noreferrer');
                return false;
            };

            const container = link.closest('[jsname], [data-attrid]');
            if (container) {
                if (getComputedStyle(container).position === 'static') {
                    container.style.position = 'relative';
                }
                container.appendChild(btn);
                added++;
            }
        });

        totalAdded += added;

        // Bildirim göster
        if (added > 0) {
            showStatus(`✨ ${added} yeni buton eklendi (Toplam: ${totalAdded})`, 1500);
            console.log(`✅ F1 tuşu: ${added} buton eklendi (Toplam: ${totalAdded})`);
        } else {
            showStatus(`⚠️ Yeni buton yok (Toplam: ${totalAdded})`, 1000);
        }
    }

    // F1 tuşunu yakala
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F1' && isImageSearch()) {
            e.preventDefault(); // Tarayıcının yardım sayfasını açmasını engelle
            butonlariEkle();
        }
    });

    // Sayfaya bilgi ekranı
    const info = document.createElement('div');
    info.innerHTML = `
        <div style="position:fixed; bottom:20px; right:20px; background:#1a73e8; color:white; padding:8px 16px; border-radius:8px; font-size:13px; z-index:10000; font-family:Arial; box-shadow:0 2px 5px rgba(0,0,0,0.2); cursor:pointer;">
            ⌨️ <b>F1</b> tuşuna bas → butonlar gelsin
        </div>
    `;
    info.onclick = () => info.remove();
    setTimeout(() => info.remove(), 8000);
    document.body.appendChild(info);

})();
