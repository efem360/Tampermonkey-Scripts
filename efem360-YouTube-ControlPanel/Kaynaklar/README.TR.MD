# Kaynaklar — efem360 YouTube Kontrol Paneli

Bu klasör, efem360 YouTube Kontrol Paneli projesinde kullanılan Master Hub kaynak dosyasını ve bağımsız YouTube userscript'lerini içerir. Her JavaScript dosyası kendi userscript metadata başlığına sahiptir.

## Dosya envanteri

Klasörde 19 JavaScript dosyası bulunur: 1 Master Hub kaynak dosyası ve 18 özellik betiği.

| Dosya | Sürüm | Açıklama |
|---|---:|---|
| [efem360 Master-Hub.js](./efem360%20Master-Hub.js) | 2.2.0 | Master Hub kontrol paneli ve yedi yerleşik modülün kaynak sürümü. |
| [efem360 YouTube Abone Kanal Vurgulayıcı.js](./efem360%20YouTube%20Abone%20Kanal%20Vurgulay%C4%B1c%C4%B1.js) | 1.0.0 | Abone olunan kanalları kanal kimliği, kullanıcı adı ve kanal adına göre tanır ve bağlantıları vurgular. |
| [efem360 YouTube Abonelik Filtresi.js](./efem360%20YouTube%20Abonelik%20Filtresi.js) | 1.0.0 | Ana sayfa, izleme önerileri ve Keşfet akışını abone olunan kanallarla sınırlar. |
| [efem360 YouTube Canlı Sohbeti Varsayılan Olarak Gizle.js](./efem360%20YouTube%20Canl%C4%B1%20Sohbeti%20Varsay%C4%B1lan%20Olarak%20Gizle.js) | 1.0.0 | Canlı yayın sohbetini varsayılan olarak kapalı başlatır ve gezinme sırasında durumu korur. |
| [efem360 YouTube Hız Kontrol Paneli.js](./efem360%20YouTube%20H%C4%B1z%20Kontrol%20Paneli.js) | 1.0.0 | Oynatıcıya 0.5x adımlarla 5.0x'e kadar hız kontrolü ekler. |
| [efem360 YouTube Katıla Özel Videoları Gizle.js](./efem360%20YouTube%20Kat%C4%B1la%20%C3%96zel%20Videolar%C4%B1%20Gizle.js) | 1.0.0 | Katıl'a özel rozetli video kartlarını gizler. |
| [efem360 YouTube Kompakt İzleme Görünümü.js](./efem360%20YouTube%20Kompakt%20%C4%B0zleme%20G%C3%B6r%C3%BCn%C3%BCm%C3%BC.js) | 1.0.0 | İzleme sayfasındaki yan sütun küçük resimlerini küçültür ve başlık görünümünü düzenler. |
| [efem360 YouTube Music Kontrol Merkezi.js](./efem360%20YouTube%20Music%20Kontrol%20Merkezi.js) | 1.0.0 | YouTube Music için yüzen panel, temalar, otomatik duraklatma engeli, reklam atlama, ekolayzır, tekli tekrar ve önbellek özellikleri sunar. |
| [efem360 YouTube Otomatik Oynatmayı Kapat.js](./efem360%20YouTube%20Otomatik%20Oynatmay%C4%B1%20Kapat.js) | 1.0.0 | Oynatma listeleri, kanal tanıtımları, ana sayfa önizlemeleri ve Shorts otomatik oynatmasını kapatır. |
| [efem360 YouTube Otomatik Özetleyici.js](./efem360%20YouTube%20Otomatik%20%C3%96zetleyici.js) | 1.0.0 | İzleme sayfasındaki Soru/Ask panelini açar ve seçilen dilde özet istemi gönderir. |
| [efem360 YouTube Premium Logo.js](./efem360%20YouTube%20Premium%20Logo.js) | 1.0.0 | YouTube logosuna Premium tarzı görünüm uygular; Premium özellik veya abonelik sağlamaz. |
| [efem360 YouTube Yapay Zeka İçerik Filtresi.js](./efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js) | 1.0.0 | Made with AI etiketine göre videoları/Shorts içeriklerini gizler, soluklaştırır veya filtreler. |
| [efem360 YouTube Yorumcu İsimlerini Göster.js](./efem360%20YouTube%20Yorumcu%20%C4%B0simlerini%20G%C3%B6ster.js) | 1.0.0 | Desteklenen YouTube yüzeylerinde @handle yerine kanal adını göstermeyi amaçlar. |
| [efem360 YouTube Akıllı Otomatik Beğeni.js](./efem360%20YouTube%20Ak%C4%B1ll%C4%B1%20Otomatik%20Be%C4%9Feni.js) | 1.0.0 | Belirlenen izlenme yüzdesinde videoyu beğenir; hedef yüzdesini işaretler ve istatistik/ayar paneli sunar. |
| [efem360 YouTube Gökkuşağı Teması ve Animasyonlar.js](./efem360%20YouTube%20G%C3%B6kku%C5%9Fa%C4%9F%C4%B1%20Temas%C4%B1%20ve%20Animasyonlar.js) | 1.0.0 | Oynatıcı çubuğu, düğmeler, simgeler, beğeni alanları ve küçük resimler için renk geçişleri ve animasyonlu efektler uygular. Odak çerçevesi ve azaltılmış hareket düzenlemeleriyle Master Hub 2.3.3'e entegre edilmiştir. |
| [efem360 YouTube Kullanıcı Engelleyici.js](./efem360%20YouTube%20Kullan%C4%B1c%C4%B1%20Engelleyici.js) | 1.0.0 | Kara listedeki kanalların video ve yorumlarını gizler; beyaz liste, Shorts gizleme ve duraklatma/filtreleme seçenekleri sunar. Harici GM4 polyfill yükler. |
| [efem360 YouTube Sekmeli Görünüm.js](./efem360%20YouTube%20Sekmeli%20G%C3%B6r%C3%BCn%C3%BCm.js) | 1.0.0 | Kaynak uyuşmazlığı: JavaScript gövdesi Yaş Sınırı Atlama dosyasının gövdesiyle bayt düzeyinde aynıdır. Sekmeli görünüm özelliği doğrulanmamıştır. |
| [efem360 YouTube Yaş Sınırı Atlama.js](./efem360%20YouTube%20Ya%C5%9F%20S%C4%B1n%C4%B1r%C4%B1%20Atlama.js) | 1.0.0 | YouTube, mobil YouTube, YouTube Music ve gömülü oynatıcıdaki yaş/içerik kısıtlamalarını aşmayı hedefler. Üçüncü taraf proxy uç noktaları kullanır. |
| [efem360 YouTube Yorum Sütunu ve Temizlik Düzeni.js](./efem360%20YouTube%20Yorum%20S%C3%BCtunu%20ve%20Temizlik%20D%C3%BCzeni.js) | 1.0.0 | Geniş ekranlarda yorumları ayrı sütuna taşır; reklam alanları, kart ipuçları, topluluk gönderileri ve öneri filtreleri için düzenlemeler uygular. |

## Kurulum

1. İlgili JavaScript dosyasının bağlantısını açın.
2. GitHub sayfasında Raw görünümüne geçin.
3. Tampermonkey yüklüyse kurulum ekranı açılır; metadata izinlerini inceleyerek kurulumu tamamlayın.
4. Betiği Tampermonkey kontrol panelinden etkinleştirin veya devre dışı bırakın.

Kurulumdan önce kaynak kodunu ve istenen izinleri inceleyin. @grant, @connect, @require, @match ve diğer metadata değerleri her betiğin gereksinimine göre değişir.

## Güncelleme ve metadata bağlantıları

Son eklenen altı JavaScript dosyasının @homepageURL, @supportURL, @updateURL ve @downloadURL alanları mevcut depo konumlarına göre düzeltilmiştir. Diğer 13 dosya kapsamlı biçimde yeniden denetlenmemiştir; sürüm yayımlamadan önce metadata alanlarını doğrulayın.

- @homepageURL: İlgili dosyanın bu klasördeki GitHub blob sayfası.
- @supportURL: Proje GitHub Issues sayfası.
- @updateURL ve @downloadURL: İlgili dosyanın bu klasördeki raw GitHub adresi.
- @namespace: https://github.com/efem360.

Dosya adı veya klasör konumu değiştirilirse dört URL alanı da yeniden kontrol edilmelidir.

## Master Hub entegrasyon durumu

- Varsayılan daldaki Master Hub 2.3.3, altı yerleşik ve 13 entegre modül içerir. Ayrı 2.3.4 geliştirme adayı Hız Kontrol Paneli, Katıla Özel Videoları Gizle, Kompakt Görünüm, Otomatik Oynatmayı Kapat ve Gökkuşağı Teması için temizleme geri çağrıları ekler; henüz yayımlanmamıştır.
- Gökkuşağı Teması ve Animasyonlar 2.3.3'e entegre edildi.
- Akıllı Otomatik Beğeni, yerleşik Otomatik Beğeni ile örtüşür; ikinci bir motor olarak entegre edilmemiştir.
- Kullanıcı Engelleyici, yerleşik Karaliste ile örtüşür ve harici GM4 polyfill yükler; entegre edilmemiştir.
- Yorum Sütunu ve Temizlik Düzeni, mevcut Yorumları Yana Taşı CSS'siyle örtüşür; yinelenen modül olarak entegre edilmemiştir.
- Sekmeli Görünüm dosyasının gövdesi Yaş Sınırı Atlama dosyasıyla bayt düzeyinde aynıdır. Sekmeli Görünüm olarak yayımlanmamalı veya panele eklenmemelidir.
- Yaş Sınırı Atlama betiği üçüncü taraf proxy uç noktalarına bağlıdır; entegre edilmemiştir.
- YouTube Music Kontrol Merkezi music.youtube.com alanı için tasarlanmıştır.
- 2.3.4 adayı (`dev/master-hub-2.3.4-lifecycle-security`) beş modülde yerinde temizleme sağlar ve kaynak @match metadata bilgisine göre modül bazında alan adı denetimi uygular. Diğer entegre modüller kapatılırken hâlâ sayfa yenilemesine dayanır.

## Teknik notlar

- Her betiğin @match, @exclude, @run-at, @grant, @connect ve @require değerleri kendi çalışma gereksinimlerine göre belirlenmiştir.
- YouTube arayüzü, DOM yapısı ve dahili API'leri değişebilir. Kaynak kodunun mevcut olması, her YouTube sürümünde hatasız çalışacağı anlamına gelmez.
- Bu envanter kaynak dosyalarının amaçlarını açıklar; tüm betiklerin canlı YouTube oturumunda uçtan uca test edildiği iddiası değildir.

## Proje bağlantıları

- Proje: [efem360/Tampermonkey-Scripts](https://github.com/efem360/Tampermonkey-Scripts)
- Proje klasörü: [efem360-YouTube-ControlPanel](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-YouTube-ControlPanel)
- Sorun bildirimi: [GitHub Issues](https://github.com/efem360/Tampermonkey-Scripts/issues)
- Geliştirici: [Kemal Kalender (@efem360)](https://github.com/efem360)
