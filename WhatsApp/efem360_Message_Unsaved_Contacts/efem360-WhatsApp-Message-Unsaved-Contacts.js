// ==UserScript==
// @name         efem360 WhatsApp Kayıtsız Kişilere Mesaj Gönder
// @name:en      efem360 WhatsApp Message Unsaved Contacts
// @namespace    https://github.com/efem360
// @version      2.2.1
// @description  Elle girilen ülke kodlu numara için WhatsApp Web sohbetini açar; otomatik mesaj göndermez.
// @description:en Open a WhatsApp Web chat for a manually entered international phone number without saving a contact. Does not send messages.
// @author       Kemal Kalender
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/WhatsApp/efem360_Message_Unsaved_Contacts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://web.whatsapp.com/*
// @icon         https://web.whatsapp.com/favicon.ico
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

(() => {
    'use strict';

    const BUTTON_ID = 'efem360-unsaved-contact-button';
    const INPUT_ID = 'efem360-unsaved-contact-input';
    const WRAPPER_ID = 'efem360-unsaved-contact-wrapper';
    const STYLE_ID = 'efem360-unsaved-contact-style';

    const HEADER_SELECTOR = 'header[data-testid="chatlist-header"]';
    const FOOTER_SELECTOR = '[data-testid="navbar-footer-section"]';

    let observer = null;

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    function addStyles() {
        if ($(`#${STYLE_ID}`)) return;

        const style = document.createElement('style');
        style.id = STYLE_ID;

        style.textContent = `
            #${WRAPPER_ID} {
                position: relative !important;
                z-index: 2147483000 !important;
                width: 100% !important;
                height: 48px !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                overflow: visible !important;
                flex-shrink: 0 !important;
            }

            #${BUTTON_ID} {
                width: 40px !important;
                height: 40px !important;
                min-width: 40px !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: 0 !important;
                border: 0 !important;
                border-radius: 50% !important;
                background: transparent !important;
                color: var(--icon, currentColor) !important;
                cursor: pointer !important;
            }

            #${BUTTON_ID}:hover {
                background: var(--background-hover, rgba(128,128,128,.15)) !important;
            }

            #${INPUT_ID} {
                position: fixed !important;
                z-index: 2147483647 !important;
                display: none;
                width: 230px !important;
                height: 42px !important;
                box-sizing: border-box !important;
                padding: 0 12px !important;
                border: 1px solid var(--border-strong, #777) !important;
                border-radius: 8px !important;
                outline: none !important;
                background: var(--panel-background, #fff) !important;
                color: var(--primary, #111) !important;
                font-size: 14px !important;
                box-shadow: 0 4px 18px rgba(0,0,0,.25) !important;
            }

            #${INPUT_ID}:focus {
                border-color: #00a884 !important;
                box-shadow: 0 0 0 2px rgba(0,168,132,.18),
                            0 4px 18px rgba(0,0,0,.25) !important;
            }
        `;

        document.head.appendChild(style);
    }

    function positionInput() {
        const button = $(`#${BUTTON_ID}`);
        const input = $(`#${INPUT_ID}`);

        if (!button || !input || input.style.display === 'none') return;

        const rect = button.getBoundingClientRect();
        const inputWidth = 230;
        const inputHeight = 42;
        const gap = 8;

        let left = rect.right + gap;

        if (left + inputWidth > window.innerWidth - 8) {
            left = rect.left - inputWidth - gap;
        }

        left = Math.max(8, Math.min(left, window.innerWidth - inputWidth - 8));

        let top = rect.top + (rect.height - inputHeight) / 2;
        top = Math.max(8, Math.min(top, window.innerHeight - inputHeight - 8));

        input.style.left = `${left}px`;
        input.style.top = `${top}px`;
    }

    function closeInput() {
        const input = $(`#${INPUT_ID}`);
        if (!input) return;

        input.style.display = 'none';
        input.value = '';
    }

    function toggleInput() {
        const input = $(`#${INPUT_ID}`);
        if (!input) return;

        const isVisible = input.style.display !== 'none';

        if (isVisible) {
            closeInput();
            return;
        }

        input.style.display = 'block';
        positionInput();
        input.focus();
    }

    function openChat() {
        const input = $(`#${INPUT_ID}`);
        if (!input) return;

        const phone = input.value.replace(/\D/g, '');

        if (!phone || phone.length < 7 || phone.length > 15) {
            input.setCustomValidity('Geçerli bir telefon numarası girin. Ülke kodunu eklemeyi unutmayın.');
            input.reportValidity();
            input.focus();
            return;
        }

        input.setCustomValidity('');

        window.location.href =
            `https://web.whatsapp.com/send/?phone=${phone}&text&type=phone_number&app_absent=0`;
    }

    function createElements() {
        const wrapper = document.createElement('div');
        wrapper.id = WRAPPER_ID;

        const button = document.createElement('button');
        button.id = BUTTON_ID;
        button.type = 'button';
        button.title = 'Kayıtlı olmayan numaraya mesaj gönder';
        button.setAttribute('aria-label', 'Kayıtsız kişiye mesaj gönder');

        button.innerHTML = `
            <svg viewBox="0 0 24 24"
                 width="22"
                 height="22"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2
                         19.79 19.79 0 0 1-8.63-3.07
                         19.5 19.5 0 0 1-6-6
                         A19.79 19.79 0 0 1 2.12 4.18
                         2 2 0 0 1 4.11 2h3
                         a2 2 0 0 1 2 1.72
                         c.12.96.36 1.9.7 2.79
                         a2 2 0 0 1-.45 2.11L8.09 9.91
                         a16 16 0 0 0 6 6l1.27-1.27
                         a2 2 0 0 1 2.11-.45
                         c.89.34 1.83.58 2.79.7
                         A2 2 0 0 1 22 16.92z"/>
                <path d="M16 2v6"/>
                <path d="M13 5h6"/>
            </svg>
        `;

        button.addEventListener('click', toggleInput);
        wrapper.appendChild(button);

        const input = document.createElement('input');
        input.id = INPUT_ID;
        input.type = 'tel';
        input.style.display = 'none';
        input.autocomplete = 'off';
        input.inputMode = 'tel';
        input.placeholder = 'Ülke koduyla telefon numarası';
        input.title = 'Örnek: 905551234567';
        input.setAttribute('aria-label', 'Telefon numarası');

        input.addEventListener('keydown', event => {
            if (event.key === 'Enter' && event.isTrusted && !event.repeat) {
                event.preventDefault();
                openChat();
            }

            if (event.key === 'Escape') {
                closeInput();
            }
        });

        input.addEventListener('input', () => {
            input.setCustomValidity('');
        });

        document.body.appendChild(input);

        return wrapper;
    }

    function init() {
        const header = $(HEADER_SELECTOR);
        const footer = header?.querySelector(FOOTER_SELECTOR);

        if ($(`#${WRAPPER_ID}`)) return;

        // A rebuilt header can detach the button while the body input survives.
        $(`#${INPUT_ID}`)?.remove();
        if (!header || !footer) return;

        const mediaButton = footer.querySelector('button[aria-label="Medya"], button[aria-label="Media"]');

        if (!mediaButton) return;

        const wrapper = createElements();

        const mediaContainer = mediaButton.closest('span');

        if (mediaContainer?.parentElement) {
            mediaContainer.parentElement.before(wrapper);
        } else {
            footer.prepend(wrapper);
        }
    }

    function start() {
        addStyles();
        init();

        if (observer) observer.disconnect();

        observer = new MutationObserver(() => {
            init();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        window.addEventListener('resize', positionInput);
        window.addEventListener('scroll', positionInput, true);

        document.addEventListener('click', event => {
            const input = $(`#${INPUT_ID}`);
            const button = $(`#${BUTTON_ID}`);

            if (!input || input.style.display === 'none') return;

            if (!input.contains(event.target) && !button?.contains(event.target)) {
                closeInput();
            }
        });
    }

    start();
})();
