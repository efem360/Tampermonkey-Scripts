# Master Hub 2.3.0 Yedek Sürümü

**Betik:** `Master-Hub-2.3.0-backup.user.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Arşiv sürümü

## Hangi sorunu çözer?

Master Hub 2.3 serisindeki modül bütünleşmesini ve eski sürüm davranışlarını korumak gerekir.

## Platformda tam olarak neyi değiştirir?

2.3.0 sürümünün arşiv kopyasıdır. Dosyada merkezi panelle birlikte abonelik vurgulama/filtreleme, canlı sohbet, hız kontrolü, Katıl'a özel içerik gizleme, kompakt görünüm, Music kontrolleri, otomatik özet ve diğer yardımcı modüllere ait ayrı userscript blokları bulunur.

## Nasıl çalışır?

Dosya birden fazla userscript metadata bloğu ve modül kodu içerir; her blok kendi eşleşme/izin tanımlarına göre çalışır. Modül ayarları Tampermonkey depolamasını, bazı modüller Gist ve Return YouTube Dislike servislerini kullanır.

## Nasıl kullanılır?

Bu yedek dosyayı yalnızca 2.3.0 bütünleşik paketini geri yüklemek/incelemek için kullanın. Tampermonkey'in çoklu userscript bloklarını destekleyen sürümünde kurulum yapın.

## Kapsam ve sınırlamalar

Arşiv kopyasıdır. Güncel Master Hub ile birlikte etkinleştirilmesi çakışma ve çift işlem oluşturabilir. Harici servisler, YouTube arayüzü ve her modülün kendi koşulları geçerlidir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Master-Hub-2.3.0-backup.user.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Master-Hub-2.3.0-backup.user.js](./Master-Hub-2.3.0-backup.user.js)
