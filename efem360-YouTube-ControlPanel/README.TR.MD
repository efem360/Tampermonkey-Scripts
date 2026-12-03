# efem360 YouTube Kontrol Paneli

Seçili YouTube geliştirmelerini tek bir merkezi kontrol panelinde birleştiren Tampermonkey userscript projesi.

## Güncel sürüm

- **Master Hub:** 2.3.3 (ana daldaki güncel sürüm)
- **Sonraki aday:** `dev/master-hub-2.3.4-lifecycle-security` dalında 2.3.4 (henüz yayımlanmadı)
- **Modül sayısı:** 19 (6 yerleşik ve 13 entegre kaynak modülü)
- **Userscript yöneticisi:** [Tampermonkey](https://www.tampermonkey.net/)
- **Bakım ve geliştirme:** [Kemal Kalender (@efem360)](https://github.com/efem360)
- **Lisans:** GPL-3.0

**[Master Hub 2.3.3 sürümünü kur veya güncelle](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Master-Hub.user.js)**

Paneli **Ctrl + Alt + Y** kısayoluyla veya Tampermonkey menüsüne kaydedilen komutla açabilirsiniz.

## Dahil edilen modüller

| Modül | İşlev |
|---|---|
| Otomatik Beğeni | Ayarlanan izlenme yüzdesine ulaşıldığında geçerli videoyu beğenir. |
| Karaliste | Belirlenen kanalların video, Shorts ve yorum içeriklerini filtreler. |
| Shorts'ları Oto Geç | Geçerli Shorts videosunun sonuna yaklaşınca sonraki videoya geçer. |
| Üst Bar Gizle | YouTube üst başlık alanını gizler. |
| Beğenmeme Sayıları | Return YouTube Dislike hizmetinden beğenmeme bilgisi alır. |
| Premium Logo | YouTube logosuna Premium tarzı görünüm uygular; Premium erişimi sağlamaz. |
| Yorumları Yana Taşı | Geniş ekran düzenlerinde yorum alanını yan sütuna taşır. |
| Gökkuşağı Teması ve Animasyonlar | Hareketli gökkuşağı renk geçişleri ve beğeni/beğenmeme efektleri ekler; azaltılmış hareket tercihini dikkate alır. |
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

Altı yerleşik modül; Otomatik Beğeni, Karaliste, Shorts'ları Oto Geç, Üst Bar Gizle, Beğenmeme Sayıları ve Yorumları Yana Taşı'dır. Premium Logo ve diğer 12 entegre modül, entegre modül çalıştırıcısı üzerinden çalışır. Gökkuşağı Teması 13. entegre modüldür.

## Kullanım ve uyumluluk

Modül durumları Tampermonkey depolama alanında saklanır. Yerleşik modüller doğrudan başlatılıp durdurulur. 2.3.4 geliştirme adayı, temizleme geri çağrıları kaydedildikten sonra Hız Kontrol Paneli, Katıla Özel Videoları Gizle, Kompakt Görünüm ve Gökkuşağı Teması modüllerini sayfayı yenilemeden kapatabilir. Temizleme geri çağrısı bulunmayan entegre modüllerde eski sayfa bağlamını sonlandırmak için yenileme kullanılır. Asenkron başlatma tamamlanmadan modül kapatılırsa güvenli geri dönüş yine sayfa yenilemesidir.

Gökkuşağı Teması www.youtube.com üzerinde etkinleştirilir. YouTube Music Kontrol Merkezi music.youtube.com alanı için tasarlanmıştır. Yorumcu isimleri modülü YouTube, YouTube Music ve YouTube Studio için yapılandırılmıştır. Diğer modüller kendi alan adı kontrollerine ve kaynak betik davranışlarına tabidir.

## 2.3.3 değişiklikleri

- Gökkuşağı Teması ve Animasyonlar 19. panel modülü olarak eklendi. Genel odak çerçevesini kaldıran outline:none kuralı outline:revert ile değiştirildi ve prefers-reduced-motion desteği eklendi.
- Panel sürüklemesi, document.onmousemove / document.onmouseup atamaları yerine AbortController ile yönetilen Pointer Events dinleyicilerine taşındı. Panel kapatılınca bu dinleyiciler kaldırılır ve sayfanın mevcut olay işleyicileri ezilmez.
- Modül temizleme geri çağrısı hata verse bile modül örneğinin ve stil kaydının geride kalmaması sağlandı.
- Entegre modül başlatma durumu ve geç tamamlanan başlatma için isteğe bağlı temizleme yönetimi eklendi.
- document.body henüz oluşmadan çalışan bildirimler için güvenli kök seçimi eklendi.
- Görünen sürüm bilgisi 2.3.3 olarak tek kaynaktan yönetilecek şekilde düzenlendi.
- Karaliste panelinde saklanan arama metni, arama kutusunun HTML value niteliğine eklenmeden önce escapeHtml ile kaçırıldı.
- Karaliste panelinin ayrı sürükleme işleyicisi de Pointer Events ve AbortController kullanacak şekilde değiştirildi; panel kapanınca, yeniden oluşturulunca veya modül durdurulunca dinleyiciler kaldırılır.

## 2.3.4 geliştirme adayı (henüz yayımlanmadı)

Aday sürüm `dev/master-hub-2.3.4-lifecycle-security` dalında ayrı tutuluyor; aday incelenip birleştirilene kadar varsayılan dal 2.3.3 olarak kalacak.

- Hız Kontrol Paneli için yerinde temizleme eklendi: gezinme dinleyicisi, MutationObserver, zamanlayıcılar, video `ratechange` dinleyicileri ve eklenen kontroller kaldırılıyor.
- Katıla Özel Videoları Gizle için iki gözlemci, gezinme/DOMContentLoaded dinleyicileri, eklenen stil ve gizli kart işaretleri temizleniyor.
- Kompakt Görünüm için interval ve stil kaldırılıyor; küçük resimlerin önceki satır içi genişlikleri geri yükleniyor.
- Otomatik Oynatmayı Kapat modülünün DOM elemanı bekleyişlerine zaman aşımı eklendi; sayfaya özgü önizleme/Shorts öğeleri isteğe bağlı hale getirildi ve gözlemci, dinleyici, düğme ile değiştirilen oynatma ayarları için temizleme eklendi.
- Gökkuşağı Teması artık kendi stil öğesini yönetiyor ve temizleme geri çağrısı döndürüyor.
- Entegre modül kapatılırken varsa temizleme geri çağrısı kullanılıyor; yoksa mevcut sayfa yenileme yöntemi korunuyor.
- Modül örneği kaldırıldıktan sonra gelen geç başlatma hataları, yanıltıcı hata bildirimi üretmemesi için yok sayılıyor.
- Entegre modüllere, özgün betiklerin @match tanımlarıyla eşleşen alan adı kontrolleri eklendi; desteklenmeyen YouTube alt alan adlarında modül başlatılması engellendi.
- Userscript başlığındaki modül sayısı açıklaması 19 olarak düzeltildi.

Alan adı kontrollerini içeren son değişikliklerden sonraki GitHub Actions 18. çalıştırması projedeki tüm JavaScript dosyalarında `node --check` kontrolünü geçti (run ID 47006836569). Otomatik Oynatmayı Kapat temizleme değişikliklerinden sonraki 17. çalıştırma da başarılıydı (run ID 47006775912). Bu yalnızca sözdizimi kontrolüdür. Canlı tarayıcı testi yapılmadı. Trusted Types geçiş politikası ve diğer entegre modüllerin temizliği açık işler olarak duruyor.

## İzinler ve gizlilik

Userscript; depolama, stil, menü komutları, bildirimler, XMLHttpRequest, unsafeWindow, değer değişikliği dinleyicileri ve script metadata bilgisi için Tampermonkey API'leri ister. Aktif başlıktaki ağ izinleri Return YouTube Dislike, YouTube ve GitHub Gist uç noktalarını kapsar. Kurulumdan önce Tampermonkey'in gösterdiği izinleri inceleyin.

Gökkuşağı Teması modülü CSS ekler ve yeni bir ağ uç noktası kullanmaz. Aktif kaynak, uyumluluk amacıyla şu anda girdileri değiştirmeden kabul eden bir varsayılan Trusted Types politikası oluşturuyor. Tampermonkey çalıştırma bağlamına bağlı olarak bu politika Trusted Types korumasını zayıflatabilir; kapsamı sınırlı bir alternatif açık iş olarak kaydedildi ve tarayıcıda doğrulanmadı. Kaynaklar altındaki bazı bağımsız betiklerin ek gereksinimleri vardır. Kullanıcı Engelleyici kaynağı harici GM4 polyfill yükler; Yaş Sınırı Atlama kaynağı üçüncü taraf proxy sunucularına istek gönderir. Bu iki kaynak Master Hub 2.3.1'e entegre edilmemiştir.

## Kaynak betikler ve entegrasyon kararları

Kaynaklar klasörü 2.2.0 kaynak anlık görüntüsünü ve 18 bağımsız özellik betiğini içerir.

- Gökkuşağı Teması ve Animasyonlar 2.3.1'e entegre edildi.
- Akıllı Otomatik Beğeni, yerleşik Otomatik Beğeni modülüyle örtüşür; ikinci bir beğeni motoru başlatılmadı.
- Kullanıcı Engelleyici, yerleşik Karaliste modülüyle örtüşür ve harici GM4 polyfill yükler; ikinci bir engelleyici olarak entegre edilmedi.
- Yorum Sütunu ve Temizlik Düzeni, mevcut Yorumları Yana Taşı stilleriyle örtüşür; yinelenen modül olarak eklenmedi.
- Sekmeli Görünüm ve Yaş Sınırı Atlama dosyalarının metadata başlıklarından sonraki JavaScript gövdeleri bayt düzeyinde aynıdır. Bu nedenle Sekmeli Görünüm kaynağı vaat ettiği sekmeli arayüzü uygulamaz ve entegre edilmedi.
- Yaş Sınırı Atlama üçüncü taraf proxy sunucularına bağımlıdır ve entegre edilmedi.

Tam envanter ve kaynak düzeyindeki notlar için [Kaynaklar/README.TR.MD](./Kaynaklar/README.TR.MD) dosyasına bakın.

## Doğrulama durumu

2.3.1 kaynak kodu depoda güncellendi. Depo GitHub Actions iş akışı bu proje klasöründeki JavaScript dosyalarına node --check uygular. 2.3.3 için GitHub Actions 10. çalıştırması başarıyla tamamlandı (run ID 47000458063). Proje klasöründeki tüm JavaScript dosyalarına node --check uygulandı. [2.3.3 iş akışı sonucunu görüntüle](https://github.com/efem360/Tampermonkey-Scripts/actions/runs/47000458063).

Sözdizimi kontrolü yalnızca statik doğrulamadır. YouTube DOM seçicilerinin, dahili API'lerin, hesaba bağlı davranışların, SPA gezinmesinin veya modüllerin canlı tarayıcıdaki davranışının doğru olduğunu kanıtlamaz. Bu güncelleme kapsamında gerçek Chrome + Tampermonkey oturumunda uçtan uca test yapılmadı.

## Sürüm geçmişi ve yedekler

- **2.3.3:** Güncel sürüm — [Master-Hub.user.js](./Master-Hub.user.js)
- **2.3.2:** [Backup/Master-Hub-2.3.2-backup.user.js](./Backup/Master-Hub-2.3.2-backup.user.js)
- **2.3.1:** [Backup/Master-Hub-2.3.1-backup.user.js](./Backup/Master-Hub-2.3.1-backup.user.js)
- **2.3.0:** [Backup/Master-Hub-2.3.0-backup.user.js](./Backup/Master-Hub-2.3.0-backup.user.js)
- **2.2.0:** [Backup/Master-Hub-2.2.0-backup.user.js](./Backup/Master-Hub-2.2.0-backup.user.js)

Her yeni sürüm yayımlanmadan önce o anda yayımlanmış sürümün tam kopyası Backup klasörüne alınmalı; kopya Git blob SHA (ve mümkünse SHA-256) ile doğrulanmalı ve ancak bundan sonra aktif dosya değiştirilmelidir. Yedekler değiştirilemez; eski yedeğin üzerine yazılmaz. Ayrıntılar için [Backup/README.TR.MD](./Backup/README.TR.MD) dosyasına bakın.

## Proje dosyaları

- [Değişiklik günlüğü](./CHANGELOG.TR.MD) — yayımlanan sürümlerin değişiklikleri.
- [Geliştirme yol haritası](./ROADMAP.TR.MD) — planlanan işler ve öncelikler.
- [Kaynak envanteri](./Kaynaklar/README.TR.MD) — bağımsız betikler, metadata ve entegrasyon durumu.
- [Yedek politikası](./Backup/README.TR.MD) — değiştirilemez sürüm kopyaları ve geri yükleme prosedürü.
- [GPL-3.0 lisansı](./LICENSE).
- [GitHub Actions JavaScript sözdizimi iş akışı](../.github/workflows/youtube-controlpanel-js-check.yml) — yalnızca sözdizimi ayrıştırması yapar; tarayıcı testi değildir.

## Destek

- [GitHub deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun ve hata bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Geliştirici: @efem360](https://github.com/efem360)

Her proje güncellemesinde README.md ve README.TR.MD eş zamanlı güncellenmelidir.
