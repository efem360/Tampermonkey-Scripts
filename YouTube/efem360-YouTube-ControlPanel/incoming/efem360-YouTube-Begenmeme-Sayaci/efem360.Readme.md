# YouTube Beğenmeme Sayacı

**Script:** `efem360-YouTube-Begenmeme-Sayaci.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

YouTube beğenmeme sayısını standart arayüzde göstermediği için kullanıcıların tahmini sayıya erişmesi zordur.

## What exactly changes on the platform?

Video ve Shorts arayüzüne beğenmeme sayısı/oy durumu göstergesi ekler; beğeni ve beğenmeme geçişlerini izleyip görünümü günceller.

## How does it work?

YouTube'un beğeni düğmesi ve video kimliği gibi arayüz verilerini izler; oy durumunu ve sayı bilgisini hesaplayıp ek düğme/gösterge oluşturur. Tercih ve erişim bilgilerini userscript depolamasında saklar.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Begenmeme-Sayaci.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Sayıların kaynağı ve doğruluğu kullanılan Return YouTube Dislike verisine/erişimine bağlıdır; resmi YouTube sayısı değildir. API erişimi veya DOM değişikliği göstergenin görünmesini engelleyebilir.

## Source

[efem360-YouTube-Begenmeme-Sayaci.js](./efem360-YouTube-Begenmeme-Sayaci.js)
