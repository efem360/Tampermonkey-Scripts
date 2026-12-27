# YouTube Otomatik Özetleyici

**Script:** `Youtube-Otomatik-Soru-Sordur.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Videonun özetini almak için YouTube'un Soru/Ask panelini elle açıp her videoda istem göndermek gerekir.

## What exactly changes on the platform?

YouTube izleme sayfasındaki Ask/Soru panelini otomatik açar ve seçilen dilde özet istemi gönderir. Kısayollarla panel, sohbet ve otomatik çalışma davranışlarını yönetir.

## How does it work?

Betik YouTube'un yerel Ask panelindeki düğme ve giriş alanlarını bulur, paneli açar, özet istemini yazar ve gönderir. Otomatik durum, dil/istem ve bazı görünüm tercihlerini localStorage'da saklar.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Youtube-Otomatik-Soru-Sordur.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Ask özelliğinin hesabınızda ve arayüzünüzde kullanılabilir olması gerekir. YouTube'un panel etiketleri veya giriş yapısı değişirse otomasyon çalışmayabilir. İstem gönderimi YouTube'un kendi özelliğini kullanır; bağımsız bir yapay zekâ servisi sağlamaz.

## Source

[Youtube-Otomatik-Soru-Sordur.js](./Youtube-Otomatik-Soru-Sordur.js)
