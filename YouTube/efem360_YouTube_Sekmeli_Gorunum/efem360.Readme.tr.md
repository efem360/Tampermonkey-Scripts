# YouTube Sekmeli Görünüm

**Betik:** `efem360-YouTube-Sekmeli-Gorunum.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Açıklama, yorum ve önerileri aynı anda sayfada göstermek video alanını daraltır.

## Platformda tam olarak neyi değiştirir?

YouTube video sayfasında açıklama, yorumlar ve önerileri sağ panelde sekmeler halinde sunar; seçilen sekmeyi saklar.

## Nasıl çalışır?

Mevcut YouTube sayfa bileşenlerini sekmeli bir panel içinde düzenler; aktif sekme değerini userscript depolamasında, yoksa localStorage'da saklar. MutationObserver sayfa geçişlerini takip eder.

## Nasıl kullanılır?

Video sayfasını açın ve sağ paneldeki Açıklama, Yorumlar veya Öneriler sekmesini seçin. Son seçiminiz sonraki sayfada korunur.

## Kapsam ve sınırlamalar

Bağımsız sürümdür. YouTube'un sayfa bileşenleri ve embed düzeni değişirse panelin yerleşimi/sekme içeriği etkilenebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Sekmeli-Gorunum.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Sekmeli-Gorunum.js](./efem360-YouTube-Sekmeli-Gorunum.js)
