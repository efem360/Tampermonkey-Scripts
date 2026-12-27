# YouTube Akıllı Otomatik Beğeni

**Betik:** `efem360-YouTube-Akilli-Otomatik-Begeni.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Videonun belirli bir bölümünü izledikten sonra beğenmek için videoyu takip edip beğeni düğmesine elle basmak gerekir.

## Platformda tam olarak neyi değiştirir?

Video izlenme yüzdesi belirlenen eşiğe ulaştığında videoyu otomatik beğenir; hedef yüzdesini oynatıcı çubuğunda gösterir ve beğeni/izleme istatistiklerini tutar.

## Nasıl çalışır?

Oynatıcı süresinden izlenme oranını hesaplar, YouTube'un beğeni düğmesini bulur ve hedefe ulaşıldığında tıklama işlemi yapar. Eşik, hata ayıklama tercihi ve istatistikler Tampermonkey depolamasında saklanır.

## Nasıl kullanılır?

Yalnızca video izleme sayfasında çalışır. Betiğin menü komutuyla veya eklediği panelden hedef izlenme yüzdesini ayarlayın; hedefe ulaşıldığında otomatik beğeni gerçekleşir.

## Kapsam ve sınırlamalar

Beğeni, hesabınız adına YouTube'a gönderilen gerçek bir kullanıcı işlemidir. Varsayılan eşik %50'dir. Yanlışlıkla beğeni oluşmasını istemiyorsanız betiği devre dışı bırakın veya eşiği değiştirin.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Akilli-Otomatik-Begeni.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Akilli-Otomatik-Begeni.js](./efem360-YouTube-Akilli-Otomatik-Begeni.js)
