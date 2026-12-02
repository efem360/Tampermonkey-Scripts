# İzinler, Ağ Erişimi ve Gizlilik

## Amaç
Bu belge Tampermonkey metadata alanlarının ve çalışma zamanı erişiminin nasıl denetleneceğini açıklar. Bir inceleme kılavuzudur; güncel userscript başlığını ve gerçek ağ isteklerini kontrol etmenin yerine geçmez.

## Metadata alanları
- **@grant:** Betiğe açılan Tampermonkey API'leri. Bu projede depolama, stil ekleme, menü komutları, bildirimler, XMLHttpRequest ve değer değişikliği dinleyicileri örnekleri bulunur. `unsafeWindow`, sayfanın window bağlamına erişim sağlar ve ayrıcalıklı kabul edilmelidir.
- **@connect:** Ayrıcalıklı istek API'leri üzerinden betiğin iletişim kurmasına izin verilen hostlardır. Her host için modül düzeyinde gerekçe belgelenmelidir.
- **@require:** Userscript'ten önce yüklenen harici JavaScript'tir. Çalıştırılabilir tedarik zinciri bağımlılığıdır; kaynağı, sürümü, bütünlük/değişiklik süreci ve gerekliliği doğrulanmalıdır.
- **@match / @exclude:** Betiğin çalışabileceği veya çalışmaması gereken sayfalardır. Uygulanabilir en dar kalıplar kullanılmalıdır.
- **@run-at:** Enjeksiyon zamanıdır. Daha erken çalışma betiğin sayfaya müdahale süresini artırır ve uyumluluk riskini yükseltebilir.
- **@updateURL / @downloadURL / @homepageURL / @supportURL:** Güncelleme, kurulum, proje ve destek adresleridir. Her yeniden adlandırma veya klasör taşımasından sonra doğrulanmalıdır.

## Proje genelindeki bilinen izin notları
2.3.0 kök dokümantasyonu; depolama, stil, menü komutları, bildirimler, XMLHttpRequest, `unsafeWindow` ve değer değişikliği dinleyicileri için Tampermonkey API'lerini kaydeder. Ağ izinleri Return YouTube Dislike ve abone kanal vurgulayıcının kullandığı GitHub Gist uç noktalarını kapsar. Her modülün tam kullanım amacı sürüm yayımlanmadan önce güncel kaynak kodundan doğrulanmalıdır.

Bağımsız Kullanıcı Engelleyici kaynağının harici GM4 polyfill yüklediği belgelenmiştir. Bağımsız Yaş Sınırı Atlama kaynağı alternatif proxy uç noktaları kullanır. İkisi de 2.3.0'a entegre değildir. Bu bağımlılıklar ayrıca incelenmelidir.

## Gerekli denetim tablosu
Her modül/betik için bir satır tutun:
| Betik / modül | @match | @grant | @connect | @require | Çalışma zamanı hedefleri | Gönderilen veri | İncelendi |
|---|---|---|---|---|---|---|---|
| Güncel kaynaktan doldurulacak | Bu belgede denetlenmedi | Bu belgede denetlenmedi | Bu belgede denetlenmedi | Bu belgede denetlenmedi | Bu belgede denetlenmedi | Bu belgede denetlenmedi | HAYIR |

Gerçek ağ davranışını yalnızca metadata'dan çıkarmayın. fetch, XMLHttpRequest, WebSocket, beacon, dinamik script ekleme ve sayfa bağlamı kancalarını inceleyin.

## Gizlilik inceleme listesi
- Her izin gerekli ve en düşük yetki düzeyinde mi?
- Her hedef beklenen, güvenilir ve belgelenmiş mi?
- Kullanıcı/hesap/video verisi gönderiliyor mu? Hangi alanlar ve neden?
- İstekler kimlik doğrulamalı mı veya çerez taşıyor mu?
- Uzak betikler sürüm sabitlemeli ve incelenmiş mi?
- Modül kapatıldığında kancaları ve dinleyicileri kaldırılıyor mu?
- Günlüklerde token, çerez ve kişisel veri bulunmuyor mu?
- Hata ve zaman aşımı yolları güvenli mi?

## Sürüm kuralı
Yeni bir grant, connect hostu, uzak bağımlılık veya proxy uç noktası eklenmesi kaynak incelemesi, dokümantasyon güncellemesi ve açık bir değişiklik günlüğü kaydı gerektirir.
