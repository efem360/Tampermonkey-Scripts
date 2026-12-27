// ==UserScript==
// @name         efem360 YouTube Kompakt İzleme Görünümü
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube izleme sayfasındaki yan sütun küçük resimlerini küçültür ve video başlıklarını daha okunaklı bir boyuta ayarlar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    // now they decided to make the titles larger as well...
    var style = document.createElement('style');
    style.innerText = `
    .ytLockupMetadataViewModelCompact.ytLockupMetadataViewModelResponsiveTypography .ytLockupMetadataViewModelTitle {
       font-size: 1.3rem !important;
       line-height: 1.4em !important;
    }
    `;
    document.head.appendChild(style);

    // I couldn't find another way to do this...
    setInterval(() => {
        const onWatchPage = document.location.href.includes("/watch")

        const thumbs = document.getElementsByClassName("ytLockupViewModelContentImage")
        for (let i = 0; i < thumbs.length; i++) {
            if (onWatchPage) {
                thumbs[i].style.width = "33%";
            } else {
                thumbs[i].style.width = undefined;
            }
        }
    }, 5000)
})();