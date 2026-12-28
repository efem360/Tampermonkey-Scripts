// ==UserScript==
// @name         efem360 YouTube Yorum Sütunu ve Temizlik Düzeni
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Yorum bölümünü video ile öneri sütunu arasına yerleştirerek eşzamanlı okuma sağlar; tanıtımları, kart ipuçlarını, topluluk gönderilerini ve öneri filtrelerini gizler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Comment-Column-and-Layout-Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js
// @match        *://www.youtube.com/*
// @match        *://*.www.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        none
// @run-at       document-start
// ==/UserScript==


(function() {var css = [
	":root {",
	"  --comment-column-width: 380px;",
	"  --right-column-width: 350px;",
	"  --column-spacing: 24px;",
	"}",
	"",
	"#columns #below {",
	"  position: static !important;",
	"}",
	"",
	"#columns .watch-active-metadata {",
	"  position: relative;",
	"}",
	"",
	"@media (min-width: 830px) {",
	"  #columns #primary {",
	"    display: block;",
	"    padding-left: 24px;",
	"  }",
	"  #columns #primary>#primary-inner,",
	"  #columns #primary #player,",
	"  #columns #primary #info,",
	"  #columns #primary #meta {",
	"    max-width: calc(100vw - var(--right-column-width) - 42px);",
	"  }",
	"  #columns #primary video {",
	"    max-width: 100% !important;",
	"  }",
	"  #columns #primary .ytp-chrome-bottom {",
	"    width: calc(100% - 12px) !important;",
	"  }",
	"  #columns #primary>div {",
	"    display: block;",
	"    position: relative;",
	"  }",
	"  #columns #primary video {",
	"    position: static;",
	"    height: auto !important;",
	"  }",
	"  #columns #primary>div>* {",
	"    width: var(--ytd-watch-flexy-player-width);",
	"  }",
	"  #columns #primary ytd-comments {",
	"    position: absolute;",
	"    top: -12px;",
	"    left: calc(100% + var(--column-spacing));",
	"    max-width: var(--comment-column-width);",
	"    width: 100%;",
	"    max-height: 100vh;",
	"    overflow-y: auto;",
	"  }",
	"  #columns #secondary {",
	"    margin-left: var(--comment-column-width);",
	"    width: var(--right-column-width);",
	"    /* 400px in the max-width above */",
	"  }",
	"}",
	"",
	"@media (min-width: 1000px) and (max-width: 1040px) {",
	"    #columns ytd-comments {",
	"        left: calc(100% + 42px) !important;",
	"    }",
	"}",
	"",
	"@media (min-width: 1000px) and (max-width: 1550px) {",
	"    #columns ytd-thumbnail {",
	"        width: 130px !important;",
	"    }",
	"}",
	"",
	"ytd-ad-slot-renderer {",
	"  position: relative;",
	"}",
	"",
	"#content ytd-ad-slot-renderer::before {    /* Hiding ad stuff*/",
	"  content: \'blocked ad space\';",
	"  color: white;",
	"  position: absolute;",
	"  right: 0px; left: 0px; top: 0px; bottom: 0px;",
	"  background-color: var(--yt-spec-base-background);",
	"  z-index: 10;",
	"    ",
	"}",
	"    ",
	"    ",
	"#chips-below,               /* recommended filters */",
	"ytd-mealbar-promo-renderer, /* popups in the down left */",
	"ytd-rich-section-renderer,  /* posts from channels in home view */",
	"#cinematics,                /* background blur behind the player */",
	"div#masthead.ytd-rich-grid-renderer,/* top promo banner */",
	"ytd-rich-section-renderer,          /* Hiding ad spots */",
	"ytd-ad-hover-text-button-renderer,  /* Hiding ad spots */",
	"ytd-action-companion-ad-renderer,   /* Hiding ad spots */",
	"ytd-promoted-sparkles-web-renderer, /* Hiding ad spot */",
	"ytd-in-feed-ad-layout-renderer,     /* Hiding ad spot in search response */",
	".ytp-cards-teaser {",
	"    display: none !important;",
	"}"
].join("\n");
if (typeof GM_addStyle != "undefined") {
	GM_addStyle(css);
} else if (typeof PRO_addStyle != "undefined") {
	PRO_addStyle(css);
} else if (typeof addStyle != "undefined") {
	addStyle(css);
} else {
	var node = document.createElement("style");
	node.type = "text/css";
	node.appendChild(document.createTextNode(css));
	var heads = document.getElementsByTagName("head");
	if (heads.length > 0) {
		heads[0].appendChild(node);
	} else {
		// no head yet, stick it whereever
		document.documentElement.appendChild(node);
	}
}
})();
