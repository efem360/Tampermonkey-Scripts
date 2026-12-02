# Kaynaklar — efem360 YouTube Control Panel

Bu klasör, **efem360 YouTube Control Panel** projesinde kullanılan Master Hub kaynağını ve bağımsız YouTube userscript'lerini içerir. Her JavaScript dosyası tek başına kurulabilecek şekilde kendi userscript metadata başlığına sahiptir.

## Dosya envanteri

Klasörde **13 JavaScript dosyası** bulunur: 1 Master Hub ve 12 bağımsız özellik betiği.

| Dosya | Sürüm | Açıklama |
|---|---:|---|
| [efem360 Master-Hub.js](./efem360%20Master-Hub.js) | 2.2.0 | Master Hub kontrol paneli ve yedi yerleşik modül. |
| [efem360 YouTube Abone Kanal Vurgulayıcı.js](./efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js) | 1.0.0 | Abone olunan kanalları kanal kimliği/kullanıcı adı/kanal adına göre tanır ve bağlantıları vurgular. |
| [efem360 YouTube Abonelik Filtresi.js](./efem360%20YouTube%20Abonelik%20Filtresi.js) | 1.0.0 | Ana sayfa, izleme önerileri ve Keşfet akışını abone olunan kanallarla sınırlar. |
| [efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle.js](./efem360%20YouTube%20Canl%C4%B1%20Sohbeti%20Varsay%C4%B1lan%20Olarak%20Gizle.js) | 1.0.0 | Canlı yayın sohbetini varsayılan olarak kapalı başlatır ve gezinme sırasında durumu korur. |
| [efem360 YouTube Hız Kontrol Paneli.js](./efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js) | 1.0.0 | Oynatıcıya 0.5x adımlarla 5.0x'e kadar hız kontrolü ekler. |
| [efem360 YouTube Katıla Özel Videoları Gizle.js](./efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js) | 1.0.0 | Members only / Katıla özel rozetli video kartlarını gizler. |
| [efem360 YouTube Kompakt İzleme Görünümü.js](./efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js) | 1.0.0 | İzleme sayfasındaki yan sütun küçük resimlerini küçültür ve başlık görünümünü düzenler. |
| [efem360 YouTube Music Kontrol Merkezi.js](./efem360%20YouTube%20Music%20Kontrol%20Merkezi.js) | 1.0.0 | YouTube Music için yüzen panel, temalar, otomatik duraklatma engeli, reklam atlama, ekolayzır, tekli tekrar ve önbellek özellikleri sunar. |
| [efem360 YouTube Otomatik Oynatmayı Kapat.js](./efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js) | 1.0.0 | Oynatma listeleri, kanal tanıtımları, ana sayfa önizlemeleri ve Shorts otomatik oynatmasını kapatır. |
| [efem360 YouTube Otomatik Özetleyici.js](./efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js) | 1.0.0 | İzleme sayfasındaki Soru/Ask panelini açar ve seçilen dilde özet istemi gönderir. |
| [efem360 YouTube Premium Logo.js](./efem360%20YouTube%20Premium%20Logo.js) | 1.0.0 | YouTube logosuna Premium tarzı görünüm uygular; Premium özellik veya abonelik sağlamaz. |
| [efem360 YouTube Yapay Zeka İçerik Filtresi.js](./efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js) | 1.0.0 | Made with AI etiketine göre videoları/Shorts içeriklerini gizler, soluklaştırır veya filtreler. |
| [efem360 YouTube Yorumcu İsimlerini Göster.js](./efem360%20YouTube%20Yorumcu%20%C4%B0simlerini%20G%C3%B6ster.js) | 1.0.0 | Desteklenen YouTube yüzeylerinde @handle yerine kanal adını göstermeyi amaçlar. |

## Kurulum

1. İlgili JavaScript dosyasının bağlantısını açın.
2. GitHub sayfasında **Raw** görünümüne geçin.
3. Tampermonkey yüklüyse betik kurulum ekranı açılır; metadata izinlerini inceleyerek kurulumu tamamlayın.
4. Betik kurulduktan sonra Tampermonkey kontrol panelinden etkinleştirilebilir veya devre dışı bırakılabilir.

Bir betiği kurmadan önce kaynak kodunu ve istediği izinleri inceleyin. `@grant` alanında belirtilen Tampermonkey API izinleri, betiğin işlevine göre değişir.

## Güncelleme ve proje bağlantıları

Kaynak klasöründeki bütün JavaScript dosyalarının metadata URL alanları dosyanın **gerçek GitHub konumuna** göre düzenlenmiştir:

- `@homepageURL`: İlgili dosyanın GitHub üzerindeki dosya sayfası.
- `@supportURL`: Projenin GitHub Issues sayfası.
- `@downloadURL`: İlgili dosyanın `main` dalındaki ham (raw) içeriği.
- `@updateURL`: `@downloadURL` ile aynı ham dosya adresi; Tampermonkey güncellemeyi bu dosyadan kontrol eder.
- `@namespace`: `https://github.com/efem360`.

Dosyalar `Kaynaklar/` klasöründe tutulduğu için güncelleme ve indirme adresleri de aynı klasördeki gerçek dosya yollarını gösterir. Betik dosyası yeniden adlandırılır veya taşınırsa ilgili dört URL alanı da yeni konuma göre güncellenmelidir.

**Destek ve hata bildirimi:** [GitHub Issues](https://github.com/efem360/Tampermonkey-Scripts/issues)

## Önemli teknik notlar

- Bu klasördeki 12 özellik betiği, proje kökündeki **Master Hub 2.3.0** dosyasına entegre edilmiştir. Entegre bir modül Master Hub üzerinden etkinleştiriliyorsa aynı kaynak betiği ayrıca kurmayın; iki kopya yinelenen davranışlara neden olabilir.
- [Master-Hub.user.js](../Master-Hub.user.js) proje kökündeki birleşik 2.3.0 kurulum dosyasıdır. Bu klasördeki [efem360 Master-Hub.js](./efem360%20Master-Hub.js) ise 2.3.0 için temel alınan 2.2.0 kaynak dosyasıdır; tek başına güncel kurulum hedefi değildir.
- YouTube Music Kontrol Merkezi, `music.youtube.com` alanında çalışır; ana YouTube betiklerinden farklı bir alan adı kapsamına sahiptir.
- Her betiğin `@match`, `@exclude`, `@run-at`, `@grant` ve diğer metadata değerleri kendi çalışma gereksinimlerine göre belirlenmiştir. Birleştirme sırasında bunlar topluca kopyalanmamalı, modül bazında değerlendirilmelidir.
- YouTube arayüzü, DOM yapısı ve dahili API'leri değişebilir. Kaynak kodunun mevcut olması, her YouTube sürümünde hatasız çalışacağı garantisini vermez.
- Bu envanter kaynak dosyalarının beyan ettiği sürüm ve işlevleri açıklar; tüm betiklerin güncel YouTube ortamında uçtan uca test edildiği iddiası değildir.

## Sürüm ve bakım

Yeni özellik veya düzeltme yayımlarken ilgili dosyanın `@version` değeri artırılmalı; `@updateURL` ve `@downloadURL` aynı gerçek dosya konumunu göstermeye devam etmelidir. Dosya adı ya da klasör konumu değişirse metadata bağlantıları ve bu envanter birlikte güncellenmelidir.

- **Proje:** [efem360/Tampermonkey-Scripts](https://github.com/efem360/Tampermonkey-Scripts)
- **Proje klasörü:** [efem360-YouTube-ControlPanel](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-YouTube-ControlPanel)
- **Sorun bildirimi:** [GitHub Issues](https://github.com/efem360/Tampermonkey-Scripts/issues)
- **Geliştirici:** [Kemal Kalender (@efem360)](https://github.com/efem360)
