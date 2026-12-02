# Test Planı

## 1. Amaç
Master Hub modüllerinin hedeflenen YouTube yüzeylerinde çalıştığını, desteklenen gezinme sırasında devam ettiğini ve kapatıldığında güvenilir biçimde durduğunu doğrulamak.

## 2. Test ortamı
Testten önce kaydedin:
- İşletim sistemi ve sürümü.
- Tarayıcı adı ve tam sürümü.
- Tampermonkey sürümü.
- Master Hub sürümü ve betik hash/commit bilgisi.
- YouTube hostu: youtube.com, www.youtube.com, m.youtube.com, music.youtube.com veya studio.youtube.com.
- Özellik için gerekli hesap durumu (ör. oturum açık, abone olunan kanallar, üyelik erişimi); kimlik bilgilerini veya özel tanımlayıcıları kaydetmeyin.
- Sonucu etkileyebilecek diğer eklenti/userscript'ler.

Mümkünse ayrı bir tarayıcı profili kullanın. Korunan yedeği değiştirmeyin.

## 3. Her modül için yaşam döngüsü testi
Her modülde aşağıdakileri uygulayıp kaydedin:
1. İlk durum: sayfa yüklenirken devre dışı.
2. Etkinleştir: özellik bir kez çalışmalı ve beklenen arayüz/davranışı üretmeli.
3. Devre dışı bırak: özellik durmalı; kendisine ait arayüz/stiller kaldırılmalı veya geri alınmalı.
4. Yeniden etkinleştir: yinelenen kaynak oluşturmadan tekrar çalışmalı.
5. Etkinleştirme/devre dışı bırakmayı en az üç kez tekrarlayın.
6. Yenileme: saklanan durum ve başlangıç davranışı doğru olmalı.
7. SPA gezinmesi: uygulanabildiği ölçüde ana sayfa, izleme, kanal ve Shorts sayfaları arasında geçiş yapın.
8. Geri gezinme: ilk sayfaya/videoya dönüp eski durum kalmadığını kontrol edin.
9. Hata yolu: güvenle yeniden üretilebiliyorsa eksik DOM/bağımlılık/ağ yanıtı durumunu simüle edin ve kontrollü toparlanmayı doğrulayın.
10. Kaynak temizliği: gözlemlenebilen olay dinleyicilerini, MutationObserver'ları, interval/timeout'ları, fetch/history kancalarını, stilleri ve eklenen düğümleri kontrol edin.

## 4. Modüller arası testler
- Birbiriyle uyumlu tüm modülleri birlikte açıp çakışmaları inceleyin.
- Örtüşen özelliklerin iki ayrı motor çalıştırmadığını doğrulayın.
- Alan adı kontrollerinin modülleri desteklenmeyen hostlarda engellediğini doğrulayın.
- Depolama anahtarlarının çakışmadığını ve ayarların birbirinden bağımsız olduğunu doğrulayın.
- Bir modülün temizliğinin başka modülün kaynaklarını kaldırmadığını doğrulayın.
- YouTube Music modüllerini music.youtube.com üzerinde ayrı test edin.
- Yorumcu adı davranışını tanımlı tüm desteklenen hostlarda test edin.
- Tarayıcı yenilemesini ve Tampermonkey devre dışı/yeniden etkinleştirme durumunu test edin.

## 5. Önerilen otomasyon
Tekrarlanabilir gezinme, ekran görüntüsü, konsol/sayfa hataları ve DOM kontrolleri için Playwright veya benzer tarayıcı otomasyonu kullanın. Tarayıcıda Tampermonkey kurulu ve hedef userscript etkin olmalıdır. Kimlik doğrulamalı testler kullanıcı tarafından sağlanan test profili gerektirir; çerez veya token depoya ya da CI sistemine konulmamalıdır.

Otomasyon, hesap durumuna bağlı arayüz ve YouTube davranışlarının elle doğrulanmasının yerine geçmez; onu tamamlar.

## 6. Başarı ölçütleri
Bir modül ancak şu koşullarda başarılıdır:
- Belgelenen özellik desteklenen hostta çalışır.
- Etkinleştirme ve yeniden etkinleştirme yinelenen davranış/kaynak oluşturmaz.
- Devre dışı bırakma modülün sahip olduğu tüm kaynakları kaldırır veya geri alır.
- Yenileme ve desteklenen SPA gezinmesi belgelenen şekilde çalışır.
- Açıklanamayan yakalanmamış hata oluşmaz.
- Test ortamı ve kanıt kaydedilmiştir.

## 7. Sürüm kabul koşulu
Sürüm, kritik modüllerin gerekli senaryoları geçmeden tarayıcıda doğrulanmış olarak tanımlanmamalıdır. Atlanan, engellenen veya başarısız her durum listelenmelidir. Yalnızca sözdizimi doğrulaması statik kontrol olarak etiketlenmelidir; uçtan uca test değildir.

## 8. Güvenlik ve gizlilik
Mümkünse test hesapları ve hassas olmayan sayfalar kullanın. Tarayıcı profili, çerez, erişim tokenı, özel mesaj, hesap tanımlayıcısı veya sansürlenmemiş ekran görüntülerini depoya eklemeyin.
