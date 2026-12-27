# WhatsApp Çeviri Merkezi

WhatsApp Web için kişi bazlı dil ayarları, gelen mesaj çevirisi ve gönderilecek mesajları hedef dile çevirme özellikleri sağlayan Tampermonkey kullanıcı betiğidir.

## Hangi sorunu çözer?

Farklı dillerde yazışırken gelen mesajları ve gönderilecek metinleri ayrı bir çeviri aracına taşımadan WhatsApp Web içinde çevirmeyi amaçlar. Kaynak ve hedef dil ayarları sohbet/kişi bazında saklanır.

## Özellikler

- Sohbet başlığına çeviri ayarları düğmesi ekler.
- Kaynak ve hedef dil seçimi sunar.
- Dil listesinde Google Translate tarafından desteklenen çok sayıda dil bulunur.
- Ayarları aktif sohbet adına göre Tampermonkey depolamasında saklar.
- Otomatik çeviri seçeneğiyle gelen mesajlara tıklanınca çeviri ekler.
- Yazılan metni bekleme süresi sonunda otomatik olarak çevirir.
- Çeviri sonucunu WhatsApp mesaj alanına aktarabilir.
- Enter ile çevrilmiş mesajı göndermeyi, Shift+Enter ile yeni satır eklemeyi destekler.
- Sohbet arayüzü yeniden oluşturulduğunda bileşenleri MutationObserver ile yeniden kontrol eder.

## Nasıl kullanılır?

1. Betiği Tampermonkey'e yükleyin ve WhatsApp Web'i yenileyin.
2. Bir sohbet açın.
3. Sohbet başlığındaki çeviri simgesine tıklayın.
4. Kaynak ve hedef dilleri seçin.
5. Otomatik çeviriyi etkinleştirin veya devre dışı bırakın.
6. Gelen bir mesaja tıklayarak çevirisini görüntüleyin.
7. Betiğin alt mesaj alanına metin yazın; çeviri otomatik hazırlanır.
8. Enter tuşu çevrilmiş metni WhatsApp üzerinden göndermeyi dener. Shift+Enter satır ekler.

## Nasıl çalışır?

- Çeviri istekleri `https://translate.googleapis.com/translate_a/single` uç noktasına gönderilir.
- İstekler Tampermonkey'in `GM_xmlhttpRequest` API'siyle yapılır.
- Kişi bazlı tercihler `GM_getValue` ve `GM_setValue` ile saklanır.
- WhatsApp arayüzündeki sohbet başlığı, mesaj alanı ve mesaj metinleri DOM seçicileriyle bulunur.
- Gelen mesaj çevirileri aynı oturum içinde önbelleğe alınır.

## Kapsam ve sınırlamalar

- Çeviri hizmeti Google Translate'in web uç noktasını kullanır; bu uç nokta resmî ve kararlı bir geliştirici API'si garantisi sunmaz.
- Çeviri için internet bağlantısı gerekir.
- WhatsApp Web'in DOM yapısı veya erişilebilirlik etiketleri değişirse arayüz entegrasyonu etkilenebilir.
- Kişiye özel ayar anahtarı sohbet başlığından okunan ada dayanır; aynı ada sahip sohbetlerde ayarlar çakışabilir.
- Gelen mesaj çevirisi, mesajın üzerine tıklanmasıyla tetiklenir; tüm mesajları arka planda otomatik taramaz.
- Mesaj gönderme özelliği WhatsApp'ın gönder düğmesini bulup tıklamaya dayanır. Gönderim, WhatsApp arayüzünün durumuna bağlıdır.
- Google Translate'e gönderilen metinler üçüncü taraf çeviri hizmetine iletilir; hassas içeriklerde bunu dikkate alın.
- Betik WhatsApp'ın resmî ürünü değildir ve WhatsApp/Meta ile bağlantılı değildir.

## Teknik bilgiler

- Hedef: `https://web.whatsapp.com/*`
- Sürüm: `3.0.5`
- Çalıştırma zamanı: `document-idle`
- İzinler: `GM_setValue`, `GM_getValue`, `GM_xmlhttpRequest`
- Ağ erişimi: `translate.googleapis.com`
- Çerçevelerde çalışmaz: `@noframes`

## Kaynak dosya

[JavaScript dosyasını aç](./efem360-WhatsApp-Translation-Center.js)
