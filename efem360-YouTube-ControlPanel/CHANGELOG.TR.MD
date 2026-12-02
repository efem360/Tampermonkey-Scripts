# Sürüm Değişiklik Günlüğü

Projede yayımlanan sürümlerdeki önemli değişiklikler burada kaydedilir. Bu dosya planlanan işleri değil, gerçekleşmiş değişiklikleri açıklar. Tarihler ISO 8601 (YYYY-AA-GG) biçimindedir. İngilizce karşılığı [CHANGELOG.md](./CHANGELOG.md) ile eş zamanlı tutulmalıdır.

## [2.3.0] - 2026-12-03

### Eklenenler
- Altı yerleşik ve 12 entegre kaynak modülünden oluşan toplam 18 modüllü merkezi Master Hub sürümü.
- İngilizce ve Türkçe proje dokümantasyonu ile kaynak envanteri.

### Değiştirilenler
- Son eklenen altı bağımsız kaynak betiğinin metadata URL alanları düzeltildi.

### Bilinen sınırlamalar
- Temizleme geri çağrıları tutarlı biçimde kaydedilmediği için entegre modüllerin durdurulması güvenilir değil.
- Daha sonra eklenen altı kaynak betiği bu sürüme entegre edilmedi.
- Sekmeli Görünüm kaynak dosyası, Yaş Sınırı Atlama dosyasının JavaScript gövdesini kopyalıyor.
- Statik sözdizimi kontrolleri yapıldı; canlı YouTube/Tampermonkey uçtan uca testi yapılmadı.

## [2.2.0] - Korunan yedek
- `Master-Hub-2.2.0-backup.user.js` adıyla koruma altındadır.
- Bu kayıt 2.2.0'ın güncel sürüm olduğunu değil, yedek olarak saklandığını belirtir.

## Kayıt kuralları
- Yayımlanan her sürüm için yeni bölüm açın.
- Eklenenler, Değiştirilenler, Düzeltilenler, Kaldırılanlar, Güvenlik ve Bilinen Sınırlamalar başlıklarını kullanın.
- Kullanıcıya görünen davranışı ve geçiş etkilerini açıklayın.
- Planlanan veya doğrulanmamış işleri tamamlanmış gibi yazmayın.
- Uygunsa ilgili sorun ve test raporlarına bağlantı verin.
