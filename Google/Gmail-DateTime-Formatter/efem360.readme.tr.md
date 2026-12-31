<div align="center">

# ✦ efem360 Gmail Tarih-Saat Biçimlendirici

**Gmail'de tarih ve saat gösterimini standartlaştıran, hafif ve çok dilli bir Tampermonkey kullanıcı betiği.**

[![Platform: Google](https://img.shields.io/badge/Platform-Google-4285F4?style=for-the-badge&logo=google&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 2.5.1](https://img.shields.io/badge/Version-2.5.1-2563EB?style=for-the-badge)](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js)
[![Lisans](https://img.shields.io/badge/Lisans-Terms-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Google/Gmail-DateTime-Formatter/efem360.readme.md)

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

**efem360 Gmail DateTime Formatter**, Gmail'de tarih ve saat bilgilerinin görüntülenme biçimini iyileştirmek için geliştirilmiş hafif bir tarayıcı kullanıcı betiğidir.

Gmail, kullanıcının dil ayarlarına bağlı olarak tarihleri farklı yerelleştirilmiş biçimlerde gösterir. Bu durum, farklı hesaplar ve arayüzler arasında tarih gösteriminde tutarsızlıklara neden olabilir.

Bu kullanıcı betiği, desteklenen tarih biçimlerini standart bir formata dönüştürür:

```text
DD.MM.YY HH:MM
```

**Örnek:**

```text
17.04.26 18:49
```

Farklı yerelleştirilmiş tarih biçimleri yerine, Gmail içerisinde tek tip ve tutarlı bir görünüm sunar.

Arka planda otomatik olarak çalışır ve ek bir yapılandırma gerektirmez.

#### Öne Çıkan Özellikler

- **Evrensel Tarih Gösterimi:** Desteklenen yerelleştirilmiş tarih biçimlerini standartlaştırır.
- **Çok Dilli Ay Tanıma:** Birden fazla dildeki ay kısaltmalarını tanır.
- **Otomatik Saat Gösterimi:** Saati tarihin yanında görüntüler.
- **Dinamik İçerik Algılama:** Gmail'e sonradan yüklenen içerikleri algılar.
- **MutationObserver Teknolojisi:** Sürekli tarama yapmadan ilgili DOM değişikliklerini izler.
- **Hafif Mimari:** Gereksiz tarayıcı işlemlerini en aza indirecek şekilde tasarlanmıştır.
- **Yerel Gmail Entegrasyonu:** Ek arayüz öğeleri oluşturmadan mevcut tarih gösterimlerini düzenler.
- **Yapılandırma Gerektirmez:** Kurulumdan sonra otomatik olarak çalışır.

<a id="chapter-project-2"></a>

### 📌 Proje Hakkında

Bu projenin temel amacı, Gmail'deki tarih ve saat bilgilerinin daha tutarlı ve kolay okunabilir olmasını sağlamaktır.

Gmail, arayüz diline, bölgesel ayarlara ve mesajın görüntülendiği bağlama bağlı olarak tarihleri farklı biçimlerde gösterebilir.

Örneğin:

| Gmail Dili | Yerelleştirilmiş Tarih | Düzenlenmiş Görünüm |
|---|---|---|
| Türkçe | `17 Nis 2026 Cum 18:49` | `17.04.26 18:49` |
| İngilizce | `17 Apr 2026 Fri 18:49` | `17.04.26 18:49` |
| Almanca | `17 Mär 2026 Di 18:49` | `17.03.26 18:49` |
| Fransızca | `17 avr 2026 ven 18:49` | `17.04.26 18:49` |

Tanınan kaynak dil ne olursa olsun, sonuç aynı biçimde görüntülenir.

#### Temel Hedefler

- Tutarlı bir tarih ve saat formatı sunmak.
- Farklı Gmail dil ayarları arasındaki görsel tutarsızlıkları azaltmak.
- Kullanıcıların tek tek mesajları açmasına gerek kalmadan saati görüntülemek.
- Dinamik olarak yüklenen e-posta içeriklerini otomatik olarak işlemek.
- Gmail'in özgün arayüzünü ve düzenini korumak.
- Kaynak tüketimini mümkün olduğunca düşük tutmak.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="chapter-features-1"></a>

### ✨ Özellikler

#### 1. Standartlaştırılmış Tarih ve Saat Formatı

Betik, Gmail'in tanınan tarih bilgilerini tutarlı bir formata dönüştürür.

**Standart çıktı:**

```text
DD.MM.YY HH:MM
```

**Örnekler:**

| Orijinal Tarih | Düzenlenmiş Tarih |
|---|---|
| `17 Nis 2026 Cum 18:49` | `17.04.26 18:49` |
| `05 Oca 2026 Pzt 09:15` | `05.01.26 09:15` |
| `22 Kas 2026 Paz 14:30` | `22.11.26 14:30` |

Format şu bileşenlerden oluşur:

- İki haneli gün.
- İki haneli ay.
- İki haneli yıl.
- 24 saatlik zaman gösterimi.

#### 2. Çok Dilli Ay Tanıma

Gmail'in görüntülediği tarih bilgileri farklı dillerdeki ay kısaltmalarını içerebilir.

Betik, çok dilli bir ay tanıma sistemi içerir.

**Desteklenen ay kısaltmalarından örnekler:**

| Dil | Örnekler |
|---|---|
| Türkçe | Oca, Şub, Mar, Nis, May |
| İngilizce | Jan, Feb, Mar, Apr, May |
| Almanca | Jan, Feb, Mär, Apr, Mai |
| Fransızca | Janv, Févr, Mars, Avr, Mai |
| İspanyolca | Ene, Feb, Mar, Abr, May |
| İtalyanca | Gen, Feb, Mar, Apr, Mag |
| Portekizce | Jan, Fev, Mar, Abr, Mai |

Kaynak kodunda ek ay kısaltmaları da bulunmaktadır.

**Önemli:** Dil desteği, Gmail'in döndürdüğü tarih yapısına ve ay kısaltmalarına bağlıdır. Her bölgesel farklılığın tanınacağı garanti edilmez.

#### 3. Otomatik Dinamik İçerik Algılama

Gmail, tüm sayfayı yenilemeden içerik yükleyen ve güncelleyen dinamik bir arayüz kullanır.

Betik, ilgili değişiklikleri izlemek için JavaScript'in `MutationObserver` API'sini kullanır.

Bu sayede aşağıdakiler algılanabilir:

- Sonradan yüklenen e-postalar.
- Güncellenen tarih öğeleri.
- Dinamik olarak eklenen mesaj içerikleri.
- İlgili tarih niteliklerindeki değişiklikler.

Sürekli çalışan iki saniyelik bir tarama döngüsü bulunmaz.

#### 4. Hafif DOM İşleme

Betik, mevcut tarih öğelerini işler ve sonradan eklenen içerikleri takip eder.

Mimari, gereksiz tekrarlanan işlemleri önleyecek şekilde tasarlanmıştır.

Temel özellikler:

- Sürekli çalışan bir tarama aralığı yoktur.
- Ek arayüz panelleri oluşturulmaz.
- Gereksiz harici kütüphaneler kullanılmaz.
- Ek kullanıcı yapılandırması gerektirmez.
- Ayrı bir arka plan hizmeti bulunmaz.

#### 5. Gmail'in Yerel Görünümünü Koruma

Betik, ayrı bir tarih gösterimi oluşturmak yerine Gmail'in mevcut tarih öğelerini düzenler.

Özgün arayüz mümkün olduğunca korunur.

Düzenlenmiş tarih:

- Mevcut tarih alanında görüntülenir.
- Tek satırda kalır.
- Kompakt yazı boyutuna sahiptir.
- Ek arayüz bileşenleri oluşturmaz.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://mail.google.com/mail/*` |
| Hariç tutulan sayfalar | `https://mail.google.com/mail/*/blank`, `https://mail.google.com/mail/*/help` |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `none` |

Bu betik ayrı GM izni istemiyor. Yöneticinin URL eşleşmelerini ve başlatma seçeneklerini uygulaması gerekir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `2.5.1` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Mevcut kurulumda yönetici güncelleme kontrolünü destekliyorsa betiğin `@updateURL` ve `@downloadURL` alanlarını kullanır. Güncelleme denetimini yöneticinden de başlatabilirsin.

<a id="chapter-installation-1"></a>

### 🚀 Kurulum

#### Gereksinimler

Aşağıdakiler gereklidir:

- Desteklenen bir masaüstü tarayıcı.
- Tampermonkey tarayıcı eklentisi.
- Aktif bir Gmail hesabı.

#### 1. Tampermonkey'i Yükleyin

Tarayıcınız için Tampermonkey eklentisini yükleyin.

**Resmî Web Sitesi:**

https://www.tampermonkey.net/

#### 2. Kullanıcı Betiğini Yükleyin

Aşağıdaki yükleme bağlantısını açın:

**[efem360 Gmail DateTime Formatter'ı Yükle](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js)**

Tampermonkey, kullanıcı betiğinin kurulum ekranını açacaktır.

Kurulumu tamamlamak için **Yükle (Install)** seçeneğine tıklayın.

#### 3. Kullanmaya Başlayın

Kurulumdan sonra:

1. Gmail'i açın.
2. Sayfayı yenileyin.
3. Gelen kutunuzda gezinin veya bir e-posta konuşmasını açın.
4. Betik, tanınan tarihleri otomatik olarak biçimlendirir.

Ek bir ayar veya manuel etkinleştirme gerekmez.

<a id="chapter-installation-2"></a>

### 🔄 Güncelleme Sistemi

Proje, kurulum ve güncellemeler için tek bir kullanıcı betiği dosyası kullanır.

**Güncelleme URL'si:**

```text
https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js
```

Yeni bir sürüm yayımlandığında mevcut kullanıcı betiği dosyası güncellenir.

Kullanıcı betiğinin başlığındaki sürüm numarası da buna uygun şekilde güncellenir.

Örnek:

```javascript
// @version      2.5.1
```

Tampermonkey, kullanıcı betiği güncelleme bilgilerini kullanarak daha yeni sürümleri kontrol edebilir.

Sürüm bilgileri için:

[GitHub Sürümleri](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/Gmail-DateTime-Formatter)


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Gmail’de yeni ve eski tarihleri karşılaştır, sonra etiket değiştir.
2. **Beklenen sonuç.** Tanınan zaman bilgileri liste yenilendikten sonra da ayarlanan biçimde görünür.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### ⚙️ Teknik Mimari

#### Çalışma Ortamı

Proje JavaScript ile geliştirilmiştir ve Tampermonkey aracılığıyla doğrudan Gmail içerisinde çalışır.

#### Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
|---|---|
| JavaScript | Tarih işleme ve DOM düzenleme |
| MutationObserver | Dinamik içerik algılama |
| DOM API | Gmail öğelerine erişme ve güncelleme |
| Regular Expressions | Yerelleştirilmiş tarih metinlerini ayrıştırma |
| Tampermonkey | Kullanıcı betiğinin çalıştırılması ve yönetimi |

#### Çalıştırma Stratejisi

Kullanıcı betiği şu ayarla çalışır:

```javascript
// @run-at document-idle
```

Bu sayede betik, ilk sayfa yapısı kullanılabilir hâle geldikten sonra tarihleri işlemeye başlar.

#### DOM İzleme

Betik aşağıdaki değişiklikleri izler:

```javascript
observer.observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['title', 'aria-label']
});
```

Bu yapılandırma, Gmail'in belge yapısındaki ilgili değişikliklerin algılanmasını sağlar.

#### Tarih İşleme

Tarih dönüştürme işlemi aşağıdaki adımlardan oluşur:

1. Gmail tarih öğelerini bulur.
2. Tam tarih bilgisini `title` niteliğinden alır.
3. Gün, ay, yıl, haftanın günü ve saati ayrıştırır.
4. Ay kısaltmasını belirler.
5. Ayı sayısal karşılığına dönüştürür.
6. Standart tarih metnini oluşturur.
7. Mevcut tarih öğesini günceller.

#### Hedef Öğeler

Betik, Gmail tarih öğelerini şu seçiciyle belirler:

```css
span[title][aria-label]
```

Düzenlenmiş sonuç, ilk doğrudan alt `span` öğesine uygulanır.

<a id="chapter-implementation-2"></a>

### Kaynak Kod Düzeyinde Uygulama Başvurusu

#### Desteklenen Gmail Sayfaları

Meta veri `https://mail.google.com/mail/*` adresini hedefler; `blank` ve `help` yollarını hariç tutar. Userscript, Gmail arayüzü oluşturulmaya başladıktan sonra `document-idle` aşamasında çalışır.

#### Tarih Biçimlendirme Akışı

Uygulama, yerel dil tanımayı görüntü biçimlendirmesinden ayrı ele alır:

1. Hedeflenen Gmail öğelerinden görünen tarih/saat metnini ve ilişkili başlık veya erişilebilirlik etiketini okur.
2. Tarih bileşenlerinin tutarlı biçimde karşılaştırılabilmesi için yerelleştirilmiş rakamları ve metni normalleştirir.
3. Dil kataloğu ve tarayıcının `Intl.DateTimeFormat` uygulamasını kullanarak ay adı eşleştirme veritabanı oluşturur.
4. Desteklenen ay adlarını ve yaygın sayısal tarih düzenlerini tanır.
5. Varsa saat değerlerini ve yerelleştirilmiş AM/PM işaretlerini belirler.
6. Tanınan değerleri `DD.MM.YY HH:MM` biçimindeki kısa gösterime dönüştürür.
7. Yalnızca eşleşen görüntü öğesini günceller; mesajın saklanan zaman damgasını değiştirmez.

#### Gmail'in Dinamik Arayüzü

Gmail tek sayfa uygulamasıdır. Mesaj satırları ve konuşma ayrıntıları ilk sayfa yüklemesinden sonra eklenebilir veya güncellenebilir. Bu nedenle script ilk taramayı yapar ve sonradan gelen ilgili içeriği işlemek için `MutationObserver` kullanır.

Mevcut kaynak `span[title][aria-label]` seçicisiyle eşleşen öğeleri hedefler ve ilişkili görünür span öğesini inceler. Bu, Gmail'in mevcut DOM ve erişilebilirlik niteliklerine bağlı bir uygulama ayrıntısıdır; herkese açık Gmail API'si değildir.

#### Çalışma Meta Verileri ve İzinler

| Meta veri | Kaynaktaki güncel değer |
|---|---|
| Sürüm | `2.5.1` |
| Eşleşme | `https://mail.google.com/mail/*` |
| Hariç tutulan yollar | `*/blank`, `*/help` |
| Çalıştırma aşaması | `document-idle` |
| Userscript izinleri | `none` |
| Tanımlı harici `@connect` adresleri | Yok |
| Tarih biçimlendirici kalıcı userscript depolaması | Kullanılmıyor |

Script `@grant none` tanımladığı için tarih biçimlendirme işlemi adına userscript yöneticisinin depolama veya ağ iznini talep etmez.

#### Veri İşleme ve Gizlilik

Tarih metni tarayıcıda yorumlanır ve sayfanın DOM yapısında güncellenir. Scriptin mesaj içeriğini veya zaman damgalarını projeye ait bir sunucuya göndermesi gerekmez; harici çeviri veya tarih dönüştürme uç noktası tanımlanmamıştır. Mesajların alınması ve saklanması yine Gmail'in sorumluluğundadır.

#### Uyumluluk Sınırları

Çıktı, Gmail'in her tarih öğesi için sunduğu metne bağlıdır. Gmail'in yerelleştirilmiş ifadeleri, erişilebilirlik etiketleri, title nitelikleri veya mesaj satırı yapısı değişirse tarih tanınamayabilir. Tanınmayan metin yanlış bir tarihe zorlanmak yerine olduğu gibi bırakılmalıdır.

#### Manuel Regresyon Kontrol Listesi

1. Gmail'i Türkçe ve İngilizce arayüzle açın.
2. Bugüne ait ve daha eski bir mesajı kontrol edin.
3. Yerelleştirilmiş ay adları içeren tarihleri kontrol edin.
4. Sayısal ay/gün düzenlerini kontrol edin.
5. Gmail'in sunduğu 12 saatlik ve 24 saatlik saat gösterimlerini kontrol edin.
6. Gelen kutusu, arama sonuçları ve açık konuşma arasında geçiş yapın.
7. Gezinme sonrasında yeni oluşturulan mesajların biçimlendirildiğini doğrulayın.
8. Tanınmayan veya eksik tarih metninin uydurma bir değerle değiştirilmediğini doğrulayın.
9. Gmail mesaj içeriğinin ve saklanan zaman damgalarının değişmediğini doğrulayın.

Bunlar önerilen regresyon kontrolleridir; her dilin veya Gmail düzeninin canlı ortamda test edildiği iddiası değildir.

#### Bakım Notları

Dil kataloğu veya ayrıştırıcı değiştirilirken desteklenen dil açıklamasını da güncelleyin; ay adlarını, rakam normalleştirmeyi ve AM/PM işaretlerini birlikte test edin. Gmail DOM yapısını değiştirdiğinde ayrıştırıcıyı değiştirmeden önce hedef seçiciyi ve title, erişilebilirlik etiketi ve görünür metin arasındaki ilişkiyi doğrulayın.


---

<a id="guide-privacy"></a>

## 🔐 7. İzinler, veri ve gizlilik

| Başlık bildirimi | Değer |
|---|---|
| Harici bağlantı izni, `@connect` | belirtilmemiş |
| Yüklenen bağımlılık, `@require` | belirtilmemiş |

Bu satırlar userscript yöneticisinin okuduğu başlığı özetler. Sitenin normal istekleri ve betiğin sayfa bağlamında yaptığı işlemler ayrıca değerlendirilir.

<a id="chapter-privacy-1"></a>

### 🔐 Gizlilik ve Güvenlik

Gizlilik, bu projede önemli bir önceliktir.

**efem360 Gmail DateTime Formatter**, doğrudan kullanıcının tarayıcısında yerel olarak çalışır.

#### Gizlilik İlkeleri

- Kullanıcı hesabı sistemi bulunmaz.
- Kayıt işlemi gerekmez.
- Analiz veya takip sistemi bulunmaz.
- Harici API istekleri gönderilmez.
- Uzak veritabanı kullanılmaz.
- E-posta içeriği toplanmaz.
- E-posta bilgileri üçüncü taraf sunuculara aktarılmaz.

#### Veri İşleme

Betik, mevcut Gmail DOM öğelerindeki tarih bilgilerini okur ve görüntülenen metni düzenler.

Temel işlevini yerine getirmek için e-posta gövdelerine, eklere, kişilere veya mesaj içeriklerine erişmesi gerekmez.

Tüm tarih biçimlendirme işlemleri tarayıcıda yerel olarak gerçekleştirilir.

#### İzinler

Kullanıcı betiği, ek Tampermonkey API izinlerine ihtiyaç duymaz.

```javascript
// @grant        none
```


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### ⚠️ Uyumluluk ve Sınırlamalar

Betik özellikle Gmail'in web arayüzü için tasarlanmıştır.

#### Desteklenen Ortam

- Gmail Web.
- Tampermonkey ile uyumlu tarayıcılar.
- Tanınan tarih yapılarını kullanan Gmail arayüzleri.
- Desteklenen yerelleştirilmiş ay kısaltmaları.

#### Sınırlamalar

- Gmail arayüzündeki güncellemeler DOM yapısını değiştirebilir.
- Tanınmayan ay kısaltmaları dönüştürülmez.
- Farklı öğe yapısına sahip tarih biçimleri ek işlem gerektirebilir.
- Bazı yerelleştirilmiş tarih biçimleri için ek uyumluluk çalışmaları gerekebilir.

Betik, Gmail'de kayıtlı mesaj tarihlerini veya zaman damgalarını değiştirmez. Yalnızca tanınan tarihlerin tarayıcıda nasıl görüntülendiğini düzenler.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

2.5.1 adayında 30 kontrollü Node testi geçti; 2.5.0 tabanında yedi başarısızlık üretildi; bağımsız incelemede görülen beş saat-önce tarih biçimi için de geri dönüş testi eklendi. Testler asıl scripti sentetik elemanlar ve mutasyon kayıtlarıyla yürütür; Gmail hesabına veya gerçek userscript yöneticisine erişmez. 2.5.1 sürümü kararlı kaynaktan [Greasy Fork’ta](https://greasyfork.org/scripts/613903) yayımlandı. Bu sürüm için gerçek betik yöneticisi kabul testi ayrıca tamamlanmadı. [Greasy Fork doğrulama notları](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Google/Gmail-DateTime-Formatter/GREASY-FORK.md).

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Gmail’de yeni ve eski tarihleri karşılaştır, sonra etiket değiştir. Tanınan zaman bilgileri liste yenilendikten sonra da ayarlanan biçimde görünür. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Bu belgenin yeniden düzenlenmesi sırasında canlı site veya farklı yöneticilerde işlev testi yapılmadı.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### 📋 Sürüm Geçmişi

| Sürüm | Değişiklikler |
|---|---|
| 2.5.1 | Noktalı tarih/saat ayrımı, geçersiz Gregoryen tarihlerin reddi, yerel yalnız metin yeniden çiziminde biçimin korunması |
| 2.5.0 | Önceki yayımlanmış kaynak sürümü |
| 2.4.0 | Çok dilli ay tanıma ve standart tarih biçimlendirme |
| 2.3.0 | MutationObserver entegrasyonu ve sürekli taramanın kaldırılması |
| 2.2.0 | İlk tarih ve saat biçimlendirme uygulaması |

<a id="chapter-maintenance-2"></a>

### 🤝 Katkıda Bulunma

Önerilere, hata bildirimlerine ve geliştirmelere açığız.

Bir sorunla karşılaşırsanız:

1. Sorunun tekrarlanabilir olup olmadığını kontrol edin.
2. Gmail arayüz dilinizi belirtin.
3. Orijinal tarih biçimine bir örnek ekleyin.
4. Beklenen çıktıyı açıklayın.
5. GitHub üzerinden bir Issue oluşturun.

Dil uyumluluğunu, performansı ve güvenilirliği geliştiren katkılar memnuniyetle karşılanır.


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](LICENSE) · [Kaynak kod](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Gmail-DateTime-Formatter/Gmail-DateTime-Formatter.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Google/Gmail-DateTime-Formatter/efem360.readme.md)

<a id="chapter-license-1"></a>

### 📄 Lisans

**Telif:** Copyright © 2026 Kemal Kalender (efem360). Özgün proje kodu [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/main/Google/Gmail-DateTime-Formatter/LICENSE) kapsamındadır. Dağıtılan türevler GPL koşullarına tabidir; özel değişikliklerin yayımlanması zorunlu değildir. Üçüncü taraf bileşenleri kendi lisanslarını korur.

Bu proje **GNU Genel Kamu Lisansı v3.0 (GPL-3.0)** kapsamında lisanslanmıştır.

GNU GPL-3.0 lisansı; kaynak kodunun açık tutulması, yapılan değişikliklerin belirtilmesi ve türetilmiş çalışmaların da aynı lisans altında dağıtılması koşuluyla yazılımın özgürce kullanılmasına, incelenmesine, değiştirilmesine ve dağıtılmasına izin verir.

Detaylı bilgi için proje deposundaki `LICENSE` dosyasına göz atabilirsiniz.

---

<div align="center">
