# Geliştirme Yol Haritası

## 2.4.0 önizleme durumu
- [x] 2.3.3 tabanından ayrı önizleme userscript'i oluştur; kararlı userscript'i değiştirme.
- [x] Kompakt panel, modül arama, yalnızca aktif modül filtresi, modül sayacı ve bilgi/ayar kontrollerini ekle.
- [x] Önizleme düzenlemesinde modül tanımlayıcılarını ve kayıtlı ayar anahtarlarını koru.
- [x] GitHub Actions 24. çalıştırması JavaScript sözdizimi kontrolünü geçti (run ID 47111486436).
- [ ] Panel davranışını masaüstü ve mobil YouTube düzenlerinde doğrula.
- [ ] YouTube, YouTube Music ve Studio üzerinde alan adı filtrelemesini ve modül kullanılabilirliğini incele.

Bu dosya gelecekteki işleri ve mevcut öncelikleri izler. Bir işin tamamlandığının kanıtı değildir. ROADMAP.md ile eş zamanlı güncellenmelidir.

## Kararlı sürüm: 2.3.3 · Geliştirme önizlemesi: 2.4.0

### 2.3.3 doğrulaması
- [x] Hatırlanan Karaliste arama metnini HTML niteliğine eklemeden önce kaçır.
- [x] GitHub Actions 10. çalıştırması tüm proje JavaScript dosyalarında sözdizimi kontrolünü geçti (run ID 47000458063).

### 2.3.2 doğrulaması
- [x] GitHub Actions 8. çalıştırması tüm proje JavaScript dosyaları için node --check kontrolünü geçti (run ID 47000099457).

### 2.3.2 sürümünde tamamlananlar
- [x] Karaliste panelinin genel document mouse handler atamalarını kapsamı belirli Pointer Events ile değiştir.
- [x] Karaliste paneli kapanırken, yeniden oluşturulurken ve modül temizlenirken sürükleme dinleyicilerini kaldır.

### 2.3.1 sürümünde tamamlananlar
- [x] Gökkuşağı Teması'nı ayrı bir panel modülü olarak ekle.
- [x] Gökkuşağı Teması CSS'sinde azaltılmış hareket tercihini dikkate al ve odak çerçevelerini koru.
- [x] Panel sürüklemesindeki genel document mouse handler atamalarını kapsamı belirli Pointer Events ile değiştir.
- [x] Yerleşik modül temizliğini hata toleranslı hale getir.
- [x] Entegre modül başlatma durumunu ve isteğe bağlı temizleme geri çağrılarını izle.
- [x] 2.2.0 ve 2.3.0 sürüm kopyalarını Backup klasörüne taşı.

### Öncelik 0 — Çalışma zamanı güvenilirliği
- [ ] Her entegre modüle açık temizleme işlevi ekle; modül kapatmak için yalnızca sayfa yenilemesine güvenme.
- [ ] Tüm entegre kaynak modüllerde asenkron başlatma ve iptal yollarını denetle.
- [ ] Tüm gözlemci, interval, timeout, olay dinleyicisi, stil ve arayüz öğelerinin kaldırıldığını doğrula.
- [ ] Modül bazında hata raporlama ve durum kurtarma ekle.
- [ ] Geçiş yapan varsayılan Trusted Types politikasını incele ve YouTube uyumluluğunu bozmadan kapsamı sınırlı bir yaklaşımla değiştir.

### Öncelik 1 — Birleştirme ve uyumluluk
- [x] Gökkuşağı Teması'nı orijinal genel odak çerçevesi engellemesi olmadan entegre et.
- [ ] Akıllı Otomatik Beğeni'nin ayar ve davranışlarını karşılaştırdıktan sonra iyileştirmelerini yalnızca mevcut Otomatik Beğeni modülüne birleştir.
- [ ] Kullanıcı Engelleyici özelliklerini, harici GM4 polyfill bağımlılığını taşımadan Karaliste ile karşılaştır.
- [ ] Geçerli bir kaynaktan Sekmeli Görünüm'ü yeniden oluştur; mevcut dosyanın gövdesi Yaş Sınırı Atlama ile aynı.
- [ ] Yinelenen CSS oluşmasını önlemek için Yorum Sütunu stillerini Yorumları Yana Taşı ile karşılaştır.
- [ ] Tüm bağımsız kaynak dosyalarının metadata ve ağ izinlerini yeniden denetle.
- [ ] YouTube arayüzü değişikliklerinden sonra YouTube, YouTube Music ve Studio alan adı davranışlarını kontrol et.

### Öncelik 2 — Doğrulama

- [x] 2.3.1 depo sözdizimi iş akışı çalıştırıldı: GitHub Actions 6. çalıştırması tüm proje JavaScript dosyaları için başarılı oldu (run ID 46999841926).
- [ ] Her kod güncellemesinden sonra depo JavaScript sözdizimi iş akışını çalıştır.
- [ ] Her modülü gerçek Chrome + Tampermonkey ortamında test et.
- [ ] Her modülde etkinleştirme, devre dışı bırakma, yeniden etkinleştirme, sayfa yenileme, SPA gezinmesi ve temizliği test et.
- [ ] Desteklenen alan adlarını test et ve desteklenmeyenleri belgele.
- [ ] Proje README dosyalarına yalnızca gerçekten yapılan testleri kaydet.

### Sürüm politikası
- Aktif userscript değiştirilmeden önce önceki sürümün tam kopyasını Backup içine arşivle.
- Yedek kimliğini kriptografik hash ile doğrula.
- Sürüm metadata'sını, arayüzdeki sürümü, changelog'u ve iki dildeki README dosyalarını birlikte güncelle.
- Yedekleri değiştirilemez tut ve yayımlanan tüm sürümleri sakla.


## İlk 2.4.0 kullanıcı testi — 2026-12-03
- [ ] Katıl'a özel videoları gizleme modülündeki kullanıcı tarafından bildirilen çalışma hatasını araştır ve düzelt (GitHub Issue #2).
- [ ] Ana paneli uzun dikey liste yerine daha kısa ve yoğun bir düzene yeniden tasarla (GitHub Issue #3).
- [ ] Yeni panelde arama, aktif filtresi, modül durumu ve mevcut ayar anahtarlarının korunduğunu doğrula.
- [ ] Kullanıcı testinde kalan modülleri aşağıdaki sıralı test planına göre doğrula: panel aç/kapat; arama/filtre; modül aç-kapat; her modülün kendi işlevi; sayfa yenileme ve SPA gezinmesi; dar ekran; desteklenen YouTube hostları.
