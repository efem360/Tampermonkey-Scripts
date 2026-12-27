# Instagram Kalın Yazı Kaldırma

Instagram arayüzünde kalın veya ağır yazı tiplerinin normal yazı ağırlığında görüntülenmesini sağlayan CSS tabanlı bir Tampermonkey betiğidir.

## Ne yapar?

- Makale/gönderi alanı (article) içindeki tüm öğelerin yazı ağırlığını 400 olarak zorlar.
- Ana içerik alanı (main) içindeki tüm öğelerin yazı ağırlığını 400 olarak zorlar.
- Açık iletişim kutularının (role="dialog") içindeki tüm öğelerin yazı ağırlığını 400 olarak zorlar.
- Sayfa genelindeki b ve strong etiketlerinin yazı ağırlığını da 400 olarak ayarlar.
- Kuralları !important ile uygular; böylece Instagram'ın bu alanlardaki kalınlık tanımlamalarının önüne geçer.
- Stili önce Tampermonkey GM_addStyle API'siyle ekler. API kullanılamıyorsa aynı CSS'i belgeye style öğesi olarak ekler.

## Nasıl çalışır?

Betik, CSS kurallarını document-start aşamasında eklemeyi dener. Böylece hedef alanlardaki yazı ağırlıkları sayfa oluşturulurken normalleştirilir. Stil, DOM üzerinde tek tek öğe değiştirmez ve metin içeriğine müdahale etmez.

## Kullanım

Kurulumdan sonra Instagram sayfalarında otomatik çalışır. Açma, kapatma veya ek ayar gerektirmez.

## Kapsam ve sınırlamalar

- article, main ve role="dialog" kapsayıcılarının altındaki bütün öğeler hedeflenir.
- b ve strong etiketleri bu kapsayıcıların dışında olsalar da ayrıca hedeflenir.
- Bu nedenle kalın görünmesi amaçlanan kullanıcı adları, başlıklar, düğme metinleri ve vurgu öğeleri de normal ağırlıkta görüntülenebilir.
- CSS seçicileri Instagram'ın DOM yapısına bağlıdır. Arayüz değişiklikleri hedeflenen alanların kapsamını etkileyebilir.
- Betik yalnızca görsel yazı ağırlığını değiştirir; metinleri, hesap verilerini veya Instagram isteklerini değiştirmez.

## Teknik bilgiler

- Hedef: https://www.instagram.com/* ve https://instagram.com/*
- Sürüm: 1.0.0
- Çalıştırma zamanı: document-start
- İzin: GM_addStyle
- Çerçevelerde çalışmaz: @noframes
- Harici servis, ağ isteği, depolama veya üçüncü taraf betik kullanmaz.

## Kaynak dosya

[JavaScript dosyasını aç](./efem360-Instagram-Kalin-Yazi-Kaldirma.js)
