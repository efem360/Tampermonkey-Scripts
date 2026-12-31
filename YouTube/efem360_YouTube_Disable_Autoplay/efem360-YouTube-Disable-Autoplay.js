// ==UserScript==
// @name         efem360 YouTube Otomatik Oynatmayı Kapat
// @name:en      efem360 YouTube Disable Autoplay
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  YouTube'da oynatma listeleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts videolarında otomatik oynatmayı devre dışı bırakır.
// @description:en Controls playlist auto-advance, channel trailers, home previews and Shorts looping where supported.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Disable_Autoplay
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @license      GPL-3.0-only
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(async function () {
"use strict";

const querySelectorAsync = (function () {
	const callbacks = new Set();
	const observer = new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			for (const node of mutation.addedNodes) {
				if (node.nodeType !== Node.ELEMENT_NODE)
					continue;
				for (const {selector, callback, self} of callbacks) {
					const found = node.matches(selector) ? node : node.querySelector(selector);
					if (!found) continue;
					callback(found);
					callbacks.delete(self);
				}
				if (!callbacks.size) {
					observer.disconnect();
					return;
				}
			}
		}
	});

	return function (selector) {
		return new Promise((resolve) => {
			const elm = document.querySelector(selector);
			if (elm) {
				resolve(elm);
				return;
			}
			if (!callbacks.size)
				observer.observe(document, {childList: true, subtree: true});
			callbacks.add({
				selector,
				callback: resolve,
				get self() { return this; },
			});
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

let manager = null;
querySelectorAsync("yt-playlist-manager").then(elm => { manager = elm; setState(state); });
let state = false;
function setState(newState) {
	state = newState;
	manager?.set?.("canAutoAdvance_", state);
	inner.setAttribute("aria-checked", state.toString());
}
button.addEventListener("click", () => setState(!state));

document.addEventListener("yt-page-data-updated", (ev) => {
	// For miniplayer, the URL doesn't reflect it's a playlist.
	setState(state);
	if (ev.detail.pageType === "watch" && location.search.match(/\?(?:.*&)?list=.*/)) {
		const controls = document.querySelector("#playlist-actions #end-actions #flexible-item-buttons");
		if (controls && button.parentElement !== controls) controls.appendChild(button);
	} else if (ev.detail.pageType === "channel") {
		document.querySelector("ytd-channel-video-player-renderer")
			?.player
			?.addEventListener("play", function callback(ev) {
				ev.currentTarget.pause();
				ev.currentTarget.removeEventListener("play", callback, true);
			}, true);
	}
});

document.addEventListener("yt-popup-opened", (ev) => {
	if (ev.target.is !== "ytd-sponsorships-offer-renderer")
		return;
	ev.target.playerElement?.pause();
});

// Prevent home page videos from autoplaying.
querySelectorAsync("#video-preview").then(preview => preview.remove());

// The shorts player is lazily created until watching a shorts.
querySelectorAsync("#shorts-player video").then(shorts => {
shorts.loop = false;
const shortsObserver = new MutationObserver((mutations) => {
	for (const mutation of mutations) {
		if (mutation.removedNodes.length)
			continue;
		if (mutation.target.loop) mutation.target.loop = false;
	}
});
shortsObserver.observe(shorts, {attributes: true});
});

})();
