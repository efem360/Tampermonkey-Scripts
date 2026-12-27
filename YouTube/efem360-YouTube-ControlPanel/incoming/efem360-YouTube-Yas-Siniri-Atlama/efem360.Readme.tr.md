# YouTube Yaş Sınırı Atlama

**Betik:** `efem360-YouTube-Yas-Siniri-Atlama.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Yaş kısıtlaması veya içerik uyarısı bulunan videolar bazı oynatma bağlamlarında ek doğrulama ekranı gösterebilir.

## Platformda tam olarak neyi değiştirir?

YouTube, YouTube Music ve gömülü oynatıcı içeriklerinde yaş/uyarı kontrolü kaynakta tanımlanan alternatif oynatma akışıyla aşmayı hedefler.

## Nasıl çalışır?

Betik sayfa başlangıcında YouTube video isteklerini ve oynatıcı yönlendirmelerini işler; bazı içerikler için alternatif video/oynatma adresi kullanır. Tercihler `SYARB_` önekiyle localStorage'da saklanır.

## Nasıl kullanılır?

Desteklenen video bağlantısını YouTube'da açın; betik uygun durumda alternatif oynatma akışını otomatik dener. Ayrı bir kullanıcı kısayolu tanımlı değildir.

## Kapsam ve sınırlamalar

Her yaş kısıtlı videonun açılacağı garanti edilmez. Bölgesel, hesap, hak sahibi ve YouTube tarafındaki erişim kontrolleri geçerlidir; kullanım yerel mevzuat ve platform şartlarına tabidir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Yas-Siniri-Atlama.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Yas-Siniri-Atlama.js](./efem360-YouTube-Yas-Siniri-Atlama.js)
