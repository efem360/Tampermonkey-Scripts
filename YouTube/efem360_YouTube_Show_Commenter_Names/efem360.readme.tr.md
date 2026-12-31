# YouTube Herkese Açık Yorumcu İsimleri

YouTube masaüstü izleme sayfasındaki görünür herkese açık yorumların kullanıcı adlarını isteğinizle kanal adlarına dönüştürür. Lumynous'un MIT lisanslı YouTube Commenter Names betiğinin kullanıcı kontrollü, gizlilik odaklı uyarlamasıdır.

## Kullanım

GM_xmlhttpRequest ve yönlendirme engelleme desteği olan güncel Tampermonkey sürümüne (derleme 6180+) yükleyin. Herkese açık YouTube izleme sayfasında yorumlara ilerleyin ve Tampermonkey menüsünden “Resolve visible public commenter names (on request)” öğesini seçin. Bilgilendirmeyi okuyup kabul ettikten sonra kendi Google projenizde etkinleştirdiğiniz YouTube Data API v3 için kendi sınırlandırılmış API anahtarınızı girin. Anahtar her işlemde istenir, saklanmaz ve proje tarafından sağlanmaz. Sınırsız veya ortak anahtar kullanmayın. Hata durumunda özgün kullanıcı adı aynen kalır. Özgün kullanıcı adlarını geri getirmek için sayfayı yenileyin. Bir işlemde en fazla 10 farklı görünür herkese açık kanal kimliği sorgulanır. Gerekirse işlemi tekrarlayın. Bu sürüm YouTube Studio, Music, canlı sohbet, akış veya özel sayfalarda çalışmaz; otomatik sorgu veya hesap işlemi yapmaz.

## Gizlilik

Ayrı açık onayınız sonrasında yalnızca herkese açık kanal kimliği veya kullanıcı adı, anonim GET isteğiyle Google'ın resmî YouTube Data API servisine gönderilir. API anahtarı URL'de değil istek başlığında Google'a iletilir; yorum metni, çerez, hesap kimlik bilgileri ve özel veri gönderilmez. Anahtar ve kullanım geçmişi saklanmaz, geliştiriciye veri gönderilmez, arka planda çalışmaz. Google API kota ve kullanım koşulları geçerlidir. Analitik içermez. YouTube veya Google ile bağlantılı değildir.

## Lisans ve katkı

MIT. Özgün çalışma Lumynous'a aittir; uyarlama ve bakım Kemal Kalender (efem360). Tam MIT bildirimi betiğe eklenmiştir. https://gist.github.com/lumynou5/74bcbab54cd9d8fcd3c873fffbac5d3d
