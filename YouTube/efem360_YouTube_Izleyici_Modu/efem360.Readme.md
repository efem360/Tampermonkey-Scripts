# YouTube İzleyici Modu

**Script:** `efem360-YouTube-Izleyici-Modu.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube'da içerik üretici araçlarına ait Studio, yükleme ve oluşturma girişleri izleyici arayüzünde görünmeye devam edebilir.

## What exactly changes on the platform?

Studio, yükleme ve oluşturma bağlantılarını/arayüz öğelerini gizler. `/studio`, `/upload` veya `/create` adreslerine gidilirse YouTube ana sayfasına yönlendirir.

## How does it work?

Betik sayfadaki bağlantı adreslerini, aria-label/title ve görünen metinleri tarar; eşleşen öğelere gizleme sınıfı ekler. MutationObserver sonradan eklenen öğeleri de tarar.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Izleyici-Modu.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Metin eşleştirmesi `create`, `oluştur`, `upload` ve `video yükle` ifadelerine dayanır; bu ifadeleri içeren başka öğeler de gizlenebilir. Yalnızca `www.youtube.com` eşleşir.

## Source

[efem360-YouTube-Izleyici-Modu.js](./efem360-YouTube-Izleyici-Modu.js)
