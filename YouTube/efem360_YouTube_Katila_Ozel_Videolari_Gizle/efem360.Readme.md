# YouTube Katıla Özel Videoları Gizle

**Script:** `efem360-YouTube-Katila-Ozel-Videolari-Gizle.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Üyelik gerektiren Katıl'a özel videolar ana sayfa ve öneri kartlarında görünerek herkese açık içeriklerden ayrılmayı zorlaştırabilir.

## What exactly changes on the platform?

YouTube masaüstü ve mobil arayüzünde Members only/Katıla özel rozeti taşıyan video kartlarını gizler.

## How does it work?

Betik video kartlarındaki rozetin aria-label/metnini kontrol eder, eşleşen kartı gizler ve DOM değişikliklerini izleyerek yeni kartlara da uygular.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Katila-Ozel-Videolari-Gizle.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Rozet metninin/etiketinin YouTube tarafından nasıl sunulduğuna bağlıdır. Üyelik rozeti olmayan içerikler filtrelenmez; YouTube arayüz değişiklikleri algılamayı etkileyebilir.

## Source

[efem360-YouTube-Katila-Ozel-Videolari-Gizle.js](./efem360-YouTube-Katila-Ozel-Videolari-Gizle.js)
