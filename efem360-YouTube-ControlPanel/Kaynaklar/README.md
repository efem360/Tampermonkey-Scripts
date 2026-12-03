# Sources — efem360 YouTube Control Panel

This directory contains the Master Hub source snapshot and standalone YouTube userscripts used by the **efem360 YouTube Control Panel** project. Each JavaScript file has its own userscript metadata header.

## File inventory

The directory contains **19 JavaScript files**: one Master Hub source file and 18 feature scripts.

| File | Version | Description |
|---|---:|---|
| [efem360 Master-Hub.js](./efem360%20Master-Hub.js) | 2.2.0 | Source snapshot of the Master Hub control panel and its seven built-in modules. |
| [efem360 YouTube Abone Kanal Vurgulayıcı.js](./efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js) | 1.0.0 | Identifies subscribed channels by channel ID, handle and channel name, then highlights their links. |
| [efem360 YouTube Abonelik Filtresi.js](./efem360%20YouTube%20Abonelik%20Filtresi.js) | 1.0.0 | Limits the home page, watch recommendations and Explore feed to subscribed channels. |
| [efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle.js](./efem360%20YouTube%20Canl%C4%B1%20Sohbeti%20Varsay%C4%B1lan%20Olarak%20Gizle.js) | 1.0.0 | Collapses live chat by default and preserves the state during navigation. |
| [efem360 YouTube Hız Kontrol Paneli.js](./efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js) | 1.0.0 | Adds playback speed controls in 0.5x steps up to 5.0x. |
| [efem360 YouTube Katıla Özel Videoları Gizle.js](./efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js) | 1.0.0 | Hides video cards marked as members-only. |
| [efem360 YouTube Kompakt İzleme Görünümü.js](./efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js) | 1.0.0 | Reduces watch-page side-column thumbnails and adjusts title layout. |
| [efem360 YouTube Music Kontrol Merkezi.js](./efem360%20YouTube%20Music%20Kontrol%20Merkezi.js) | 1.0.0 | Provides a floating panel, themes, autoplay-pause prevention, ad skipping, equalizer, single-track repeat and cache features for YouTube Music. |
| [efem360 YouTube Otomatik Oynatmayı Kapat.js](./efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js) | 1.0.0 | Disables autoplay for playlists, channel trailers, home-page previews and Shorts. |
| [efem360 YouTube Otomatik Özetleyici.js](./efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js) | 1.0.0 | Opens the Ask panel on watch pages and submits a summary prompt in the selected language. |
| [efem360 YouTube Premium Logo.js](./efem360%20YouTube%20Premium%20Logo.js) | 1.0.0 | Applies a Premium-style appearance to the YouTube logo; it does not grant Premium features or a subscription. |
| [efem360 YouTube Yapay Zeka İçerik Filtresi.js](./efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js) | 1.0.0 | Hides, dims or filters videos and Shorts based on the Made with AI label. |
| [efem360 YouTube Yorumcu İsimlerini Göster.js](./efem360%20YouTube%20Yorumcu%20%C4%B0simlerini%20G%C3%B6ster.js) | 1.0.0 | Attempts to show channel names instead of @handles on supported YouTube surfaces. |
| [efem360 YouTube Akıllı Otomatik Beğeni.js](./efem360%20YouTube%20Ak%C4%B1ll%C4%B1%20Otomatik%20Be%C4%9Feni.js) | 1.0.0 | Likes videos at a configured watch percentage; marks the target percentage and provides statistics/settings. |
| [efem360 YouTube Gökkuşağı Teması ve Animasyonlar.js](./efem360%20YouTube%20G%C3%B6kku%C5%9Fa%C4%9F%C4%B1%20Temas%C4%B1%20ve%20Animasyonlar.js) | 1.0.0 | Applies color transitions and animated effects to the player bar, buttons, icons, like areas and thumbnails. Integrated in Master Hub 2.3.3 with focus-outline and reduced-motion adjustments. |
| [efem360 YouTube Kullanıcı Engelleyici.js](./efem360%20YouTube%20Kullan%C4%B1c%C4%B1%20Engelleyici.js) | 1.0.0 | Hides videos and comments from blacklisted channels; provides a whitelist, Shorts hiding and pause/filter options. Loads an external GM4 polyfill. |
| [efem360 YouTube Sekmeli Görünüm.js](./efem360%20YouTube%20Sekmeli%20G%C3%B6r%C3%BCn%C3%BCm.js) | 1.0.0 | **Source mismatch:** its JavaScript body is byte-for-byte identical to the Age Restriction Bypass script. The tabbed-view feature has not been verified. |
| [efem360 YouTube Yaş Sınırı Atlama.js](./efem360%20YouTube%20Ya%C5%9F%20S%C4%B1n%C4%B1r%C4%B1%20Atlama.js) | 1.0.0 | Attempts to bypass age/content restrictions on YouTube, mobile YouTube, YouTube Music and embedded players. Uses alternate proxy endpoints; review privacy and trust implications. |
| [efem360 YouTube Yorum Sütunu ve Temizlik Düzeni.js](./efem360%20YouTube%20Yorum%20S%C3%BCtunu%20ve%20Temizlik%20D%C3%BCzeni.js) | 1.0.0 | Moves comments into a separate column on wide screens and adjusts ad areas, card tooltips, community posts and recommendation filters. |

## Installation

1. Open the link for the JavaScript file you want.
2. Switch to the **Raw** view on GitHub.
3. If Tampermonkey is installed, its installation page should open; review the metadata permissions before installing.
4. Enable or disable the script from the Tampermonkey dashboard.

Review the source code and requested permissions before installation. `@grant`, `@connect`, `@require`, `@match` and other metadata values vary by script.

## Update and metadata URLs

The six most recently added JavaScript files had their `@homepageURL`, `@supportURL`, `@updateURL` and `@downloadURL` fields corrected to their current repository locations. The other 13 files were not comprehensively re-audited during this documentation update; verify their metadata before relying on this inventory for release.

- `@homepageURL`: the GitHub blob page for the file in this directory.
- `@supportURL`: [Project GitHub Issues](https://github.com/efem360/Tampermonkey-Scripts/issues).
- `@updateURL` and `@downloadURL`: the raw GitHub URL for the file in this directory.
- `@namespace`: `https://github.com/efem360`.

If a filename or directory location changes, all four URL fields must be reviewed again.

## Master Hub integration status

- The default branch's **Master Hub 2.3.3** contains six built-in modules and 13 bundled modules. The separate 2.3.4 development candidate adds cleanup callbacks for Speed Control, Members-only Hide, Compact View, Autoplay Off and Rainbow Theme; it is not released.
- The later-added feature scripts were reviewed for 2.3.3. Rainbow Theme is integrated; overlapping or unsafe sources remain standalone.
- Smart Automatic Like overlaps with the built-in Automatic Like module; it is not integrated as a second engine.
- User Blocker overlaps with the built-in Blacklist module and loads an external GM4 polyfill; it is not integrated.
- The Tabbed View file has the same JavaScript body as the Age Restriction Bypass file. It does not implement tabs and is not integrated.
- The Age Restriction Bypass script uses third-party proxy endpoints and is not integrated.
- Comment Column and Layout Cleanup overlaps with the existing Move Comments to Side CSS and is not integrated as a duplicate module.
- YouTube Music Control Center is intended for the `music.youtube.com` host.
- The 2.3.4 candidate branch (`dev/master-hub-2.3.4-lifecycle-security`) uses in-place cleanup for five modules only and enforces per-module host guards based on source @match metadata. Other bundled modules still rely on page reload when disabled.

## Technical notes

- Each script's `@match`, `@exclude`, `@run-at`, `@grant`, `@connect` and `@require` values are specific to its runtime requirements.
- YouTube's interface, DOM structure and internal APIs may change. The presence of source code does not guarantee compatibility with every YouTube release.
- This inventory describes the stated purpose of the source files; it does not claim that every script has passed end-to-end testing in a live YouTube session.

## Project links

- **Repository:** [efem360/Tampermonkey-Scripts](https://github.com/efem360/Tampermonkey-Scripts)
- **Project directory:** [efem360-YouTube-ControlPanel](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-YouTube-ControlPanel)
- **Issue reporting:** [GitHub Issues](https://github.com/efem360/Tampermonkey-Scripts/issues)
- **Maintainer:** [Kemal Kalender (@efem360)](https://github.com/efem360)
