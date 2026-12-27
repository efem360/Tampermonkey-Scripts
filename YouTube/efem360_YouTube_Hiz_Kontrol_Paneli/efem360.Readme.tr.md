# YouTube Hız Kontrol Paneli

**Betik:** `efem360-YouTube-Hiz-Kontrol-Paneli.js`  
**Platform:** YouTube / YouTube Music  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

YouTube oynatma hızı menüsü sınırlı adımlarla seçim yapmayı gerektirebilir.

## Platformda tam olarak neyi değiştirir?

Oynatıcı kontrol çubuğuna 0.5x adımlarla 5.0x'e kadar hız seçme düğmeleri ekler.

## Nasıl çalışır?

Betik oynatıcı kontrol alanını bulur, hız seçenekleri için düğmeler ekler ve tıklanan değeri HTML video öğesinin playbackRate özelliğine uygular. MutationObserver oynatıcı yeniden oluşturulduğunda düğmeleri ekler.

## Nasıl kullanılır?

Video açın ve oynatıcı kontrol çubuğundaki hız düğmelerinden istediğiniz değeri seçin. Hız doğrudan oynatıcıya uygulanır.

## Kapsam ve sınırlamalar

YouTube oynatıcı kontrol çubuğunun DOM yapısına bağlıdır. Tarayıcı veya video öğesi hız sınırları geçerlidir; ses tonu ve senkronizasyon çok yüksek hızlarda değişebilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `efem360-YouTube-Hiz-Kontrol-Paneli.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [efem360-YouTube-Hiz-Kontrol-Paneli.js](./efem360-YouTube-Hiz-Kontrol-Paneli.js)
