# Test Dokümantasyonu

Bu klasör Master Hub için test stratejisini, tekrarlanabilir test senaryolarını ve uygulama kayıtlarını içerir.

## Dosyalar
- [TEST-PLAN.md](./TEST-PLAN.md): test kapsamı, ortam, senaryolar, başarı ölçütleri ve sürüm kabul koşulları.
- [TEST-RESULTS.md](./TEST-RESULTS.md): tarihli test uygulama kayıtları, gözlenen sonuçlar, kusurlar ve kanıtlar.

## Test durumu tanımları
- **BAŞARILI (PASS):** Beklenen sonuç gözlemlendi ve kanıt kaydedildi.
- **BAŞARISIZ (FAIL):** Gerçek davranış beklenenden farklı.
- **ENGELLENDİ (BLOCKED):** Bir ön koşul bulunmadığı için test yapılamadı.
- **TEST EDİLMEDİ (NOT TESTED):** Henüz uygulama yapılmadı.
- **UYGULANAMAZ (NOT APPLICABLE):** Test modül için geçerli değil; nedeni açıklanmalı.

Sözdizimi kontrolü tarayıcı testi değildir. Panelde bir modülün kapalı görünmesi; dinleyicilerinin, gözlemcilerinin, zamanlayıcılarının, kancalarının ve eklenen arayüzünün gerçekten durduğunu kanıtlamaz.

## Klasörün kullanımı
1. Temiz ve bilgileri kaydedilmiş tarayıcı profiliyle TEST-PLAN.md dosyasını izleyin.
2. Tarayıcı, Tampermonkey ve userscript sürümlerini tam olarak kaydedin.
3. Her senaryoyu uygulayın ve varsayım değil gözlenen sonucu yazın.
4. Konsol çıktısı, ekran görüntüsü veya günlük bağlantılarına hesap tanımlayıcıları ve özel verileri temizledikten sonra yer verin.
5. Kusur bulunduğunda TEST-RESULTS.md ve Sorunlar.txt dosyalarını güncelleyin.
6. Doğrudan kanıt olmadan teste BAŞARILI demeyin.
