# Geliştirme Yol Haritası

Bu belge projenin yönünü ve iş önceliklerini açıklar. Yol haritası bir planlama belgesidir; bir işin tamamlandığının kanıtı veya kesin teslim sözü değildir. Durumlar deponun gerçek durumuna göre güncellenmelidir. İngilizce karşılığı [ROADMAP.md](./ROADMAP.md) ile eş zamanlı tutulmalıdır.

## Durum ifadeleri
- **Başlanmadı:** Uygulama çalışması başlamadı.
- **Devam ediyor:** Kod üzerinde aktif değişiklik yapılıyor.
- **Engellendi:** Bir bağımlılık veya karar çözülmeden ilerlenemiyor.
- **Teste hazır:** Uygulama mevcut ancak gerekli testleri geçmedi.
- **Doğrulandı:** Gerekli kontroller ve belgelenmiş test senaryoları geçti.
- **Yayımlandı:** Etiketlenmiş/yayımlanmış sürüme dahil edildi.

## Öncelik 0 — Güvenilirlik
- [ ] Her modül için kesin başlatma/durdurma davranışı sağlayan yaşam döngüsünü yeniden tasarla.
- [ ] Entegre modüllerin temizleme geri çağrılarını yakala ve çalıştır.
- [ ] Başlatmanın yinelenmesini önle ve kısmi başlatma hatalarını yönet.
- [ ] Modül kapatıldıktan sonra tamamlanan asenkron başlatma işlemlerinin temizlenmesini sağla.
- [ ] Yinelenen dinleyici, gözlemci, zamanlayıcı, stil ve arayüz öğelerini engelle.
- [ ] Korunan 2.2.0 yedeğini değiştirmeden sakla.

## Öncelik 1 — Entegrasyon ve uyumluluk
- [ ] Tüm kaynak betiklerin izinlerini, harici bağımlılıklarını, ağ çağrılarını ve depolama anahtarı çakışmalarını incele.
- [ ] Akıllı Otomatik Beğeni özelliğini mevcut Otomatik Beğeni ile birleştir.
- [ ] Kullanıcı Engelleyici özelliğini mevcut Karaliste ile birleştir.
- [ ] Sekmeli Görünüm kaynağını entegrasyonu değerlendirmeden önce düzelt veya yeniden oluştur.
- [ ] Yaş Sınırı Atlama proxy uç noktalarının gizlilik, güvenilirlik ve gerekliliğini incele.
- [ ] Diğer kaynak betikleri özellik çakışmaları ve alan adı kısıtları açısından incele.

## Öncelik 2 — Arayüz ve ayarlar
- [ ] Kontrol panelinin temasını ve duyarlı yerleşimini yeniden tasarla.
- [ ] Modül ayarlarını, varsayılanları, kalıcılığı ve sıfırlama davranışını standartlaştır.
- [ ] Açık modül durumu, hata mesajları ve tanılama bilgileri ekle.
- [ ] Klavye kısayollarını ve alan adına göre kullanılabilirliği belgele.

## Öncelik 3 — Doğrulama ve sürüm
- [ ] Tekrarlanabilir statik kontroller ve mümkün olan yerlerde tarayıcı otomasyonu ekle.
- [ ] Chrome + Tampermonkey ile YouTube ve YouTube Music üzerinde gerçek tarayıcı testleri yap.
- [ ] Her modülde etkinleştirme, devre dışı bırakma, yeniden etkinleştirme, yenileme, SPA gezinmesi ve temizliği test et.
- [ ] Ortamı, adımları, beklenen/gerçek sonucu ve kanıtı Tests/TEST-RESULTS.md dosyasına kaydet.
- [ ] Sürüm numarası, değişiklik günlüğü, dokümantasyon ve kurulum URL'lerini birlikte güncelle.
- [ ] Yalnızca Tests/TEST-PLAN.md içindeki sürüm kabul koşulları sağlandıktan sonra yayımla.

## Sürüm kabul koşulu
Bir modül yalnızca sözdizimi kontrolünden geçti diye Doğrulandı olarak işaretlenemez. Doğrulama; devre dışı bırakma/temizleme davranışı dahil belgelenmiş çalışma zamanı testlerini gerektirir. Atlanan her test açıkça Test edilmedi olarak kaydedilmelidir.
