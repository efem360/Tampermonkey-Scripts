# YouTube Music Kontrol Merkezi

**Betik:** `efem360-YouTube-Music-Kontrol-Merkezi.js`  
**Platform:** YouTube Music

## Hangi sorunu çözer?

YouTube Music'te ses, tema, tekrar ve oynatma davranışları için merkezi özelleştirme alanı bulunmaz.

## Platformda tam olarak neyi değiştirir?

Yüzen panelden tema, otomatik duraklatmayı engelleme, reklam atlama, 5 bantlı EQ, tek parça tekrarı ve Opus/IndexedDB önbelleğini yönetir.

## Nasıl çalışır?

Tercihleri localStorage'da, ses parçalarının yerel önbelleğini IndexedDB'de tutar. YouTube Music oynatıcısını ve dinamik arayüzü izler.

## Nasıl kullanılır?

music.youtube.com'da yüzen kontrol panelini açın. Tema, EQ, tekrar, önbellek ve oynatma seçeneklerini panelden değiştirin.

## Kapsam ve sınırlamalar

Önbellek yerel disk alanı kullanır. Ses akışı ve oynatıcı altyapısı değişirse EQ, Opus önbelleği, reklam atlama veya duraklatma kontrolü etkilenebilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-YouTube-Music-Kontrol-Merkezi.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-YouTube-Music-Kontrol-Merkezi.js)
