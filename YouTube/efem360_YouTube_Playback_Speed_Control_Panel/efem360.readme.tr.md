<div align="center">

# ✦ efem360 YouTube Hız Kontrol Paneli

### 0.5x ile 5.0x Arasında Oynatma Hızı Seçimi

**YouTube oynatıcı çubuğuna 0.5x adımlarla oynatma hızı kontrolleri ekleyen userscript.**

[![Platform](https://img.shields.io/badge/Platform-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![Sürüm](https://img.shields.io/badge/Sürüm-1.0.0-2563EB?style=for-the-badge)](./efem360-YouTube-Playback-Speed-Control-Panel.js)
[![Tür](https://img.shields.io/badge/Tür-Userscript-00485B?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts)

**Geliştiren Kemal Kalender · efem360**

[English](./efem360.readme.md)

[Temel Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

YouTube'un yerleşik hız menüsü sınırlı sayıda oynatma hızı seçeneği sunar. Bu userscript oynatıcı çubuğuna kompakt bir hız kontrolü ekleyerek izleyicinin 0.5x ile 5.0x arasında seçim yapmasını sağlar.

Seçilen değer geçerli HTML video öğesine `playbackRate` özelliği üzerinden uygulanır.

<a id="guide-features"></a>

## Temel Özellikler

- YouTube oynatıcı çubuğuna oynatma hızı kontrolü ekler.
- 0.5x adımlarla on hız değeri sunar.
- 0.5x ile 5.0x aralığını destekler.
- Varsayılan seçili hız 1.0x'tir.
- Seçilen hızı geçerli video öğesine uygular.
- Hız değiştiğinde görünür kontrol durumunu günceller.
- Oynatıcı değişikliklerini izler ve aynı videoda yinelenen kontrolü önler.
- Harici API veya kalıcı depolama gerektirmez.

## Kullanılabilir Hızlar

| Değer | Oynatma hızı |
|---|---|
| 0.5x | Yarım hız |
| 1.0x | Normal hız |
| 1.5x | 1,5 kat |
| 2.0x | İki kat |
| 2.5x | 2,5 kat |
| 3.0x | 3 kat |
| 3.5x | 3,5 kat |
| 4.0x | 4 kat |
| 4.5x | 4,5 kat |
| 5.0x | 5 kat |

Hız listesi kaynak kodunda tanımlanmıştır. Varsayılan indeks 1.0x değerini gösterir.

## Çalışma Şekli

1. Userscript document-idle aşamasından sonra başlar.
2. Geçerli video öğesini bulur.
3. Oynatıcı arayüzüne hız kontrolü ekler.
4. İzleyici bir hız seçtiğinde script seçili indeksi günceller.
5. İlgili değeri `video.playbackRate` özelliğine atar.
6. Görünür hız göstergesini günceller.
7. İzlenen video kümesi aynı videoya yinelenen kontrol kurulmasını önlemeye yardımcı olur.

Script tarayıcının mevcut video öğesini kontrol eder. Medya dosyasını dönüştürmez veya değiştirmez.

<a id="guide-installation"></a>

## Kurulum

1. Bir userscript yöneticisi kurup etkinleştirin.
2. Aşağıdaki kaynak dosyasını açın.
3. Userscript'i yöneticinize ekleyin.
4. YouTube üzerinde etkinleştirin.
5. Bir video açıp oynatıcı çubuğundaki hız kontrolünü kullanın.

[Userscript kaynak kodunu aç / kur](./efem360-YouTube-Playback-Speed-Control-Panel.js)

## Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://www.youtube.com/*` |
| Sürüm | `1.0.0` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `none` |
| Harici API | Yok |
| Kalıcı depolama | Yok |

## Gizlilik ve Veri İşleme

- Hesap bilgisi toplanmaz.
- Harici servisle iletişim kurulmaz.
- Ağ isteği başlatılmaz.
- Oynatma tercihi kalıcı olarak saklanmaz.
- Geçerli video öğesinin oynatma hızı özelliği değiştirilir.

## Uyumluluk

Userscript `www.youtube.com` alan adını hedefler ve mevcut oynatıcı çubuğu DOM yapısına ve HTML video öğesine bağlıdır.

Tarayıcı medya uygulamaları çok yüksek oynatma hızlarına pratik sınırlar koyabilir. Bir hız seçeneğinin gösterilmesi her video/tarayıcı birleşiminde o hızda sorunsuz oynatma garantisi vermez.

<a id="guide-limits"></a>

## Sınırlamalar

1. **Oynatıcı bağımlılığı:** YouTube oynatıcı çubuğunu veya kontrol ekleme noktalarını değiştirebilir.
2. **Tarayıcı sınırları:** Yüksek hızlar tarayıcı veya medya hattı tarafından kısıtlanabilir.
3. **Video değişimi:** Yeni video öğesi için kontrolün yeniden başlatılması gerekebilir.
4. **Kalıcı hız yoktur:** Mevcut uygulamada kayıtlı hız tercihi belgelenmemiştir.
5. **Harici oynatma motoru yoktur:** Script tarayıcının yerel video oynatma hızı özelliğini kullanır.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Hız kontrolü görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- YouTube izleme sayfasını yenileyin.
- Geçerli oynatıcıda video öğesinin yüklendiğini kontrol edin.
- YouTube'un oynatıcı çubuğu yapısını değiştirip değiştirmediğini inceleyin.

**Hız değeri değişiyor ancak oynatma değişmiyor**

Tarayıcı veya medya hattı geçerli oynatma durumunda seçilen hızı desteklemiyor olabilir. Daha düşük bir hız deneyin.

**Kontrol birden fazla kez görünüyor**

Kaynak kodu yinelenen başlatma koruması içerir. YouTube oynatıcıyı değiştirme biçimini güncellerse video bağlama mantığının düzenlenmesi gerekebilir.

## Geliştirme ve Bakım

Scripti güncellerken:

- Hız dizisini ve belgeyi eş zamanlı tutun.
- Amaçlanan davranış değişmedikçe 1.0x varsayılanını koruyun.
- Seçilen hızın geçerli video öğesine uygulandığını doğrulayın.
- YouTube arayüzü güncellemelerinden sonra oynatıcı çubuğuna eklemeyi yeniden kontrol edin.
- Tarayıcının 5.0x hızda sorunsuz oynatmayı garanti ettiğini iddia etmeyin.

## Doğrulama Durumu

Bu belge mevcut kaynak meta verilerini ve hız yapılandırmasını açıklar. Her hızda ve her tarayıcıda canlı oynatma testi yapıldığı iddiasında bulunmaz.

## Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 1.0.0 | 0.5x ile 5.0x arasında on oynatıcı çubuğu hız seçeneği içeren ilk belgelenmiş sürüm. |

## Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 YouTube Hız Kontrol Paneli` |
| Sürüm | `1.0.0` |
| Eşleşen adresler | `https://www.youtube.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Playback_Speed_Control_Panel/efem360-YouTube-Playback-Speed-Control-Panel.js` |

### Tarayıcı API'leri ve DOM Entegrasyonu

Kaynakta görülen API'ler: `MutationObserver`, `setTimeout`

Örnek DOM seçicileri: `video`, `.ytp-right-controls`

### Depolama, Ağ ve Bağımlılıklar

Sabit anahtarlı depolama adları: Sabit anahtarlı kalıcı depolama çağrısı bulunmadı.

Meta veride `@connect` izni tanımlanmamıştır.

Meta veride `@require` bağımlılığı yoktur.

### Manuel Doğrulama ve Bakım

1. Eşleşen sayfada başlangıç ve ana özelliği kontrol edin.
2. DOM gözlemi varsa dinamik içerik ve SPA gezinmesini test edin.
3. Depolama varsa yeniden yükleme sonrasında kalıcılığı doğrulayın.
4. Harici izin ve bağımlılıkların erişilebilirliğini kontrol edin.
5. Hariç tutulan URL'lerde çalışmadığını doğrulayın.
6. Site güncellemelerinde seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodu incelemesine dayanır; canlı tarayıcı testi yapıldığı anlamına gelmez.
## Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-YouTube-Playback-Speed-Control-Panel.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>
