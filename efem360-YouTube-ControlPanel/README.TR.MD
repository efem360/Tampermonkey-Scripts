# efem360 YouTube Kontrol Paneli

Seçili YouTube geliştirmelerini merkezi bir kontrol panelinde bir araya getiren Tampermonkey userscript projesi.

## Güncel sürüm

- **Master Hub:** 2.3.0
- **Userscript yöneticisi:** [Tampermonkey](https://www.tampermonkey.net/)
- **Bakım ve geliştirme:** [Kemal Kalender (@efem360)](https://github.com/efem360)
- **Lisans:** GPL-3.0

**[Master Hub 2.3.0 sürümünü kur veya güncelle](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Master-Hub.user.js)**

Paneli **Ctrl + Alt + Y** kısayoluyla veya Tampermonkey menüsüne kaydedilen komutla açabilirsiniz.

## Dahil edilen modüller

Master Hub 2.3.0; altı yerleşik ve 12 entegre kaynak modülü olmak üzere toplam 18 modül içerir.

| Modül | İşlev |
|---|---|
| Otomatik Beğeni | Ayarlanan izlenme yüzdesine ulaşıldığında geçerli videoyu beğenir. |
| Karaliste | Belirlenen kanalların video, Shorts ve yorum içeriklerini filtreler. |
| Shorts'ları Oto Geç | Geçerli Shorts videosunun sonuna yaklaşınca sonraki videoya geçer. |
| Üst Bar Gizle | YouTube üst başlık alanını gizler. |
| Beğenmeme Sayıları | Return YouTube Dislike hizmetinden beğenmeme bilgisi alır. |
| Premium Logo | YouTube logosuna Premium tarzı görünüm uygular; Premium erişimi sağlamaz. |
| Yorumları Yana Taşı | Geniş ekran düzenlerinde yorum alanını yan sütuna taşır. |
| Abone Kanal Vurgulayıcı | Abone olunduğu belirlenen kanalları vurgular. |
| Abonelik Filtresi | Desteklenen akış ve önerileri abonelik durumuna göre filtreler. |
| Canlı Sohbeti Varsayılan Gizle | Canlı yayın sohbetini kapalı/gizli durumda başlatır. |
| Hız Kontrol Paneli | Oynatma hızını 0.5x adımlarla 5.0x'e kadar değiştiren kontroller ekler. |
| Katıla Özel Videoları Gizle | Katıl'a özel olarak işaretlenmiş video kartlarını gizler. |
| Kompakt İzleme Görünümü | İzleme sayfasının yan sütunundaki küçük resim ve başlıkları küçültür. |
| YouTube Music Kontrol Merkezi | YouTube Music için kontroller, oynatma, tema, ekolayzır ve önbellek özellikleri sunar. |
| Otomatik Oynatmayı Kapat | Desteklenen önizleme, oynatma listesi ve Shorts otomatik oynatma davranışlarını kapatır. |
| Otomatik Video Özetleyici | YouTube Soru panelini açar ve özet istemi gönderir. |
| Yapay Zekâ İçerik Filtresi | İçerikleri Made with AI etiketi durumuna göre filtreler. |
| Yorumcu İsimlerini Göster | Desteklenen YouTube yüzeylerinde @handle yerine kanal adını göstermeyi amaçlar. |

## Kullanım ve uyumluluk

Modül durumları Tampermonkey depolama alanında saklanır. Altı yerleşik modül panel üzerinden doğrudan başlatılıp durdurulacak şekilde tasarlanmıştır. Entegre modüller Master Hub çalıştırıcısı üzerinden başlatılır.

**2.3.0 sürümündeki bilinen sınırlama:** entegre modül çalıştırıcısı her modül örneğine durdurma/temizleme geri çağrısı kaydetmiyor. Panelin durdurma yolu yalnızca modül örneğinde `cleanup` geri çağrısı kayıtlıysa bunu çalıştırıyor. Bu nedenle entegre modüller kapatıldığında olay dinleyicilerinin, gözlemcilerin, zamanlayıcıların veya eklenen arayüz öğelerinin kaldırılması garanti değildir. İnceleme bulguları için [Sorunlar.txt](./Sorunlar.txt) dosyasına bakın. Paneldeki KAPALI durumunu, entegre özelliğin tüm bileşenlerinin durduğunun kanıtı olarak kabul etmeyin.

YouTube Music Kontrol Merkezi `music.youtube.com` alanı için tasarlanmıştır. Yorumcu isimleri modülü YouTube, YouTube Music ve YouTube Studio için yapılandırılmıştır. Diğer modüller alan adı kontrollerine ve kaynak betik davranışlarına tabidir.

## İzinler ve gizlilik

Userscript; depolama, stil, menü komutları, bildirimler, XMLHttpRequest, `unsafeWindow` ve değer değişikliği dinleyicileri için Tampermonkey API'leri ister. Ağ izinleri Return YouTube Dislike hizmetini ve abone kanal vurgulayıcının kullandığı GitHub Gist uç noktalarını kapsar. Kurulumdan önce Tampermonkey'in gösterdiği izinleri inceleyin.

Bazı kaynak betikler harici hizmetlerle iletişim kurabilir. Özellikle bağımsız yaş sınırı atlama kaynağı alternatif proxy uç noktaları kullanır. Bu betiği kurmadan önce kaynak kodunu ve ağ davranışını inceleyin. Bu özellik Master Hub 2.3.0'a dahil değildir.

## Kaynak betikler

`Kaynaklar/` klasörü Master Hub 2.2.0 kaynak anlık görüntüsünü ve bağımsız 18 özellik betiğini içerir. Son eklenen altı özellik betiği **Master Hub 2.3.0'a dahil değildir**:

- Akıllı Otomatik Beğeni
- Gökkuşağı Teması ve Animasyonlar
- Kullanıcı Engelleyici
- Sekmeli Görünüm
- Yaş Sınırı Atlama
- Yorum Sütunu ve Temizlik Düzeni

Bu özelliklerin bazıları Master Hub'daki mevcut işlevlerle örtüşür. Sekmeli Görünüm dosyasının JavaScript gövdesi şu anda Yaş Sınırı Atlama dosyasının gövdesiyle aynıdır; dosya adının vaat ettiği sekme özelliğini uygulamaz. Kaynak envanteri ve notlar için [Kaynaklar/README.md](./Kaynaklar/README.md) dosyasına bakın.

## Doğrulama durumu

2.3.0 kaynak kodu bu inceleme sırasında JavaScript sözdizimi ayrıştırma kontrolünden geçti. Son eklenen altı bağımsız kaynak dosyası da metadata URL düzeltmelerinden sonra sözdizimi kontrolünden geçti. Bunlar **yalnızca statik doğrulamalardır**.

Tampermonkey altında gerçek bir YouTube oturumunda uçtan uca test yapılmadı. Bu nedenle DOM seçicileri, YouTube dahili API'leri, hesaba bağlı davranışlar, gezinme geçişleri ve modüllerin gerçekten durdurulması doğrulanmış değildir. Statik incelemede bulunan bilinen kusurlar [Sorunlar.txt](./Sorunlar.txt) dosyasında listelenmiştir.

## Sürüm geçmişi ve yedek

- **2.3.0:** Güncel Master Hub sürümü — [Master-Hub.user.js](./Master-Hub.user.js)
- **2.2.0:** Korunan yedek sürüm — [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user.js)

2.2.0 yedeği değiştirilmemelidir.

## Dokümantasyon dili

- İngilizce: [README.md](./README.md)
- Türkçe: [README.TR.MD](./README.TR.MD)

Proje dokümantasyonu her değiştiğinde iki dosya da eş zamanlı güncellenmelidir.

## Destek

- [GitHub deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun ve hata bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Geliştirici: @efem360](https://github.com/efem360)

## Proje dokümantasyonu

- [Değişiklik günlüğü](./CHANGELOG.TR.MD) — yayımlanan sürümlerin değişiklikleri.
- [Geliştirme yol haritası](./ROADMAP.TR.MD) — planlanan işler, öncelikler ve durum tanımları.
- [Katkı rehberi](./CONTRIBUTING.md) — kod, inceleme, test ve dokümantasyon kuralları (İngilizce).
- [Güvenlik politikası](./SECURITY.md) — güvenlik açığı bildirme ve güvenlik uygulamaları (İngilizce).
- [Lisans](./LICENSE) ve [Türkçe lisans açıklaması](./LICENSE.TR.MD) — GPL-3.0 lisans metni ve Türkçe özeti.
- [Yedek rehberi](./Backup/README.TR.MD) — değiştirilmeyen sürüm kopyaları ve geri yükleme prosedürü.
- [Test dokümantasyonu](./Tests/README.TR.MD) — [test planı](./Tests/TEST-PLAN.TR.MD) ve [test sonuçları](./Tests/TEST-RESULTS.TR.MD).
- [Mimari](./Docs/ARCHITECTURE.TR.MD), [modül kataloğu](./Docs/MODULES.TR.MD) ve [izinler/gizlilik](./Docs/PERMISSIONS.TR.MD).
- [GitHub Actions sözdizimi iş akışı](../.github/workflows/youtube-controlpanel-js-check.yml) — otomatik JavaScript ayrıştırması yapar; tarayıcı testinin yerine geçmez.

İngilizce dokümanların bağlantıları ilgili dosyalardadır. Dil eşleri birlikte güncellenmelidir. GitHub issue şablonları depo kökündeki `.github/ISSUE_TEMPLATE/` klasöründedir.

- [Katkı rehberi — Türkçe](./CONTRIBUTING.TR.MD), [Güvenlik politikası — Türkçe](./SECURITY.TR.MD) ve [Sorun raporu — İngilizce](./Sorunlar.EN.txt).
