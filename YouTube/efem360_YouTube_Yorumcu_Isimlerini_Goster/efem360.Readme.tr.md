# YouTube Yorumcu İsimlerini Göster

**Betik:** `efem360-YouTube-Yorumcu-Isimlerini-Goster.js`  
**Platform:** YouTube, YouTube Music, YouTube Studio and live chat

## Hangi sorunu çözer?

Yorum ve canlı sohbetlerde kanal adı yerine @handle görünmesi yorum sahibini tanımayı zorlaştırabilir.

## Platformda tam olarak neyi değiştirir?

YouTube, YouTube Music, YouTube Studio ve canlı sohbetlerde uygun alanlarda @handle yerine kanal adını gösterir.

## Nasıl çalışır?

Yorum/sohbet öğelerindeki kullanıcı etiketi ve kanal adı verilerini eşleştirir; yeni eklenen yorumları MutationObserver ile günceller.

## Nasıl kullanılır?

Desteklenen YouTube, Music veya Studio sayfasını açın. Kanal adı verisi bulunan yorum ve sohbet alanları otomatik dönüştürülür.

## Kapsam ve sınırlamalar

Kanal adı verisi sayfada mevcut olmalıdır. Embed ve bazı kimlik doğrulama sayfaları kapsam dışıdır; YouTube DOM değişiklikleri eşleşmeyi etkiler.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Yorumcu-Isimlerini-Goster.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Yorumcu-Isimlerini-Goster.js)
