# Greasy Fork pilot / Kararlı yayın planı

## Candidate / Aday

`1.0.1` adds the repository's GPL-3.0 license identifier and English name and description. The CSS body, allowed sites and single `GM_addStyle` grant are unchanged. It does not read or transmit account data, initiate requests, or perform interactions. Current source is the checked-in JavaScript file; the production file can be supplied to a userscript manager as a `.user.js` asset with the same code.

`1.0.1`, depo GPL-3.0 lisans kimliğini ve İngilizce ad/açıklamayı ekler. CSS gövdesi, eşleşen siteler ve tek `GM_addStyle` izni aynıdır; hesap verisi okunmaz/gönderilmez, ağ isteği veya etkileşim başlatılmaz. Kararlı dağıtım için aynı kaynak bir `.user.js` dosyası olarak paketlenebilir.

## Verification / Doğrulama

Run from the repository root:

```sh
node --check Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js
node --test tests/instagram-remove-bold-font.test.mjs
```

Controlled fixtures check localization/license/version, exact site matches and grant, expected CSS via the `GM_addStyle` contract, delayed fallback, immediate fallback without a head, and duplicate prevention. These do **not** run an actual userscript manager or browser stylesheet engine. Actual manager verification remains pending. The first 1.0.1 pilot is approved for controlled-test-only publication; this is a limited release decision, not browser verification or permission to skip tests for later scripts.

Kontrollü düzenekler meta verileri, sayfa eşleşmelerini, izinleri, `GM_addStyle` yolunu ve yedek stil ekleme davranışını doğrular; gerçek userscript yöneticisi ve tarayıcı CSS motoru testi yerine geçmez. Gerçek yönetici testi bekliyor. İlk 1.0.1 pilotu yalnız kontrollü test kanıtıyla yayına hazırlanıyor; bu, gerçek tarayıcı doğrulaması veya sonraki betikler için genel test muafiyeti değildir.

For the remaining native-manager check, use a disposable browser profile with a legitimate compatible manager and a harmless local test page containing `article`, `main`, `[role="dialog"]`, `b`, `strong` and a nonmatching element. A test-only local-host match may be used in a disposable copy if necessary; the released script keeps its Instagram matches. Verify computed font weights, matching elements inserted later, manager enable/disable plus reload, and absence of extra network or account activity. Do not sign into a personal account for this fixture. Keep the test build out of the store. Record actual manager/browser versions and results; do not describe an unperformed check as successful.

## Stable synchronization / Kararlı eşitleme

1. Review the exact passing version, source and license, then manually import the approved script into Greasy Fork; verify listing, installed metadata and update route. Do not state a public listing exists until it does.
2. The initial sync source is the dedicated [`greasyfork-stable` raw file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js), to be verified against the approved 1.0.1 source. Advance this branch only after a reviewed stable decision. Never point automatic sync at an active development branch. A future explicit release-asset workflow may use `efem360-Instagram-Remove-Bold-Font.user.js` with the official Greasy Fork format.
3. Start with manual sync and verify the first import. Any later webhook must use the stable branch source, and its behaviour must be verified before enabling automatic updates. If changing to a release-asset workflow, use release events only. Use Greasy Fork's actual account-provided values; keep its secret out of source, documents and logs and retain HTTPS verification. Verify successful delivery and correct hosted version/hash. No webhook or release is set up by this document.
4. Greasy Fork controls its own hosted script updates. Keep GitHub as the source/support link and do not direct users away from Greasy Fork installations. Existing GitHub direct-install URLs remain unchanged in the source.

İlk kontrollü 1.0.1 pilotu için ayrı kararlı kaynak dalı `greasyfork-stable` kullanılacak. İlk içe aktarım elle yapılmalı, kararlı kaynak ve mağaza sürümü doğrulanmalı. Sonraki otomatik eşitleme yalnız onaylı kararlı kaynak davranışı doğrulanırsa etkinleştirilir; release varlığı yöntemi seçilirse yalnız release olayı kullanılır. Geliştirme push'ları otomatik yayımlanmamalı; gizli webhook anahtarı kaynakta tutulmamalı. Gerçek yönetici testi bekliyor ve bu sınırlı pilot kararı sonraki betiklere uygulanmaz. Bu doküman tek başına yayın veya webhook oluşturmaz.

Official / Resmî: [API and webhooks](https://greasyfork.org/en/help/api) · [Metadata keys](https://greasyfork.org/en/help/meta-keys) · [Code rules](https://greasyfork.org/en/help/code-rules) · [Script rewriting](https://greasyfork.org/en/help/rewriting).
