# Sürüm Değişiklik Günlüğü

## [2.4.0-önizleme] - 2026-12-03

### Eklenenler
- 2.3.3 kaynak kodunu temel alan ayrı bir önizleme userscript'i oluşturuldu; kararlı userscript değiştirilmedi.
- Ana panel 320 px kompakt düzene geçirildi; modül arama, yalnızca aktif modülleri gösterme, modül sayacı ve modül başına bilgi/ayar kontrolleri eklendi.
- Önizleme düzenlemesinde mevcut modül tanımlayıcıları ve kayıtlı ayar anahtarları korundu.

### Doğrulama ve sınırlamalar
- GitHub Actions 24. çalıştırması proje JavaScript dosyaları için `node --check` kontrolünü geçti (run ID 47111486436).
- Gerçek Chrome + Tampermonkey testi yapılmadı.
- Bu dosya geliştirme önizlemesidir, kararlı sürüm değildir. Modül temizliği, asenkron hata sınırları, Trusted Types, alan adı davranışları ve mobil düzen hâlâ incelenmelidir.

Yayımlanan sürümlerdeki önemli değişiklikler burada kaydedilir. Planlanan işler ROADMAP.TR.MD dosyasında tutulur. Bu dosya CHANGELOG.md ile eş zamanlı güncellenmelidir.

## [2.3.3] - 2026-12-03

### Düzeltilenler
- Karaliste panelinde hatırlanan arama metni HTML niteliğine eklenmeden önce kaçırıldı; panel yeniden açıldığında markup/nitelik enjeksiyonu riski engellendi.

### Doğrulama
- GitHub Actions 10. çalıştırması projedeki tüm JavaScript dosyaları için node --check kontrolünü geçti (run ID 47000458063).
- Gerçek Chrome + Tampermonkey uçtan uca testi yapılmadı.
- Geçiş yapan varsayılan Trusted Types politikası ileri inceleme gerektiren bir tasarım riski olarak duruyor; Sorunlar.txt kaydına bakın.

## [2.3.2] - 2026-12-03

### Düzeltilenler
- Karaliste modülünün ayrı document.onmousemove/document.onmouseup sürükleme işleyicileri AbortController ile yönetilen Pointer Events sistemine taşındı.
- Karaliste sürükleme dinleyicileri panel kapatıldığında, yeniden oluşturulduğunda veya modül durdurulduğunda kaldırılır.
- Aktif userscript artık document.onmousemove veya document.onmouseup özelliğine atama yapmıyor.

### Doğrulama
- GitHub Actions 8. çalıştırması projedeki tüm JavaScript dosyaları için node --check kontrolünü geçti (run ID 47000099457).
- Gerçek Chrome + Tampermonkey uçtan uca testi yapılmadı.

## [2.3.1] - 2026-12-03

### Eklenenler
- Gökkuşağı Teması ve Animasyonlar 19. modül (13. entegre modül) olarak eklendi.

### Değiştirilenler
- Görünen sürüm bilgisi 2.3.1 olarak tek kaynaktan yönetilecek şekilde düzenlendi.
- Panel sürüklemesi, document.onmousemove ve document.onmouseup yerine AbortController ile yönetilen Pointer Events dinleyicilerine taşındı.
- Gökkuşağı Teması'na azaltılmış hareket desteği eklendi ve outline: revert ile tarayıcı/kullanıcı odak çerçevesi davranışı korundu.
- Entegre modül başlatma durumu ve isteğe bağlı temizleme geri çağrısı yönetimi eklendi.

### Düzeltilenler
- Panel kapatıldığında sürükleme dinleyicileri kaldırılır; sayfanın mouse olay işleyicileri artık ezilmez.
- Temizleme geri çağrısı hata verdiğinde modül örneğinin ve stil kaydının silinmesi engellenmez.
- Bildirimler document.body henüz yoksa document.documentElement üzerinden eklenebilir.

### Bilinen sınırlamalar
- Entegre modüllerin tamamı yerinde temizleme geri çağrısı döndürmüyor. Durum değiştirme işlemi eski sayfa bağlamını sonlandırmak için şu anda sayfayı yeniliyor.
- GitHub Actions 6. çalıştırması projedeki tüm JavaScript dosyalarında node --check kontrolünü geçti (run ID 46999841926). Gerçek Chrome + Tampermonkey uçtan uca testi yapılmadı; sözdizimi doğrulaması çalışma zamanı doğrulaması değildir.
- Akıllı Otomatik Beğeni ve Kullanıcı Engelleyici yerleşik modüllerle örtüşür; Sekmeli Görünüm, Yaş Sınırı Atlama kod gövdesini kopyalar; Yaş Sınırı Atlama üçüncü taraf proxy kullanır.

## [2.3.0] - 2026-12-03

### Eklenenler
- Altı yerleşik ve 12 entegre kaynak modülünden oluşan toplam 18 modüllü merkezi Master Hub sürümü.

### Değiştirilenler
- Son eklenen altı bağımsız kaynak betiğinin metadata URL alanları düzeltildi.

### Bilinen sınırlamalar
- Sonradan eklenen altı bağımsız kaynak betiğinin tamamı entegre edilmedi.
- Sekmeli Görünüm kaynak dosyası, Yaş Sınırı Atlama JavaScript gövdesini kopyalıyor.
- Statik sözdizimi kontrolleri yapıldı; canlı YouTube/Tampermonkey uçtan uca testleri yapılmadı.

## [2.2.0] - Korunan yedek
- Backup/Master-Hub-2.2.0-backup.user.js konumunda değiştirilemez anlık görüntü olarak saklanır.

## Sürüm kayıt kuralları
- Yayımlanan her sürüm için yeni bölüm açın.
- Eklenenler, Değiştirilenler, Düzeltilenler, Kaldırılanlar ve Bilinen Sınırlamalar başlıklarını kullanın.
- Kullanıcıya görünen davranışı ve geçiş etkilerini açıklayın.
- Planlanan veya doğrulanmamış işleri tamamlanmış gibi yazmayın.
- Gerçekleştirilen statik/CI kontrollerini kaydedin; tarayıcı testi yapılmadıysa bunu açıkça belirtin.


## [2.4.0-önizleme] İlk kullanıcı testi geri bildirimi — 2026-12-03

### Bildirilenler
- İlk Chrome + Tampermonkey kullanımında Katıl üyelerine özel videolarla ilgili modülün çalışmadığı bildirildi (GitHub Issue #2). Kök neden henüz doğrulanmadı.
- 320 px panelin hâlâ fazla uzun ve dikey olduğu bildirildi; daha kompakt bilgi mimarisi için yeniden tasarım açıldı (GitHub Issue #3).

### Test sınırı
- Kullanıcı paneli Ctrl+Alt+Y ile açtı ve bazı özellikleri denedi. Bu, ilk canlı kullanıcı testi geri bildirimidir; tüm modüllerin test edildiği anlamına gelmez.
