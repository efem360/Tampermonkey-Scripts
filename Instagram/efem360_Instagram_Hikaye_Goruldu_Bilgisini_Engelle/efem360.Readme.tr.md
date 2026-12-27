# Instagram Hikâye Görüldü Bilgisini Engelle

Instagram hikâyelerinin görüntülendi bilgisini göndermek için kullanılan belirli GraphQL mutation isteklerini yakalar ve engeller.

## Ne yapar?

- `PolarisAPIReelSeenMutation`, `PolarisStoriesV3SeenDirectMutation` ve `PolarisStoriesV3SeenMutation` metinlerini içeren istek gövdelerini hedefler.
- XMLHttpRequest üzerinden gönderilen eşleşen istekleri `abort()` ile iptal eder.
- Fetch üzerinden gönderilen eşleşen isteklerde ağ isteği yerine HTTP 200 durum kodlu boş JSON yanıtı döndürür.
- Sayfa bağlamındaki `fetch` ve `XMLHttpRequest.prototype.send` metotlarını `unsafeWindow` üzerinden sarmalar.
- Betik `document-start` aşamasında çalışarak isteklerden önce müdahale etmeyi amaçlar.

## Kurulum

[JavaScript dosyasını aç](./efem360-Instagram-Hikaye-Goruldu-Bilgisini-Engelle.js) ve Tampermonkey üzerinden yükle.

## Teknik bilgiler

- Hedef: `https://www.instagram.com/*` ve `https://instagram.com/*`
- Çalıştırma zamanı: `document-start`
- İzin: `unsafeWindow`
- Çerçevelerde çalışmaz: `@noframes`
- Harici servis veya üçüncü taraf betik kullanmaz.

## Sınırlamalar

Engelleme, yalnızca istek gövdesi doğrudan metin olan ve yukarıdaki mutation adlarından birini içeren istekleri kapsar. `fetch` çağrısında gövde `Request` nesnesinin içinde taşınıyorsa bu sürüm gövdeyi okumaz; metin dışındaki XHR gövdeleri de eşleşmez. Instagram mutation adlarını veya istek biçimini değiştirirse kuralların güncellenmesi gerekebilir.

Fetch için döndürülen sahte başarılı yanıt, istemcinin isteğin sunucu tarafından işlendiğini varsaymasına yol açabilir. Bu davranış Instagram'ın mevcut istemci uygulamasına bağlıdır. Betik tarayıcıda canlı Instagram oturumunda doğrulanmamıştır; gerçek görüntülenme bilgisinin her koşulda engellendiği garanti edilmez.
