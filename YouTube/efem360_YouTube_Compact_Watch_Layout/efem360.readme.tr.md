<div align="center">

# ✦ efem360 YouTube Kompakt İzleme Görünümü

**YouTube masaüstü izleme sayfasındaki öneri sütununu, küçük resim boyutlarını ve başlık tipografisini küçülterek daha kompakt hâle getiren CSS userscript'i.**

[![Platform: YouTube](https://img.shields.io/badge/Platform-YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 1.0.1](https://img.shields.io/badge/Version-1.0.1-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/main/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360.readme.md)

**Kemal Kalender · efem360**

</div>

---

<a id="guide-project"></a>
<a id="chapter-project-1"></a>

## 1. Proje hakkında

İzleme sayfasının sağ öneri sütununda küçük resimleri ve başlıkları kompakt gösterir. Ana sayfa, arama, Shorts ve oynatıcıya müdahale etmez.

<a id="guide-features"></a>
<a id="chapter-features-1"></a>

## 2. Özellikler

- Öneri küçük resimleri için %33 genişlik.
- Kompakt başlık 1.3rem / 1.4em satır yüksekliği.
- Yerel CSS; sürekli tarama, polling ve inline genişlik değiştirme yok.
- İzleme sayfasından çıkınca sahip olduğu stil kaldırılır.

<a id="guide-requirements"></a>


## 3. Destek ve gereksinimler

YouTube masaüstü web arayüzü, `https://www.youtube.com/*`; çerçeveler hariç. Userscript yöneticisi gerekir; ek izin istenmez.

<a id="guide-installation"></a>


## 4. Kurulum ve güncelleme

1. Userscript yöneticisini etkinleştir.
2. Greasy Fork sayfasından betiği kur; [kararlı dağıtım kaynağına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js) göz atabilirsin.
3. Sürüm 1.0.1'i doğrula. Güncellemeler mağaza/manager kanalıyla; geliştirme dalından doğrudan güncelleme yok.

<a id="guide-usage"></a>


## 5. Kullanım

Bir YouTube izleme sayfasını aç. Desteklenen sağ öneri kartları kompakt görünür. Özelliği kaldırmak için betiği devre dışı bırakıp sayfayı yenile.

<a id="guide-implementation"></a>
<a id="chapter-implementation-1"></a>
<a id="chapter-implementation-2"></a>
<a id="chapter-implementation-3"></a>
<a id="chapter-implementation-4"></a>

## 6. Mimari ve kaynak

`location.pathname === '/watch'` koşulunda tek bir tanımlı stil oluşturur. CSS yalnız `ytd-watch-flexy` içindeki `#secondary #related` öğelerini hedefler. `yt-navigate-finish` ve `popstate` olaylarında sahip olduğu stil eşitlenir.

<a id="guide-privacy"></a>
<a id="chapter-privacy-1"></a>

## 7. İzinler, veri ve gizlilik

Ek izin, ağ isteği, depolama veya hesap verisi yok; yalnız yerel CSS. Beğeni, yorum veya oynatma işlemi yapmaz.

<a id="guide-limits"></a>
<a id="chapter-limits-1"></a>
<a id="chapter-limits-2"></a>

## 8. Uyumluluk ve sınırlamalar

YouTube öneri DOM ve CSS sınıflarını değiştirebilir. Tüm kart türleri veya mobil düzenler için garanti verilmez.

<a id="guide-troubleshooting"></a>
<a id="chapter-troubleshooting-1"></a>

## 9. Sorun giderme

Betik etkinliğini ve `/watch` sayfasını doğrula. YouTube sınıf değişikliğini kontrol et. Diğer düzen betikleriyle çakışıyorsa tek başına dene.

<a id="guide-verification"></a>
<a id="chapter-verification-1"></a>

## 10. Doğrulama

1.0.1 kontrollü testinde ana sayfada stil/polling olmaması, izleme stilinin tek olması, Shorts/geri dönüşte kaldırılması ve doğal inline genişliğe dokunulmaması doğrulandı. Gerçek tarayıcı/yönetici testi bu turda yapılmadı.

<a id="guide-maintenance"></a>
<a id="chapter-maintenance-1"></a>
<a id="chapter-maintenance-2"></a>

## 11. Sürüm geçmişi

| Sürüm | Not |
|---|---|
| 1.0.1 | İzleme kapsamı daraltıldı, polling ve inline değişiklik kaldırıldı. GPL-3.0-only ve dağıtım meta verileri. |
| 1.0.0 | İlk sürüm. |

<a id="guide-license"></a>
<a id="chapter-license-1"></a>
<a id="chapter-license-2"></a>

## 12. Lisans ve proje bağlantıları

**GPL-3.0-only** · Kemal Kalender (efem360). [Lisans](https://github.com/efem360/Tampermonkey-Scripts/blob/main/LICENSE) · [Kararlı kaynak](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/YouTube/efem360_YouTube_Compact_Watch_Layout/efem360-YouTube-Compact-Watch-Layout.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues).
