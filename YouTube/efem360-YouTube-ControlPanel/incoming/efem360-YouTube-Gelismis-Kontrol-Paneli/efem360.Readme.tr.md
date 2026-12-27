# YouTube Gelişmiş Kontrol Paneli

**Betik:** `efem360-YouTube-Gelismis-Kontrol-Paneli.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

Yorum sıralama, filtreleme, oynatıcı ve sayfa görünümü ayarlarını ayrı ayrı yönetmek zahmetlidir.

## Platformda tam olarak neyi değiştirir?

Gelişmiş yorum sıralama/filtreleme, açılır yorum penceresi ve oynatıcı/arayüz kontrol seçenekleri sunar.

## Nasıl çalışır?

Sayfaya ayar arayüzleri ekler, kullanıcı tercihlerini saklar ve MutationObserver ile dinamik YouTube bileşenlerini işler. Kaynakta özelleştirilebilir oynatıcı kısayolları bulunur.

## Nasıl kullanılır?

Kurulumdan sonra YouTube'da betiğin ayar menüsünü açın. Yorum, oynatıcı veya görünüm bölümlerindeki seçenekleri buradan yapılandırın.

## Kapsam ve sınırlamalar

YouTube DOM/API yapısına bağımlıdır. Bazı seçenekler ek kaynak veya API anahtarı yapılandırması isteyebilir; tüm ayarlar her sayfa türünde çalışmaz.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Gelismis-Kontrol-Paneli.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Gelismis-Kontrol-Paneli.js)
