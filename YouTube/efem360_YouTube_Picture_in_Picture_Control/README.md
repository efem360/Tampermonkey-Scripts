# efem360 YouTube Picture-in-Picture Control / Resim İçinde Resim Kontrolü

## English

The userscript hides YouTube's in-player picture-in-picture button and requests page-level PiP disablement for existing and newly added videos. Browser-level manual PiP controls may still be available depending on browser settings. No networking, privileged manager APIs, protected media, or account interactions are needed.

**1.0.1 release:** restore the script's own stylesheet if the page replaces its head or removes the stylesheet, and reapply the native `disablepictureinpicture` attribute if a video renderer removes it. Preserve the existing behavior on direct/nested video insertion and leave unrelated native controls alone. The script's previous direct auto-update/download URLs addressed development main; those directives are removed in this candidate. Install from [Greasy Fork](https://greasyfork.org/scripts/613904); the release is synced from the verified stable GitHub source.

### Repeatable regression fixture

Open [tests/pip-control-lifecycle.html](https://github.com/efem360/Tampermonkey-Scripts/blob/main/tests/pip-control-lifecycle.html) from a local checkout in Chromium or Firefox. This is an owned synthetic HTML page, with empty video elements and no external resources. The page runs the exact userscript source and reports seven cases as JSON. Baseline 1.0.0 passed 2/7; candidate 1.0.1 passed 7/7 in Chromium 159 and Firefox 162, using actual browser DOM and computed CSS. This is a direct source fixture, not validation in a userscript manager or on live YouTube. A fresh manager install/disable/reload/SPA acceptance check has not been completed; publication was approved on the controlled browser evidence.

## Türkçe

Betik YouTube oynatıcısındaki PiP düğmesini gizler ve sayfa düzeyinde videolarda PiP'nin devre dışı bırakılmasını ister. Tarayıcının kendi manuel PiP kontrollerini engellemesi garanti edilmez.

**1.0.1 sürümü:** Sayfa head alanı değiştirilirse veya betiğin kendi stili kaldırılırsa tek stil tekrar yerleştirilir. Video oluşturulurken ya da güncellenirken kaldırılan `disablepictureinpicture` niteliği geri uygulanır. Mevcut doğrudan/iç içe video desteği korunur. Geliştirme main'ine yönelik otomatik güncelleme/indirme direktifleri kaldırıldı; [Greasy Fork’tan](https://greasyfork.org/scripts/613904) yüklenebilir; doğrulanmış kararlı GitHub kaynağından eşitlenir.

Yerel checkout üzerinden [sentetik regresyon sayfasını](https://github.com/efem360/Tampermonkey-Scripts/blob/main/tests/pip-control-lifecycle.html) açın. Firefox 162 ve Chromium 159 gerçek motorlarında önce 2/7, sonra 7/7 geçti. Gerçek userscript manager kurulumu ve canlı YouTube kabulü yapılmadı; mağaza yayını yok.

License: GPL-3.0-only (see repository LICENSE).
