# Master Hub 2.3.1 Yedek Sürümü

**Betik:** `Master-Hub-2.3.1-backup.user.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Arşiv sürümü

## Hangi sorunu çözer?

2.3.1 sürümündeki bütünleşik modül paketini koruyup önceki sürümle karşılaştırmak gerekir.

## Platformda tam olarak neyi değiştirir?

Master Hub 2.3.1 arşividir. Merkezi panel ve dosyada ayrı metadata bloklarıyla tanımlanan YouTube yardımcı modüllerini bir arada tutar.

## Nasıl çalışır?

Dosya çoklu userscript bloklarından oluşur. Her blok kendi `@match` ve izinleriyle ilgili YouTube yüzeyinde çalışır; ortak panel tercihleri userscript depolamasına yazılır.

## Nasıl kullanılır?

2.3.1 sürümünü özellikle geri yüklemek veya kaynak karşılaştırması yapmak için kurun. Güncel Master Hub ile eşzamanlı çalıştırmayın.

## Kapsam ve sınırlamalar

Yedek sürümdür; güncel sürüm değildir. YouTube'un değişen DOM/API yapısı ve harici servisler nedeniyle bazı modüller artık beklenen sonucu vermeyebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Master-Hub-2.3.1-backup.user.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Master-Hub-2.3.1-backup.user.js](./Master-Hub-2.3.1-backup.user.js)
