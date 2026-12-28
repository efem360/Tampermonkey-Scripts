<div align="center">

# ✦ efem360 YouTube Abone Olunan Kanal Takipçisi

### Abonelikleri Takip Etme ve Eşleşen Kanal Bağlantılarını Vurgulama

**Abone olunan kanal kayıtlarını saklayan, kanal kimliğine öncelik veren ve eşleşen YouTube kanal bağlantılarını yeşil renkle vurgulayan; Gist senkronizasyonu destekli userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-36.19-2563EB?style=for-the-badge)](./YouTube-Subscribed-Channel-Tracker.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-2563EB?style=for-the-badge)](../../LICENSE)

**Bakımını yürüten Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube sayfalarında akışlar, arama sonuçları, yorumlar ve diğer alanlarda kanal bağlantıları bulunur. Aynı sayfada kullanıcının takip etmediği kanallar da gösterildiğinde abone olunan kanalları hemen ayırt etmek zorlaşabilir.

efem360 YouTube Abone Olunan Kanal Takipçisi abonelik kayıtlarını tutar ve eşleşen kanal bağlantılarını yeşil renkle vurgular. Tercih edilen kimlik anahtarı kanal kimliğidir; kullanılabilir olduğunda diğer kanal kimliği ve ad bilgileri de eşleştirmede kullanılabilir.

Kaynak kodu userscript menü işlemleri, depolama senkronizasyonu ve yapılandırılmış GitHub Gist entegrasyonu içerir.

<a id="guide-features"></a>

## Temel Özellikler

- Abone olunan kanal kayıtlarını tutar.
- Tercih edilen kimlik anahtarı olarak kanal kimliğini kullanır.
- Kullanılabilir olduğunda ikincil kimlik ve ad bilgilerini eşleştirmede kullanır.
- Eşleşen kanal bağlantılarını yeşil renkle vurgular.
- Kayıtları userscript yöneticisi depolamasında saklar.
- Kayıt oluşturma ve senkronizasyon için menü komutları sunar.
- GitHub Gist iletişimini destekler.
- Dinamik YouTube sayfa değişikliklerini gözlemler.
- Yapılandırılmış harici güncelleme kontrol URL'si içerir.

## Kanal Kimliği

Kanal kimliği görünen addan daha kararlı olduğu için tercih edilir.

Kullanılabilir olduğunda script kullanıcı adı/handle veya kanal adı bilgisini de kullanabilir. Bu değerler değişebilir veya benzersiz olmayabilir; geçerli kanal kimliği mevcutsa onun yerine kullanılmamalıdır.

Sayfa tanınabilir kanal kimliği sunmuyorsa script kanalın abone olunan bir kanal olup olmadığını güvenilir biçimde belirleyemez.

## Abonelik Kayıtları ve Senkronizasyon

Kaynak kodu userscript yöneticisinin değer depolama fonksiyonlarını kullanır:

- `GM_getValue` kayıtlı abonelik verilerini okur.
- `GM_setValue` güncellenen kayıtları saklar.
- `GM_addValueChangeListener` depolama değişikliklerini gözlemler.
- `GM_registerMenuCommand` yönetim komutlarını sunar.

Kaynak kodu ayrıca senkronizasyon/güncelleme işlemleri için `GM_xmlhttpRequest` ve GitHub Gist alanlarına bağlantı tanımlar.

Yapılandırılmış Gist ve güncelleme kontrol URL'si harici kaynaklardır. efem360 deposunda barındırılmaz veya bu depo tarafından kontrol edilmez.

## Vurgulama Davranışı

Bir kanal bağlantısı bulunduğunda:

1. Script bağlantıdan veya çevresindeki sayfa yapısından kanal kimliği bilgilerini çıkarır.
2. Kullanılabilir değerleri saklanan abonelik kayıtlarıyla karşılaştırır.
3. Eşleşen kanal bağlantısına yeşil görsel vurgulama uygular.
4. YouTube sayfayı güncelledikçe dinamik eklenen bağlantıları da işler.

Script abonelik ilişkisini değiştirmez. Yalnızca eşleşen bağlantıları görsel olarak işaretler.

## Kurulum ve İlk Yapılandırma

1. Tanımlı GM API'lerini destekleyen bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Yapılandırılmış Gist bağlantısını ve güncelleme kontrol hedefini inceleyin.
5. Abonelik kayıtlarını oluşturmak veya senkronize etmek için userscript menü komutlarını kullanın.

[Userscript kaynak kodunu aç / kur](./YouTube-Subscribed-Channel-Tracker.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `36.19` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `GM_setValue`, `GM_getValue`, `GM_addValueChangeListener`, `GM_registerMenuCommand`, `GM_xmlhttpRequest`, `GM_info` |
| Bağlanılan alanlar | `gist.github.com`, `gist.githubusercontent.com` |
| Çerçeve davranışı | `@noframes` |
| Kalıcı depolama | Userscript yöneticisi depolaması |
| Lisans | GPL-3.0 |

## Gizlilik ve Harici İletişim

- Abonelik kayıtları userscript yöneticisi üzerinden saklanır.
- Script yapılandırılmış GitHub Gist alanlarıyla iletişim kurabilir.
- Gist kaynağı efem360 deposunun dışındadır.
- Yapılandırılmış güncelleme kontrol URL'si de harici kaynaktır.
- Senkronizasyon yapmadan önce uzak kaynağın görünürlük ve erişim ayarlarını inceleyin.

Senkronizasyon hedefi olarak kullanıldığı için GitHub Gist'in özel olduğunu varsaymayın. Gerçek görünürlük ve erişim modeli yapılandırılmış Gist'e bağlıdır.

## Uyumluluk

Script `www.youtube.com` alan adını hedefler ve çerçeveleri hariç tutar.

YouTube'un mevcut kanal bağlantılarına ve DOM renderer'larına bağlıdır. Arama, akış, yorum ve diğer sayfa alanları farklı kimlik verileri sunabilir.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Kanal kimliği önceliği:** Yalnızca ad veya handle mevcutsa eşleştirme daha az güvenilirdir.
2. **Harici Gist:** Senkronizasyon yapılandırılmış üçüncü taraf kaynağa bağlıdır.
3. **Güncelleme kontrolü bağımlılığı:** Kaynak kodu harici güncelleme kontrol URL'si içerir.
4. **DOM değişiklikleri:** YouTube kanal bağlantısı işaretlemesini değiştirebilir.
5. **Abonelik değiştirmez:** Script abone olmaz veya abonelikten çıkmaz.
6. **Depolama bağımlılığı:** Saklanan kayıtlar userscript yöneticisinin depolamasına bağlıdır.
7. **Eksik kimlik verisi:** Tanınabilir kanal bilgisi olmayan bağlantılar vurgulanmayabilir.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Hiçbir kanal bağlantısı vurgulanmıyor**

- Userscript depolamasında abonelik kayıtları bulunduğunu doğrulayın.
- Kullanılabilir senkronizasyon komutunu çalıştırın.
- Geçerli sayfanın kanal kimliği veya başka kimlik verisi sunduğunu kontrol edin.

**Gist senkronizasyonu başarısız**

- `GM_xmlhttpRequest` iznini kontrol edin.
- Yapılandırılmış Gist alanlarına erişimi doğrulayın.
- Uzak Gist'in kullanılabilirliğini ve görünürlüğünü inceleyin.

**Adı değişen kanal eşleşmiyor**

Kararlı referans olarak kanal kimliğini kullanın. Yalnızca görünen ad içeren kayıtlar yeniden adlandırma sonrasında eskiyebilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Kanal kimliğini birincil kimlik anahtarı olarak koruyun.
- Depolama kayıt yapısını tutarlı tutun.
- Gist ve güncelleme kontrol hedeflerini gözden geçirin.
- Bütün harici iletişimi belgeleyin.
- Yönetici güncellemelerinden sonra depolama değişikliği dinleyicisini doğrulayın.
- Eşleştirme, senkronizasyon veya uzak kaynak davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve yapılandırılmış entegrasyonları açıklar. Harici Gist'in, her kanal kaydının veya her YouTube renderer'ının canlı test edildiği iddiasında bulunmaz.

## Üst Proje Atfı

Kaynak kodu, önceki bir abone olunan kanal denetleyicisi uygulamasıyla ilişkili harici güncelleme kontrol URL'si içerir. Üst proje atfı için kaynak yorumlarını ve lisans bildirimlerini inceleyin. Bu depodaki userscript meta verileri yazar olarak **Kemal Kalender** bilgisini taşır.

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından GPL-3.0 kapsamında yürütülmektedir. Dağıtım koşulları için depo lisansını ve kaynak bildirimlerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Abone Olunan Kanal Denetleyicisi` |
| Sürüm | `36.19` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM_setValue`<br>`GM_getValue`<br>`GM_addValueChangeListener`<br>`GM_registerMenuCommand`<br>`GM_xmlhttpRequest`<br>`GM_info` |
| Harici bağlantı izinleri | `gist.github.com`<br>`gist.githubusercontent.com` |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/YouTube_Subscribed_Channel_Tracker` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscribed_Channel_Tracker/YouTube-Subscribed-Channel-Tracker.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/YouTube_Subscribed_Channel_Tracker/YouTube-Subscribed-Channel-Tracker.js` |

### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `fetch`
- `setInterval`
- `setTimeout`
- `GM storage APIs`
- `document.cookie`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

### DOM Entegrasyon Noktaları

- `ytd-channel-name #text`
- `#channel-title #text`
- `.yt-lockup-metadata-view-model__title`
- `ytd-channel-name`
- `ytd-channel-renderer, ytd-grid-channel-renderer, ytd-rich-item-renderer, `
- `ytd-guide-renderer, #guide, #sections, ytd-mini-guide-renderer, ytd-searchbox, #masthead`
- `ytd-channel-name #text, #channel-header-container #text, `
- `ytd-subscribe-button-renderer button, `

Seçiciler web sitesinin mevcut arayüz yapısına bağlıdır. Site DOM'u veya erişilebilirlik niteliklerini değiştirdiğinde ilgili entegrasyon noktaları yeniden kontrol edilmelidir.

### Depolama ve Veri Akışı

Kaynak taramasında sabit anahtarla çağrılan bir userscript/localStorage depolama işlemi bulunmadı.

Meta veride izin verilen harici ana makineler: `gist.github.com`, `gist.githubusercontent.com`.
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

- [Userscript kaynak kodu](./YouTube-Subscribed-Channel-Tracker.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
