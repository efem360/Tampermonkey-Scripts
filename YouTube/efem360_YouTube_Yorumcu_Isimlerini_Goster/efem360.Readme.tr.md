# YouTube Yorumcu İsimlerini Göster

**Betik:** `efem360-YouTube-Yorumcu-Isimlerini-Goster.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Yorumlarda ve canlı sohbetlerde kanal adı yerine `@handle` görünmesi, yorum sahibini tanımayı zorlaştırabilir.

## Platformda tam olarak neyi değiştirir?

YouTube, YouTube Music, YouTube Studio ve canlı sohbetlerde uygun alanlarda kullanıcı adı yerine kanal adını gösterir.

## Nasıl çalışır?

Betik yorum/sohbet öğelerindeki kullanıcı etiketi ve kanal adı verilerini eşleştirir; dinamik yorumlar eklendikçe MutationObserver ile metinleri günceller.

## Nasıl kullanılır?

Desteklenen YouTube sayfalarını açın; yorum ve sohbet alanlarında kanal adı otomatik gösterilir. Panel veya kısayol yoktur.

## Kapsam ve sınırlamalar

Yalnızca sayfada kanal adı verisi mevcutsa dönüştürebilir. Embed ve bazı kimlik doğrulama sayfaları kapsam dışıdır; YouTube DOM değişiklikleri eşleşmeyi etkiler.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Yorumcu-Isimlerini-Goster.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Yorumcu-Isimlerini-Goster.js](./efem360-YouTube-Yorumcu-Isimlerini-Goster.js)
