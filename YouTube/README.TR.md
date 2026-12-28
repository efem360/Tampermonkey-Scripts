<div align="center">

<h1><img src="../assets/youtube-userscripts.webp" width="1200" alt="YouTube betikleri"></h1>

**Oynatıcı, görünüm, abonelik ve YouTube Music betikleri.**

[![Proje ağacı](https://img.shields.io/badge/Proje%20a%C4%9Fac%C4%B1-B91C1C?style=for-the-badge)](#project-tree)
[![Kurulum](https://img.shields.io/badge/Kurulum-047857?style=for-the-badge)](#install)
[![Ana katalog](https://img.shields.io/badge/Ana%20katalog-1E3A8A?style=for-the-badge)](../README.TR.md)
[![English](https://img.shields.io/badge/English-4C1D95?style=for-the-badge)](./README.md)

</div>

---

## Kılavuz kısayolları

[Hız Kontrol Paneli](./efem360_YouTube_Playback_Speed_Control_Panel/efem360.readme.tr.md) · [YouTube Music Kontrol Merkezi](./efem360_YouTube_Music_Control_Center/efem360.readme.tr.md) · [Master Hub kararlı sürüm](./efem360-YouTube-ControlPanel/releases/Master-Hub-2.3.3/efem360.readme.tr.md)

---

<a id="project-tree"></a>

## Proje ağacı

- `YouTube/`
  - **Oynatıcı ve izleme**
    - [Otomatik Özet İstemi](./YouTube_Auto_Summary_Prompt/efem360.readme.tr.md) · [JS](./YouTube_Auto_Summary_Prompt/YouTube-Auto-Summary-Prompt.js)
    - [Otomatik Özetleyici](./efem360_YouTube_Auto_Summarizer/efem360.readme.tr.md) · [JS](./efem360_YouTube_Auto_Summarizer/efem360-YouTube-Auto-Summarizer.js)
    - [Kompakt İzleme Görünümü](./efem360_YouTube_Compact_Watch_Layout/efem360.readme.tr.md) · [JS](./efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js)
    - [Otomatik Oynatmayı Kapat](./efem360_YouTube_Disable_Autoplay/efem360.readme.tr.md) · [JS](./efem360_YouTube_Disable_Autoplay/efem360-YouTube-Disable-Autoplay.js)
    - [Canlı Sohbeti Varsayılan Olarak Gizle](./efem360_YouTube_Hide_Live_Chat_by_Default/efem360.readme.tr.md) · [JS](./efem360_YouTube_Hide_Live_Chat_by_Default/efem360-YouTube-Hide-Live-Chat-by-Default.js)
    - [Resim İçinde Resim Kontrolü](./efem360_YouTube_Picture_in_Picture_Control/efem360.readme.tr.md) · [JS](./efem360_YouTube_Picture_in_Picture_Control/efem360-YouTube-Picture-in-Picture-Control.js)
    - [Hız Kontrol Paneli](./efem360_YouTube_Playback_Speed_Control_Panel/efem360.readme.tr.md) · [JS](./efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js)
    - [Sekmeli Görünüm](./efem360_YouTube_Tabbed_Layout/efem360.readme.tr.md) · [JS](./efem360_YouTube_Tabbed_Layout/efem360-YouTube-Tabbed-Layout.js)
  - **Akış, abonelikler ve içerik filtreleri**
    - [Yapay Zekâ İçerik Filtresi](./efem360_YouTube_AI_Content_Filter/efem360.readme.tr.md) · [JS](./efem360_YouTube_AI_Content_Filter/efem360-YouTube-AI-Content-Filter.js)
    - [Yaş Sınırı Atlama](./efem360_YouTube_Age_Restriction_Bypass/efem360.readme.tr.md) · [JS](./efem360_YouTube_Age_Restriction_Bypass/efem360-YouTube-Age-Restriction-Bypass.js)
    - [Katıla Özel Videoları Gizle](./efem360_YouTube_Hide_Members_Only_Videos/efem360.readme.tr.md) · [JS](./efem360_YouTube_Hide_Members_Only_Videos/efem360-YouTube-Hide-Members-Only-Videos.js)
    - [Abone Olunan Kanal Takipçisi](./YouTube_Subscribed_Channel_Tracker/efem360.readme.tr.md) · [JS](./YouTube_Subscribed_Channel_Tracker/YouTube-Subscribed-Channel-Tracker.js)
    - [Abone Olunan Kanal Vurgulayıcı](./efem360_YouTube_Subscribed_Channel_Highlighter/efem360.readme.tr.md) · [JS](./efem360_YouTube_Subscribed_Channel_Highlighter/efem360-YouTube-Subscribed-Channel-Highlighter.js)
    - [Önerilerini Yalnızca Abone Olunan Kanallarla Sınırla](./YouTube_Subscription_Only_Recommendations/efem360.readme.tr.md) · [JS](./YouTube_Subscription_Only_Recommendations/YouTube-Subscription-Only-Recommendations.js)
    - [Abonelik Akışı Filtresi](./efem360_YouTube_Subscription_Feed_Filter/efem360.readme.tr.md) · [JS](./efem360_YouTube_Subscription_Feed_Filter/efem360-YouTube-Subscription-Feed-Filter.js)
    - [Kullanıcı Engelleyici](./efem360_YouTube_User_Blocker/efem360.readme.tr.md) · [JS](./efem360_YouTube_User_Blocker/efem360-YouTube-User-Blocker.js)
  - **Yorumlar ve etkileşim**
    - [Yorum Sütunu ve Düzen Temizliği](./efem360_YouTube_Comment_Column_and_Layout_Cleanup/efem360.readme.tr.md) · [JS](./efem360_YouTube_Comment_Column_and_Layout_Cleanup/efem360-YouTube-Comment-Column-and-Layout-Cleanup.js)
    - [Yorumcu İsimlerini Göster](./efem360_YouTube_Show_Commenter_Names/efem360.readme.tr.md) · [JS](./efem360_YouTube_Show_Commenter_Names/efem360-YouTube-Show-Commenter-Names.js)
    - [Beğenmeme Sayılarını Göster](./efem360_YouTube_Show_Dislike_Counts/efem360.readme.tr.md) · [JS](./efem360_YouTube_Show_Dislike_Counts/efem360-YouTube-Show-Dislike-Counts.js)
    - [Akıllı Otomatik Beğeni](./efem360_YouTube_Smart_Auto_Like/efem360.readme.tr.md) · [JS](./efem360_YouTube_Smart_Auto_Like/efem360-YouTube-Smart-Auto-Like.js)
  - **Görünüm, dil ve bölge**
    - [Ülke Seçimi](./efem360_YouTube_Country_Selector/efem360.readme.tr.md) · [JS](./efem360_YouTube_Country_Selector/efem360-YouTube-Country-Selector.js)
    - [Dil Seçimi](./efem360_YouTube_Language_Selector/efem360.readme.tr.md) · [JS](./efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js)
    - [Premium Logo](./efem360_YouTube_Premium_Logo/efem360.readme.tr.md) · [JS](./efem360_YouTube_Premium_Logo/efem360-YouTube-Premium-Logo.js)
    - [Gökkuşağı Teması ve Animasyonlar](./efem360_YouTube_Rainbow_Theme_and_Animations/efem360.readme.tr.md) · [JS](./efem360_YouTube_Rainbow_Theme_and_Animations/efem360-YouTube-Rainbow-Theme-and-Animations.js)
    - [İzleyici Modu](./efem360_YouTube_Viewer_Mode/efem360.readme.tr.md) · [JS](./efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js)
    - [Duvarkağıdı Oluştur](./efem360_YouTube_Wallpaper_Creator/efem360.readme.tr.md) · [JS](./efem360_YouTube_Wallpaper_Creator/efem360-YouTube-Wallpaper-Creator.js)
  - **YouTube Music**
    - [Music Kontrol Paneli](./YouTube_Music_Control_Panel/efem360.readme.tr.md) · [JS](./YouTube_Music_Control_Panel/YouTube-Music-Control-Panel.js)
    - [Music Kontrol Merkezi](./efem360_YouTube_Music_Control_Center/efem360.readme.tr.md) · [JS](./efem360_YouTube_Music_Control_Center/efem360-YouTube-Music-Control-Center.js)
  - [Master Hub userscript sürümleri](./efem360-YouTube-ControlPanel/README.TR.MD)
    - `releases/`
      - [Kararlı · 2.3.3](./efem360-YouTube-ControlPanel/releases/Master-Hub-2.3.3/efem360.readme.tr.md) · [JS](./efem360-YouTube-ControlPanel/releases/Master-Hub-2.3.3/Master-Hub.user.js)
      - [Önizleme · 2.4.0.1](./efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/efem360.readme.tr.md) · [JS](./efem360-YouTube-ControlPanel/releases/Master-Hub-2.4.0-preview/Master-Hub-2.4.0-preview.user.js)
    - [`Backup/`](./efem360-YouTube-ControlPanel/Backup/) · 4 tarihî sürüm
    - [`incoming/`](./efem360-YouTube-ControlPanel/incoming/) · 8 kaynak kopyası

## Master Hub’ın iki dağıtımı

- **Userscript.** Yukarıdaki klasör, userscript yöneticisinden kurulan 2.3.3 ve 2.4.0.1 sürümlerinin güncelleme adreslerini ve eski sürüm arşivini barındırır.
- **Tarayıcı eklentisi.** Ayrı depo Chrome ve Firefox için manifest, uzantı kaynak kodu ve testler içerir. [YouTube Master Hub eklenti deposu](https://github.com/efem360/YouTube-Master-Hub)

---

<a id="install"></a>

## Betik kurulumu

1. Proje ağacından kılavuzu aç. Desteklenen sayfaları ve istenen izinleri incele.
2. Kılavuzdaki **Kurulum dosyası** bağlantısını kullan. Kaynak dosyasını GitHub’da açtıysan ham dosyaya **Raw** düğmesiyle ulaşabilirsin.
3. Kurulumu userscript yöneticisinden onayla ve eşleşen sayfayı yenile.

[Yönetici uyumluluğu](../README.TR.md#which-userscript-managers-are-supported) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-bug-report.md) · [Kök lisans](../LICENSE)
