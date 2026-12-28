# YouTube Dil Seçimi

**Betik:** `efem360-YouTube-Language-Selector.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

YouTube arayüz dilini değiştirmek için hesap veya çerez ayarları arasında gezinmek gerekebilir.

## Platformda tam olarak neyi değiştirir?

YouTube URL'sindeki `hl` dil tercihini değiştirerek arayüz dilini seçmeye yönelik kontrol sağlar.

## Nasıl çalışır?

Seçilen dil kodunu YouTube adresindeki `hl` parametresine uygular; arayüz dilini YouTube'un kendi tercih mekanizması belirler.

## Nasıl kullanılır?

YouTube sayfasında betiğin dil seçimi kontrolünü kullanın. Seçim `hl` parametresi üzerinden uygulanır.

## Kapsam ve sınırlamalar

Arayüz dilini değiştirir; ses, altyazı veya ülke/bölge tercihini değiştirmez. YouTube'un desteklediği dil kodları geçerlidir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Language-Selector.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Language-Selector.js)
