# YouTube Otomatik Özetleyici

**Betik:** `Youtube-Otomatik-Soru-Sordur.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Videonun özetini almak için YouTube'un Soru/Ask panelini elle açıp her videoda istem göndermek gerekir.

## Platformda tam olarak neyi değiştirir?

YouTube izleme sayfasındaki Ask/Soru panelini otomatik açar ve seçilen dilde özet istemi gönderir. Kısayollarla panel, sohbet ve otomatik çalışma davranışlarını yönetir.

## Nasıl çalışır?

Betik YouTube'un yerel Ask panelindeki düğme ve giriş alanlarını bulur, paneli açar, özet istemini yazar ve gönderir. Otomatik durum, dil/istem ve bazı görünüm tercihlerini localStorage'da saklar.

## Nasıl kullanılır?

Video sayfasını açın. Kısayollar: Alt+S otomatik özeti aç/kapat; Alt+R şimdi çalıştır; Alt+X Ask panelini kapat; Alt+C canlı sohbeti değiştir; Alt+Shift+C bu video için sohbeti gizle/göster; Alt+P özel istem; Alt+O oynatma listesi davranışı; Alt+H tanılama; Alt+Q sıradaki ilk öğeyi kaldırır.

## Kapsam ve sınırlamalar

Ask özelliğinin hesabınızda ve arayüzünüzde kullanılabilir olması gerekir. YouTube'un panel etiketleri veya giriş yapısı değişirse otomasyon çalışmayabilir. İstem gönderimi YouTube'un kendi özelliğini kullanır; bağımsız bir yapay zekâ servisi sağlamaz.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Youtube-Otomatik-Soru-Sordur.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Youtube-Otomatik-Soru-Sordur.js](./Youtube-Otomatik-Soru-Sordur.js)
