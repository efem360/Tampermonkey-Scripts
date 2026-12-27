# YouTube İzleyici Modu

**Betik:** `efem360-YouTube-Izleyici-Modu.js`  
**Platform:** YouTube

## Hangi sorunu çözer?

İzleyici arayüzünde Studio, yükleme ve içerik oluşturma bağlantıları görünmeye devam edebilir.

## Platformda tam olarak neyi değiştirir?

Studio, yükleme ve oluşturma bağlantılarını/arayüz öğelerini gizler. `/studio`, `/upload` veya `/create` yollarına gidilirse YouTube ana sayfasına yönlendirir.

## Nasıl çalışır?

Bağlantı adreslerini, aria-label/title ve görünen metinleri tarar; eşleşen öğelere gizleme sınıfı ekler. MutationObserver sonradan eklenen öğeleri de tarar.

## Nasıl kullanılır?

YouTube'u açın; üretici araçları girişleri otomatik gizlenir. Doğrudan Studio/yükleme/oluşturma yoluna gidildiğinde ana sayfaya dönülür.

## Kapsam ve sınırlamalar

Metin eşleştirmesi `create`, `oluştur`, `upload` ve `video yükle` ifadelerine dayanır; benzer metinli başka öğeler de gizlenebilir. Yalnızca www.youtube.com kapsamındadır.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Izleyici-Modu.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Izleyici-Modu.js)
