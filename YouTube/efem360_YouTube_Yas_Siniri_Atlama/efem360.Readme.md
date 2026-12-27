# YouTube Yaş Sınırı Atlama

**Script:** `efem360-YouTube-Yas-Siniri-Atlama.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Yaş kısıtlaması veya içerik uyarısı bulunan videolar bazı oynatma bağlamlarında ek doğrulama ekranı gösterebilir.

## What exactly changes on the platform?

YouTube, YouTube Music ve gömülü oynatıcı içeriklerinde yaş/uyarı kontrolü kaynakta tanımlanan alternatif oynatma akışıyla aşmayı hedefler.

## How does it work?

Betik sayfa başlangıcında YouTube video isteklerini ve oynatıcı yönlendirmelerini işler; bazı içerikler için alternatif video/oynatma adresi kullanır. Tercihler `SYARB_` önekiyle localStorage'da saklanır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Yas-Siniri-Atlama.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Her yaş kısıtlı videonun açılacağı garanti edilmez. Bölgesel, hesap, hak sahibi ve YouTube tarafındaki erişim kontrolleri geçerlidir; kullanım yerel mevzuat ve platform şartlarına tabidir.

## Source

[efem360-YouTube-Yas-Siniri-Atlama.js](./efem360-YouTube-Yas-Siniri-Atlama.js)
