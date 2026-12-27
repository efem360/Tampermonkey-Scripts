// ==UserScript==
// @name         LinkedIN Dışarıdan Görüntüleme
// @namespace    https://github.com/efem360
// @version      6.6.0
// @description  LinkedIN Dışarıdan Görüntüleme, LinkedIN'in izin verdiği süre ve koşullar dâhilinde, kullanıcı adı ve şifre girişi yapmadan profilleri görüntülemenizi sağlar. Sürekli kullanıma uygun değildir; erişim, LinkedIn'in uyguladığı kısıtlamalara ve izin verdiği görüntüleme süresine bağlıdır.
// @author       Kemal Kalender
// @copyright    2026, Kemal Kalender (efem360)
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Linkedin-Externa-Viewer
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/tree/main/Linkedin-Externa-Viewer/issues
// @icon         https://www.linkedin.com/favicon.ico
// @license      GPL-3.0-only
// @match        https://www.linkedin.com/*
// @match        https://linkedin.com/*
// @match        http://www.linkedin.com/*
// @match        http://linkedin.com/*
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // ============================================================
    // SABİTLER
    // ============================================================
    const AUTHWALL = /\/authwall/i;
    const LOGIN = /\/login|\/uas\/login|\/checkpoint/i;

    // ============================================================
    // 1. GOOGLE GSI KILLER (sayfa kasmasının asıl nedeni)
    // ============================================================
    // play.google.com/log retry loop'unu durdurur.
    // GSI iframe'i farklı origin olduğu için fetch hook ile
    // engellenemiyor; bu yüzden iframe'i hiç oluşturmuyoruz.
    (function killGoogleGSI() {
        const origAppend = Node.prototype.appendChild;
        Node.prototype.appendChild = function (child) {
            if (child && child.tagName === 'SCRIPT' && child.src) {
                if (child.src.includes('accounts.google.com/gsi') ||
                    child.src.includes('gstatic.com/gsi') ||
                    child.src.includes('apis.google.com/js')) {
                    console.debug('[GSI Killer] Script engellendi:', child.src);
                    return child;
                }
            }
            if (child && child.tagName === 'IFRAME' && child.src) {
                if (child.src.includes('accounts.google.com/gsi') ||
                    child.src.includes('play.google.com')) {
                    console.debug('[GSI Killer] Iframe engellendi:', child.src);
                    return child;
                }
            }
            return origAppend.apply(this, arguments);
        };

        const origInsert = Node.prototype.insertBefore;
        Node.prototype.insertBefore = function (newNode, ref) {
            if (newNode && newNode.tagName === 'SCRIPT' && newNode.src) {
                if (newNode.src.includes('accounts.google.com/gsi') ||
                    newNode.src.includes('gstatic.com/gsi') ||
                    newNode.src.includes('apis.google.com/js')) {
                    return newNode;
                }
            }
            if (newNode && newNode.tagName === 'IFRAME' && newNode.src) {
                if (newNode.src.includes('accounts.google.com/gsi') ||
                    newNode.src.includes('play.google.com')) {
                    return newNode;
                }
            }
            return origInsert.apply(this, arguments);
        };

        function removeExisting() {
            document.querySelectorAll('iframe[src*="accounts.google.com/gsi"], iframe[src*="play.google.com"]').forEach(el => {
                console.debug('[GSI Killer] Mevcut iframe kaldırıldı');
                el.remove();
            });
            document.querySelectorAll('script[src*="accounts.google.com/gsi"], script[src*="gstatic.com/gsi"]').forEach(el => {
                el.remove();
            });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', removeExisting, { once: true });
        } else {
            removeExisting();
        }
        window.addEventListener('load', removeExisting, { once: true });
        setInterval(removeExisting, 2000);
        console.info('[GSI Killer] Aktif');
    })();

    // ============================================================
    // 2. AUTHWALL YARDIMCILAR
    // ============================================================
    function getTarget(url) {
        if (!url) return null;
        try {
            const u = new URL(url, location.origin);
            if (AUTHWALL.test(u.pathname)) {
                const r = u.searchParams.get('sessionRedirect');
                if (r) return decodeURIComponent(r);
            }
        } catch (e) {}
        return null;
    }

    function isAuthwall(url) {
        if (!url) return false;
        try {
            const u = new URL(url, location.origin);
            return AUTHWALL.test(u.pathname) ||
                   (LOGIN.test(u.pathname) && u.searchParams.has('sessionRedirect'));
        } catch { return false; }
    }

    // ============================================================
    // 3. AUTHWALL YÖNLENDİRME
    // ============================================================
    function redirectIfAuthwall() {
        if (AUTHWALL.test(location.pathname)) {
            const t = getTarget(location.href);
            if (t) {
                console.log('[Blocker] Authwall → hedef:', t);
                try { window.history.replaceState(null, '', t); }
                catch (e) { window.location.replace(t); }
            }
        }
    }
    redirectIfAuthwall();

    // ============================================================
    // 4. HISTORY API HOOK
    // ============================================================
    const origPushState = history.pushState;
    const origReplaceState = history.replaceState;

    history.pushState = function (state, title, url) {
        if (isAuthwall(url)) {
            const t = getTarget(url);
            if (t) return origPushState.call(this, state, title, t);
            return;
        }
        return origPushState.apply(this, arguments);
    };

    history.replaceState = function (state, title, url) {
        if (isAuthwall(url)) {
            const t = getTarget(url);
            if (t) return origReplaceState.call(this, state, title, t);
            return;
        }
        return origReplaceState.apply(this, arguments);
    };

    // ============================================================
    // 5. LOCATION.HREF SETTER HOOK
    // ============================================================
    try {
        const locProto = Object.getPrototypeOf(window.location);
        const hrefDesc = Object.getOwnPropertyDescriptor(locProto, 'href');
        if (hrefDesc && hrefDesc.set) {
            Object.defineProperty(locProto, 'href', {
                get: hrefDesc.get,
                set: function (value) {
                    if (isAuthwall(value)) {
                        const t = getTarget(value);
                        if (t) {
                            console.warn('[Blocker] location.href authwall → hedef');
                            return hrefDesc.set.call(this, t);
                        }
                        return;
                    }
                    return hrefDesc.set.call(this, value);
                },
                configurable: true
            });
            console.info('[Blocker] location.href hook kuruldu');
        }
    } catch (e) {
        console.warn('[Blocker] location.href hook kurulamadı:', e.message);
    }

    // ============================================================
    // 6. LOCATION.ASSIGN / LOCATION.REPLACE HOOK
    // ============================================================
    try {
        const locProto = Object.getPrototypeOf(window.location);
        ['assign', 'replace'].forEach(method => {
            const orig = locProto[method];
            if (orig) {
                locProto[method] = function (url) {
                    if (isAuthwall(url)) {
                        const t = getTarget(url);
                        if (t) {
                            console.warn(`[Blocker] location.${method} authwall → hedef`);
                            return orig.call(this, t);
                        }
                        return;
                    }
                    return orig.call(this, url);
                };
            }
        });
        console.info('[Blocker] location.assign/replace hook kuruldu');
    } catch (e) {}

    // ============================================================
    // 7. FETCH HOOK (retry loop + authwall redirect)
    // ============================================================
    const origFetch = window.fetch;
    window.fetch = function (input, init) {
        const url = typeof input === 'string' ? input : (input && input.url);

        if (url && (
            url.includes('/public-profile/api/ingraphs/counter') ||
            url.includes('/li/track') ||
            url.includes('/apfc/collect') ||
            url.includes('/li/tscp') ||
            url.includes('/realtime/collect') ||
            url.includes('play.google.com/log')
        )) {
            return Promise.resolve(new Response('{}', {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            }));
        }

        return origFetch.apply(this, arguments).then(response => {
            if (response.redirected && isAuthwall(response.url)) {
                return new Response('{}', {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' }
                });
            }
            return response;
        });
    };

    // ============================================================
    // 8. XHR HOOK
    // ============================================================
    const OrigXHR = window.XMLHttpRequest;
    window.XMLHttpRequest = function () {
        const xhr = new OrigXHR();
        const originalOpen = xhr.open;
        xhr.open = function (method, url) {
            const urlStr = String(url || '');
            if (urlStr.includes('/public-profile/api/ingraphs/counter') ||
                urlStr.includes('/li/track') ||
                urlStr.includes('/apfc/collect') ||
                urlStr.includes('play.google.com/log')) {
                this.__blocked = true;
            }
            return originalOpen.apply(this, arguments);
        };
        const originalSend = xhr.send;
        xhr.send = function () {
            if (this.__blocked) {
                Object.defineProperty(this, 'readyState', { value: 4 });
                Object.defineProperty(this, 'status', { value: 200 });
                Object.defineProperty(this, 'responseText', { value: '{}' });
                this.dispatchEvent(new Event('load'));
                this.dispatchEvent(new Event('loadend'));
                return;
            }
            return originalSend.apply(this, arguments);
        };
        xhr.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.responseURL && isAuthwall(this.responseURL)) {
                const t = getTarget(this.responseURL);
                if (t) {
                    console.warn('[Blocker] XHR authwall → hedef');
                    window.history.replaceState(null, '', t);
                }
            }
        });
        return xhr;
    };

    // ============================================================
    // 9. SENDBEACON HOOK
    // ============================================================
    if (navigator.sendBeacon) {
        const origBeacon = navigator.sendBeacon;
        navigator.sendBeacon = function (url) {
            if (url && (
                url.includes('/public-profile/api/ingraphs/counter') ||
                url.includes('/li/track') ||
                url.includes('/apfc/collect') ||
                url.includes('play.google.com/log')
            )) return true;
            return origBeacon.apply(this, arguments);
        };
    }

    // ============================================================
    // 10. META REFRESH ENGELLE
    // ============================================================
    const metaObserver = new MutationObserver((mutations) => {
        for (const m of mutations) {
            for (const node of m.addedNodes) {
                if (node.tagName === 'META' && node.getAttribute('http-equiv') === 'refresh') {
                    const content = node.getAttribute('content') || '';
                    if (AUTHWALL.test(content)) {
                        console.warn('[Blocker] meta refresh engellendi');
                        node.remove();
                    }
                }
            }
        }
    });
    if (document.documentElement) {
        metaObserver.observe(document.documentElement, { childList: true, subtree: true });
    }

    // ============================================================
    // 11. OVERLAY + MODAL + BLUR TEMİZLEYİCİ
    // ============================================================
    function cleanOverlay() {
        // 11.1 Overlay container → normal akış
        document.querySelectorAll('.blurred-overlay').forEach(el => {
            el.style.position = 'static';
            el.style.width = '100%';
            el.style.height = 'auto';
            el.style.overflow = 'visible';
        });

        // 11.2 Blur'lu içerik
        document.querySelectorAll('.blurred-content').forEach(el => {
            el.classList.remove('blur');
            el.style.filter = 'none';
            el.style.webkitFilter = 'none';
            el.style.opacity = '1';
            el.removeAttribute('aria-hidden');
            el.removeAttribute('tabindex');
        });

        // 11.3 Blur'lu liste
        document.querySelectorAll('.blurred-list').forEach(el => {
            el.classList.remove('blur');
            el.style.filter = 'none';
            el.style.webkitFilter = 'none';
            el.style.opacity = '1';
            el.removeAttribute('aria-hidden');
        });

        // 11.4 p.blur
        document.querySelectorAll('p.blur').forEach(el => {
            el.classList.remove('blur');
            el.style.filter = 'none';
            el.removeAttribute('aria-hidden');
        });

        // 11.5 Sign-in modal
        document.querySelectorAll('.sign-in-modal').forEach(el => {
            el.style.display = 'none';
        });

        // 11.6 CTA butonu
        document.querySelectorAll('.blurred-overlay__sign-in-cta').forEach(el => {
            el.style.display = 'none';
        });

        // 11.7 Başlıklar
        document.querySelectorAll('.blurred_overlay__title, .blurred_overlay__sub_title').forEach(el => {
            el.style.display = 'none';
        });

        // 11.8 Overlay içindeki absolute container
        document.querySelectorAll('.blurred-overlay > .container-raised, .blurred-overlay > .container-lined').forEach(el => {
            el.style.display = 'none';
        });

        // 11.9 Google auth butonları
        document.querySelectorAll('.google-auth-button').forEach(el => {
            el.style.display = 'none';
        });

        // 11.10 GSI iframe'leri
        document.querySelectorAll('iframe[src*="accounts.google.com/gsi"]').forEach(el => {
            el.style.display = 'none';
        });

        // 11.11 "veya" divider
        document.querySelectorAll('.left-right-divider').forEach(el => {
            if (el.closest('.blurred-overlay')) el.style.display = 'none';
        });
    }

    // ============================================================
    // 12. FONT DÜZELTMESİ
    // ============================================================
    function fixFonts() {
        document.querySelectorAll('.blurred-content *, .blurred-list *').forEach(el => {
            // Inline blur filter'ları temizle
            if (el.style.filter && el.style.filter.includes('blur')) {
                el.style.filter = 'none';
            }
            // text-shadow ile bulanıklaştırma
            if (el.style.textShadow) {
                el.style.textShadow = 'none';
            }
            // letter-spacing bozulmuşsa düzelt
            if (el.style.letterSpacing && el.style.letterSpacing.includes('px')) {
                el.style.letterSpacing = 'normal';
            }
            // color: transparent ile gizleme
            if (el.style.color === 'transparent' || el.style.color === 'rgba(0, 0, 0, 0)') {
                el.style.color = 'inherit';
            }
            // opacity düşükse düzelt
            if (el.style.opacity && parseFloat(el.style.opacity) < 1) {
                el.style.opacity = '1';
            }
        });
    }

    // ============================================================
    // 13. LOGO URL'DEN ŞİRKET/OKUL ADI ÇIKAR
    // ============================================================
    function extractCompanyNames() {
        document.querySelectorAll('.profile-section-card__image').forEach(el => {
            if (el.dataset.nameExtracted) return;
            const bg = el.style.backgroundImage || '';
            const m = bg.match(/\/([a-z0-9_\-]+)_logo/i);
            if (!m) return;

            const key = m[1].toLowerCase();
            const name = KNOWN_LOGOS[key] || m[1].replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

            el.dataset.nameExtracted = '1';
            const card = el.closest('.profile-section-card');
            const h3 = card && card.querySelector('h3');
            if (h3 && h3.textContent.includes('*') && !h3.querySelector('.extracted-name')) {
                const note = document.createElement('span');
                note.className = 'extracted-name';
                note.textContent = ' → ' + name;
                note.style.cssText = 'color:#0a66c2;font-size:11px;font-weight:normal;margin-left:4px;';
                h3.appendChild(note);
                console.debug('[Blur Remover] Şirket çıkarıldı:', name);
            }
        });
    }

    // ============================================================
    // 14. ÇALIŞTIR + OBSERVER
    // ============================================================
    function runAll() {
        cleanOverlay();
        fixFonts();
        extractCompanyNames();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', runAll, { once: true });
    } else {
        runAll();
    }

    let scheduled = false;
    const observer = new MutationObserver(() => {
        if (!scheduled) {
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                runAll();
            });
        }
    });

    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, subtree: true });
        }, { once: true });
    }

    window.addEventListener('load', runAll, { once: true });

    // ============================================================
    // 15. PERİYODİK AUTHWALL KONTROLÜ (SPA için)
    // ============================================================
    setInterval(() => {
        if (AUTHWALL.test(location.pathname)) {
            const t = getTarget(location.href);
            if (t) {
                console.warn('[Blocker] Periyodik authwall → hedef');
                window.history.replaceState(null, '', t);
            }
        }
    }, 500);

})();