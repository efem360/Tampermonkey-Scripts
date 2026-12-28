<div align="center">

# ✦ efem360 YouTube Kontrol Merkezi · Master Hub 2.2.0

### Bağımsız YouTube Yardımcı Modülleri İçin Merkezi Panel

**Entegre YouTube yardımcı özelliklerini tek panel üzerinden yöneten; modül durumlarını saklayan, dinamik sayfa değişikliklerini işleyen ve Return YouTube Dislike entegrasyonu içeren bağımsız userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-2.2.0-2563EB?style=for-the-badge)](./Master-Hub.js)
[![Lisans](https://img.shields.io/badge/Lisans-MIT-2563EB?style=for-the-badge)](../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube yardımcı scriptleri çoğu zaman ayrı kurulum, yapılandırma ve bakım gerektirir. Master Hub 2.2.0, entegre yardımcı modülleri tek bir merkezi panel altında toplar.

Panel, kullanıcının mevcut modülleri açıp kapatmasına ve modül yapılandırma sunuyorsa ilgili ayarları düzenlemesine olanak tanır. Script YouTube'un dinamik arayüzünü ve tek sayfa gezinmesini gözlemleyerek sayfa içeriği değiştiğinde özelliklerin çalışmasını sürdürmeyi amaçlar.

Bu bağımsız 2.2.0 sürümüdür. Eski bir sürümdür ve aynı sayfa arayüzünü veya depolama anahtarlarını kullanan başka bir Master Hub sürümüyle birlikte çalıştırılmamalıdır.

<a id="guide-features"></a>

## Temel Özellikler

- Entegre YouTube yardımcı modülleri için merkezi panel.
- Modül bazında aç/kapat durumu.
- Uygulandığı modüllerde modüle özel ayarlar.
- Userscript yöneticisi depolaması üzerinden kalıcı modül durumu.
- Dinamik DOM gözlemi.
- YouTube tek sayfa gezinmesi yönetimi.
- Beğenmeme bilgileri için Return YouTube Dislike entegrasyonu.
- Userscript menüsü ve bildirim entegrasyonu.
- Sayfa düzeyinde stil enjeksiyonu.

Kesin modül listesi ve ayarlar 2.2.0 kaynak dosyasında tanımlıdır.

## Merkezi Panel

Panel, entegre modüllerin yönetimi için ana giriş noktasıdır.

Bir modül, o modül için ayrı bir userscript kurmadan etkinleştirilebilir veya devre dışı bırakılabilir. Modül ek ayarlar sunuyorsa bunlar panel üzerinden yönetilir.

Panelin görünümü ve modül kullanılabilirliği geçerli kaynak yapılandırmasına ve YouTube sayfa bağlamına bağlıdır.

## Modül Durumu ve Depolama

Kaynak kodu modül durumlarını ve tercihleri saklamak için userscript yöneticisi depolamasını kullanır.

Tanımlı depolama API'leri:

- Kaydedilmiş değerleri okumak için `GM_getValue`.
- Değerleri saklamak için `GM_setValue`.

Bu depolama userscript yöneticisi profiliyle ilişkilidir. efem360 bulut hesabı veya cihazlar arası eşitleme hizmeti değildir.

## Dinamik Sayfa ve Gezinme Yönetimi

YouTube tek sayfa uygulamasıdır. Videolar ve sayfa bölümleri arasında tam belge yenilemesi olmadan gezinilebilir.

Master Hub 2.2.0 ilgili DOM değişikliklerini gözlemler ve entegre modüllerin geçerli sayfayı yeniden değerlendirmesi ve kontrollerini koruması için gezinmeyi yönetir.

Başka bir Master Hub sürümü veya aynı arayüzü değiştiren başka bir script etkinse yinelenen çalıştırma ve eski sayfa öğeleri sorun oluşturabilir.

## Return YouTube Dislike Entegrasyonu

Kaynak kodu şu bağlantıyı tanımlar:

- `returnyoutubedislikeapi.com`

Bu servis bağımsız beğenmeme bilgisi sağlar. Dönen değerler resmî YouTube beğenmeme sayıları değildir.

Script sayfa işlemleri için YouTube bağlantısı da tanımlar. Kurulumdan önce kaynak kodundaki güncel istek yollarını ve izinleri inceleyin.

<a id="guide-installation"></a>

## Kurulum

1. Tanımlı GM API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube'u yenileyin.
5. Master Hub panelini açıp kullanılabilir modülleri yapılandırın.

[Userscript kaynak kodunu aç / kur](./Master-Hub.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube masaüstü ve mobil web |
| Hariç tutulanlar | Gömülü oynatıcılar ve canlı sohbet sayfaları |
| Sürüm | `2.2.0` |
| Çalıştırma zamanı | `document-end` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_registerMenuCommand`, `GM_notification`, `GM_xmlhttpRequest`, `GM.xmlHttpRequest` |
| Bağlanılan alanlar | `returnyoutubedislikeapi.com`, `youtube.com` |
| Kalıcı depolama | Userscript yöneticisi depolaması |
| Lisans | MIT |

## Trusted Types Notu

Kaynak kodu, tarayıcı Trusted Types desteği sunduğunda ve varsayılan politika bulunmadığında geçişe izin veren bir varsayılan Trusted Types politikası oluşturur.

Bu, kaynağın uyumluluk davranışıdır; her modülün zorunlu bir parçası değildir. Geçişe izin veren bir politika sayfanın Trusted Types koruma düzeyini etkileyebilir. Sıkı Trusted Types korumasına dayanan ortamlarda scripti etkinleştirmeden önce bu kodu inceleyin.

## Gizlilik ve Harici İletişim

- Modül durumları ve tercihler userscript yöneticisi üzerinden saklanır.
- Script beğenmeme verisi özelliği için Return YouTube Dislike servisiyle iletişim kurar.
- Kaynak kodu sayfa işlemleri için YouTube bağlantısı tanımlar.
- efem360 bulut hesabı veya uzak ayar veritabanı tanımlamaz.
- Harici beğenmeme servisi YouTube ve efem360'dan bağımsızdır.

Scripti etkinleştirmeden önce mevcut kaynak kodunu ve bağlanılan alanları inceleyin. Bütün veri işlemlerinin yerel gerçekleştiğini varsaymayın.

## Uyumluluk

Script YouTube masaüstü ve mobil web sayfalarını hedefler. Gömülü oynatıcı ve canlı sohbet rotaları hariç tutulur.

YouTube'un mevcut DOM yapısına, oynatıcı kontrollerine, gezinme yaşam döngüsüne ve Return YouTube Dislike kullanılabilirliğine bağlıdır.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Eski sürüm:** 2.2.0, Master Hub'ın en yeni nesli değildir.
2. **Sürüm çakışmaları:** Başka bir Master Hub sürümüyle birlikte çalıştırılması yinelenen panel, olay dinleyicisi veya ortak depolama çakışmalarına neden olabilir.
3. **DOM bağımlılığı:** YouTube arayüz değişiklikleri tek tek modülleri etkileyebilir.
4. **Harici servis:** Beğenmeme bilgisi Return YouTube Dislike servisinin kullanılabilirliğine ve verisine bağlıdır.
5. **Tahmini beğenmeme:** Dönen değerler resmî YouTube sayıları değildir.
6. **Trusted Types:** Geçiş politikası sıkı güvenlik ortamlarında incelenmelidir.
7. **Modül kapsamı:** Yalnızca bu 2.2.0 kaynak dosyasında bulunan modüller kullanılabilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Panel görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube'u yenileyin.
- Tarayıcı konsolunda başlatma hatalarını kontrol edin.
- Başka bir Master Hub sürümünün etkin olmadığından emin olun.

**Bir modül çalışmıyor**

- Panelde modülün etkin olduğunu doğrulayın.
- Geçerli sayfanın modülün ihtiyaç duyduğu öğeleri sunduğunu kontrol edin.
- YouTube arayüz değişikliklerinden sonra konsol hatalarını inceleyin.

**Beğenmeme verisi gelmiyor**

- Return YouTube Dislike servisinde geçerli video için veri bulunup bulunmadığını kontrol edin.
- Tanımlı API alanına ait ağ hatalarını inceleyin.
- Serviste her video için tahmin bulunmayabileceğini unutmayın.

## Geliştirme ve Bakım

Bu sürümü güncellerken:

- Modül durum anahtarlarını tutarlı tutun.
- Aynı sayfada birden fazla Master Hub nesli çalıştırmayın.
- Dinamik gezinme ve gözlemci davranışını yeniden kontrol edin.
- Harici alan izinlerini gerekli servislerle sınırlı tutun.
- 2.2.0 derlemesine eklenen veya çıkarılan modülleri belgeleyin.
- Trusted Types davranışını modül mantığından ayrı inceleyin.
- Modül ayarları veya entegrasyonlar değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge 2.2.0 kaynak meta verilerini ve belgelenen mimariyi açıklar. Her modülün, YouTube sayfa türünün veya Return YouTube Dislike yanıtının canlı test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 2.2.0 | Merkezi modül paneli, kalıcı durum, dinamik sayfa yönetimi ve Return YouTube Dislike entegrasyonu içeren bağımsız Master Hub sürümü. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından userscript meta verilerinde belirtilen MIT lisansı kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `YouTube Kontrol Merkezi • Master Hub` |
| Sürüm | `2.2.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://m.youtube.com/*` |
| Hariç tutulan adresler | `*://*.youtube.com/embed/*`<br>`*://*.youtube.com/live_chat*` |
| Çalıştırma aşaması | `document-end` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_addStyle`<br>`GM_registerMenuCommand`<br>`GM_notification`<br>`GM_xmlhttpRequest`<br>`GM.xmlHttpRequest` |
| Harici bağlantı izinleri | `returnyoutubedislikeapi.com`<br>`youtube.com` |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/Master-Hub` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Master-Hub/Master-Hub.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/Master-Hub/Master-Hub.js` |

### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `setInterval`
- `setTimeout`
- `GM storage APIs`
- `Trusted Types`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

### DOM Entegrasyon Noktaları

- `#autoLikerMarker`
- `.ytp-progress-bar`
- `video`
- `#al-percent`
- `#al-percent-val`
- `#al-save`
- `#al-debug`
- `#al-reset`

Seçiciler web sitesinin mevcut arayüz yapısına bağlıdır. Site DOM'u veya erişilebilirlik niteliklerini değiştirdiğinde ilgili entegrasyon noktaları yeniden kontrol edilmelidir.

### Depolama ve Veri Akışı

Kaynakta sabit anahtar olarak görülen depolama adları: `autoLiker_percent`, `autoLiker_debug`, `autoLiker_liked`, `blacklist_pro_data`, `savedwhites_pro`, `timer_pro`, `hidecomments_pro`, `enablepause_pro`, `hideshorts_pro`, `showbuttons_pro`, `shorts_gecikme`.

Meta veride izin verilen harici ana makineler: `returnyoutubedislikeapi.com`, `youtube.com`.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

### Manuel Doğrulama ve Bakım

1. Userscript'i eşleşen bir sayfada etkinleştirin ve başlangıç davranışını kontrol edin.
2. Scriptin temel özelliğini gerçek hedef öğe üzerinde doğrulayın.
3. Kaynakta `MutationObserver` varsa dinamik içerik veya SPA gezinmesi sonrasında yeniden çalıştığını kontrol edin.
4. Kaynakta depolama API'si varsa ayarların yeniden yükleme sonrasında korunup korunmadığını kontrol edin.
5. `@connect` veya `@require` tanımlıysa ilgili harici kaynağın erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmaması gerektiğini doğrulayın.
7. Site arayüzü değiştiğinde yukarıdaki seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodundan çıkarılan teknik başvuru bilgisidir; canlı tarayıcı testi yapıldığı anlamına gelmez.

## Proje Bağlantıları

- [Userscript kaynak kodu](./Master-Hub.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
