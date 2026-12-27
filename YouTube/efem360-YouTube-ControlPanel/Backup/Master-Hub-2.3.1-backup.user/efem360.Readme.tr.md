# Master Hub 2.3.1 Yedek Sürümü

**Betik:** `Master-Hub-2.3.1-backup.user.js`  
**Platform:** YouTube, YouTube Music and Studio

## Hangi sorunu çözer?

2.3.1 sürümündeki birleşik modül paketini koruyup diğer sürümlerle karşılaştırmak gerekir.

## Platformda tam olarak neyi değiştirir?

Master Hub 2.3.1 arşividir; merkezi panel ve dosyada ayrı metadata bloklarıyla tanımlanan YouTube yardımcı modüllerini bir arada tutar.

## Nasıl çalışır?

Çoklu userscript blokları her modülün kendi `@match` ve izinlerini belirler. Panel ve modüller Tampermonkey depolamasını, bazıları harici servisleri kullanır.

## Nasıl kullanılır?

Yalnızca 2.3.1 sürümünü geri yüklemek veya kaynak karşılaştırması yapmak için kurun. Güncel sürümle aynı anda çalıştırmayın.

## Kapsam ve sınırlamalar

Arşiv sürümüdür. YouTube DOM/API değişiklikleri ve modüllerin harici bağımlılıkları bazı işlevleri bozabilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `Master-Hub-2.3.1-backup.user.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./Master-Hub-2.3.1-backup.user.js)
