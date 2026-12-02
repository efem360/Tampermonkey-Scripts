<div align="center">

# ✦ efem360 YouTube Control Panel

### YouTube Master Hub · Modular Userscript Project

**A Tampermonkey project for managing YouTube enhancements from a central panel.**

[![Tampermonkey](https://img.shields.io/badge/Userscript-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://www.tampermonkey.net/)
[![Master Hub](https://img.shields.io/badge/Master%20Hub-2.2.0-2563EB?style=for-the-badge)](#master-hub)
[![Source Library](https://img.shields.io/badge/Source%20Library-Kaynaklar-7C3AED?style=for-the-badge)](#kaynaklar-source-library)

[Repository](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-YouTube-ControlPanel) · [Source Library](./Kaynaklar/) · [Issues](https://github.com/efem360/Tampermonkey-Scripts/issues)

</div>

---

## Project Overview

efem360 YouTube Control Panel is a modular userscript project. The existing Master Hub provides a floating dashboard for enabling and disabling its built-in YouTube modules. The `Kaynaklar/` directory is the source library for the Master Hub and the additional features intended for review and possible integration.

**Important distinction:** A JavaScript file being present in `Kaynaklar/` means it is available as a source/reference. It does not mean that its feature has already been integrated into the Master Hub. The published baseline remains **Master Hub 2.2.0**; no integrated 2.3.0 release is represented by this README.

## Current Repository State

| Item | Current state |
|---|---|
| Project | efem360 YouTube Control Panel |
| Maintainer | [Kemal Kalender (@efem360)](https://github.com/efem360) |
| Userscript manager | Tampermonkey |
| Master Hub baseline | 2.2.0 |
| Master Hub source/reference | [Kaynaklar/efem360 Master-Hub.js](./Kaynaklar/efem360%20Master-Hub.js) |
| Preserved baseline backup | [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user.js) |
| Additional source files | 12 |
| Source directory | [Kaynaklar/](./Kaynaklar/) |

The backup file is retained separately at the project root. The source library copy is the working reference for future review and integration. Do not overwrite the backup when preparing a new version.

## Master Hub

The current Master Hub source identifies itself as version **2.2.0** and contains seven built-in modules:

| Module | Function |
|---|---|
| Automatic Like | Likes a video after it reaches a configured playback percentage. |
| Channel Blacklist | Filters content from blocked channels and provides blacklist settings/statistics. |
| Auto-Advance Shorts | Advances to the next Short near the end of playback. |
| Hide Top Bar | Hides the YouTube masthead area and reveals it on pointer interaction. |
| Return Dislike | Retrieves dislike information from the Return YouTube Dislike service. |
| Premium Logo | Applies a Premium-style visual logo; it does not grant Premium access. |
| Move Comments to the Side | Repositions the comments area on sufficiently wide screens. |

The Master Hub panel is opened with **Ctrl + Alt + Y** or its Tampermonkey menu command. Module states and supported settings are stored through Tampermonkey storage.

## Kaynaklar — Source Library

The following files were present in the GitHub `Kaynaklar/` directory when this README was updated. Their names, userscript metadata and descriptions were inspected directly. The feature descriptions below reflect the source headers; they are not claims of successful runtime testing.

| Source file | Version | Purpose stated by source |
|---|---:|---|
| [efem360 Master-Hub.js](./Kaynaklar/efem360%20Master-Hub.js) | 2.2.0 | Existing central YouTube control panel and its seven modules. |
| [efem360 YouTube Abone Kanal Vurgulayıcı.js](./Kaynaklar/efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js) | 1.0.0 | Tracks subscribed channels using channel ID, username and channel name, then highlights matching links in green. |
| [efem360 YouTube Abonelik Filtresi.js](./Kaynaklar/efem360%20YouTube%20Abonelik%20Filtresi.js) | 1.0.0 | Filters YouTube home, watch recommendations and Explore feeds to subscribed channels. |
| [efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle.js](./Kaynaklar/efem360%20YouTube%20Canl%C4%B1%20Sohbeti%20Varsay%C4%B1lan%20Olarak%20Gizle.js) | 1.0.0 | Starts YouTube live-stream chat collapsed and preserves the state during page navigation. |
| [efem360 YouTube Hız Kontrol Paneli.js](./Kaynaklar/efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js) | 1.0.0 | Adds playback-speed controls in 0.5x increments up to 5.0x. |
| [efem360 YouTube Katıla Özel Videoları Gizle.js](./Kaynaklar/efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js) | 1.0.0 | Hides video cards marked as Members only / Katıl'a özel on desktop and mobile YouTube. |
| [efem360 YouTube Kompakt İzleme Görünümü.js](./Kaynaklar/efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js) | 1.0.0 | Reduces watch-page sidebar thumbnails and adjusts title readability. |
| [efem360 YouTube Music Kontrol Merkezi.js](./Kaynaklar/efem360%20YouTube%20Music%20Kontrol%20Merkezi.js) | 1.0.0 | Provides a floating YouTube Music panel, themes, auto-pause prevention, ad skipping, five-band equalizer, seamless single-track repeat and Opus/IndexedDB cache support. |
| [efem360 YouTube Otomatik Oynatmayı Kapat.js](./Kaynaklar/efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js) | 1.0.0 | Disables autoplay for playlists, channel trailers, home previews and Shorts. |
| [efem360 YouTube Otomatik Özetleyici.js](./Kaynaklar/efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js) | 1.0.0 | Automatically opens the Ask panel on watch pages, submits a summary prompt in the selected language and provides panel/chat shortcuts. |
| [efem360 YouTube Premium Logo.js](./Kaynaklar/efem360%20YouTube%20Premium%20Logo.js) | 1.0.0 | Changes the YouTube logo to a Premium-style appearance for signed-in users; it does not enable Premium features. |
| [efem360 YouTube Yapay Zeka İçerik Filtresi.js](./Kaynaklar/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js) | 1.0.0 | Hides, dims or selectively shows videos and Shorts based on the “Made with AI” label. |\n| [efem360 YouTube Yorumcu İsimlerini Göster.js](./Kaynaklar/efem360%20YouTube%20Yorumcu%20%C4%B0simlerini%20G%C3%B6ster.js) | 1.0.0* | Replaces visible @handles with channel names across YouTube, YouTube Music, YouTube Studio and live chat. Its current userscript metadata header appears malformed; repair and validate it before installation. |

### Source-level considerations for integration

- **YouTube Music** runs on `music.youtube.com`, so it needs a separate host scope and lifecycle handling from the main YouTube page modules.
- **Subscribed-channel highlighting and subscription filtering** both use subscription-related information. Their storage formats and data ownership must be reviewed before sharing data or combining their behavior.
- **Automatic summarization, AI filtering and other observer-driven scripts** have their own startup and page-navigation behavior. Integration must account for initialization, duplicate execution and cleanup when a module is disabled.
- **Metadata and permissions differ** between scripts. Required grants, host matches, execution timing and external connections must be reviewed before merging.
- Standalone source files must not simply be concatenated into the Master Hub without adapting their lifecycle and shared state.

## Installation and Use

### Existing Master Hub baseline

The preserved backup is available at:

[Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user.js)

The source/reference copy is:

[efem360 Master-Hub.js](./Kaynaklar/efem360%20Master-Hub.js)

To install a userscript, open its source in GitHub, use the **Raw** view, and install it through Tampermonkey. Review the script's permissions and source before saving.

### Additional source scripts

The scripts in `Kaynaklar/` are development/reference sources for the project. Until a feature is explicitly integrated into a published Master Hub release, it must be treated as a separate userscript and installed separately only when that is intended. Avoid running both a standalone script and an integrated equivalent at the same time, as duplicate behavior may occur.

## Compatibility and Permissions

Each source file has its own `@match`, `@run-at`, `@grant`, license and update metadata. These are not uniform across the source library. Check the individual userscript header before installation or integration.

YouTube frequently changes its DOM, player and internal data structures. A source that parses correctly may still require maintenance to work with the current YouTube interface. No universal compatibility or defect-free guarantee is made.

Some scripts use only page DOM/CSS, while others use Tampermonkey storage APIs or external requests. The exact permissions are defined in each script's header; do not grant permissions based solely on this summary.

## Testing and Release Status

This README records the repository contents and source-level descriptions. It does **not** claim that all source scripts have been runtime-tested, that they have been merged, or that a new release has been published.

A future integrated release should be produced as a new version, preserving the 2.2.0 backup. Before publication, the combined script should receive at least:
1. JavaScript syntax validation.
2. Metadata and permission review.
3. Module enable/disable and cleanup checks.
4. YouTube and YouTube Music host-scope checks.
5. Duplicate initialization and navigation checks.
6. Runtime testing on the relevant YouTube interfaces.

---

## Türkçe Dokümantasyon

### Projenin amacı

efem360 YouTube Control Panel, YouTube için Tampermonkey betiklerini merkezi bir kontrol panelinde birleştirmeyi hedefleyen modüler bir projedir. Mevcut Master Hub kaynağı **2.2.0** sürümündedir ve yedi yerleşik modül içerir.

`Kaynaklar/` klasörü, Master Hub'ın mevcut kaynak kodunu ve daha sonra incelenip panele entegre edilmesi değerlendirilecek ek özelliklerin JavaScript dosyalarını barındırır.

**Önemli:** Bir betiğin `Kaynaklar/` klasöründe bulunması, özelliğin Master Hub'a entegre edildiği anlamına gelmez. Bu README güncellendiğinde yayımlanmış entegre 2.3.0 sürümü bulunmamaktadır. 2.2.0 yedeği proje ana klasöründe korunmaktadır.

### Kaynak dosyalarındaki özellikler

``Kaynaklar/` klasöründe Master Hub dâhil 13 JavaScript dosyası vardır. Master Hub dışındaki 12 kaynak şu özellikleri kapsar:

- **Abone Kanal Vurgulayıcı:** Abone olunan kanalları kanal kimliği, kullanıcı adı ve kanal adına göre tanır; eşleşen bağlantıları yeşil renkle vurgular.
- **Abonelik Filtresi:** Ana sayfa, izleme önerileri ve Keşfet akışlarını abone olunan kanallarla sınırlar.
- **Canlı Sohbeti Varsayılan Olarak Gizle:** Canlı yayın sohbetini kapalı başlatır ve sayfa geçişlerinde durumu korur.
- **Hız Kontrol Paneli:** Oynatıcıya 0.5x adımlarla 5.0x'e kadar hız kontrolleri ekler.
- **Katıla Özel Videoları Gizle:** Members only / Katıl'a özel etiketli video kartlarını gizler.
- **Kompakt İzleme Görünümü:** İzleme sayfasındaki yan sütun küçük resimlerini küçültür ve başlık görünümünü düzenler.
- **YouTube Music Kontrol Merkezi:** Yüzen panel, temalar, otomatik duraklatma engeli, reklam atlama, 5 bantlı ekolayzır, tekli tekrar ve Opus/IndexedDB önbellek özellikleri sunar.
- **Otomatik Oynatmayı Kapat:** Oynatma listeleri, kanal tanıtımları, ana sayfa önizlemeleri ve Shorts otomatik oynatmasını devre dışı bırakır.
- **Otomatik Özetleyici:** İzleme sayfasındaki Soru/Ask panelini açar, seçilen dilde özet istemi gönderir ve panel/sohbet kısayolları sağlar.
- **Premium Logo:** Oturum açmış kullanıcılar için logonun görünümünü Premium tarzına dönüştürür; Premium aboneliği sağlamaz.
- **Yapay Zeka İçerik Filtresi:** “Yapay zeka ile oluşturuldu” etiketine göre videoları ve Shorts içeriklerini gizler, soluklaştırır veya yalnızca bu içerikleri gösterir.\n- **Yorumcu İsimlerini Göster:** YouTube, YouTube Music, YouTube Studio ve canlı sohbetlerde @handle yerine kanal adını göstermeyi amaçlar. Kaynak dosyasının userscript metadata başlığı şu an bozuk göründüğünden kurulumdan önce düzeltilip doğrulanmalıdır.

Dosya adları, sürümleri ve ayrıntılı kaynak açıklamaları yukarıdaki **Kaynaklar — Source Library** tablosundadır.

### Entegrasyon sırasında dikkat edilecekler

- YouTube Music betiği `music.youtube.com` üzerinde çalışır; ana YouTube betiğinin alan adı ve yaşam döngüsünden ayrı ele alınmalıdır.
- Abone kanal vurgulayıcı ile abonelik filtresi abonelik verilerini ortak kullanıyor gibi görünse de depolama biçimleri ve veri sahipliği incelenmeden birleştirilmemelidir.
- Otomatik özetleyici, yapay zekâ filtresi ve diğer gözlemci tabanlı betiklerin başlatma, sayfa geçişi ve kapatılma davranışları Master Hub'ın modül yaşam döngüsüne uyarlanmalıdır.
- Her dosyanın `@match`, `@run-at`, `@grant`, lisans ve güncelleme bilgileri farklı olabilir. Birleştirmeden önce tek tek denetlenmelidir.
- Kaynak dosyaları yaşam döngüsü uyarlaması yapılmadan doğrudan art arda eklenmemelidir.

### Sürüm ve test durumu

Bu README, GitHub'daki kaynak klasöründe bulunan dosyalara ve kaynak başlıklarındaki açıklamalara göre düzenlenmiştir. Tüm betiklerin canlı YouTube ortamında test edildiği veya ek özelliklerin Master Hub'a entegre edildiği iddia edilmemektedir.

Yeni bir entegre sürüm hazırlanırken 2.2.0 yedeği korunmalı; yeni sürüm ayrı dosya ve sürüm numarasıyla yayımlanmalıdır. Yayın öncesinde sözdizimi, izinler, modül açma/kapama, temizlik, YouTube/YouTube Music alan adı ve sayfa geçişi testleri yapılmalıdır.

---

## Credits

**Author and maintainer:** [Kemal Kalender (@efem360)](https://github.com/efem360)  
**Repository:** [efem360/Tampermonkey-Scripts](https://github.com/efem360/Tampermonkey-Scripts)  
**Project:** efem360 YouTube Control Panel
