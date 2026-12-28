<div align="center">

# LinkedIn External Viewer

### LinkedIn herkese açık profil görüntüleme akışı için userscript

**Sürüm:** 6.6.0 · **Geliştirici:** Kemal Kalender · **Lisans:** GPL-3.0-only

[English](./efem360.readme.md)

[Özellikler](#guide-features) · [Kurulum](#guide-installation) · [Teknik Mimari](#guide-implementation) · [Bilinen Sınırlamalar](#guide-limits) · [Sorun Giderme](#guide-troubleshooting)

</div>

---

## Genel Bakış

LinkedIn External Viewer, LinkedIn'in herkese açık profil içeriği için sunduğu erişim koşulları ve süreleri dâhilinde, oturum açma duvarı ve bazı sayfa katmanlarıyla karşılaşılan görüntüleme akışını düzenlemeye yardımcı olan bir JavaScript userscript'idir.

Betik; belirli kimlik doğrulama duvarı yönlendirmelerini tanır, yönlendirme hedefini kurtarmayı dener, seçili Google Identity Services öğelerini ve bazı arka plan isteklerini engeller, belirli görsel katmanları temizler ve dinamik profil içeriğinde sınırlı düzenlemeler yapar.

**Önemli:** Bu betik LinkedIn hesabı, proxy veya kimlik doğrulama hizmeti değildir. LinkedIn'in erişim politikalarını ortadan kaldırmaz ve her profilin oturum açmadan görüntülenmesini garanti etmez. Erişim, LinkedIn'in herkese açık içerik politikalarına, bölgesel koşullara ve uyguladığı kısıtlamalara bağlıdır.

## Projenin Kapsamı

Betik tek bir JavaScript dosyasından oluşur. Ayrı bir ayar paneli, kullanıcı hesabı, parola girişi veya harici JavaScript kütüphanesi gerektirmez.

Temel çalışma alanları:

- /authwall yolunun ve belirli oturum açma/yetkilendirme yollarının tanınması.
- URL içindeki sessionRedirect parametresinden hedef adresin alınmaya çalışılması.
- History API ve Location yöntemleri üzerinden belirli yönlendirmelerin denetlenmesi.
- Seçilmiş Fetch, XMLHttpRequest ve sendBeacon isteklerinin ele alınması.
- Google Identity Services kaynaklı belirli script ve iframe öğelerinin engellenmesi.
- Oturum açma katmanlarının, bulanıklaştırılmış içeriklerin ve bazı görsel engellerin temizlenmesi.
- Profil kartı görsellerinden şirket veya okul adının çıkarılmaya çalışılması.
- MutationObserver ile dinamik olarak eklenen sayfa içeriğinin izlenmesi.

<a id="guide-features"></a>

## Özellikler

### 1. Kimlik doğrulama duvarı tespiti

Betik, URL yolunda /authwall ifadesini arar. Ayrıca /login, /uas/login ve /checkpoint yollarını, URL'de sessionRedirect parametresi bulunduğunda tanır.

Bu kontrol, her giriş sayfasının otomatik olarak aşılacağı anlamına gelmez. Betik yalnızca kaynak kodunda tanımlanmış URL biçimlerini işler.

### 2. Hedef adresi kurtarma

Bir authwall adresinde sessionRedirect parametresi bulunursa betik bu parametreden hedef adresi çıkarmayı dener. Hedef elde edilirse mevcut sayfa akışını bu adrese döndürmek için ilgili gezinme yöntemlerini kullanır.

### 3. History API denetimi

Aşağıdaki yöntemler, tanımlı authwall koşullarına göre sarılır:

- history.pushState()
- history.replaceState()

Tanımlı bir authwall hedefi algılanırsa hedef adres kullanılmaya çalışılır. Hedef bulunamazsa ilgili authwall gezinmesi durdurulabilir.

### 4. Location yönlendirmelerinin denetimi

Tarayıcının nesne tanımlayıcıları izin verdiği ölçüde window.location.href setter'ı sarılır. Ayrıca location.assign() ve location.replace() yöntemleri için de aynı authwall kontrolü uygulanır.

Bu API'lerin tarayıcı tarafından korunan özellikleri nedeniyle her ortamda tüm kancaların kurulacağı garanti edilmez. Kurulum başarısız olduğunda betik konsola uyarı yazabilir.

### 5. Google Identity Services öğelerinin engellenmesi

Betik, belirli Google kimlik doğrulama script ve iframe adreslerinin DOM'a eklenmesini Node.prototype.appendChild() ve Node.prototype.insertBefore() üzerinden denetler.

Kontrol edilen adres örnekleri:

- accounts.google.com/gsi
- gstatic.com/gsi
- apis.google.com/js
- play.google.com

Sayfada önceden bulunan belirli eşleşen öğeler de kaldırılır. Mevcut öğe temizliği sayfa yüklenirken ve periyodik olarak tekrarlanır.

### 6. Fetch isteklerinin ele alınması

Betik, aşağıdaki seçili istek adresleri için boş JSON içeriği taşıyan sentetik bir Response döndürebilir:

- /public-profile/api/ingraphs/counter
- /li/track
- /apfc/collect
- /li/tscp
- /realtime/collect
- play.google.com/log

Diğer Fetch isteklerinde orijinal yöntem çağrılır. Yanıtın authwall adresine yönlendirildiği tespit edilirse bazı durumlarda boş JSON yanıtı döndürülür.

### 7. XMLHttpRequest denetimi

XMLHttpRequest için seçili URL kalıpları open() aşamasında işaretlenir. İşaretlenen isteklerde send() çağrısı sırasında sentetik tamamlanma bilgisi oluşturulur; yanıt durumu 200 ve yanıt metni {} olarak ayarlanır.

Diğer istekler orijinal XMLHttpRequest yöntemleriyle devam eder. Tamamlanan isteklerde authwall yönlendirmesi tespit edilirse hedef adrese dönülmeye çalışılır.

### 8. sendBeacon denetimi

navigator.sendBeacon() mevcutsa, belirli takip/telemetri URL kalıpları için istek gönderilmeden true döndürülür. Diğer adresler orijinal sendBeacon yöntemiyle işlenir.

### 9. Meta refresh kontrolü

MutationObserver, DOM'a sonradan eklenen META öğelerini izler. http-equiv="refresh" kullanan öğenin içerik değeri authwall kalıbıyla eşleşirse ilgili META öğesi kaldırılır.

### 10. Görsel katman ve bulanıklık temizliği

Betik, kaynak kodunda açıkça tanımlanmış LinkedIn sınıflarını hedefler. Bunlar arasında:

- .blurred-overlay
- .blurred-content
- .blurred-list
- p.blur
- .sign-in-modal
- .blurred-overlay__sign-in-cta
- .google-auth-button
- Belirli Google GSI iframe öğeleri

Bulanıklaştırma filtreleri, saydamlık, bazı gizleme nitelikleri ve oturum açma katmanlarının görünürlüğü üzerinde değişiklik yapılır. Bazı overlay kapsayıcıları normal belge akışına döndürülür.

Bu işlem yalnızca eşleşen DOM öğelerine uygulanır. LinkedIn sayfa yapısını veya CSS sınıflarını değiştirdiğinde ilgili temizlik kuralları etkisiz kalabilir.

### 11. Yazı tipi ve metin görünümü düzeltmeleri

Bulanıklaştırılmış içerik alanlarının altındaki öğelerde belirli inline stiller kontrol edilir. Bulanıklaştırma filtresi, text-shadow, harf aralığı, saydam metin rengi ve düşük opacity gibi stiller için sınırlı düzeltmeler uygulanır.

### 12. Şirket ve okul adını çıkarma

Betik, .profile-section-card__image öğelerinin arka plan görseli adresinde _logo ile biten belirli tanımlayıcıları arar.

Bulunan tanımlayıcı, betik içindeki bilinen logo eşleştirmeleriyle karşılaştırılır. Eşleşme yoksa alt çizgiler boşluğa çevrilerek okunabilir bir ad oluşturulmaya çalışılır. Uygun profil kartındaki başlıkta yıldız karakteri bulunan metne çıkarılan ad eklenir.

Bu özellik, görsel URL'sinden her şirket veya okulun doğru adının bulunacağını garanti etmez.

## Desteklenen Adresler

Userscript metadata başlığında aşağıdaki LinkedIn adresleri eşleştirilmiştir:

| Protokol | Alan adı | Eşleşme |
|---|---|---|
| HTTPS | www.linkedin.com | https://www.linkedin.com/* |
| HTTPS | linkedin.com | https://linkedin.com/* |
| HTTP | www.linkedin.com | http://www.linkedin.com/* |
| HTTP | linkedin.com | http://linkedin.com/* |

Betik, LinkedIn dışındaki sitelerde çalışacak genel amaçlı bir sayfa düzenleyici olarak tasarlanmamıştır.

<a id="guide-installation"></a>

## Kurulum

### Gereksinimler

- Güncel bir masaüstü veya mobil tarayıcı.
- Tampermonkey gibi userscript yöneticisi.
- LinkedIn sayfalarına erişim.

### Kurulum adımları

1. Tarayıcıya Tampermonkey veya kullandığınız uyumlu userscript yöneticisini kurun ve etkinleştirin.
2. [LinkedIn External Viewer JavaScript dosyasını](./LinkedIn-External-Viewer.js) açın.
3. Userscript yöneticisinin kurulum ekranında betiği ekleyin.
4. LinkedIn sayfasını yenileyin.

Betik için ayrıca API anahtarı, kullanıcı hesabı, parola veya özel yapılandırma gerekmez.

### Güncelleme

Betik metadata başlığında @updateURL ve @downloadURL tanımlıdır. Userscript yöneticisinin otomatik güncelleme özelliği etkinse yeni sürüm bu adresler üzerinden alınabilir. Güncel dosya her zaman [kaynak JavaScript dosyasında](./LinkedIn-External-Viewer.js) bulunur.

<a id="guide-implementation"></a>

## Teknik Mimari

| Bileşen | Kullanım |
|---|---|
| JavaScript | Betiğin ana dili |
| Tampermonkey | Userscript kurulumu ve çalıştırılması |
| History API | pushState ve replaceState yönlendirme denetimi |
| Location API | href, assign ve replace denetimi |
| Fetch API | Seçilmiş istekleri ve authwall yönlendirmelerini ele alma |
| XMLHttpRequest | Seçilmiş XHR isteklerini ele alma |
| sendBeacon | Seçilmiş telemetri isteklerini engelleme |
| MutationObserver | Dinamik DOM değişikliklerini izleme |
| requestAnimationFrame | DOM temizleme işlemlerini gruplandırma |
| setInterval | GSI öğeleri ve authwall için periyodik kontrol |

Betik document-idle aşamasında çalışır. Harici bir JavaScript kütüphanesi yüklemez ve metadata bölümünde @grant none kullanır.

## İzinler ve Harici Bağlantılar

Userscript metadata başlığındaki temel ayarlar:

| Alan | Değer |
|---|---|
| @version | 6.6.0 |
| @author | Kemal Kalender |
| @license | GPL-3.0-only |
| @run-at | document-idle |
| @grant | none |

Betik, Google Identity Services ve LinkedIn sayfa istekleriyle ilişkili seçili adresleri kontrol eder. Bu davranış, bu servislerin tamamının veya tüm ağ trafiğinin engellendiği anlamına gelmez.

## Gizlilik ve Güvenlik

- Betik, kullanıcı adı veya parola istemez.
- Kaynak kodunda kullanıcı verilerini kendi sunucusuna gönderen bir API entegrasyonu tanımlı değildir.
- Tampermonkey özel depolama izinleri kullanılmaz; metadata @grant none şeklindedir.
- Betik, bazı sayfa isteklerini ve tarayıcı API'lerini değiştirdiği için LinkedIn'in sayfa davranışını etkileyebilir.
- Sentetik yanıt verilen istekler, ilgili sayfa işlevlerinin beklediği gerçek sunucu yanıtlarıyla aynı olmayabilir.

Bu nedenle betiği yalnızca kaynağını incelediğinizde ve yaptığı ağ/DOM değişikliklerini kabul ettiğinizde kullanın. Kurum veya kuruluş politikalarıyla çelişen kullanım sorumluluğu kullanıcıya aittir.

<a id="guide-limits"></a>

## Bilinen Sınırlamalar

- LinkedIn'in URL yapısı, DOM sınıfları, erişim politikaları veya sayfa akışı değişirse bazı özellikler çalışmayabilir.
- LinkedIn'in herkese açık profil erişimini kısıtlaması hâlinde betik erişim sağlayamaz.
- Tarayıcı güvenlik modeli, Location API kancalarının kurulmasını engelleyebilir.
- Seçili isteklerin sentetik yanıtla karşılanması, LinkedIn'in bazı arka plan işlevlerini etkileyebilir.
- Profil görsellerinden şirket/okul adı çıkarma işlemi yalnızca tanınan URL biçimlerinde çalışır.
- Mobil ve masaüstü arayüzleri farklı DOM yapıları kullanabilir.
- Sürekli veya sınırsız anonim erişim garantisi yoktur.

<a id="guide-troubleshooting"></a>

## Sorun Giderme

**Betik hiç çalışmıyorsa**

- Userscript yöneticisinin etkin olduğunu kontrol edin.
- Betiğin etkinleştirildiğini doğrulayın.
- Adresin metadata bölümündeki LinkedIn eşleşmelerinden biri olduğundan emin olun.
- Tarayıcı konsolundaki betik hatalarını inceleyin.

**Authwall yönlendirmesi devam ediyorsa**

- URL'de tanımlı sessionRedirect parametresinin bulunup bulunmadığını kontrol edin.
- LinkedIn'in farklı bir yönlendirme biçimi kullanıp kullanmadığını inceleyin.
- Hedef adres yoksa veya LinkedIn erişimi tamamen kısıtladıysa betik yönlendirmeyi kurtaramaz.

**Bulanık içerik temizlenmiyorsa**

- LinkedIn'in ilgili öğelerde kullandığı CSS sınıflarının değişmiş olabileceğini göz önünde bulundurun.
- Sayfayı yenileyip yeniden deneyin.
- Tarayıcı geliştirici araçlarında ilgili DOM öğesinin sınıflarını kontrol edin.

**Şirket veya okul adı görünmüyorsa**

- Profil kartındaki görselin .profile-section-card__image seçicisine uyduğunu kontrol edin.
- Arka plan görseli URL'sinin _logo biçiminde tanımlayıcı içerip içermediğini inceleyin.
- Betik tüm logo adreslerini tanımaz.

## Katkı ve Bakım

Hata bildirimlerinde tarayıcı adı/sürümü, userscript yöneticisi, ilgili LinkedIn sayfa türü ve konsol hatalarını paylaşın. Oturum bilgileri, erişim belirteçleri veya kişisel profil verileri gibi hassas bilgileri raporlara eklemeyin.

Kaynak kodu ve depo:

- [Userscript kaynak dosyası](./LinkedIn-External-Viewer.js)
- [Proje klasörü](https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/LinkedIn-External-Viewer)
- [Sorun bildirme](https://github.com/efem360/Tampermonkey-Scripts/issues)

## Sürüm Bilgisi

Bu belge, kaynak dosyanın metadata başlığındaki **6.6.0** sürümünü esas alır. Kodda yapılan değişikliklerden sonra bu belgenin teknik açıklamaları ve sürüm bilgisi yeniden kontrol edilmelidir.

## Lisans

Bu proje **GNU General Public License v3.0 only (GPL-3.0-only)** lisansı altında yayımlanır. Lisansın tam metni için [LICENSE](./LICENSE) dosyasına bakın.

---

<div align="center">

**efem360 · LinkedIn External Viewer**

</div>

## Ayrıntılı Teknik Uygulama Başvurusu

### Çalıştırma Kapsamı ve Meta Veriler

Kaynak sürümü `6.6.0` olarak tanımlıdır. Userscript HTTP ve HTTPS üzerindeki `linkedin.com` ile `www.linkedin.com` adreslerini eşleştirir ve `document-idle` aşamasında çalışır. `@grant none` kullanır; userscript yöneticisinden özel bir GM izni talep etmez.

### Kimlik Doğrulama Duvarı ve Hedef Adres

Kaynakta `/authwall` yolunu tanıyan bir desen ve `/login`, `/uas/login`, `/checkpoint` yollarını tanıyan ikinci bir desen bulunur. İlgili yönlendirme URL'sinde `sessionRedirect` parametresi varsa hedef adresi çıkarmayı dener. Parametre yoksa veya kullanılabilir bir URL içermiyorsa hedef kurtarma işlemi yapılamaz.

Bu mekanizma LinkedIn erişim politikasını ortadan kaldırmaz. LinkedIn'in herkese açık profil erişimini kısıtlaması, oturum istemesi veya erişim süresini sınırlandırması durumunda userscript erişim garantisi vermez.

### Gezinme API'leri

Script seçili gezinme yollarını izlemek için `history.pushState()`, `history.replaceState()`, `location.assign()`, `location.replace()` ve desteklenebildiği tarayıcılarda `location.href` setter'ını sarmalar. Tarayıcıların Location nesnesi üzerindeki özellikleri değiştirmeye izin vermemesi mümkündür; bu nedenle bazı kancalar hata yakalama korumasıyla uygulanır.

### Google Identity Services ve DOM Ekleme

Script, belirli Google Identity Services script ve iframe adreslerini kontrol eder. Seçili DOM ekleme yöntemlerini izleyerek bu adreslere ait öğelerin eklenmesini önlemeye çalışır; sayfada önceden bulunan eşleşen öğeleri de temizler.

Bu işlem Google Identity Services'in tamamını veya LinkedIn'in tüm kimlik doğrulama akışını engellediği anlamına gelmez. Yalnızca kaynakta belirtilen URL desenleri ve DOM öğeleri hedeflenir.

### Ağ İstekleri

Kaynak kodu Fetch, XMLHttpRequest ve `navigator.sendBeacon` davranışlarını seçili URL desenleri için sarmalar. Bazı eşleşen istekler için sentetik yanıt döndürülür; diğer Fetch ve XHR yanıtlarında kimlik doğrulama duvarına yönlendirme olup olmadığı kontrol edilir. Eşleşmeyen istekler normal tarayıcı akışına bırakılır.

Sentetik yanıtlar, engellenen isteğin gerçek sunucu işlemini gerçekleştirdiği anlamına gelmez. LinkedIn'in arka plan davranışında beklenmeyen yan etkilere neden olabilir ve site güncellemelerinde yeniden doğrulanmalıdır.

### Görsel Katman ve Profil Bilgisi

Script seçili oturum açma pencerelerini, bulanıklaştırma sınıflarını, çağrı öğelerini ve Google oturum açma kontrollerini hedefler. Ayrıca belirli profil kartlarındaki arka plan görseli URL'sinden şirket veya okul tanımlayıcısı çıkarmayı ve tanınan değerleri okunabilir adlarla göstermeyi dener.

Bu işlem LinkedIn'in sağladığı profil verisini genişletmez. Yalnızca sayfada zaten bulunan belirli görsel URL'lerinden ve DOM öğelerinden bilgi çıkarmaya çalışır. Tanınmayan bir tanımlayıcı için anlamlı ad üretilemeyebilir.

### DOM Yaşam Döngüsü

Başlangıç temizliği, sayfa yükleme olayları ve `MutationObserver` birlikte kullanılır. Gözlemci, dinamik olarak eklenen öğeler için ana temizleme rutinini zamanlar. Ek kontroller, SPA gezinmesi sırasında sayfanın URL'sini ve seçili öğelerin varlığını yeniden değerlendirir.

LinkedIn'in DOM yapısı değişirse gözlemci çalışmaya devam etse bile seçiciler hedef öğeleri bulamayabilir. Bu nedenle gözlemci varlığı tek başına özelliklerin çalıştığını kanıtlamaz.

### İzinler ve Veri İşleme

| Kaynak özelliği | Durum |
|---|---|
| Userscript yöneticisi izni | `@grant none` |
| Bildirilen `@connect` ana makineleri | Yok |
| Fetch/XHR/sendBeacon sarmalama | Seçili URL desenleri için var |
| Kalıcı userscript ayarı | Kaynak meta verisinde tanımlanmamış |
| Profil verisi çıkarımı | Sayfada bulunan seçili DOM ve görsel URL'leriyle sınırlı |

Scriptin özel bir proje sunucusuna profil bilgisi gönderdiği bir `@connect` izni tanımlı değildir. Bununla birlikte sayfanın kendi ağ isteklerini seçili durumlarda değiştirdiğinden, ağ davranışının tamamını etkisiz veya risksiz olarak nitelendirmek doğru değildir.

### Manuel Regresyon Kontrol Listesi

1. HTTP ve HTTPS LinkedIn adreslerinde eşleşme davranışını kontrol edin.
2. Normal profil URL'sinin değiştirilmediğini doğrulayın.
3. `/authwall` ve `sessionRedirect` içeren bir URL için hedef çıkarma davranışını kontrol edin.
4. `pushState` ve `replaceState` üzerinden yapılan SPA gezinmesini test edin.
5. Google Identity Services script ve iframe seçicilerini kontrol edin.
6. Eşleşen Fetch, XHR ve beacon isteklerinin beklenen şekilde ele alındığını doğrulayın.
7. Mevcut ve sonradan eklenen oturum açma/blur öğelerini kontrol edin.
8. Profil kartlarındaki şirket ve okul adı çıkarımını test edin.
9. Sayfa yenilemesi ve SPA gezinmesi sonrasında yinelenen öğe veya gözlemci oluşmadığını kontrol edin.
10. LinkedIn erişim kısıtlamalarının userscript tarafından aşıldığı varsayımında bulunmayın.

Bu liste bakım sırasında kullanılacak kontrol senaryolarıdır; LinkedIn'in her hesap, bölge veya erişim durumunda canlı test edildiği iddiası değildir.

### Bakım İlkeleri

LinkedIn DOM seçicileri, kimlik doğrulama URL'leri ve ağ uç noktaları değişebileceğinden, her güncellemede ilgili kaynak bölümlerini birlikte inceleyin. Bir ağ kancasını değiştirirken eşleşmeyen isteklerin özgün işleyicilere aktarılmasını koruyun. Sentetik yanıtların kapsamını genişletmeyin ve erişim kısıtlamalarının kaldırıldığı yönünde garanti vermeyin.

## Kaynak Kod Düzeyinde Teknik Başvuru

### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `LinkedIN Dışarıdan Görüntüleme` |
| Sürüm | `6.6.0` |
| Eşleşen adresler | `https://www.linkedin.com/*`<br>`https://linkedin.com/*`<br>`http://www.linkedin.com/*`<br>`http://linkedin.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/LinkedIn-External-Viewer` |
| Güncelleme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js` |
| İndirme adresi | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js` |

### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `XMLHttpRequest`
- `sendBeacon`
- `requestAnimationFrame`
- `setInterval`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

### DOM Entegrasyon Noktaları

- `.blurred-overlay`
- `.blurred-content`
- `.blurred-list`
- `p.blur`
- `.sign-in-modal`
- `.blurred-overlay__sign-in-cta`
- `.blurred_overlay__title, .blurred_overlay__sub_title`
- `.blurred-overlay > .container-raised, .blurred-overlay > .container-lined`

Seçiciler web sitesinin mevcut arayüz yapısına bağlıdır. Site DOM'u veya erişilebilirlik niteliklerini değiştirdiğinde ilgili entegrasyon noktaları yeniden kontrol edilmelidir.

### Depolama ve Veri Akışı

Kaynak taramasında sabit anahtarla çağrılan bir userscript/localStorage depolama işlemi bulunmadı.

Meta veride ayrıca `@connect` izni tanımlanmamıştır. Bu durum, sayfanın kendi kaynaklarına yaptığı normal istekler hakkında tek başına hüküm vermez.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

### Manuel Doğrulama ve Bakım

1. Userscript'i eşleşen bir sayfada etkinleştirin ve başlangıç davranışını kontrol edin.
2. Scriptin temel özelliğini gerçek hedef öğe üzerinde doğrulayın.
3. Kaynakta `MutationObserver` varsa dinamik içerik veya SPA gezinmesi sonrasında yeniden çalıştığını kontrol edin.
4. Kaynakta depolama API'si varsa ayarların yeniden yükleme sonrasında korunup korunmadığını kontrol edin.
5. `@connect` veya `@require` tanımlıysa ilgili harici kaynağın erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmaması gerektiğini doğrulayın.
7. Site arayüzü değiştiğinde yukarıdaki seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodundan çıkarılan teknik başvuru bilgisidir; canlı tarayıcı testi yapıldığı anlamına gelmez.
