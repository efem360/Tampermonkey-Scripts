# Greasy Fork candidate / Greasy Fork adayı

## Scope / Kapsam

Candidate 2.5.1 preserves the Gmail-only match, two exclusions, @grant none, startup phase, copyright and GPL-3.0-only. The English description is metadata only. Date/time formatting remains local DOM presentation: no network API, GM networking, external dependency, account action or message modification. Underlying timestamp/title/aria-label is not changed. The source recognizes dot-separated dates without confusing the day/month with the time, rejects calendar-impossible dates, and repairs a timestamp's display after native text-only or inner-span changes. Ambiguous numeric date inputs remain unmodified. Development-main automatic update/download directives are removed; Greasy Fork imports and synchronizes only the reviewed stable branch.

2.5.1 adayında Gmail kapsamı, iki hariç tutma, @grant none, çalışma zamanı, telif ve GPL-3.0-only korunur. İngilizce açıklama yalnız meta veridir. Ağ API'si, GM ağ izni, dış bağımlılık, hesap işlemi veya e-posta değişikliği yoktur. Orijinal tarih verisi/title/aria-label değiştirilmez. Noktalı tarih/saat ayrılır, takvimde bulunmayan tarihler reddedilir, yerel metin veya iç span değiştiğinde görünüm yeniden biçimlendirilir. Belirsiz sayısal gün/ay dönüştürülmez. Geliştirme main otomatik güncelleme/indirme direktifleri kaldırıldı; Greasy Fork yalnız doğrulanmış kararlı dalı içe aktarır ve senkronize eder.

## Verification / Doğrulama

Exact original Git blob `0a79848648d2a0060d378f57c5af3f87eb7e1834` (v2.5.0): 23/30 passed, 7 failed. Initial candidate 25/30; independent review identified five pre-existing working time-before-date forms that regressed. Exact final candidate syntax check and 30/30 controlled Node v24.24.0 checks passed. These are synthetic DOM element and MutationObserver-record contract fixtures, not real browser, Gmail site, or userscript manager tests. No private account access or actual mail content used. To reproduce:

```sh
node --check Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js
node --test tests/gmail-datetime-formatter.test.mjs
````

Tabanda üretilen hatalar: `17.04.2026 18:49` yanlış saat 17:04'e çevrildi; `31.12.2026 08:30` ve `2026.04.17 18.49` çevrilmedi; 31 Şubat, artık yıl olmayan 29 Şubat, 31 Nisan yanlış kabul edildi; yerel yalnız metin yenilemesi biçimi kaybetti. İlk adayın beş saat-önce tarih regresyonu da bağımsız incelemeyle tespit edildi ve giderildi; final 30/30. Bu gerçek yönetici doğrulaması değildir.

Native gate pending: use a disposable compatible userscript manager and a harmless synthetic local test page; use only a test-specific local match in a disposable copy. Verify actual DOM text changes, observer, navigation/reload, manager enable/disable, and exact version/permissions; do not access personal Gmail or perform account actions. A signed Violentmonkey manager installed in disposable Firefox 162.0.2; its ordinary install and options UI were unavailable in this environment, so actual manager acceptance remains unverified. On 31 December 2026 the owner expressly approved a controlled-only publication exception specifically for Gmail 2.5.1 and PiP 1.0.1. This is not a pass of the manager or real Gmail site. The first Instagram pilot's controlled-only release exception does not authorize later scripts.

## Stable publication / Kararlı yayın

Do not publish, merge to the stable branch, or import until the required native manager verification passes or the user separately approves a controlled-only exception specifically for this script. After approval and exact branch hash validation, use only the dedicated stable branch raw source: https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js . No webhook secret in source/logs, no synchronization of development main. This candidate is not published; there is no verified store URL or script ID.
