<div align="center">

# ✦ efem360 WhatsApp Çeviri Merkezi

**WhatsApp Web üzerinde konuşma bazlı çeviri ayarları, gelen mesaj çevirisi ve giden metinleri çevirmek için özel bir yazma alanı sağlayan userscript.**

[![Platform: WhatsApp](https://img.shields.io/badge/Platform-WhatsApp-128C7E?style=for-the-badge&logo=whatsapp&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 3.0.6](https://img.shields.io/badge/Version-3.0.6-2563EB?style=for-the-badge)](./efem360-WhatsApp-Translation-Center.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](./efem360.readme.md)

**Kemal Kalender · efem360**

</div>

---

## 📖 İçindekiler

- [1. Proje hakkında](#guide-project)
- [2. Özellikler](#guide-features)
- [3. Desteklenen sayfalar ve gereksinimler](#guide-requirements)
- [4. Kurulum ve güncelleme](#guide-installation)
- [5. Kullanım ve ayarlar](#guide-usage)
- [6. Mimari ve kaynak kod başvurusu](#guide-implementation)
  - [Gelen Mesaj Çevirisi](#chapter-implementation-1)
  - [Giden Metin Çevirisi](#chapter-implementation-2)
  - [Çeviri Servisi](#chapter-implementation-3)
  - [Meta Veriler ve Çalışma Ortamı](#chapter-implementation-4)
  - [Teknik Mimari](#chapter-implementation-5)
  - [İzinler ve Harici İletişim](#chapter-implementation-6)
  - [Ayrıntılı Çalışma Zamanı ve Entegrasyon Başvurusu](#chapter-implementation-7)
- [7. İzinler, veri ve gizlilik](#guide-privacy)
- [8. Uyumluluk ve sınırlamalar](#guide-limits)
- [9. Sorun giderme](#guide-troubleshooting)
- [10. Doğrulama senaryoları](#guide-verification)
- [11. Bakım ve sürüm geçmişi](#guide-maintenance)
- [12. Lisans ve proje bağlantıları](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. Proje hakkında

<a id="chapter-project-1"></a>

### Genel Bakış

efem360 WhatsApp Çeviri Merkezi, çeviri kontrollerini WhatsApp Web arayüzüne entegre eder. Birden fazla dilde iletişim kuran ve dil tercihlerinin her sohbet için ayrı saklanmasını isteyen kullanıcılar için tasarlanmıştır.

Script aktif konuşmanın başlığına çeviri ayarları kontrolü ekler. Kaynak ve hedef dil seçimi, otomatik çeviri tercihleri, gelen mesaj çevirisi ve giden metinler için özel bir yazma alanı sunar.

Çeviri, userscript yöneticisinin alanlar arası istek API'si kullanılarak Google'ın herkese açık web çeviri uç noktasına gönderilir. Bu, resmi bir WhatsApp özelliği veya kararlı olduğu garanti edilen Google geliştirici API'si değildir.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### Temel Özellikler

- Aktif konuşma başlığına çeviri kontrolü ekler.
- Kaynak ve hedef dil seçicileri sunar.
- Geniş bir dil listesi içerir.
- Görünür konuşma adını depolama anahtarının bir parçası olarak kullanarak tercihleri sohbet bazında saklar.
- Otomatik çeviri ayarlarını destekler.
- Otomatik çeviri etkinse gelen mesaj tıklandığında çevirir.
- Giden metin için özel yazma alanı sağlar.
- Çeviri isteğinden önce giden metin girişini debounce ile bekletir.
- Çevrilmiş sonucu WhatsApp mesaj yazma alanına aktarabilir.
- Enter tuşu çevrilmiş mesajı göndermeyi dener.
- Shift+Enter özel yazma alanına satır sonu ekler.
- WhatsApp'ın dinamik arayüzünü izler ve ilgili öğeler yeniden oluşturulduğunda kontrolleri geri getirir.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://web.whatsapp.com/*` |
| Hariç tutulan sayfalar | yok |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `GM_setValue`, `GM_getValue`, `GM_xmlhttpRequest` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `3.0.6` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](./efem360-WhatsApp-Translation-Center.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. İki sohbette farklı dil çiftleri seç ve sohbetler arasında geçiş yap.
2. **Beklenen sonuç.** Her sohbet kendi dil çiftini geri yükler ve dil seçerken menü açık kalır.

<a id="chapter-usage-1"></a>

### Konuşma Ayarları

Çeviri kontrolüne aktif konuşmanın başlığından erişilir.

Ayar arayüzü şunları sunar:

- Kaynak dil seçimi.
- Hedef dil seçimi.
- Otomatik çeviri tercihi.
- Konuşmaya özel yapılandırma.

Kaynak koddaki varsayılan yapılandırma kaynak dili Türkçe, hedef dili İngilizce olarak başlatır. Kullanıcı bu değerleri arayüzden değiştirebilir.

#### Sohbet Bazlı Depolama Davranışı

Script çeviri tercihlerini saklamak için `GM_getValue` ve `GM_setValue` kullanır.

Görünür konuşma adı anahtarın bir parçası olduğundan, aynı görünen ada sahip konuşmalar aynı tercihleri paylaşabilir. Belgelenen uygulamada bu anahtar için WhatsApp'ın kesin benzersiz konuşma kimliği kullanılmaz.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### Gelen Mesaj Çevirisi

Gelen mesaj çevirisi, ilgili otomatik çeviri davranışı etkin durumdayken mesaja tıklanmasıyla başlatılır.

Script WhatsApp arayüzünde görüntülenen mesaj metnini alır ve seçilen dil parametreleriyle çeviri uç noktasına gönderir.

Çevrilen sonuç konuşma arayüzünde gösterilir. Bu özellik kullanıcı etkileşimiyle başlar; script arka planda her gelen mesajı sürekli olarak çevirmez.

<a id="chapter-implementation-2"></a>

### Giden Metin Çevirisi

Script, çeviri arayüzüyle ilişkili özel bir metin yazma alanı sağlar.

Giden metin akışı:

1. Özel yazma alanına metin girin.
2. Script yapılandırılmış debounce süresini bekler.
3. Metin çeviri servisine gönderilir.
4. Çevrilmiş sonuç WhatsApp yazma alanına aktarılmak üzere hazırlanır.
5. Enter, çevrilmiş metni WhatsApp'ın normal gönderim kontrolü üzerinden göndermeyi dener.
6. Shift+Enter gönderim yerine satır sonu ekler.

Gönderim denemesi, mevcut WhatsApp Web arayüzüne ve beklenen yazma alanı/gönder düğmesinin bulunabilmesine bağlıdır. Script WhatsApp'ın mesaj iletim sistemini atlamaz.

<a id="chapter-implementation-3"></a>

### Çeviri Servisi

Kaynak kodu şu uç noktayı kullanır:

`https://translate.googleapis.com/translate_a/single`

İstekler, yöneticinin sağladığı `GM_xmlhttpRequest` API’si üzerinden gönderilir.

Yapılandırılmış istek davranışı:

| Ayar | Değer |
|---|---|
| Varsayılan kaynak dil | `tr` |
| Varsayılan hedef dil | `en` |
| Asgari metin uzunluğu | 2 karakter |
| Giriş bekleme süresi | 800 ms |
| İstek zaman aşımı | 15.000 ms |
| Çeviri uç noktası | Google Translate web uç noktası |

Bu uç nokta userscript tarafından web hizmeti olarak kullanılır. Resmi ve sürümlendirilmiş Google Cloud Translation API'si olarak sunulmaz.

<a id="chapter-implementation-4"></a>

### Meta Veriler ve Çalışma Ortamı

| Meta veri | Değer |
|---|---|
| Site eşleşmesi | `https://web.whatsapp.com/*` |
| Sürüm | `3.0.6` |
| Çalıştırma zamanı | `document-idle` |
| İzinler | `GM_setValue`, `GM_getValue`, `GM_xmlhttpRequest` |
| Ağ izni | `translate.googleapis.com` |
| Çerçeve davranışı | `@noframes` |
| Tanımlı harici kütüphane | Yok |

<a id="chapter-implementation-5"></a>

### Teknik Mimari

#### WhatsApp DOM Entegrasyonu

Script aktif konuşma başlığını, gelen mesaj öğelerini ve mesaj yazma kontrollerini WhatsApp Web'in DOM yapısı üzerinden bulur.

WhatsApp Web tam sayfa yenilemesi olmadan arayüzünü güncellediği için userscript DOM değişikliklerini gözlemler ve ilgili arayüz öğelerini yeniden kontrol eder.

Seçiciler ve erişilebilirlik nitelikleri WhatsApp Web'in uygulama ayrıntılarıdır ve zamanla değişebilir.

#### Çeviri İstekleri

Çeviri istekleri, userscript'in tanımlı çeviri sunucusuna erişmesini sağlayan `GM_xmlhttpRequest` üzerinden gönderilir.

Kaynak dil, hedef dil ve çevrilecek metin istek parametreleri olarak iletilir. Yanıt ayrıştırılır ve çevrilen metin arayüz mantığına döndürülür.

#### Giriş Debounce İşlemi

Giden metin girişi 800 milisaniyelik debounce gecikmesi kullanır. Bu, kullanıcı yazarken gereksiz sayıda çeviri isteği gönderilmesini azaltır.

Bekleyen bir isteğin süresiz kalmaması için istek zaman aşımı tanımlanmıştır.

#### Kalıcı Tercihler

Sohbet bazlı dil tercihleri userscript yöneticisi üzerinden saklanır. Projeye ait bulut veritabanında tutulmaz.

Gelen çeviri sonuçları aynı çevirinin tekrar tekrar istenmesini azaltmak amacıyla mevcut sayfa oturumu boyunca önbelleğe alınabilir.

<a id="chapter-implementation-6"></a>

### İzinler ve Harici İletişim

Userscript şu izinleri tanımlar:

- Sohbet bazlı tercihleri saklamak için `GM_setValue`.
- Kaydedilmiş tercihleri okumak için `GM_getValue`.
- Çeviri istekleri için `GM_xmlhttpRequest`.
- Çeviri sunucusu için `@connect translate.googleapis.com`.

Çeviri için gönderilen metin Google'ın çeviri hizmetine aktarılır. Üçüncü tarafa gönderilmesini kabul etmediğiniz gizli, kişisel, finansal, hukuki veya başka hassas mesaj içeriklerini bu alana yazmayın.

WhatsApp mesajları WhatsApp'ın kendi hizmet davranışına tabidir. Çeviri isteği Google ile ayrı bir iletişimdir.

<a id="chapter-implementation-7"></a>

### Ayrıntılı Çalışma Zamanı ve Entegrasyon Başvurusu

#### Çalışma Kapsamı

Userscript yalnızca `https://web.whatsapp.com/*` adresleriyle eşleşir ve `document-idle` aşamasında başlatılır. `@noframes` tanımı nedeniyle sayfa entegrasyonu gömülü çerçeveler yerine üst düzey WhatsApp Web belgesini hedefler.

Kaynak meta verilerinde sürüm `3.0.6`, `GM_getValue` ve `GM_setValue` depolama API'leri ile `translate.googleapis.com` adresi için `GM_xmlhttpRequest` izni tanımlıdır.

#### Varsayılan Yapılandırma

| Ayar | Kaynak varsayılanı | Etkisi |
|---|---:|---|
| Kaynak dili | `tr` | İlk kaynak dil seçimi |
| Hedef dil | `en` | İlk çeviri hedefi |
| En kısa metin | `2` | Daha kısa metinleri işleme almaz |
| Giriş debounce süresi | `800 ms` | Çeviri isteğinden önce yazmanın durmasını bekler |
| İstek zaman aşımı | `15.000 ms` | Çeviri isteğinin bekleme süresini sınırlar |
| Hata ayıklama | `false` | Tanılama kayıtlarını varsayılan olarak kapalı tutar |

Bunlar kaynak kodundaki varsayılan değerlerdir; her konuşmanın aynı dil çiftini kullandığı anlamına gelmez. Etkin değerleri arayüz ve konuşma için kaydedilmiş ayarlar belirler.

#### Dil Seçimi

Kaynak kodunda arayüz tarafından kullanılan bir dil kodu kataloğu bulunur. Katalog, çeviri servisinin ayrı kodlarla tanımladığı bölgesel dil varyantlarını da içerir. Seçilen kaynak ve hedef dil kodları her çeviri isteğine gönderilir; userscript kendi makine çevirisi modelini çalıştırmaz.

#### Gelen Mesajların İşlenmesi

Gelen mesaj akışı, WhatsApp'ta o anda açık olan konuşmaya bağlıdır. Script etkin konuşmayı belirler, sayfada uygun mesaj metnini bulur ve konuşmaya ait dil ayarlarıyla çeviri isteği oluşturur. Çeviri sonucu konuşma arayüzünde ek bir görünüm olarak sunulur; WhatsApp hizmetinde saklanan özgün mesajın yerini almaz.

Konuşma arayüzü dinamik oluşturulduğu için mesaj öğeleri ilk sayfa yüklemesinden sonra da eklenebilir. Bu nedenle uygulama, ilgili konuşma öğeleri oluştuğunda davranışını bağlamak üzere DOM değişikliklerini izler.

#### Giden Metnin İşlenmesi

Giden çeviri, etkin konuşmayla ilişkili ayrı bir çeviri arayüzü kullanır. Bu alana girilen metin seçili dil çiftiyle çevrilir ve WhatsApp yazma akışında kullanılabilir hâle getirilir. Çevrilen metni incelemek ve gönderip göndermemeye karar vermek kullanıcıya aittir. Çeviri özelliği, mesajın karşı tarafa teslim edildiğini veya okunduğunu göstermez.

#### Çeviri İsteği ve Ağ Sınırı

Yapılandırılmış uç nokta:

`https://translate.googleapis.com/translate_a/single`

İstek, userscript yöneticisinin çapraz kaynak isteği özelliği üzerinden yapılır. `@connect translate.googleapis.com` tanımı bu ana makineye izin verir. Bu nedenle çeviri için seçilen metin Google'ın çeviri uç noktasına gönderilir. Harici bir çeviri sağlayıcısıyla paylaşılmaması gereken parola, doğrulama kodu, ödeme bilgisi veya benzeri hassas verileri çeviri alanına girmeyin.

Userscript projeye ait bir çeviri sunucusu çalıştırmaz. Servisin erişilebilirliği, yanıt biçimi, hız sınırları ve kullanım koşulları bu depodan bağımsız olarak harici sağlayıcı tarafından belirlenir ve değişebilir.

#### Konuşma Bazlı Kalıcılık

Script, userscript yöneticisinin değer deposunu `GM_getValue` ve `GM_setValue` aracılığıyla kullanır. Konuşma ayarları ayrı tutulur; böylece bir sohbette seçilen dil tercihi otomatik olarak diğer tüm sohbetlere uygulanmaz. Bu ayarlar WhatsApp'ın kendi mesaj geçmişinden ve kişi veritabanından ayrıdır.

Userscript'in kaldırılması veya yöneticinin depolama alanının temizlenmesi kaydedilmiş tercihleri silebilir. Bu işlem WhatsApp hizmetindeki mesajları silmez.

#### Sayfa Entegrasyon Noktaları

Kaynak kodunda etkin konuşma başlığı, ana sohbet alanı, mesaj metni, alt bölüm ve düzenlenebilir yazma alanı için seçiciler bulunur. Bunlar arasında `header[data-testid]`, `#main header`, `#main footer`, `[contenteditable]` ve scriptin kendi `.ef360-` arayüz öğeleri yer alır.

WhatsApp Web sık güncellenen tek sayfa uygulamasıdır. Bu seçiciler kararlı bir herkese açık API değil, mevcut arayüzün uygulama ayrıntılarıdır. WhatsApp arayüzündeki bir güncelleme seçicilerin ve olay akışının yeniden düzenlenmesini gerektirebilir.

#### İzin ve Veri Akışı Özeti

| Yetkinlik | Kullanım amacı |
|---|---|
| `GM_getValue` | Kaydedilmiş konuşma ayarlarını okumak |
| `GM_setValue` | Konuşma ayarlarını saklamak |
| `GM_xmlhttpRequest` | Çeviri sağlayıcısına istek göndermek |
| `@connect translate.googleapis.com` | Çeviri ana makinesine izin vermek |
| DOM gözlemi | Yeni oluşturulan sohbet ve mesajları algılamak |
| Düzenlenebilir yazma alanı entegrasyonu | Çevrilmiş giden metni sohbet akışında sunmak |

Cihazın adres defterine erişim izni tanımlanmamıştır. Scriptin bir konuşmayı çevirmek için cihazdaki kişilere erişmesi gerekmez.

#### Hata Durumları ve Kurtarma

- Çeviri isteği başarısız olursa userscript yöneticisinin belirtilen ana makineye izin verdiğini ve çeviri uç noktasının erişilebilir olduğunu kontrol edin.
- Çevrilmiş mesaj görünmüyorsa doğru konuşmanın açık olduğunu ve kaynak/hedef dil seçimlerinin geçerli olduğunu doğrulayın.
- Çeviri paneli veya düğmesi görünmüyorsa WhatsApp Web'i yenileyin; başlık, alt bölüm veya düzenlenebilir yazma alanının yapısının değişip değişmediğini kontrol edin.
- Yanlış konuşmanın tercihi görünüyorsa başka bir sohbete geçip geri dönün ve etkin konuşma kimliğinin doğru algılandığını doğrulayın.
- İstek zaman aşımına uğrarsa harici servis yeniden erişilebilir olduğunda tekrar deneyin; sık aralıklarla yeniden denemek servis hız sınırlarını ortadan kaldırmaz.

#### Manuel Regresyon Kontrol Listesi

Kaynak kodunu değiştirdikten sonra bir test konuşmasında şu noktaları kontrol edin:

1. Arayüz yalnızca bir kez ekleniyor ve WhatsApp sayfayı yeniden oluşturduğunda çoğalmıyor.
2. Seçilen dil çifti doğru konuşmayla ilişkili kalıyor.
3. Gelen mesajlar özgün metinleri değiştirilmeden çevriliyor.
4. Tanımlı minimum uzunluğun altındaki kısa mesajlar beklendiği gibi ele alınıyor.
5. Yazma durakladığında debounce uygulanıyor; her tuş vuruşunda ayrı istek gönderilmiyor.
6. Giden çeviri doğru yazma akışına aktarılıyor.
7. Kullanıcı çevrilen metni göndermeden önce inceleyebiliyor.
8. Başarısız veya zaman aşımına uğramış istek arayüzü kalıcı olarak meşgul bırakmıyor.
9. Sohbet değiştirmek bir konuşmanın dil ayarlarını diğerine taşımıyor.
10. WhatsApp'ın özgün gönderim kontrolleri ve normal klavye davranışları kullanılabilir kalıyor.

Bu liste bakım sırasında uygulanacak kontrollerdir; bütün maddelerin canlı WhatsApp oturumunda test edildiği anlamına gelmez.

#### Uyumluluk ve Bakım Notları

Userscript meta verilerini, dil kataloğunu, istek zaman aşımını, debounce süresini ve konuşma kimliği stratejisini uygulamayla eş zamanlı tutun. WhatsApp DOM yapısını değiştirdiğinde başlık, mesaj kapsayıcısı, alt bölüm ve yazma alanı seçicilerini birlikte kontrol edin; yalnızca bir seçiciyi güncellemek arayüzün kısmen çalışmasına yol açabilir.

Çeviri sağlayıcısının yanıt biçimi veya erişilebilirliği değişirse yanıt ayrıştırıcısını ve bu belgeyi birlikte güncelleyin. Çeviri uç noktasını resmî bir WhatsApp API'si olarak tanımlamayın; bu, ayrı bir harici servistir.


---

<a id="guide-privacy"></a>

## 🔐 7. İzinler, veri ve gizlilik

### İzinler ve harici iletişim

`GM_setValue` sohbetin dil tercihlerini saklar, `GM_getValue` bunları okur. `GM_xmlhttpRequest`, izin verilen `translate.googleapis.com` adresine çeviri isteği gönderir. Çeviri için seçilen metin Google’a gider. Hassas bir içeriği çevirmeden önce bunu dikkate al. WhatsApp’ın mesaj iletimi ile Google’a giden çeviri isteği ayrı işlemlerdir.

| Başlık bildirimi | Değer |
|---|---|
| Harici bağlantı izni, `@connect` | `translate.googleapis.com` |
| Yüklenen bağımlılık, `@require` | belirtilmemiş |

Bu satırlar userscript yöneticisinin okuduğu başlığı özetler. Sitenin normal istekleri ve betiğin sayfa bağlamında yaptığı işlemler ayrıca değerlendirilir.

<a id="chapter-privacy-1"></a>

### Gizlilik ve Veri İşleme

- Script ayrı kullanıcı hesabı sistemi tanımlamaz.
- Projeye ait çeviri arka ucu oluşturmaz.
- Sohbet bazlı dil tercihleri userscript yöneticisinde saklanır.
- Çeviri için gönderilen mesaj metni Google çeviri uç noktasına iletilir.
- Çeviri sonucu tarayıcı arayüzünde gösterilir.
- Mesaj metninin yalnızca yerel olarak işlendiği iddia edilmez.

Google çeviri hizmetinin gizlilik özellikleri Google'ın ilgili koşul ve politikalarına tabidir. WhatsApp'ın gizlilik özellikleri WhatsApp/Meta tarafından belirlenir.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### Uyumluluk

Script `web.whatsapp.com` adresindeki WhatsApp Web'i hedefler. Mevcut konuşma başlığına, mesaj düzenine ve yazma alanına bağlıdır.

WhatsApp Web dinamik bir uygulamadır. DOM, erişilebilirlik etiketleri, mesaj oluşturma veya gönder düğmesi davranışındaki değişiklikler güncelleme gerektirebilir.

Çeviri isteği ayrıca Google Translate web uç noktasının kullanılabilirliğine ve yanıt biçimine bağlıdır.

<a id="chapter-limits-2"></a>

### Sınırlamalar

1. **Resmi olmayan çeviri uç noktası:** Google Translate web uç noktası kararlı bir herkese açık geliştirici API'si olarak garanti edilmez.
2. **İnternet gereklidir:** Uç noktaya erişim olmadan çeviri tamamlanamaz.
3. **Üçüncü taraf işleme:** Çeviri için gönderilen metin yerel tarayıcıdan çıkarak Google'a iletilir.
4. **Görünür ada dayalı anahtar:** Aynı görünen ada sahip sohbetler dil tercihlerini paylaşabilir.
5. **Gelen mesaj etkileşimi:** Gelen mesaj çevirisi yapılandırılmış tıklama etkileşimiyle başlar; script her mesajı sürekli ve sessiz biçimde çevirmez.
6. **DOM bağımlılığı:** WhatsApp arayüzü değişiklikleri başlık kontrolünü, mesaj algılamayı veya yazma alanı entegrasyonunu etkileyebilir.
7. **Gönderim bağımlılığı:** Gönderim, mevcut WhatsApp yazma alanının ve gönder düğmesinin bulunmasına bağlıdır.
8. **Teslim garantisi yoktur:** Gönderim denemesi, mesajın teslim edildiğini veya okunduğunu kanıtlamaz.
9. **Resmi bağlılık yoktur:** Bu bağımsız bir userscript'tir; WhatsApp veya Meta'nın resmi ürünü değildir.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### Sorun Giderme

**Çeviri kontrolü görünmüyor**

- Userscript'in etkin olduğunu doğrulayın.
- WhatsApp Web'i yenileyin.
- Bir konuşma açıp başlığını kontrol edin.
- WhatsApp'ın konuşma başlığı yapısını değiştirip değiştirmediğini inceleyin.

**Çeviri sonucu gelmiyor**

- Tarayıcının çeviri uç noktasına erişebildiğini doğrulayın.
- Userscript yöneticisinin alanlar arası istek iznini kontrol edin.
- Kaynak ve hedef dillerin seçildiğini doğrulayın.
- Ağ hatalarını veya istek zaman aşımını inceleyin.

**Yanlış dil kullanılıyor**

- Konuşmanın çeviri ayarlarını açın.
- Kaynak ve hedef dil seçimini kontrol edin.
- Tercihlerin görünür sohbet adı kullanılarak anahtara bağlandığını unutmayın.

**Çevrilmiş metin gönderilmiyor**

- WhatsApp'ın normal mesaj yazma alanının kullanılabilir olduğunu doğrulayın.
- Gönder düğmesinin görünür ve etkin olduğunu kontrol edin.
- Enter tuşunun gönderim denemesi başlattığını, teslimatı garanti etmediğini unutmayın.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | İki sohbette farklı dil çiftleri seç ve sohbetler arasında geçiş yap. Her sohbet kendi dil çiftini geri yükler ve dil seçerken menü açık kalır. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.

<a id="chapter-verification-1"></a>

### Doğrulama Durumu

Bu belge kaynak meta verilerini ve belgelenen davranışı açıklar. Her dil çiftinin, WhatsApp konuşma türünün veya Google uç noktasının güncel yanıt biçiminin canlı test edildiği iddiasında bulunmaz.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### Geliştirme ve Bakım

Scripti güncellerken:

- Gelen mesaj ve giden yazma alanı akışlarını ayrı tutun.
- Dil varsayılanları veya dil listesi değişirse belgeyi güncelleyin.
- Sohbet kimliği yönetimi değişirse depolama anahtarı stratejisini yeniden kontrol edin.
- Debounce ve zaman aşımı davranışlarını koruyun veya değişiklikleri belgeleyin.
- Çeviri metninin doğru WhatsApp yazma alanına aktarıldığını doğrulayın.
- WhatsApp arayüzü değiştiğinde Enter ve Shift+Enter davranışını yeniden kontrol edin.
- Üçüncü taraf veri işleme açıklamasını güncel tutun.

<a id="chapter-maintenance-2"></a>

### Sürüm Geçmişi

| Sürüm | Açıklama |
|---|---|
| 3.0.6 | Sohbet başlığı yeniden oluşturulduğunda tek bir ayar menüsü kalır. |
| 3.0.5 | Sohbet bazlı tercihler, gelen mesaj çevirisi, özel giden metin alanı, debounce çeviri istekleri ve WhatsApp gönderim entegrasyonunu içeren önceki sürüm. |


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](../../LICENSE) · [Kaynak kod](./efem360-WhatsApp-Translation-Center.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](./efem360.readme.md)

<a id="chapter-license-1"></a>

### Lisans ve Atıf

**Kemal Kalender (efem360)** tarafından geliştirilmiştir. Dağıtım koşulları için depo lisansını ve userscript meta verilerini inceleyin.

<a id="chapter-license-2"></a>

### Proje Bağlantıları

- [Userscript kaynak kodu](./efem360-WhatsApp-Translation-Center.js)
- [efem360 GitHub profili](https://github.com/efem360)
- [Tampermonkey-Scripts deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Sorun bildirimleri](https://github.com/efem360/Tampermonkey-Scripts/issues)

<div align="center">

**efem360 · Küçük İyileştirmeler. Daha İyi Deneyimler.**

</div>

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 WhatsApp Çeviri Merkezi` |
| Sürüm | `3.0.6` |
| Eşleşen adresler | `https://web.whatsapp.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM_setValue`<br>`GM_getValue`<br>`GM_xmlhttpRequest` |
| Harici bağlantı izinleri | `translate.googleapis.com` |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | `@noframes` |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/WhatsApp/efem360_Translation_Center` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/WhatsApp/efem360_Translation_Center/efem360-WhatsApp-Translation-Center.js` |
