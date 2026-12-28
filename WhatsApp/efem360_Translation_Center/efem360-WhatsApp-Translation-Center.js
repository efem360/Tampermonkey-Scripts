// ==UserScript==
// @name         efem360 WhatsApp Çeviri Merkezi
// @namespace    efem360.whatsapp.translator
// @version      3.0.6
// @description  WhatsApp Web için gelişmiş, kişi bazlı otomatik mesaj çevirisi.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/WhatsApp/efem360_Translation_Center
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js
// @match        https://web.whatsapp.com/*
// @icon         https://web.whatsapp.com/favicon.ico
// @run-at       document-idle
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_xmlhttpRequest
// @connect      translate.googleapis.com
// @noframes
// ==/UserScript==

(() => {
    'use strict';

    const CONFIG = {
        sourceLanguage: 'tr',
        targetLanguage: 'en',
        api: 'https://translate.googleapis.com/translate_a/single',
        debug: false,
        minLength: 2,
        debounce: 800,
        requestTimeout: 15000
    };

    const LANGUAGES = [
        ['af', 'Afrikaans'], ['sq', 'Albanian'], ['am', 'Amharic'],
        ['ar', 'Arabic'], ['hy', 'Armenian'], ['az', 'Azerbaijani'],
        ['eu', 'Basque'], ['be', 'Belarusian'], ['bn', 'Bengali'],
        ['bs', 'Bosnian'], ['bg', 'Bulgarian'], ['ca', 'Catalan'],
        ['ceb', 'Cebuano'], ['ny', 'Chichewa'], ['zh-CN', 'Chinese Simplified'],
        ['zh-TW', 'Chinese Traditional'], ['co', 'Corsican'],
        ['hr', 'Croatian'], ['cs', 'Czech'], ['da', 'Danish'],
        ['nl', 'Dutch'], ['en', 'English'], ['eo', 'Esperanto'],
        ['et', 'Estonian'], ['tl', 'Filipino'], ['fi', 'Finnish'],
        ['fr', 'French'], ['fy', 'Frisian'], ['gl', 'Galician'],
        ['ka', 'Georgian'], ['de', 'German'], ['el', 'Greek'],
        ['gu', 'Gujarati'], ['ht', 'Haitian Creole'], ['ha', 'Hausa'],
        ['haw', 'Hawaiian'], ['he', 'Hebrew'], ['hi', 'Hindi'],
        ['hmn', 'Hmong'], ['hu', 'Hungarian'], ['is', 'Icelandic'],
        ['ig', 'Igbo'], ['id', 'Indonesian'], ['ga', 'Irish'],
        ['it', 'Italian'], ['ja', 'Japanese'], ['jw', 'Javanese'],
        ['kn', 'Kannada'], ['kk', 'Kazakh'], ['km', 'Khmer'],
        ['ko', 'Korean'], ['ku', 'Kurdish'], ['ky', 'Kyrgyz'],
        ['lo', 'Lao'], ['la', 'Latin'], ['lv', 'Latvian'],
        ['lt', 'Lithuanian'], ['lb', 'Luxembourgish'],
        ['mk', 'Macedonian'], ['mg', 'Malagasy'], ['ms', 'Malay'],
        ['ml', 'Malayalam'], ['mt', 'Maltese'], ['mi', 'Maori'],
        ['mr', 'Marathi'], ['mn', 'Mongolian'], ['my', 'Myanmar'],
        ['ne', 'Nepali'], ['no', 'Norwegian'], ['ps', 'Pashto'],
        ['fa', 'Persian'], ['pl', 'Polish'], ['pt', 'Portuguese'],
        ['pa', 'Punjabi'], ['ro', 'Romanian'], ['ru', 'Russian'],
        ['sm', 'Samoan'], ['gd', 'Scots Gaelic'], ['sr', 'Serbian'],
        ['st', 'Sesotho'], ['sn', 'Shona'], ['sd', 'Sindhi'],
        ['si', 'Sinhala'], ['sk', 'Slovak'], ['sl', 'Slovenian'],
        ['so', 'Somali'], ['es', 'Spanish'], ['su', 'Sundanese'],
        ['sw', 'Swahili'], ['sv', 'Swedish'], ['tg', 'Tajik'],
        ['ta', 'Tamil'], ['te', 'Telugu'], ['th', 'Thai'],
        ['tr', 'Turkish'], ['uk', 'Ukrainian'], ['ur', 'Urdu'],
        ['uz', 'Uzbek'], ['vi', 'Vietnamese'], ['cy', 'Welsh'],
        ['xh', 'Xhosa'], ['yi', 'Yiddish'], ['yo', 'Yoruba'],
        ['zu', 'Zulu']
    ];

    const IDS = {
        style: 'efem360-translator-style',
        root: 'efem360-translator-root',
        button: 'efem360-translator-button',
        menu: 'efem360-translator-menu',
        composer: 'efem360-translator-composer',
        text: 'efem360-translator-text',
        result: 'efem360-translator-result'
    };

    const state = {
        chat: '',
        source: CONFIG.sourceLanguage,
        target: CONFIG.targetLanguage,
        enabled: true,
        translatedText: '',
        originalText: '',
        requestId: 0,
        incomingCache: new Map(),
        incomingPending: new WeakSet(),
        debounceTimer: null,
        menuOpen: false,
        globalEventsBound: false,
        sending: false
    };

    const log = (...args) => {
        if (CONFIG.debug) console.info('[efem360 Translator]', ...args);
    };

    const escapeHTML = value =>
        String(value).replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);

    function getConversationHeader() {
        return document.querySelector(
            'header[data-testid="conversation-header"]'
        ) || document.querySelector('#main header');
    }

    function getChatName() {
        const header = getConversationHeader();
        if (!header) return '';

        const info = header.querySelector(
            '[data-testid="conversation-info-header"]'
        );

        if (info) {
            const text = info.innerText?.split('\n')[0]?.trim();
            if (text) return text;
        }

        const titleElements = [
            ...header.querySelectorAll('span[dir="auto"][title]'),
            ...header.querySelectorAll('span[dir="auto"]')
        ];

        for (const element of titleElements) {
            const value = (
                element.getAttribute('title') ||
                element.innerText ||
                ''
            ).trim();

            if (
                value.length > 1 &&
                !['menu', 'video call', 'voice call'].includes(value.toLowerCase())
            ) {
                return value;
            }
        }

        return '';
    }

    function storageKey() {
        return 'efem360_translator_' + state.chat;
    }

    function loadSettings() {
        if (!state.chat) return;

        try {
            const settings = GM_getValue(storageKey(), null);

            state.source = settings?.source || CONFIG.sourceLanguage;
            state.target = settings?.target || CONFIG.targetLanguage;
            state.enabled = settings?.enabled !== false;
        } catch (error) {
            log('Settings read error:', error);
        }

        updateInterface();
    }

    function saveSettings() {
        if (!state.chat) return;

        try {
            GM_setValue(storageKey(), {
                source: state.source,
                target: state.target,
                enabled: state.enabled
            });
        } catch (error) {
            log('Settings save error:', error);
        }
    }

    function translate(source, target, text) {
        return new Promise((resolve, reject) => {
            const query = String(text || '').trim();

            if (!query) {
                reject(new Error('Çevrilecek metin boş.'));
                return;
            }

            const url =
                CONFIG.api +
                '?client=gtx' +
                '&sl=' + encodeURIComponent(source) +
                '&tl=' + encodeURIComponent(target) +
                '&dt=t&q=' + encodeURIComponent(query);

            GM_xmlhttpRequest({
                method: 'GET',
                url,
                timeout: CONFIG.requestTimeout,

                onload(response) {
                    try {
                        if (response.status < 200 || response.status >= 300) {
                            reject(new Error('Çeviri servisi HTTP ' + response.status));
                            return;
                        }

                        const data = JSON.parse(response.responseText);
                        const result = (data[0] || [])
                            .map(item => item?.[0] || '')
                            .join('');

                        if (!result) {
                            reject(new Error('Çeviri sonucu alınamadı.'));
                            return;
                        }

                        resolve(result);
                    } catch (error) {
                        reject(error);
                    }
                },

                onerror() {
                    reject(new Error('Çeviri servisine bağlanılamadı.'));
                },

                ontimeout() {
                    reject(new Error('Çeviri isteği zaman aşımına uğradı.'));
                }
            });
        });
    }

    function languageOptions(selected) {
        return LANGUAGES.map(([id, name]) =>
            `<option value="${id}" ${id === selected ? 'selected' : ''}>${escapeHTML(name)}</option>`
        ).join('');
    }

    function addStyles() {
        if (document.getElementById(IDS.style)) return;

        const style = document.createElement('style');
        style.id = IDS.style;

        style.textContent = `
            #${IDS.root} {
                position: relative;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex: 0 0 auto;
                margin: 0 4px;
                z-index: 100;
                font-family: inherit;
            }

            #${IDS.button} {
                width: 40px;
                height: 40px;
                min-width: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 0;
                border: 0;
                border-radius: 50%;
                background: transparent;
                color: var(--icon, var(--primary));
                cursor: pointer;
                transition: background .15s ease;
            }

            #${IDS.button}:hover,
            #${IDS.button}[aria-expanded="true"] {
                background: var(--background-hover, rgba(128,128,128,.15));
            }

            #${IDS.button} svg {
                width: 22px;
                height: 22px;
                pointer-events: none;
            }

            #${IDS.menu} {
                position: fixed;
                top: 0;
                left: 0;
                width: 290px;
                max-width: calc(100vw - 24px);
                max-height: calc(100vh - 24px);
                overflow-y: auto;
                padding: 16px;
                display: none;
                flex-direction: column;
                gap: 13px;
                color: var(--primary, #111);
                background: var(--panel-background, var(--background-default, #fff));
                border: 1px solid var(--border-list, rgba(128,128,128,.2));
                border-radius: 12px;
                box-shadow: 0 8px 32px rgba(0,0,0,.30);
                z-index: 2147483647;
                box-sizing: border-box;
                font-family: Arial, sans-serif;
                isolation: isolate;
            }

            #${IDS.menu}.open {
                display: flex;
            }

            #${IDS.menu} .ef-title {
                font-size: 15px;
                font-weight: 600;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            #${IDS.menu} .ef-label {
                display: block;
                font-size: 12px;
                color: var(--secondary, #667781);
                margin-bottom: 6px;
            }

            #${IDS.menu} select {
                width: 100%;
                height: 38px;
                padding: 0 10px;
                border: 1px solid var(--border-strong, #ccc);
                border-radius: 8px;
                color: var(--primary, #111);
                background: var(--surface-default, var(--panel-background, #fff));
                outline: none;
                font: inherit;
                cursor: pointer;
            }

            #${IDS.menu} select:focus {
                border-color: #00a884;
            }

            #${IDS.menu} .ef-toggle {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 13px;
            }

            #${IDS.menu} .ef-toggle input {
                accent-color: #00a884;
                width: 17px;
                height: 17px;
                cursor: pointer;
            }

            #${IDS.menu} .ef-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding-top: 10px;
                border-top: 1px solid var(--border-list, rgba(128,128,128,.15));
                font-size: 11px;
                color: var(--secondary, #667781);
            }

            #${IDS.menu} .ef-help {
                color: #00a884;
                text-decoration: none;
                cursor: pointer;
            }

            #${IDS.composer} {
                width: 100%;
                box-sizing: border-box;
                padding: 10px 14px;
                margin: 0;
                background: var(--panel-background, var(--background-default, #fff));
                border-top: 1px solid var(--border-list, rgba(128,128,128,.12));
                color: var(--primary, #111);
                font-family: inherit;
            }

            #${IDS.composer} .ef-input-wrap {
                display: flex;
                align-items: center;
                gap: 10px;
                min-height: 42px;
                padding: 4px 12px;
                border-radius: 10px;
                background: var(--surface-default, var(--background-default, #f0f2f5));
                border: 1px solid transparent;
            }

            #${IDS.composer} .ef-input-wrap:focus-within {
                border-color: #00a884;
            }

            #${IDS.text} {
                flex: 1;
                min-width: 0;
                height: 32px;
                border: 0;
                outline: 0;
                resize: none;
                background: transparent;
                color: var(--primary, #111);
                font: inherit;
                font-size: 14px;
                padding: 7px 0;
                box-sizing: border-box;
            }

            #${IDS.text}::placeholder {
                color: var(--secondary, #667781);
            }

            #${IDS.result} {
                display: none;
                margin: 8px 3px 0;
                padding: 9px 11px;
                border-radius: 8px;
                background: var(--background-default, rgba(0,168,132,.07));
                font-size: 13px;
                line-height: 1.5;
                overflow-wrap: anywhere;
            }

            #${IDS.result}.visible {
                display: block;
            }

            #${IDS.result} .ef-result-label {
                display: inline-flex;
                align-items: center;
                color: #00a884;
                font-size: 10px;
                font-weight: 600;
                margin-right: 6px;
                text-transform: uppercase;
            }

            #${IDS.result} .ef-copy-button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 22px;
                height: 22px;
                padding: 0;
                margin: 0 0 0 2px;
                border: 0;
                border-radius: 5px;
                background: transparent;
                color: #00a884;
                cursor: pointer;
                vertical-align: middle;
            }

            #${IDS.result} .ef-copy-button:hover {
                background: rgba(0,168,132,.13);
            }

            #${IDS.result} .ef-copy-button svg {
                width: 15px;
                height: 15px;
                pointer-events: none;
            }

            #${IDS.result} .ef-result-text {
                display: block;
                margin-top: 5px;
            }

            .ef360-incoming-translation {
                display: block;
                margin-top: 6px;
                padding: 5px 8px;
                border-left: 2px solid #00a884;
                border-radius: 3px;
                background: rgba(0,168,132,.07);
                color: var(--primary, inherit);
                font-size: 12px;
                line-height: 1.45;
                overflow-wrap: anywhere;
                cursor: text;
                user-select: text;
            }

            .ef360-incoming-translation .ef360-label {
                display: block;
                color: #00a884;
                font-size: 10px;
                font-weight: 600;
                margin-bottom: 2px;
            }
        `;

        document.head.appendChild(style);
    }

    function placeTranslatorButton(root, header) {
        const menuButton = header.querySelector(
            'button[aria-label="Menü"]'
        );

        if (!menuButton) return false;

        const menuSlot =
            menuButton.closest('div.x150mmf0') ||
            menuButton.closest('span')?.parentElement?.parentElement;

        if (!menuSlot || !menuSlot.parentElement) return false;

        const rightControls = menuSlot.parentElement;

        if (
            root.parentElement !== rightControls ||
            root.nextElementSibling !== menuSlot
        ) {
            rightControls.insertBefore(root, menuSlot);
        }

        return true;
    }

    function positionMenu() {
        const menu = document.getElementById(IDS.menu);
        const button = document.getElementById(IDS.button);

        if (!menu || !button || !state.menuOpen) return;

        const rect = button.getBoundingClientRect();
        const margin = 12;
        const gap = 8;
        const menuWidth = Math.min(290, window.innerWidth - margin * 2);

        menu.style.visibility = 'hidden';
        menu.style.width = menuWidth + 'px';

        const menuHeight = menu.offsetHeight;

        let left = rect.right - menuWidth;
        left = Math.max(
            margin,
            Math.min(left, window.innerWidth - menuWidth - margin)
        );

        let top = rect.bottom + gap;

        if (top + menuHeight > window.innerHeight - margin) {
            top = rect.top - menuHeight - gap;
        }

        top = Math.max(
            margin,
            Math.min(top, window.innerHeight - menuHeight - margin)
        );

        menu.style.left = left + 'px';
        menu.style.top = top + 'px';
        menu.style.visibility = 'visible';
    }

    function bindGlobalEvents() {
        if (state.globalEventsBound) return;
        state.globalEventsBound = true;

        document.addEventListener('pointerdown', event => {
            if (!state.menuOpen) return;

            const root = document.getElementById(IDS.root);
            const menu = document.getElementById(IDS.menu);
            const path = event.composedPath?.() || [];

            if (
                (root && (path.includes(root) || root.contains(event.target))) ||
                (menu && (path.includes(menu) || menu.contains(event.target)))
            ) {
                return;
            }

            closeMenu();
        }, true);

        window.addEventListener('resize', () => {
            if (state.menuOpen) positionMenu();
        });

        window.addEventListener('scroll', () => {
            if (state.menuOpen) positionMenu();
        }, true);

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && state.menuOpen) {
                closeMenu();
            }
        });
    }

    function createInterface() {
        const header = getConversationHeader();
        if (!header) return;

        let root = document.getElementById(IDS.root);

        if (root && (!root.isConnected || !header.contains(root))) {
            root.remove();
            root = null;
        }

        if (!root) {
            closeMenu();
            document.getElementById(IDS.menu)?.remove();
            root = document.createElement('div');
            root.id = IDS.root;

            root.innerHTML = `
                <button id="${IDS.button}"
                        type="button"
                        title="Çeviri ayarları"
                        aria-label="Çeviri ayarları"
                        aria-expanded="false">
                    <svg viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="1.8"
                         stroke-linecap="round" stroke-linejoin="round">
                        <path d="M4 5h12M10 3v2c0 5-3 9-7 11"/>
                        <path d="M6 10c1.5 2.5 3.5 4.5 6 6"/>
                        <path d="M14 19l3-8 3 8"/>
                        <path d="M15 17h4"/>
                    </svg>
                </button>

                <div id="${IDS.menu}">
                    <div class="ef-title">
                        <span>Çeviri ayarları</span>
                        <span style="color:#00a884;font-size:11px">efem360</span>
                    </div>

                    <div>
                        <label class="ef-label" for="ef360-source">Kaynak dil</label>
                        <select id="ef360-source">
                            ${languageOptions(state.source)}
                        </select>
                    </div>

                    <div>
                        <label class="ef-label" for="ef360-target">Hedef dil</label>
                        <select id="ef360-target">
                            <option value="off">OFF - Çeviriyi kapat</option>
                            ${languageOptions(state.target)}
                        </select>
                    </div>

                    <div class="ef-toggle">
                        <span>Otomatik çeviri</span>
                        <input id="ef360-enabled" type="checkbox" checked>
                    </div>

                    <div class="ef-footer">
                        <span>Kişiye özel ayarlar</span>
                        <a class="ef-help"
                           href="https://github.com/efem360/"
                           target="_blank" rel="noopener">Yardım</a>
                    </div>
                </div>
            `;

            const button = root.querySelector('#' + IDS.button);

            button.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                toggleMenu();
            });

            root.querySelector('#ef360-source').addEventListener('change', event => {
                state.source = event.target.value;
                saveSettings();
            });

            root.querySelector('#ef360-target').addEventListener('change', event => {
                state.enabled = event.target.value !== 'off';

                if (state.enabled) {
                    state.target = event.target.value;
                }

                saveSettings();
                updateInterface();
            });

            root.querySelector('#ef360-enabled').addEventListener('change', event => {
                state.enabled = event.target.checked;
                saveSettings();
                updateInterface();
            });

            const menu = root.querySelector('#' + IDS.menu);
            document.body.appendChild(menu);

            menu.addEventListener('pointerdown', event => {
                event.stopPropagation();
            });

            menu.addEventListener('click', event => {
                event.stopPropagation();
            });

            bindGlobalEvents();
        }

        const menu = document.getElementById(IDS.menu);

        if (menu && menu.parentElement !== document.body) {
            document.body.appendChild(menu);
        }

        if (!placeTranslatorButton(root, header) && !header.contains(root)) {
            header.appendChild(root);
        }
        updateInterface();
    }

    function toggleMenu() {
        const menu = document.getElementById(IDS.menu);
        const button = document.getElementById(IDS.button);

        if (!menu || !button) return;

        if (state.menuOpen) {
            closeMenu();
            return;
        }

        state.menuOpen = true;
        menu.classList.add('open');
        button.setAttribute('aria-expanded', 'true');

        positionMenu();
    }

    function closeMenu() {
        state.menuOpen = false;

        const menu = document.getElementById(IDS.menu);
        const button = document.getElementById(IDS.button);

        menu?.classList.remove('open');
        button?.setAttribute('aria-expanded', 'false');

        if (menu) {
            menu.style.visibility = '';
        }
    }

    function updateInterface() {
        const source = document.getElementById('ef360-source');
        const target = document.getElementById('ef360-target');
        const enabled = document.getElementById('ef360-enabled');

        if (source && source.value !== state.source) source.value = state.source;

        const targetValue = state.enabled ? state.target : 'off';
        if (target && target.value !== targetValue) {
            target.value = targetValue;
        }

        if (enabled) enabled.checked = state.enabled;

        const composer = document.getElementById(IDS.composer);

        if (composer) {
            composer.style.display = state.enabled ? '' : 'none';
        }
    }

    function createComposer() {
        const footer = document.querySelector('#main footer');
        if (!footer) return;

        let panel = document.getElementById(IDS.composer);

        if (panel && (!panel.isConnected || panel.parentElement !== footer)) {
            panel.remove();
            panel = null;
        }

        if (panel) return;

        panel = document.createElement('div');
        panel.id = IDS.composer;

        panel.innerHTML = `
            <div class="ef-input-wrap">
                <textarea id="${IDS.text}"
                          rows="1"
                          placeholder="Mesajınızı yazın ve çevrilmesini bekleyin..."
                          autocomplete="off"></textarea>
            </div>
            <div id="${IDS.result}">
                <span class="ef-result-label">ÇEVİRİ</span>
                <button type="button"
                        class="ef-copy-button"
                        title="Çeviriyi WhatsApp mesaj alanına aktar"
                        aria-label="Çeviriyi mesaj alanına aktar">
                    <svg viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="2"
                         stroke-linecap="round"
                         stroke-linejoin="round">
                        <rect x="8" y="8" width="13" height="13" rx="2"/>
                        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>
                    </svg>
                </button>
                <span class="ef-result-text"></span>
            </div>
        `;

        footer.appendChild(panel);

        const input = panel.querySelector('#' + IDS.text);
        const copyButton = panel.querySelector('.ef-copy-button');

        copyButton.addEventListener('click', () => {
            if (!state.translatedText) return;

            try {
                const composer = insertTextIntoWhatsApp(state.translatedText);
                composer.focus();
            } catch (error) {
                showStatus(error.message);
            }
        });

        input.addEventListener('input', () => {
            clearTimeout(state.debounceTimer);

            const text = input.value.trim();
            const result = panel.querySelector('#' + IDS.result);

            state.originalText = text;
            state.translatedText = '';
            state.requestId++;

            result.classList.remove('visible');

            if (!state.enabled || text.length < CONFIG.minLength) return;

            result.querySelector('.ef-result-text').textContent = 'Çevriliyor...';
            result.classList.add('visible');

            const currentId = state.requestId;

            state.debounceTimer = setTimeout(async () => {
                try {
                    const translated = await translate(
                        state.source,
                        state.target,
                        text
                    );

                    if (
                        currentId !== state.requestId ||
                        input.value.trim() !== text
                    ) return;

                    state.translatedText = translated;

                    result.querySelector('.ef-result-text').textContent = translated;

                } catch (error) {
                    if (currentId !== state.requestId) return;

                    result.querySelector('.ef-result-text').textContent =
                        'Çeviri başarısız: ' + error.message;
                }
            }, CONFIG.debounce);
        });

        input.addEventListener('keydown', async event => {
            if (event.key !== 'Enter' || event.shiftKey) return;

            event.preventDefault();

            if (event.repeat || state.sending) return;

            if (!state.enabled) {
                sendOriginalMessage(input.value.trim());
                return;
            }

            await sendTranslatedMessage();
        });

        updateInterface();
    }

    function getWhatsAppComposer() {
        const footer = document.querySelector('#main footer');
        if (!footer) return null;

        return footer.querySelector(
            '[contenteditable="true"][data-tab]'
        ) || footer.querySelector(
            '[contenteditable="true"][role="textbox"]'
        );
    }

    function insertTextIntoWhatsApp(text) {
        const composer = getWhatsAppComposer();

        if (!composer) {
            throw new Error('WhatsApp mesaj yazma alanı bulunamadı.');
        }

        composer.focus();

        const selection = window.getSelection();
        const range = document.createRange();

        range.selectNodeContents(composer);
        selection.removeAllRanges();
        selection.addRange(range);

        const inserted = document.execCommand('insertText', false, text);

        if (!inserted) {
            throw new Error('Çevrilen metin WhatsApp mesaj alanına aktarılamadı.');
        }

        return composer;
    }

    async function clickSendButton() {
        const timeout = 3000;
        const interval = 50;
        const start = Date.now();

        while (Date.now() - start < timeout) {
            const button = [...document.querySelectorAll('button')].find(btn =>
                btn.getAttribute('aria-label') === 'Gönder' &&
                btn.getAttribute('aria-disabled') !== 'true' &&
                !btn.disabled
            );

            if (button) {
                button.click();
                return;
            }

            await new Promise(resolve => setTimeout(resolve, interval));
        }

        throw new Error('WhatsApp gönder butonu 3 saniye içinde bulunamadı.');
    }

    function sendOriginalMessage(text) {
        if (!text || state.sending) return;

        state.sending = true;

        try {
            insertTextIntoWhatsApp(text);
            clickSendButton();
            clearCustomInput();
        } catch (error) {
            showStatus(error.message);
        } finally {
            state.sending = false;
        }
    }

    async function sendTranslatedMessage() {
        const input = document.getElementById(IDS.text);
        if (!input || state.sending) return;

        const original = input.value.trim();
        if (!original) return;

        state.sending = true;

        const result = document.getElementById(IDS.result);
        const resultText = result?.querySelector('.ef-result-text');

        clearTimeout(state.debounceTimer);
        state.debounceTimer = null;

        const requestId = ++state.requestId;

        if (resultText) {
            result.classList.add('visible');
            resultText.textContent = 'Çeviri tamamlanıyor...';
        }

        try {
            let translated = state.translatedText;

            if (
                !translated ||
                state.originalText !== original
            ) {
                translated = await translate(
                    state.source,
                    state.target,
                    original
                );
            }

            if (
                input.value.trim() !== original ||
                requestId !== state.requestId
            ) {
                return;
            }

            if (!translated || !translated.trim()) {
                throw new Error('Çeviri sonucu boş.');
            }

            state.translatedText = translated;

            insertTextIntoWhatsApp(translated);
            await clickSendButton();

            clearCustomInput();

        } catch (error) {
            showStatus(error.message);
        } finally {
            state.sending = false;
        }
    }

    function clearCustomInput() {
        const input = document.getElementById(IDS.text);
        const result = document.getElementById(IDS.result);

        if (input) input.value = '';

        if (result) {
            result.classList.remove('visible');
            result.querySelector('.ef-result-text').textContent = '';
        }

        state.originalText = '';
        state.translatedText = '';
        state.requestId++;

        clearTimeout(state.debounceTimer);
        state.debounceTimer = null;
    }

    function showStatus(message) {
        const result = document.getElementById(IDS.result);

        if (!result) {
            alert(message);
            return;
        }

        result.querySelector('.ef-result-text').textContent = message;
        result.classList.add('visible');
    }

    function getOriginalMessageText(element) {
        const clone = element.cloneNode(true);

        clone.querySelectorAll('.ef360-incoming-translation').forEach(node => {
            node.remove();
        });

        return clone.innerText?.trim() || '';
    }

    async function translateIncomingMessage(element) {
        if (!element || !element.isConnected) return;

        if (element.querySelector('.ef360-incoming-translation')) return;

        if (state.incomingPending.has(element)) return;

        const original = getOriginalMessageText(element);

        if (!original || original.length < CONFIG.minLength) return;

        const sourceLanguage = state.source;
        const cacheKey = sourceLanguage + '|' + original;
        const cached = state.incomingCache.get(cacheKey);

        const translation = document.createElement('span');
        translation.className = 'ef360-incoming-translation';
        translation.innerHTML =
            '<span class="ef360-label">ÇEVİRİ</span><span class="ef360-translated-text">Çevriliyor...</span>';

        element.appendChild(translation);

        if (cached) {
            translation.querySelector('.ef360-label').textContent =
                'ÇEVİRİ · ' +
                (LANGUAGES.find(item => item[0] === sourceLanguage)?.[1] || sourceLanguage);

            translation.querySelector('.ef360-translated-text').textContent = cached;
            return;
        }

        state.incomingPending.add(element);

        try {
            const translated = await translate(
                'auto',
                sourceLanguage,
                original
            );

            state.incomingCache.set(cacheKey, translated);

            if (!translation.isConnected) return;

            translation.querySelector('.ef360-label').textContent =
                'ÇEVİRİ · ' +
                (LANGUAGES.find(item => item[0] === sourceLanguage)?.[1] || sourceLanguage);

            translation.querySelector('.ef360-translated-text').textContent =
                translated;

        } catch (error) {
            if (translation.isConnected) {
                translation.querySelector('.ef360-translated-text').textContent =
                    'Çeviri başarısız: ' + error.message;
            }
        } finally {
            state.incomingPending.delete(element);
        }
    }

    function bindIncomingTranslation() {
        const main = document.querySelector('#main');
        if (!main || main.dataset.ef360TranslatorBound) return;

        main.dataset.ef360TranslatorBound = 'true';

        main.addEventListener('click', event => {
            if (!state.enabled) return;

            const clickedTranslation = event.target.closest(
                '.ef360-incoming-translation'
            );

            if (clickedTranslation) return;

            const target = event.target.closest('span.copyable-text');

            if (!target || target.closest('.ef360-incoming-translation')) return;

            translateIncomingMessage(target);
        });
    }

    function watchChat() {
        const currentChat = getChatName();

        if (!currentChat || currentChat === state.chat) return;

        state.chat = currentChat;
        state.incomingCache.clear();

        clearCustomInput();
        loadSettings();

        log('Chat changed:', state.chat);
    }

    function initialize() {
        addStyles();
        createInterface();
        createComposer();
        bindIncomingTranslation();
        watchChat();
    }

    let initializationTimer = null;

    const observer = new MutationObserver(() => {
        clearTimeout(initializationTimer);

        initializationTimer = setTimeout(() => {
            initialize();
        }, 150);
    });

    function start() {
        initialize();

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        setInterval(watchChat, 1000);

        log('Translator initialized.');
    }

    if (document.body) {
        start();
    } else {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    }

})();
