// ==UserScript==
// @name         efem360 YouTube Otomatik Oynatmayı Kapat
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube'da oynatma listeleri, kanal tanıtım videoları, ana sayfa önizlemeleri ve Shorts videolarında otomatik oynatmayı devre dışı bırakır.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @license      GPL 3.0
// @grant        none
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js
// @run-at       document-idle
// ==/UserScript==

"use strict";

const querySelectorAsync = (function () {
	const callbacks = new Set();
	const observer = new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			for (const node of mutation.addedNodes) {
				if (node.nodeType !== Node.ELEMENT_NODE)
					continue;
				for (const {selector, callback, self} of callbacks) {
					if (!node.matches(selector))
						continue;
					callback(node);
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

const manager = await querySelectorAsync("yt-playlist-manager");
let state = false;
function setState(newState) {
	state = newState;
	manager.set("canAutoAdvance_", state);
	inner.setAttribute("aria-checked", state.toString());
}
button.addEventListener("click", () => setState(!state));

document.addEventListener("yt-page-data-updated", (ev) => {
	// For miniplayer, the URL doesn't reflect it's a playlist.
	setState(state);
	if (ev.detail.pageType === "watch" && location.search.match(/\?(?:.*&)?list=.*/)) {
		document.querySelector("#playlist-actions #end-actions #flexible-item-buttons")
			.replaceChildren(button);
	} else if (ev.detail.pageType === "channel") {
		document.querySelector("ytd-channel-video-player-renderer")
			?.player
			.addEventListener("play", function callback(ev) {
				ev.currentTarget.pause();
				ev.currentTarget.removeEventListener("play", callback, true);
			}, true);
	}
});

document.addEventListener("yt-popup-opened", (ev) => {
	if (ev.target.is !== "ytd-sponsorships-offer-renderer")
		return;
	ev.target.playerElement.pause();
});

// Prevent home page videos from autoplaying.
const preview = await querySelectorAsync("#video-preview");
preview.remove();

// The shorts player is lazily created until watching a shorts.
const shorts = await querySelectorAsync("#shorts-player video");
const shortsObserver = new MutationObserver((mutations) => {
	for (const mutation of mutations) {
		if (mutation.removedNodes.length)
			continue;
		mutation.target.loop = false;
	}
});
shortsObserver.observe(shorts, {attributes: true});
