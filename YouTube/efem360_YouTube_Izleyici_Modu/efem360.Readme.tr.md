# YouTube İzleyici Modu

**Betik:** `efem360-YouTube-Izleyici-Modu.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube'da içerik üretici araçlarına ait Studio, yükleme ve oluşturma girişleri izleyici arayüzünde görünmeye devam edebilir.

## Platformda tam olarak neyi değiştirir?

Studio, yükleme ve oluşturma bağlantılarını/arayüz öğelerini gizler. `/studio`, `/upload` veya `/create` adreslerine gidilirse YouTube ana sayfasına yönlendirir.

## Nasıl çalışır?

Betik sayfadaki bağlantı adreslerini, aria-label/title ve görünen metinleri tarar; eşleşen öğelere gizleme sınıfı ekler. MutationObserver sonradan eklenen öğeleri de tarar.

## Nasıl kullanılır?

YouTube'u açın; üretici arayüzü girişleri otomatik gizlenir. Doğrudan Studio/yükleme/oluşturma yoluna giderseniz ana sayfaya yönlendirilirsiniz.

## Kapsam ve sınırlamalar

Metin eşleştirmesi `create`, `oluştur`, `upload` ve `video yükle` ifadelerine dayanır; bu ifadeleri içeren başka öğeler de gizlenebilir. Yalnızca `www.youtube.com` eşleşir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Izleyici-Modu.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Izleyici-Modu.js](./efem360-YouTube-Izleyici-Modu.js)
