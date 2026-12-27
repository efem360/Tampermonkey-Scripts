# Instagram Medya İndirici

**Betik:** `efem360-Instagram-Medya-Indirici.js`  
**Platform:** Instagram  
**Sürüm:** 2.4.0

## Hangi sorunu çözer?

Instagram gönderilerindeki fotoğraf ve videoları, Reels içeriklerini, çoklu medya gönderilerindeki öğeleri ve profil görsellerini doğrudan sayfa üzerinden indirmeyi kolaylaştırır.

## Platformda tam olarak neyi değiştirir?

- Gönderi ve Reels içeriklerinin beğenme/yorum/paylaşım işlemlerinin bulunduğu satıra indirme simgeli bir düğme ekler.
- Düğmeye basıldığında ilgili gönderinin video veya görsel kaynağını bulup indirmeyi dener.
- Çoklu medya gönderilerinde görüntülenen slaytın medyasını seçer.
- **Alt+O** kısayoluyla ekranda etkin olan gönderinin medyasını indirmeyi dener.
- **Alt+P** kısayoluyla mevcut profilin profil görselini indirmeyi dener.
- İndirme tamamlandığında sayfanın altında kısa bir durum bildirimi gösterir.

## Nasıl çalışır?

Betik, Instagram sayfasının `fetch` ve `XMLHttpRequest` yanıtlarındaki medya bilgilerini izler. JSON yanıtlarında bulunan video sürümlerini, görsel adaylarını, gönderi kısa kodlarını ve profil görseli adreslerini sayfa belleğindeki geçici haritalarda tutar. İndirme sırasında mevcut video kaynağını veya yakalanmış medya adreslerini değerlendirir; görsellerde mümkün olan en yüksek çözünürlüklü adayı seçer.

İndirme için öncelikle Tampermonkey'in `GM_download` API'sini kullanır. Bu yöntem başarısız olursa CORS üzerinden Blob indirmeyi dener. Tarayıcı indirmeyi engellerse medya URL'sini panoya kopyalar ve yeni sekmede açar.

## Nasıl kullanılır?

1. Betiği Tampermonkey'e ekleyin ve Instagram sayfasını yenileyin.
2. Bir gönderi veya Reels içeriğinin işlem düğmelerinin bulunduğu satırdaki indirme simgesine tıklayın.
3. Alternatif olarak, metin giriş alanı odakta değilken **Alt+O** tuşlarına basarak etkin gönderinin medyasını indirin.
4. Profil görselini indirmek için profil sayfasında **Alt+P** tuşlarına basın.

## Kapsam ve sınırlamalar

- Betik Instagram'ın masaüstü web alan adlarında çalışacak şekilde eşleştirilmiştir.
- Medya bilgileri Instagram'ın sayfa içinde döndürdüğü ağ yanıtlarından yakalanır; henüz yüklenmemiş veya yanıtlarında bulunmayan medya her zaman çözümlenemeyebilir.
- Çoklu medya gönderilerinde indirme düğmesi görüntülenen slayta göre seçim yapar.
- İndirme davranışı Tampermonkey izinlerine, tarayıcı indirme ayarlarına ve Instagram/CDN erişilebilirliğine bağlıdır.
- `unsafeWindow`, `GM_download`, `GM_openInTab`, `GM_setClipboard` ve `GM_addStyle` izinlerini kullanır. Instagram ve medya CDN alan adlarına bağlantı izni tanımlıdır.
- Harici bir üçüncü taraf API veya ayrı bir uzak betik kullanmaz. Instagram'ın kendi ağ yanıtlarını izler.
- Kalıcı ayar veya ayar paneli bulunmaz; yakalanan medya bilgileri sayfa belleğinde tutulur.

## Kurulum ve güncelleme

Tampermonkey'in kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-Instagram-Medya-Indirici.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-Instagram-Medya-Indirici.js)
