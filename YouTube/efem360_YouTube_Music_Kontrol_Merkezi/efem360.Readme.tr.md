# YouTube Music Kontrol Merkezi

**Betik:** `efem360-YouTube-Music-Kontrol-Merkezi.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube Music'te tema, ses ve tekrar gibi davranışlar için tek bir özelleştirme noktası yoktur.

## Platformda tam olarak neyi değiştirir?

Yüzen panel üzerinden tema, otomatik duraklatmayı engelleme, reklam atlama, 5 bantlı ekolayzır, tek parça tekrarı ve Opus/IndexedDB ses önbelleğini yönetir.

## Nasıl çalışır?

Tercihler localStorage'da saklanır; ses önbelleği IndexedDB kullanır. Betik YouTube Music oynatıcı ve sayfa öğelerini izleyerek kontrolleri ekler ve ses akışına müdahale eder.

## Nasıl kullanılır?

music.youtube.com'da yüzen kontrol panelini açın. Tema, EQ, tekrar, önbellek ve oynatma ayarlarını panelden yönetin; panel konumu ve tercihler tarayıcıda korunur.

## Kapsam ve sınırlamalar

Ses önbelleği yerel disk alanı kullanır. YouTube Music'in akış/oynatıcı altyapısındaki değişiklikler EQ, Opus önbelleği, reklam atlama ve duraklatma müdahalelerini etkileyebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Music-Kontrol-Merkezi.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Music-Kontrol-Merkezi.js](./efem360-YouTube-Music-Kontrol-Merkezi.js)
