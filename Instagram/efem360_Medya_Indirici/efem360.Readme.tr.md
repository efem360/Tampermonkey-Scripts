# Instagram Medya İndirici

**Betik:** `efem360-Instagram-Medya-Indirici.js`  
**Platform:** Instagram  
**Sürüm:** 2.5.0

## Hangi sorunu çözer?

Instagram gönderilerindeki ve Reels içeriklerindeki fotoğraf ve videoları, ayrıca çoklu medya gönderilerindeki öğeleri sayfadan ayrılmadan indirmeyi kolaylaştırır.

## Platformda tam olarak neyi değiştirir?

- Gönderi ve Reels içeriklerinin beğenme, yorum ve paylaşım işlemlerinin bulunduğu işlem satırına indirme simgesi ekler.
- Düğmeye basıldığında ilgili gönderinin medya adresini yakalanmış Instagram verilerinden bulmaya çalışır.
- Çoklu medya gönderilerinde geçerli gönderiye ait yakalanmış medya öğelerini ve ekrandaki görsel/video öğesini değerlendirir.
- Medya adresi çözümlenemezse mevcut sayfa adresini panoya kopyalar.

## Nasıl çalışır?

Betik, ilk yüklemede sayfadaki uygun başlangıç verilerini tarar. Ardından sayfanın `fetch` ve `XMLHttpRequest` yanıtlarını izleyerek JSON verilerindeki gönderi kısa kodlarını, video sürümlerini ve görsel adaylarını yakalar. Bulunan medya adreslerini sayfa belleğinde gönderi kısa koduna göre saklar.

İndirme sırasında önce yakalanmış medya adresi kullanılır. Bu bilgi bulunamazsa gönderi içindeki görünür video kaynağı veya yüksek çözünürlüklü görselin `srcset` adresi değerlendirilir. İndirme için öncelikle Tampermonkey'in `GM_download` API'si kullanılır. Bu yöntem başarısız olursa medya adresi panoya kopyalanır ve yeni sekmede açılır.

## Nasıl kullanılır?

1. Betiği Tampermonkey'e ekleyin ve Instagram sayfasını yenileyin.
2. Bir gönderi veya Reels içeriğinin beğenme/yorum/paylaşım düğmelerinin bulunduğu satırdaki indirme simgesine tıklayın.
3. İndirme tamamlanamazsa medya adresi panoya kopyalanır ve yeni sekmede açılır.
4. Medya bulunamazsa gönderi sayfasının adresi panoya kopyalanır.

## Kapsam ve sınırlamalar

- Betik `www.instagram.com` ve `instagram.com` masaüstü web adreslerinde çalışacak şekilde eşleştirilmiştir.
- İndirme düğmesi, Instagram arayüzünde beğenme/Like simgesi bulunan gönderi işlem satırına eklenir. Instagram arayüzündeki DOM veya erişilebilirlik etiketi değişirse düğme eklenmeyebilir.
- Ağ yanıtlarında bulunmayan veya henüz yüklenmemiş medya her zaman çözümlenemez.
- Çoklu medya gönderilerinde seçim, yakalanan gönderi verisi ve sayfada görünen medya öğeleri üzerinden yapılır; her Instagram arayüz sürümünde doğru slaytın seçileceği garanti edilmez.
- İndirme davranışı Tampermonkey izinlerine, tarayıcı indirme ayarlarına ve Instagram/CDN erişilebilirliğine bağlıdır.
- `unsafeWindow`, `GM_download`, `GM_openInTab` ve `GM_setClipboard` izinlerini kullanır. Instagram ve medya CDN alan adları için bağlantı izni tanımlıdır.
- Klavye kısayolu, profil fotoğrafı indirme düğmesi, kalıcı ayar veya ayar paneli bulunmaz.
- Harici üçüncü taraf API veya uzaktan yüklenen betik kullanmaz; Instagram sayfasının kendi ağ yanıtlarını izler.

## Kurulum ve güncelleme

Tampermonkey'in kurulu ve etkin olduğundan emin olun. Bu klasördeki `efem360-Instagram-Medya-Indirici.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler metadata başlığındaki `@updateURL` adresinden alınır.

[Kaynak dosyası](./efem360-Instagram-Medya-Indirici.js)
