<div align="center">

# ✦ efem360 YouTube Yaş Sınırı Atlama

### Kısıtlı YouTube Videoları İçin Alternatif Oynatma Akışı

**Belirli yaş kısıtlamalı veya uyarı ekranıyla sınırlandırılmış YouTube videoları için alternatif oynatma yolu denemeyi amaçlayan userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Age-Restriction-Bypass.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Bakımını yürüten Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Kurulum](#guide-installation) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube bazı videolara yaş kontrolü veya uyarı ekranı uygulayabilir. Bu userscript, desteklenen bir kısıtlı video bağlamını algıladığında alternatif oynatma akışı kullanmayı dener.

Kaynak kodu, harici Simple YouTube Age Restriction Bypass projesinin dönüştürülmüş userscript uyarlamasıdır. Gerektiğinde mantığını sayfa bağlamına aktarmaya çalışır ve alternatif oynatma istek yolları kullanır.

Bu resmi bir YouTube özelliği değildir. Her kısıtlı videonun oynatılacağını garanti etmez; kullanıcının yaşını, hesap durumunu, konumunu veya erişim hakkını değiştirmez.

## Desteklenen Web Bağlamları

Meta veriler şu alan adlarını içerir:

- `www.youtube.com`
- `www.youtube-nocookie.com`
- `m.youtube.com`
- `music.youtube.com`

Script, istek ve oynatıcı kancalarının sayfa başlatması tamamlanmadan kurulabilmesi için `document-start` zamanında çalışır.

## Temel Davranış

- Desteklenen yaş kısıtlamalı veya uyarı ekranlı oynatma bağlamlarını algılar.
- Uygun olduğunda alternatif oynatma yolu dener.
- Standart YouTube, mobil YouTube, YouTube Music ve gömülü oynatıcı alan adlarında çalışmayı amaçlayan mantık içerir.
- Userscript sanal alanı kısıtlamalarıyla uyumluluk için sayfa bağlamına enjeksiyon mantığı kullanır.
- Mevcut proje belgelerine göre seçili tercih/durum değerlerini localStorage alanında saklar.

Kesin sonuç mevcut kaynak uygulamasına, alternatif yolun kullanılabilirliğine ve YouTube'un sunucu tarafı kontrollerine bağlıdır.

## Genel Çalışma Şekli

1. Userscript eşleşen YouTube alan adında erken çalışır.
2. Sayfa bağlamında mı yoksa izole userscript bağlamında mı çalıştığını kontrol eder.
3. Gerektiğinde çalışma kodunu sayfa penceresine aktarmayı dener.
4. İlgili video/oynatıcı istek akışını izler.
5. Desteklenen bir kısıtlama koşulu algılanırsa alternatif yol üzerinden oynatma elde etmeye çalışır.
6. Alternatif yol kullanılabilir durumdaysa tarayıcı dönen medya/oynatıcı yanıtını yükler.

Script video dosyalarını kendisi barındırmaz.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. Etkinleştirmeden önce kaynak kodunu ve harici istek davranışını inceleyin.
5. Desteklenen bir YouTube video sayfasını açın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Age-Restriction-Bypass.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmeleri | `www.youtube.com`, `www.youtube-nocookie.com`, `m.youtube.com`, `music.youtube.com` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-start` |
| İzinler | `none` |
| Harici bağımlılık | Kaynağın kullandığı alternatif oynatma/proxy altyapısı |
| Kalıcı durum | Tarayıcı `localStorage` |

Userscript meta verileri GM API izni tanımlamaz. Kaynak kodunda sayfa bağlamına enjeksiyon mantığı bulunur.

## Harici İstekler ve Gizlilik

Kaynak, yalnızca YouTube'un standart oynatma yoluna dayanmak yerine alternatif oynatma altyapısı kullanır.

Bunun gizlilik ve güven açısından sonuçları vardır:

- Alternatif oynatma akışında video kimlikleri ve istek meta verileri üçüncü taraf altyapıya gönderilebilir.
- Üçüncü taraf proxy efem360 projesinin kontrolünde değildir.
- Proxy kullanılamaz hâle gelebilir, davranışını değiştirebilir veya geçerli istek biçimini desteklemeyi bırakabilir.
- Userscript, üçüncü tarafın saklama veya işleme uygulamaları hakkında garanti vermez.

Kurulumdan önce mevcut kaynak kodunu ve iletişim kurduğu hedefleri inceleyin. Bütün oynatma isteklerinin YouTube içinde kaldığını varsaymayın.

## Sınırlamalar ve Uyumluluk

1. **Erişim garantisi yoktur:** Alternatif yol bazı videolarda başarısız olabilir.
2. **Hizmet bağımlılığı:** Script harici altyapının kullanılabilirliğine bağlıdır.
3. **YouTube değişiklikleri:** Oynatıcı API'leri, istek biçimleri, kimlik doğrulama kontrolleri ve alan adı davranışları değişebilir.
4. **Hesap ve bölge kısıtlamaları:** Script hesap, bölge, hak sahibi veya sunucu tarafı kısıtlamalarının aşılacağını garanti etmez.
5. **Tarayıcı uyumluluğu:** Sayfa bağlamına enjeksiyon ve medya oynatma davranışı tarayıcıya ve userscript yöneticisine göre değişebilir.
6. **Gizlilik ödünleşimi:** Alternatif oynatma video kimliklerini veya istek ayrıntılarını üçüncü taraf servislere açıklayabilir.
7. **Video barındırma yoktur:** Script video dosyalarını barındırmaz veya kalıcı olarak saklamaz.
8. **Koşullar ve yerel hukuk:** Kullanıcılar geçerli platform koşullarını ve yerel yasal gereklilikleri değerlendirmekle sorumludur.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Video hâlâ yaş veya uyarı ekranı gösteriyor**

- Scriptin geçerli alan adında etkin olduğunu doğrulayın.
- Etkinleştirdikten sonra sayfayı yenileyin.
- Alternatif oynatma servisinin kullanılabilir olduğunu kontrol edin.
- Tarayıcı konsolunda istek veya enjeksiyon hatalarını inceleyin.

**Oynatma başlıyor ancak sonradan başarısız oluyor**

Alternatif yol değişmiş veya geçerli videoyu desteklemiyor olabilir. YouTube oynatma yanıt biçimini de değiştirebilir.

**Gömülü videoda etkisi yok**

Gömülü sayfanın meta verilerde tanımlı alan adlarından birini kullandığını doğrulayın. Bazı gömülü veya üçüncü taraf sarmalayıcılar eşleşmeyebilir.

## Güvenlik ve Bakım Notları

Bu script oynatma istekleriyle ve alternatif altyapıyla etkileşime girdiğinden:

- Yeni sürümü etkinleştirmeden önce harici hedefleri inceleyin.
- İlgisiz izinler eklemeyin.
- Üçüncü taraf bağımlılık açıklamalarını güncel tutun.
- Tarayıcı/userscript yöneticisi güncellemelerinden sonra sayfa bağlamına enjeksiyon yolunu yeniden kontrol edin.
- Kesin oynatma veya evrensel uyumluluk iddiasında bulunmayın.
- Harici yol veya depolama davranışı değişirse bu belgeyi güncelleyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve genel davranışı açıklar. Alternatif oynatma yolunun her kısıtlı video, tarayıcı, hesap veya bölgede test edildiği iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | Desteklenen YouTube alan adları için ilk belgelenmiş efem360 userscript uyarlaması. |

## Üst Proje Atfı

Kaynak kodundaki açıklamalar, temel uygulamanın [Simple YouTube Age Restriction Bypass](https://github.com/zerodytrash/Simple-YouTube-Age-Restriction-Bypass) projesinin dönüştürülmüş sürümü olduğunu belirtir. Bu deponun lisans bilgileriyle birlikte ilgili projenin lisans ve bildirimlerini de inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Yaş Sınırı Atlama` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*`<br>`https://www.youtube-nocookie.com/*`<br>`https://m.youtube.com/*`<br>`https://music.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-start` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass/efem360-YouTube-Age-Restriction-Bypass.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Age-Restriction-Bypass/efem360-YouTube-Age-Restriction-Bypass.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `XMLHttpRequest`, `setInterval`, `setTimeout`, `local/session storage`

Kaynakta tanımlanan örnek DOM seçicileri: `:scope > div`, `:scope > *`, `.notification-action-response-text`

Bu API ve seçiciler kaynak koddan çıkarılmıştır. Hedef sitenin DOM veya erişilebilirlik değişiklikleri bunların yeniden doğrulanmasını gerektirebilir.

### Depolama, Ağ ve Bağımlılıklar

Kaynakta sabit anahtarla kullanılan depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

Meta veride ayrıca `@connect` izni tanımlanmamıştır.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

### Manuel Doğrulama ve Bakım

1. Scripti eşleşen bir sayfada etkinleştirip başlangıç davranışını kontrol edin.
2. Ana özelliği hedef sayfa öğesi üzerinde doğrulayın.
3. DOM gözlemi varsa dinamik içerik ve SPA gezinmesi sonrasında yeniden çalışmayı kontrol edin.
4. Depolama varsa ayarların sayfa yenilemesinden sonra korunmasını doğrulayın.
5. Harici bağlantı veya bağımlılık varsa erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmadığını doğrulayın.
7. Site güncellemelerinde meta verileri ve seçicileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.

## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Age-Restriction-Bypass.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
