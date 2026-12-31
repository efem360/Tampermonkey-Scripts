# ✦ efem360 Gmail Geçmişi Arama

**Gmail veya Google Kişiler'de görünür e-posta adresinden geçmiş yazışmalarınızı bulun.** Kemal Kalender (efem360) tarafından geliştirilen ücretsiz, açık kaynaklı bir kullanıcı betiği.

**Sürüm 4.2.2 · GPL-3.0-only · Ayrıcalıklı kullanıcı betiği API'si yok**

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Search-Gmail-History/Search-Gmail-History.js) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/Search-Gmail-History/Search-Gmail-History.js) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/Search-Gmail-History/efem360.readme.md) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues)

## 🔎 Özellikler ve kullanım

Betik tanınan e-posta adresleri ve e-posta bağlantılarının yanına küçük zarf düğmesi ekler. Gmail'in mevcut arama arayüzünü kullanır veya resmî Gmail arama adresini açar; ayrı bir API ile iletileri çekmez.

| İşlem | Sonuç |
|---|---|
| Düğmeye tıklama veya Enter/Boşluk | Seçilen adresle tüm yazışmaları ara. |
| Ctrl/Command + tıklama | Gmail aramasını yeni sekmede başlatmayı iste. |
| Sağ tıklama | Tümü, gelenler (`from:`), gidenler (`to:`), yeni sekme veya adres kopyalama. |
| Google Kişiler | Açık arama işlemi resmî Gmail arama sayfasını yeni sekmede açar. |

Gmail'de mevcut sayısal hesap yolu korunur. Google Kişiler'de varsa sayısal hesap yolu veya `authuser` değeri kullanılır; aksi halde varsayılan Gmail hesabı açılır. Yeni sekmeler `noopener,noreferrer` ile açılır. İlgili sayfa değişiklikleri izlenir, gizli sekmelerde tarama duraklar, yinelenen düğmeler önlenir ve düzenlenebilir e-posta bağlantıları atlanır. Pencereler arası iletiyle kendiliğinden arama başlatılmaz.

## 🚀 Kurulum ve uyumluluk

1. [Tampermonkey](https://www.tampermonkey.net/) gibi uyumlu bir yönetici kurun.
2. [Kararlı kurulum dosyasını](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Search-Gmail-History/Search-Gmail-History.js) açın, meta verileri inceleyin.
3. Gmail veya Google Kişiler'i yenileyin; tanınan bir adresin yanındaki zarf düğmesini kullanın.

| Ayar | Değer |
|---|---|
| Site eşleşmeleri | `https://mail.google.com/*`, `https://contacts.google.com/*` |
| Hariç tutulan | Gmail blank/help yolları |
| Çalışma | `document-idle`, `@grant none` |

Google'ın sayfa yapısı ile tarayıcının pano/açılır pencere ayarları etkili olabilir. Düğme yoksa sayfayı yenileyin ve adresin desteklenen görünümde olup olmadığını kontrol edin.

## 🔐 Gizlilik

Görünür adres öğeleri ve e-posta bağlantıları yalnızca düğme eklemek için yerel olarak okunur. Betik ileti gövdesi veya eklerini bağımsız çekmez, mail göndermez, kişileri değiştirmez, analitik toplamaz veya adresleri üçüncü taraf sunucuya yüklemez. Gmail araması veya adresi panoya kopyalama açık kullanıcı işlemi gerektirir.

## 🧪 Sürüm geçmişi ve doğrulama

- **4.2.2:** Kendiliğinden Google Kişiler ileti dinleyicisi ve kullanılmayan ayrıcalıklı stil izni kaldırıldı; açık Kişiler arama sekmesi, sekme izolasyonu, iki dilli meta veriler ve kararlı yayın kapsamı düzenlendi.
- **4.2.1:** Önceki Gmail geçmiş araması, gelen/giden, pano, klavye ve dinamik adres desteği.

Kontrollü sentetik JavaScript testlerinde açık Gmail ve Kişiler aramaları, gelen/giden sorguları, hesap yolu, istemsiz mesajla aramanın engellenmesi ve güvenli sekme parametreleri başarılıdır. Gerçek Gmail hesabı, ileti çekme/gönderme veya kullanıcı betiği yöneticisi çalıştırılmadı.

## 📄 Lisans

Copyright © 2026 Kemal Kalender (efem360). Özgün proje kodu [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) kapsamında yayımlanır. Projenin Google ile resmî bağlantısı yoktur.
