# YouTube Akıllı Otomatik Beğeni

**Script:** `efem360-YouTube-Akilli-Otomatik-Begeni.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Videonun belirli bir bölümünü izledikten sonra beğenmek için videoyu takip edip beğeni düğmesine elle basmak gerekir.

## What exactly changes on the platform?

Video izlenme yüzdesi belirlenen eşiğe ulaştığında videoyu otomatik beğenir; hedef yüzdesini oynatıcı çubuğunda gösterir ve beğeni/izleme istatistiklerini tutar.

## How does it work?

Oynatıcı süresinden izlenme oranını hesaplar, YouTube'un beğeni düğmesini bulur ve hedefe ulaşıldığında tıklama işlemi yapar. Eşik, hata ayıklama tercihi ve istatistikler Tampermonkey depolamasında saklanır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Akilli-Otomatik-Begeni.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Beğeni, hesabınız adına YouTube'a gönderilen gerçek bir kullanıcı işlemidir. Varsayılan eşik %50'dir. Yanlışlıkla beğeni oluşmasını istemiyorsanız betiği devre dışı bırakın veya eşiği değiştirin.

## Source

[efem360-YouTube-Akilli-Otomatik-Begeni.js](./efem360-YouTube-Akilli-Otomatik-Begeni.js)
