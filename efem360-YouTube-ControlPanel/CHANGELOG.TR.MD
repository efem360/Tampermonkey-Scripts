# Sürüm Değişiklik Günlüğü

Yayımlanan sürümlerdeki önemli değişiklikler burada kaydedilir. Planlanan işler ROADMAP.TR.MD dosyasında tutulur. Bu dosya CHANGELOG.md ile eş zamanlı güncellenmelidir.

## [2.3.4] - Yayımlanmamış geliştirme adayı

### Değiştirilenler
- Userscript başlığındaki modül sayısı 19 olarak düzeltildi.
- Entegre modül kapatılırken modül temizleme geri çağrısı sunuyorsa yerinde temizleme kullanılıyor; temizleme sunmayan modüllerde sayfa yenileme geri dönüşü korunuyor.

### Düzeltilenler
- Hız Kontrol Paneli kapatıldığında gezinme dinleyicisi, MutationObserver, zamanlayıcılar, video ratechange dinleyicileri ve eklenen kontroller kaldırılıyor.
- Katıla Özel Videoları Gizle kapatıldığında iki gözlemci ayrılıyor, olay dinleyicileri iptal ediliyor, stil kaldırılıyor ve gizlenen kartlar geri yükleniyor.
- Kompakt Görünüm kapatıldığında interval ve stil kaldırılıyor; değiştirilen küçük resim genişlikleri eski değerlerine döndürülüyor.
- Otomatik Oynatmayı Kapat modülünün DOM elemanı bekleyişlerine zaman aşımı eklendi; sayfaya özgü önizleme/Shorts öğeleri isteğe bağlı hale getirildi ve gözlemci, dinleyici, düğme ile değiştirilen oynatma ayarları için temizleme eklendi.
- Gökkuşağı Teması kendi stil öğesini yönetiyor ve kapatıldığında kaldırılıyor.
- Modül örneği kaldırıldıktan sonra gelen geç başlatma reddi artık eski bir hata bildirimi üretmiyor.
- Entegre modüllere, özgün userscript @match tanımlarıyla eşleşen ayrı alan adı kontrolleri eklendi.

### Doğrulama ve bilinen sınırlamalar
- Alan adı kontrollerini içeren son değişikliklerden sonra GitHub Actions 18. çalıştırması projedeki tüm JavaScript dosyalarında `node --check` kontrolünü geçti (run ID 47006836569). Otomatik Oynatmayı Kapat temizleme değişikliklerinden sonra 17. çalıştırma da başarılıydı (run ID 47006775912).
- Bu sürüm yayımlanmamış geliştirme adayıdır; varsayılan dal hâlâ 2.3.3'tür.
- Gerçek Chrome + Tampermonkey testi yapılmadı.
- Diğer entegre modüllerin temizleme işlevleri henüz tamamlanmadı. Pass-through Trusted Types varsayılan politikası inceleme altındadır.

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
