<div align="center">

# ✦ efem360 YouTube Kontrol Merkezi · Master Hub 2.4.0-preview

### Bağımsız YouTube Yardımcı Modülleri İçin Merkezi Panel

**Entegre YouTube yardımcı özelliklerini tek panel üzerinden yöneten; modül durumlarını saklayan, dinamik sayfa değişikliklerini işleyen ve Return YouTube Dislike entegrasyonu içeren bağımsız userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-2.4.0-preview-2563EB?style=for-the-badge)](./Master-Hub-2.4.0-preview.user.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../../../LICENSE)

**Geliştiren Kemal Kalender · efem360**

</div>

---

## Genel Bakış

YouTube yardımcı scriptleri çoğu zaman ayrı kurulum, yapılandırma ve bakım gerektirir. Master Hub 2.4.0-preview, entegre yardımcı modülleri tek bir merkezi panel altında toplar.

Panel, kullanıcının mevcut modülleri açıp kapatmasına ve modül yapılandırma sunuyorsa ilgili ayarları düzenlemesine olanak tanır. Script YouTube'un dinamik arayüzünü ve tek sayfa gezinmesini gözlemleyerek sayfa içeriği değiştiğinde özelliklerin çalışmasını sürdürmeyi amaçlar.

Bu bağımsız 2.4.0-preview sürümüdür. Eski bir sürümdür ve aynı sayfa arayüzünü veya depolama anahtarlarını kullanan başka bir Master Hub sürümüyle birlikte çalıştırılmamalıdır.



## Sürüm durumu ve sürüme özgü notlar

**Durum: development preview.**

Bu, 2.3.3 tabanlı ayrı bir geliştirme önizlemesidir; kararlı sürüm değildir. Kararlı userscript 2.3.3 olarak kalır. Modül durumu ve sayfa kontrolleri çakışabileceğinden iki sürümü birlikte kurmayın.

Mevcut modül kimliklerini ve saklanan ayar anahtarlarını korurken 320px kompakt panel, modül araması, yalnızca etkin modüller filtresi, etkin/toplam sayacı ve modül bilgi/ayar kontrolleri ekler. Statik node --check kontrolü geçti; canlı tarayıcı testi yapılmadı. Temizleme, asenkron hata sınırları, Trusted Types, alan adı davranışı ve mobil düzen inceleme bekliyor.

Bu dosya belirli bir sürümün anlık görüntüsüdür. Başka bir Master Hub sürümünün yerine geçen dosya olarak değerlendirilmemelidir.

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

Kesin modül listesi ve ayarlar 2.4.0-preview kaynak dosyasında tanımlıdır.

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

Master Hub 2.4.0-preview ilgili DOM değişikliklerini gözlemler ve entegre modüllerin geçerli sayfayı yeniden değerlendirmesi ve kontrollerini koruması için gezinmeyi yönetir.

Başka bir Master Hub sürümü veya aynı arayüzü değiştiren başka bir script etkinse yinelenen çalıştırma ve eski sayfa öğeleri sorun oluşturabilir.

## Return YouTube Dislike Entegrasyonu

Kaynak kodu şu bağlantıyı tanımlar:

- `returnyoutubedislikeapi.com`

Bu servis bağımsız beğenmeme bilgisi sağlar. Dönen değerler resmî YouTube beğenmeme sayıları değildir.

Script sayfa işlemleri için YouTube bağlantısı da tanımlar. Kurulumdan önce kaynak kodundaki güncel istek yollarını ve izinleri inceleyin.

## Kurulum

1. Tanımlı GM API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube'u yenileyin.
5. Master Hub panelini açıp kullanılabilir modülleri yapılandırın.

[Userscript kaynak kodunu aç / kur](./Master-Hub-2.4.0-preview.user.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | YouTube masaüstü/mobil, YouTube Music ve YouTube Studio |
| Hariç tutulanlar | Gömülü oynatıcılar ve canlı sohbet sayfaları |
| Sürüm | `2.4.0-preview` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `GM_getValue`, `GM_setValue`, `GM_addStyle`, `GM_registerMenuCommand`, `GM_notification`, `GM_xmlhttpRequest`, `GM_addValueChangeListener`, `GM_info`, `unsafeWindow`, `GM.xmlHttpRequest` |
| Bağlanılan alanlar | `returnyoutubedislikeapi.com`, `youtube.com`, `gist.github.com`, `gist.githubusercontent.com` |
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
- 2.3.x kaynak kodu modül/kaynak senkronizasyonu ve güncelleme işlemleri için GitHub Gist alanlarını da tanımlar. Bunlar efem360 deposunda barındırılmayan harici kaynaklardır.

Scripti etkinleştirmeden önce mevcut kaynak kodunu ve bağlanılan alanları inceleyin. Bütün veri işlemlerinin yerel gerçekleştiğini varsaymayın.

## Uyumluluk

Script YouTube masaüstü ve mobil web sayfalarını hedefler. Gömülü oynatıcı ve canlı sohbet rotaları hariç tutulur.

YouTube'un mevcut DOM yapısına, oynatıcı kontrollerine, gezinme yaşam döngüsüne ve Return YouTube Dislike kullanılabilirliğine bağlıdır.

## Sınırlamalar

1. **Eski sürüm:** 2.4.0-preview, Master Hub'ın en yeni nesli değildir.
2. **Sürüm çakışmaları:** Başka bir Master Hub sürümüyle birlikte çalıştırılması yinelenen panel, olay dinleyicisi veya ortak depolama çakışmalarına neden olabilir.
3. **DOM bağımlılığı:** YouTube arayüz değişiklikleri tek tek modülleri etkileyebilir.
4. **Harici servis:** Beğenmeme bilgisi Return YouTube Dislike servisinin kullanılabilirliğine ve verisine bağlıdır.
5. **Tahmini beğenmeme:** Dönen değerler resmî YouTube sayıları değildir.
6. **Trusted Types:** Geçiş politikası sıkı güvenlik ortamlarında incelenmelidir.
7. **Modül kapsamı:** Yalnızca bu 2.4.0-preview kaynak dosyasında bulunan modüller kullanılabilir.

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
- 2.4.0-preview derlemesine eklenen veya çıkarılan modülleri belgeleyin.
- Trusted Types davranışını modül mantığından ayrı inceleyin.
- Modül ayarları veya entegrasyonlar değiştiğinde bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge 2.4.0-preview kaynak meta verilerini ve belgelenen mimariyi açıklar. Her modülün, YouTube sayfa türünün veya Return YouTube Dislike yanıtının canlı test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 2.4.0-preview | Mevcut modül kimliklerini ve saklanan ayar anahtarlarını korurken 320px kompakt panel, modül araması, yalnızca etkin modüller filtresi, etkin/toplam sayacı ve modül bilgi/ayar kontrolleri ekler. Statik node --check kontrolü geçti; canlı tarayıcı testi yapılmadı. Temizleme, asenkron hata sınırları, Trusted Types, alan adı davranışı ve mobil düzen inceleme bekliyor. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından userscript meta verilerinde belirtilen GPL-3.0 kapsamında geliştirilmiştir. Dağıtım koşulları için depo lisansını inceleyin.

## Proje Bağlantıları

- [Userscript kaynak kodu](./Master-Hub-2.4.0-preview.user.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
