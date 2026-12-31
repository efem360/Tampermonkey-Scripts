<div align="center">

# ✦ efem360 YouTube Dil Seçimi

**Userscript menüsünden, yalnız kendi seçiminizle YouTube arayüz dilini değiştiren hafif bir araç.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Language_Selector/efem360.readme.md)

**Kemal Kalender · efem360**

</div>

---

<a id="guide-project"></a>
<a id="chapter-project-1"></a>

## 1. Proje hakkında

YouTube arayüz dilini kullanıcı seçimine göre düzenler; ülke, ses, altyazı veya içerik dilini değiştirmez.

<a id="guide-features"></a>


## 2. Özellikler

- Kullanıcı menüsünden açık seçim.
- 12 dil kodu: tr, en, de, fr, es, it, pt-BR, ru, ja, ko, ar, zh-CN.
- İptal, geçersiz ve mevcut tercih seçimi işlem yapmaz.
- Yalnız `PREF` içindeki `hl` ve mevcut URL'deki `hl` değiştirilir; diğer değerler korunur.

<a id="guide-requirements"></a>


## 3. Destek ve gereksinimler

YouTube masaüstü web arayüzü, `https://www.youtube.com/*`; çerçeveler hariç. Userscript yöneticisi `GM_registerMenuCommand` desteğine sahip olmalıdır.

<a id="guide-installation"></a>


## 4. Kurulum ve güncelleme

1. Userscript yöneticisini etkinleştir.
2. Greasy Fork sayfasından betiği kur; [kararlı dağıtım kaynağına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js) göz atabilirsin.
3. Sürüm 1.0.1'i doğrula. Güncellemeler mağaza/manager kanalıyla; geliştirme dalından doğrudan güncelleme yok.

<a id="guide-usage"></a>


## 5. Kullanım

YouTube sayfasında userscript yöneticisi menüsünü aç ve **YouTube dilini seç / Choose YouTube language** komutunu kullan. Listeden dil kodunu gir. İptal edildiğinde hiçbir işlem yapılmaz.

<a id="guide-implementation"></a>
<a id="chapter-implementation-1"></a>
<a id="chapter-implementation-2"></a>
<a id="chapter-implementation-3"></a>
<a id="chapter-implementation-4"></a>
<a id="chapter-implementation-5"></a>

## 6. Mimari ve kaynak

Komut açıkça seçildiğinde geçerli URL ve `PREF` tercih çerezi değerlendirilir. Yalnız `hl` kaydı değiştirilir; diğer değerler korunur. Mevcut URL tercihi farklıysa normal aynı-sayfa adresine geçilir. Otomatik başlangıç istemi yok.

<a id="guide-privacy"></a>
<a id="chapter-privacy-1"></a>

## 7. İzinler, veri ve gizlilik

`GM_registerMenuCommand` yalnız menü komutu oluşturur. Hesap verisi, kimlik bilgisi, mesaj veya içerik toplanmaz; harici ağ isteği yok. Yalnız YouTube'un normal yerel `PREF` dil alanı değiştirilir.

<a id="guide-limits"></a>
<a id="chapter-limits-1"></a>
<a id="chapter-limits-2"></a>

## 8. Uyumluluk ve sınırlamalar

YouTube `hl` ve `PREF` biçimlerini değiştirebilir; dil seçiminin nihai uygulanması YouTube'a bağlıdır. Dil seçimi erişim/ülke kısıtlamasını değiştirmez.

<a id="guide-troubleshooting"></a>
<a id="chapter-troubleshooting-1"></a>

## 9. Sorun giderme

Komut görünmüyorsa yöneticinin menü API desteğini ve betiğin etkinliğini kontrol et. Dil değişmezse YouTube'un normal ayarlarını kontrol et.

<a id="guide-verification"></a>
<a id="chapter-verification-1"></a>

## 10. Doğrulama

1.0.1 kontrollü testinde başlangıçta istem/çerez/gezinme olmadı; iptal, geçersiz, aynı dil ve açık seçim davranışları doğrulandı. Gerçek tarayıcı/yönetici testi bu turda yapılmadı.

<a id="guide-maintenance"></a>
<a id="chapter-maintenance-1"></a>
<a id="chapter-maintenance-2"></a>

## 11. Sürüm geçmişi

| Sürüm | Not |
|---|---|
| 1.0.1 | Açık menü seçimi, otomatik başlangıç ve gereksiz yeniden yükleme kaldırıldı. GPL-3.0-only ve dağıtım meta verileri. |
| 1.0.0 | İlk sürüm. |

<a id="guide-license"></a>
<a id="chapter-license-1"></a>
<a id="chapter-license-2"></a>

## 12. Lisans ve proje bağlantıları

**GPL-3.0-only** · Kemal Kalender (efem360). [Lisans](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Kararlı kaynak](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Language_Selector/efem360-YouTube-Language-Selector.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues).
