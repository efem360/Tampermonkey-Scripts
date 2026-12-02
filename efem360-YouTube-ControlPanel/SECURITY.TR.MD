# Güvenlik Politikası

Bu belge userscript projesini etkileyen güvenlik sorunlarının nasıl bildirileceğini açıklar.

## Kapsam
Aşağıdaki konular güvenlik bildirimi kapsamındadır:
- Tarama/hesap verilerinin beklenmedik biçimde toplanması, açığa çıkması veya gönderilmesi.
- Güvenli olmayan harici istekler, proxy uç noktaları, uzak kod veya @require bağımlılıkları.
- Tampermonkey izinlerinin kötüye kullanılması veya gereğinden geniş @connect erişimi.
- Kod enjeksiyonu açıkları, güvenli olmayan HTML işleme veya script çalıştırma yolları.
- Depolama sızıntısı, siteler arası veri açığa çıkması veya ayrıcalıklı API'lerin istenmeyen kullanımı.
- Kaynak dosyaların veya güncelleme URL'lerinin tedarik zinciri güvenliğinin bozulması.

## Bildirim
Bakım sorumlusunun inceleme yapması için makul fırsat bulmasından önce istismar edilebilir ayrıntıları herkese açık bir issue içinde yayımlamayın. Depo için GitHub özel güvenlik açığı bildirimi etkinse bu özelliği kullanın. Kullanılamıyorsa GitHub profilinde belirtilen iletişim yöntemiyle bakım sorumlusuna ulaşın ve şunları sağlayın:
- Kısa açıklama ve etkilenen dosya/sürüm.
- Yeniden üretme adımları ve etki.
- İlgili URL'ler, ağ hedefleri veya izinler.
- Gerçek hesap kimlik bilgilerini veya özel kullanıcı verilerini açığa çıkarmayan kavram kanıtı.
- Biliniyorsa önerilen azaltma/düzeltme.

Parola, oturum çerezi, kimlik doğrulama tokenı veya özel hesap dışa aktarımı göndermeyin.

## Proje güvenlik uygulamaları
- Sürüm öncesinde @grant, @connect, @require ve uzak uç noktaları inceleyin.
- Sabitlenmiş ve incelenmiş bağımlılıkları tercih edin; çalıştırılabilir kodu dinamik indirmekten kaçının.
- Yetkileri ve gönderilen veriyi en aza indirin.
- Günlük, issue, commit ve test verilerine gizli bilgi veya kişisel veri koymayın.
- Güncelleme/indirme URL'lerini doğrulayın ve yayımlamadan önce değişiklikleri inceleyin.
- Güvenlik düzeltmelerini iki dildeki değişiklik günlüğüne kaydedin.

## Açıklama ve müdahale
Bakım sorumlusu bildirimi almalı, yeniden üretip değerlendirmeli, etkilenen sürümleri belirlemeli, düzeltme veya azaltma hazırlamalı ve çözümü belgelemelidir. Bu belge belirli bir yanıt süresi garantisi vermez.
