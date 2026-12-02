# Modül Kataloğu ve Modül Sözleşmesi

## Modül nedir?
Modül, Master Hub içinde kaydedilen ve bağımsız olarak kontrol edilebilen özelliktir. Her modülün benzersiz anahtarı, görünen adı, açıklaması, desteklenen alan adları, varsayılan durumu, isteğe bağlı ayar şeması, başlatma rutini ve temizleme rutini olmalıdır.

## Her modül için gerekli bilgiler
Her modül için şu alanları belgeleyin:
- Sabit anahtar ve kullanıcıya gösterilen ad.
- Amaç ve kullanıcı tarafından görülen davranış.
- Desteklenen ve hariç tutulan alan adları/sayfa türleri.
- Varsayılan etkinlik durumu.
- Ayarlar: anahtar, tür, varsayılan, izin verilen aralık/seçenekler ve saklama davranışı.
- İzinler, ağ uç noktaları ve harici bağımlılıklar.
- Diğer modüllerle çakışma veya işlev örtüşmesi.
- Başlatma ve durdurma davranışı.
- Test kimlikleri ve mevcut doğrulama durumu.

## Yaşam döngüsü gereksinimleri
Bir modül kaynaklarını bırakmadan kendisini durduruldu olarak bildirmemelidir. Temizleme bir kez çağrıldığında güvenli olmalı, başka modüllere ait kaynakları kaldırmamalı ve YouTube DOM'u değiştirdiğinde çalışabilmelidir. Modül başlatması yinelenmeye dayanıklı olmalıdır.

## Master Hub 2.3.0 envanteri
Belgelenen sürüm 18 modül içerir:
1. Otomatik Beğeni
2. Karaliste
3. Shorts'ları Oto Geç
4. Üst Bar Gizle
5. Beğenmeme Sayıları
6. Premium Logo
7. Yorumları Yana Taşı
8. Abone Kanal Vurgulayıcı
9. Abonelik Filtresi
10. Canlı Sohbeti Varsayılan Gizle
11. Hız Kontrol Paneli
12. Katıla Özel Videoları Gizle
13. Kompakt İzleme Görünümü
14. YouTube Music Kontrol Merkezi
15. Otomatik Oynatmayı Kapat
16. Otomatik Video Özetleyici
17. Yapay Zekâ İçerik Filtresi
18. Yorumcu İsimlerini Göster

Bu liste 2.3.0 sürümünde belgelenen özellik envanteridir. Her özelliğin canlı tarayıcı testlerinden geçtiğinin kanıtı değildir. Tests/TEST-RESULTS.md dosyasına bakın.

## 2.3.0'a entegre edilmemiş bağımsız kaynak betikleri
Kaynak envanterinde ayrıca Akıllı Otomatik Beğeni, Gökkuşağı Teması ve Animasyonlar, Kullanıcı Engelleyici, Sekmeli Görünüm, Yaş Sınırı Atlama ve Yorum Sütunu ve Temizlik Düzeni bulunur. Bunlar 2.3.0 modül sayısına dahil değildir. Bazıları mevcut modüllerle örtüşür; Sekmeli Görünüm kaynak uyuşmazlığı ve proxy konuları Kaynaklar/README.md ile Sorunlar.txt dosyalarında açıklanmıştır.

## Katalog bakımı
Modül eklerken veya değiştirirken İngilizce ve Türkçe katalogları, kök README modül tablosunu, izin belgelerini, test planını ve değişiklik günlüğünü güncelleyin. Çalışma zamanı testleri geçmeden modülü Doğrulandı olarak işaretlemeyin.
