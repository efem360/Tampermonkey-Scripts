<div align="center">

# ✦ efem360 Google Kontrol Paneli

**Tampermonkey için geliştirilmiş, çok dilli ve gelişmiş bir Google Arama yardımcı araç seti.**

[![Platform: Google](https://img.shields.io/badge/Platform-Google-4285F4?style=for-the-badge&logo=google&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Sürüm 4.2.0](https://img.shields.io/badge/Version-4.2.0-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js) · [Özellikler](#guide-features) · [Mimari](#guide-implementation) · [Sorun giderme](#guide-troubleshooting) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360.readme.md)

**Kemal Kalender · efem360**

**4.2.0:** Gizlilik düzeltmesi kontrollü Firefox testinde doğrulandı ve bağımsız incelemeden geçti. Dağıtım için kararlı kaynak kullanılır.

</div>

---

## 📖 İçindekiler

- [1. Proje hakkında](#guide-project)
  - [Genel Bakış](#chapter-project-1)
  - [Genel Bakış](#chapter-project-2)
  - [Proje Hakkında](#chapter-project-3)
- [2. Özellikler](#guide-features)
  - [Modüller](#chapter-features-1)
  - [Dil Sistemi](#chapter-features-2)
  - [Modüller](#chapter-features-3)
  - [1. Gelişmiş Google Arama](#chapter-features-4)
  - [2. Gelişmiş Arama Filtreleri](#chapter-features-5)
  - [3. Keşfet Merkezi](#chapter-features-6)
  - [4. Futbol Merkezi](#chapter-features-7)
  - [5. Yapay Zekâ Merkezi](#chapter-features-8)
  - [6. Dil Çevirisi](#chapter-features-9)
  - [7. Döviz Çevirici](#chapter-features-10)
  - [8. Uçak Bileti Arama](#chapter-features-11)
  - [9. Otel Arama](#chapter-features-12)
  - [10. Sistem Bilgileri](#chapter-features-13)
  - [11. Arama ve İşlem Geçmişi](#chapter-features-14)
  - [12. Google Araçları](#chapter-features-15)
- [3. Desteklenen sayfalar ve gereksinimler](#guide-requirements)
- [4. Kurulum ve güncelleme](#guide-installation)
- [5. Kullanım ve ayarlar](#guide-usage)
- [6. Mimari ve kaynak kod başvurusu](#guide-implementation)
- [7. İzinler, veri ve gizlilik](#guide-privacy)
  - [16. Tampermonkey İzinleri](#chapter-privacy-1)
  - [17. Veri Saklama ve Depolama](#chapter-privacy-2)
  - [18. Harici Veri Kaynakları](#chapter-privacy-3)
  - [19. Kullanıcı Verileri](#chapter-privacy-4)
- [8. Uyumluluk ve sınırlamalar](#guide-limits)
- [9. Sorun giderme](#guide-troubleshooting)
  - [22. Panel Açılmıyor](#chapter-troubleshooting-1)
  - [23. Dil Değişikliği Çalışmıyor](#chapter-troubleshooting-2)
  - [24. Çeviri Yapılamıyor](#chapter-troubleshooting-3)
  - [25. Döviz Verileri Görüntülenmiyor](#chapter-troubleshooting-4)
  - [26. Geçmiş Kayıtları Görünmüyor](#chapter-troubleshooting-5)
- [10. Doğrulama senaryoları](#guide-verification)
- [11. Bakım ve sürüm geçmişi](#guide-maintenance)
  - [v4.2.0](#chapter-maintenance-1)
  - [v4.1.7](#chapter-maintenance-2)
  - [v4.1.2](#chapter-maintenance-3)
  - [v4.1.0](#chapter-maintenance-4)
  - [v4.0.0](#chapter-maintenance-5)
  - [v3.0.0](#chapter-maintenance-6)
  - [Katkıda Bulunma](#chapter-maintenance-7)
- [12. Lisans ve proje bağlantıları](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. Proje hakkında

<a id="chapter-project-1"></a>

### Genel Bakış

efem360 Google Control Panel, Google Arama deneyimini gelişmiş sorgu oluşturma araçları, arama operatörleri, hassas filtreler ve bütünleşik araştırma yardımcılarıyla geliştiren bir Tampermonkey userscript'idir.

Kullanıcıların karmaşık arama ifadelerini elle oluşturmak veya farklı web siteleri arasında sürekli geçiş yapmak yerine, birçok arama ve araştırma işlemini tek bir kayan panel üzerinden yönetmesini sağlar.

#### Öne Çıkan Özellikler

- **Gelişmiş Arama Oluşturucu:** Düzenli ve kullanışlı bir arayüz üzerinden karmaşık Google arama sorguları oluşturun.
- **Arama Operatörleri:** Desteklenen Google operatörlerini ve mantıksal ifadeleri bir arada kullanın.
- **Hassas Filtreleme:** Alan adı, URL yolu, dosya türü, hariç tutulan kelimeler, tarihler, ülke ve dil üzerinden aramaları daraltın.
- **OSINT Araştırma Araçları:** Açık kaynak araştırmalarında kullanılabilecek arama kısayollarına ve araçlara erişin.
- **Bütünleşik Yardımcılar:** Çeviri, döviz dönüştürme, uçuş arama, otel arama ve futbol arama kısayollarını kullanın.
- **Çok Dilli Arayüz:** Paneli 130'dan fazla arayüz diliyle kullanın.
- **Arama Geçmişi:** Desteklenen işlemleri görüntüleyin ve CSV veya TXT formatında dışa aktarın.
- **Google ile Bütünleşik Kullanım:** Google Arama sayfasından kayan panel aracılığıyla araçlara doğrudan erişin.

<a id="chapter-project-2"></a>

### Genel Bakış

efem360 Google Control Panel; güçlü sorgu oluşturma yeteneklerini, arama operatörlerini, filtreleme araçlarını ve pratik araştırma yardımcı programlarını tek bir entegre arayüzde birleştirerek Google Arama deneyimini geliştiren gelişmiş bir Tampermonkey kullanıcı betiğidir (userscript).

Kullanıcılar, karmaşık arama ifadelerini manuel olarak oluşturmak veya birden fazla web sitesi ile araç arasında geçiş yapmak yerine, arama iş akışlarını merkezi bir panel üzerinden yönetebilirler.

#### Onu Farklı Kılan Nedir?

- **Gelişmiş Arama Oluşturucu:** Her bir operatörü manuel olarak yazmak yerine görsel kontroller kullanarak karmaşık Google sorguları oluşturun.
- **Operatör Yönetimi:** Arama sonuçlarını daraltmak için desteklenen arama operatörlerini ve mantıksal ifadeleri birleştirin.
- **Hassas Filtreleme:** Aramaları alan adı (domain), URL yolu, dosya türü, hariç tutulan terimler, tarihler, ülke ve sonuç diline göre daraltın.
- **OSINT Araştırma Araçları:** Google arama yeteneklerini ve önceden tanımlanmış arama kısayollarını kullanarak açık kaynak istihbaratı (OSINT) araştırma iş akışlarını düzenleyin.
- **Entegre Yardımcı Araçlar:** Çeviri, döviz çevirici, uçuş arama, otel arama, futbol aramaları ve diğer kullanışlı araçlara erişin.
- **Çok Dilli Arayüz:** Paneli 130'dan fazla arayüz dili desteğiyle kullanın.
- **Arama Geçmişi:** Desteklenen işlemleri inceleyin ve geçmişi CSV veya TXT formatında dışa aktarın.
- **Sorunsuz Entegrasyon:** Doğrudan Google Arama içinde çalışmak üzere tasarlanmış yüzen (floating) bir arayüz.

<a id="chapter-project-3"></a>

### 📌 Proje Hakkında

**efem360 Google Kontrol Paneli**, Google arama sayfasına doğrudan entegre olan, gelişmiş arama operatörlerini, sorgu oluşturma araçlarını, filtreleri ve çeşitli yardımcı servisleri tek bir kontrol panelinde birleştiren bir kullanıcı betiğidir.

Projenin temel amacı, Google arama işlemlerini daha kolay yönetilebilir hâle getirmek ve farklı arama araçlarını tek bir arayüz altında toplamaktır.

Kullanıcılar karmaşık Google arama sorgularını elle yazmak yerine paneldeki kontrolleri kullanarak oluşturabilir, sorgularını anlık olarak görüntüleyebilir ve istedikleri filtreleri uygulayabilir.

Proje yalnızca bir Google arama kısayolu değildir. Arama, keşif, çeviri, döviz, uçuş, konaklama, geçmiş ve yardımcı araçları bir araya getiren kapsamlı bir tarayıcı panelidir.

#### Projenin temel hedefleri

- Google arama işlemlerini kolaylaştırmak.
- Gelişmiş arama operatörlerini görsel bir arayüzle yönetmek.
- Karmaşık sorguları otomatik oluşturmak.
- Arama filtrelerini tek merkezden kontrol etmek.
- Farklı Google servislerine hızlı erişim sağlamak.
- Yardımcı araçları aynı panelde birleştirmek.
- Çok dilli bir kullanıcı arayüzü sunmak.
- Kullanıcı deneyimini mümkün olduğunca sade ve işlevsel tutmak.


---

<a id="guide-features"></a>

## ✨ 2. Özellikler

<a id="moduller"></a>
<a id="chapter-features-1"></a>

### Modüller

| Modül | Açıklama |
|---|---|
| Gelişmiş Arama | Ayrıntılı Google arama sorguları oluşturma ve yönetme |
| Arama Operatörleri | Desteklenen Google arama operatörlerini kullanma |
| Arama Filtreleri | Gelişmiş arama parametreleriyle sonuçları daraltma |
| Keşfet Merkezi | Google arama kategorilerine ve kullanışlı kısayollara erişme |
| Futbol Merkezi | Futbol liglerini, fikstürleri, sonuçları ve takımları arama |
| Yapay Zekâ Merkezi | Popüler yapay zekâ servislerine hızlı bağlantılar |
| Dil Çevirisi | Desteklenen diller arasında metin çevirisi |
| Döviz Çevirici | Google, serbest piyasa ve desteklenen bankalardan döviz verilerini görüntüleme |
| Uçuş Arama | Google Flights arama bağlantıları oluşturma |
| Otel Arama | Google Travel konaklama arama bağlantıları oluşturma |
| Sistem Bilgileri | Tarayıcı, platform, ekran, saat dilimi ve genel IP bilgilerini görüntüleme |
| Arama Geçmişi | Desteklenen işlemleri görüntüleme, yönetme ve dışa aktarma |
| Google Araçları | Sık kullanılan Google servislerine erişme |

<a id="dil-sistemi"></a>
<a id="chapter-features-2"></a>

### Dil Sistemi

efem360 Google Control Panel, 130'dan fazla dil seçeneğine sahip çok dilli bir arayüz sunar. Kullanıcılar tercih ettikleri arayüz dilini doğrudan panel üzerinden seçebilir.

#### Desteklenen Diller

| | | | |
|---|---|---|---|
| Afrikaanca | Arnavutça | Amharca | Arapça |
| Ermenice | Assamca | Aymaraca | Azerice |
| Bambara | Baskça | Belarusça | Bengalce |
| Bhojpuri | Boşnakça | Bulgarca | Birmanca |
| Katalanca | Cebuano | Çince (Basitleştirilmiş) | Çince (Geleneksel) |
| Chichewa | Korsikaca | Hırvatça | Çekçe |
| Danca | Dhivehi | Dogri | Felemenkçe |
| İngilizce | Esperanto | Estonca | Ewece |
| Filipince | Fince | Fransızca | Frizce |
| Galiçyaca | Gürcüce | Almanca | Yunanca |
| Guaranice | Guceratça | Haiti Kreolcesi | Hausaca |
| Hawaiice | İbranice | Hmongca | Macarca |
| İzlandaca | İgboca | Ilocano | Endonezce |
| İrlandaca | İtalyanca | Japonca | Cava dili |
| Kannadaca | Kazakça | Kmerce | Kinyarwanda |
| Konkani | Korece | Krio | Kürtçe |
| Kırgızca | Laoca | Latince | Letonca |
| Lingala | Litvanca | Lugandaca | Lüksemburgca |
| Makedonca | Maithili | Malgaşça | Malayca |
| Malayalamca | Maltaca | Maorice | Marathice |
| Meitei (Manipuri) | Mizo | Moğolca | Nepalce |
| Norveççe | Nyanja | Odia | Oromoca |
| Peştuca | Farsça | Lehçe | Portekizce |
| Pencapça | Keçuva | Romence | Rusça |
| Samoaca | Sanskritçe | İskoç Galcesi | Sırpça |
| Sesotho | Kuzey Sotho | Shona | Sindhi |
| Seylanca | Slovakça | Slovence | Somalice |
| İspanyolca | Sundaca | Svahilice | İsveççe |
| Tacikçe | Tamilce | Tatarca | Teluguca |
| Tayca | Tigrinya | Tsongaca | Türkçe |
| Türkmence | Twi | Ukraynaca | Urduca |
| Uygurca | Özbekçe | Vietnamca | Galce |
| Xhosa | Yidiş | Yorubaca | Zuluca |

**Ek seçenek:** Otomatik dil algılama.

Seçilen arayüz dili kaydedilir ve panelin dil seçim alanından değiştirilebilir.

---

[Kurulum Rehberi](#kurulum) · [Özellikler](#özellikler) · [Gizlilik](#guide-privacy) · [Sürümler](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel)

<a id="chapter-features-3"></a>

### Modüller

| Modül | Açıklama |
|---|---|
| Gelişmiş Arama | Karmaşık Google arama sorguları oluşturun ve yönetin |
| Arama Operatörleri | Desteklenen Google arama operatörlerini kullanın |
| Arama Filtreleri | Sonuçları gelişmiş arama parametreleriyle daraltın |
| Keşfet Merkezi | Google arama kategorilerine ve kullanışlı kısayollara erişin |
| Futbol Merkezi | Futbol liglerini, fikstürleri, sonuçları ve takımları arayın |
| Yapay Zeka Merkezi | Popüler yapay zeka hizmetlerine hızlı bağlantılar |
| Çeviri | Desteklenen diller arasında metin çevirin |
| Döviz Çevirici | Google, serbest piyasa ve bankalardan alınan döviz verilerini karşılaştırın |
| Uçuş Arama | Google Uçuşlar (Google Flights) arama bağlantıları oluşturun |
| Otel Arama | Google Seyahat (Google Travel) konaklama arama bağlantıları oluşturun |
| Sistem Bilgileri | Genel tarayıcı, platform ve genel IP bilgilerini görüntüleyin |
| Arama Geçmişi | Desteklenen işlemleri inceleyin, yönetin ve dışa aktarın |
| Google Araçları | Sık kullanılan Google hizmetlerine erişin |

<a id="chapter-features-4"></a>

### 1. Gelişmiş Google Arama

Panelin temel modülü, Google arama sorgularını gelişmiş operatörlerle oluşturmayı sağlar.

Kullanıcı, farklı arama parametrelerini bir araya getirerek sorgusunu oluşturabilir ve arama işlemini Google üzerinde gerçekleştirebilir.

#### Desteklenen arama operatörleri

| Operatör | Açıklama |
|---|---|
| `intitle:` | Başlık içerisinde kelime arama |
| `allintitle:` | Başlık içerisinde bütün kelimeleri arama |
| `inurl:` | URL içerisinde kelime arama |
| `allinurl:` | URL içerisinde bütün kelimeleri arama |
| `intext:` | Sayfa metninde kelime arama |
| `allintext:` | Sayfa metninde bütün kelimeleri arama |
| `define:` | Kelime veya terim tanımı arama |
| `source:` | Belirli bir haber kaynağında arama |

Bazı operatörler sorgu oluşturulurken Google'ın desteklediği biçime dönüştürülür.

#### Sorgu mantığı ve yardımcı işlemler

- Tam ifade araması.
- OR operatörü.
- AROUND(3) yakınlık araması.
- Joker karakter (`*`) kullanımı.
- Sorguları gruplandırma.
- Birden fazla operatörü bir arada kullanma.
- Sorgu önizlemesi.

#### Canlı sorgu önizlemesi

Panelde seçilen arama parametreleri, oluşturulan sorgu üzerinde anlık olarak gösterilir.

Bu bölüm sayesinde kullanıcı:

- Oluşturulan sorguyu aramadan önce görebilir.
- Aktif parametreleri kontrol edebilir.
- Sorguya eklenen filtreleri takip edebilir.
- İstemediği parametreleri kaldırabilir.
- Sorgunun son hâlini kolayca inceleyebilir.

Sorgu oluşturma alanı, karmaşık arama kombinasyonlarını daha anlaşılır hâle getirmek için tasarlanmıştır.

<a id="chapter-features-5"></a>

### 2. Gelişmiş Arama Filtreleri

Arama işlemlerini daha kontrollü hâle getirmek için çeşitli filtreler kullanılabilir.

#### Site filtresi

Belirli bir internet sitesi veya alan adı içerisinde arama yapılmasını sağlar.

Örnek:

```text
site:example.com
```

#### URL yolu filtresi

Belirli bir URL yolu veya dizin içerisinde arama yapılmasına yardımcı olur.

#### Hariç tutulan kelimeler

Arama sonuçlarında bulunması istenmeyen kelimeler sorguya eklenebilir.

#### Dosya türü filtresi

Belirli dosya uzantılarına göre arama yapılabilir.

Desteklenen dosya grupları arasında:

- Belgeler.
- Elektronik tablolar.
- Sunumlar.
- Arşiv dosyaları.
- Görsel ve tasarım dosyaları.
- Ses ve video dosyaları.
- Veri ve yazılım dosyaları.

Örnek dosya uzantıları:

```text
pdf
doc
docx
xls
xlsx
ppt
pptx
zip
rar
7z
jpg
png
mp3
mp4
csv
json
xml
sql
```

#### Tarih filtreleri

- Başlangıç tarihi.
- Bitiş tarihi.
- Belirli tarih aralığında yayımlanan içerikleri arama.

#### Ülke ve Google alan adı seçimi

- Google alan adı üzerinden ülke seçimi.
- Geniş ülke ve alan adı listesi.
- Aktif Google alan adını algılama.
- Manuel ülke seçimi.

#### Sonuç dili

Google arama sonuçlarının dilini belirlemek için desteklenen dil filtreleri kullanılabilir.

#### Arama modları

Panelde farklı Google arama modları bulunur:

- Standart web araması.
- Forum araması.
- Yapay zekâ destekli arama.

#### Ek Google filtreleri

- Kişiselleştirilmiş sonuçları devre dışı bırakma.
- Yalnızca tam eşleşen sonuçları gösterme.
- Sonuçları tarihe göre sıralama.

<a id="chapter-features-6"></a>

### 3. Keşfet Merkezi

Keşfet bölümü, farklı Google servislerine ve hazır arama kategorilerine hızlı erişim sağlar.

Mevcut kısayollar:

| Araç | İşlev |
|---|---|
| Haritalar | Konum ve yer araması |
| Hava durumu | Hava durumu sorgusu |
| Görseller | Görsel araması |
| Videolar | Video araması |
| Haberler | Haber araması |
| Alışveriş | Ürün araması |
| Hesap makinesi | Matematiksel hesaplama |
| Google Trends | Arama trendleri |
| Hisse senetleri | Finansal arama |
| Birim dönüştürme | Ölçü birimi dönüşümü |
| Kitaplar | Kitap araması |
| Google Scholar | Akademik yayın araması |
| Patentler | Patent araması |
| Kalori | Besin ve kalori araması |
| Renk | Renk araması |
| Oyunlar | Oyun araması |

Bu araçlar ilgili Google servislerine veya Google arama sonuçlarına yönlendirme yapar.

Arama alanı boş bırakıldığında bazı hazır aramalar varsayılan olarak Ankara konumunu kullanır.

<a id="chapter-features-7"></a>

### 4. Futbol Merkezi

Futbol Merkezi, futbol karşılaşmaları, ligler ve takımlarla ilgili bilgilere hızlı erişim sağlayan bir kısayol bölümüdür.

#### Desteklenen aramalar

- Puan durumu.
- Fikstür.
- Gelecek karşılaşmalar.
- Canlı maçlar.
- Maç sonuçları.
- Takım istatistikleri.
- Transferler.
- UEFA Şampiyonlar Ligi.
- Süper Lig.
- Premier League.
- La Liga.
- Serie A.
- Bundesliga.
- Uluslararası karşılaşmalar.

Bu bölüm, ilgili futbol bilgilerini Google üzerinden aratır. Bağımsız bir canlı skor veya istatistik veri tabanı değildir.

<a id="chapter-features-8"></a>

### 5. Yapay Zekâ Merkezi

Panel içerisinden farklı yapay zekâ servislerine hızlı erişim sağlanabilir.

Desteklenen servisler:

| Servis | Bağlantı |
|---|---|
| ChatGPT | https://chatgpt.com/ |
| Google Gemini | https://gemini.google.com/ |
| DeepSeek | https://chat.deepseek.com/ |
| Claude | https://claude.ai/ |
| Microsoft Copilot | https://copilot.microsoft.com/ |
| Perplexity | https://www.perplexity.ai/ |

**Önemli:** Bu bölüm, ilgili servislerin internet sitelerine yönlendirme yapan kısayollardan oluşur. Yapay zekâ modelleri doğrudan kullanıcı betiğinin içerisinde çalışmaz.

<a id="chapter-features-9"></a>

### 6. Dil Çevirisi

Çeviri bölümü, metinlerin farklı dillere çevrilmesini sağlar.

#### Özellikler

- Kaynak dil seçimi.
- Hedef dil seçimi.
- Otomatik kaynak dil algılama.
- Diller arasında hızlı geçiş.
- Metin giriş alanı.
- Çeviri işlemi.
- Sonuç görüntüleme.
- Sonucu kopyalama.
- Geniş dil desteği.

#### Çeviri sistemi

Çeviri işlemleri Google Translate servisinin aşağıdaki uç noktası üzerinden gerçekleştirilir:

```text
https://translate.googleapis.com/
```

Çeviri isteği, kullanıcı tarafından girilen metni ve seçilen dil bilgilerini içerir.

Çeviri servisine erişilememesi durumunda işlem başarısız olabilir.

**Gizlilik notu:** Çevir düğmesine basıp açıkça onayladığınız metin Google Translate'e gönderilir. Gizli veya hassas veri girmeyin. Dil paketi isteğinde yalnızca temiz varsayılan arayüz etiketleri kullanılır; geçmiş, arama, metin, sonuç ve sistem değerleri gönderilmez.

<a id="chapter-features-10"></a>

### 7. Döviz Çevirici

Döviz Çevirici, farklı veri kaynaklarından alınan döviz bilgileriyle para birimleri arasında dönüşüm yapılmasını sağlar.

#### Veri kaynakları

- Google araması.
- Serbest piyasa.
- Banka kaynakları.

#### Desteklenen banka kaynakları

- Akbank.
- Albaraka Türk.
- Alternatif Bank.
- Anadolubank.
- DenizBank.
- Destekbank.
- Dünya Katılım.
- Emlak Katılım.
- Enpara.
- Fibabanka.
- Garanti BBVA.
- Halkbank.
- HSBC.
- ING.
- İş Bankası.
- Kuveyt Türk.
- QNB.
- Şekerbank.
- TEB.
- Türkiye Finans.
- VakıfBank.
- Vakıf Katılım.
- Yapı Kredi.
- Ziraat Bankası.
- Ziraat Katılım.

#### Döviz özellikleri

- Veri kaynağı seçimi.
- Serbest piyasa seçeneği.
- Banka bazında veri seçimi.
- Alış fiyatı.
- Satış fiyatı.
- Dinamik para birimi listesi.
- Para birimleri arasında dönüşüm.
- Kaynak bilgisinin gösterilmesi.
- Veri zamanının gösterilmesi.
- Açık kullanıcı işlemiyle kur yenileme.
- Veri alınamadığında hata bildirimi.

#### Veri kaynağı

Piyasadöviz veri servisi:

```text
https://www.piyasadoviz.com/eklenti/veri.json
```

Veri isteği Kuru yenile düğmesi ve onaydan sonra yapılır. Panel açılışı, kaynak seçimi veya dil paketi oluşturma kendiliğinden kur servisine bağlanmaz; tutar ve geçmiş verisi gönderilmez.

#### Veri doğruluğu hakkında

Döviz değerleri seçilen veri kaynağına bağlıdır.

Veri sağlayıcısının güncelleme sıklığı, erişilebilirliği ve banka fiyatlandırmaları nedeniyle gösterilen değerler gerçek işlem anındaki fiyatlarla farklılık gösterebilir.

Bu nedenle gösterilen değerler kesin işlem veya yatırım fiyatı garantisi olarak değerlendirilmemelidir.

<a id="chapter-features-11"></a>

### 8. Uçak Bileti Arama

Uçuş arama bölümü, kullanıcı tarafından seçilen bilgilerle Google Flights bağlantısı oluşturur.

#### Desteklenen alanlar

- Kalkış noktası.
- Varış noktası.
- Gidiş tarihi.
- Dönüş tarihi.
- Tek yön uçuş.
- Gidiş-dönüş uçuş.
- Yolcu sayısı.
- Kabin sınıfı.
- Dil seçimi.
- Para birimi seçimi.

#### Yolcu seçenekleri

1–9 yolcu arasında seçim yapılabilir.

#### Kabin sınıfları

- Economy.
- Premium Economy.
- Business.
- First.

#### Ek özellikler

- Tarih doğrulaması.
- Uçuş bağlantısı oluşturma.
- Oluşturulan bağlantıyı kopyalama.
- Google Flights üzerinde arama yapma.

**Not:** Bu bölüm uçak bileti satın almaz ve rezervasyon gerçekleştirmez. Google Flights arama sayfasını açar.

<a id="chapter-features-12"></a>

### 9. Otel Arama

Otel arama bölümü, Google Travel üzerinden konaklama araması oluşturur.

#### Desteklenen alanlar

- Şehir veya konum.
- Giriş tarihi.
- Çıkış tarihi.
- Misafir sayısı.
- Para birimi.

#### Çalışma mantığı

Kullanıcının belirlediği bilgiler kullanılarak Google Travel arama bağlantısı hazırlanır.

**Not:** Otel rezervasyonu veya ödeme işlemi gerçekleştirilmez.

<a id="chapter-features-13"></a>

### 10. Sistem Bilgileri

Panelin sistem bilgileri bölümü, tarayıcı ve cihaz hakkında bazı genel bilgileri görüntüler.

#### Görüntülenen bilgiler

- Genel IP adresi.
- Tarayıcı bilgisi.
- İşletim sistemi/platform.
- Ekran çözünürlüğü.
- Tarayıcı dili.
- Saat dilimi.

#### IP sorgulama sistemi

Genel IP sorgusu yalnızca IP adresini göster düğmesine basıp servis bağlantısını onayladıktan sonra yapılır; aşağıdaki servisler kullanılabilir:

```text
https://api.ipify.org/?format=json
https://api64.ipify.org/?format=json
https://ipwho.is/
```

Onaylanan sorguda ilk servis yanıt vermezse diğerleri denenebilir; istekte çerezler ve yönlendiren sayfa bilgisi gönderilmez.

**Önemli:** Burada görüntülenen IP adresi internet bağlantısının genel IP adresidir. Yerel ağ IP adresi veya cihazın bütün ağ bağlantılarını gösteren bir analiz değildir.

<a id="chapter-features-14"></a>

### 11. Arama ve İşlem Geçmişi

Panel üzerinden gerçekleştirilen desteklenen işlemler geçmiş bölümünde görüntülenebilir.

#### Geçmiş kayıtları

- Arama işlemleri.
- Keşfet işlemleri.
- Futbol aramaları.
- Döviz işlemleri.
- Çeviri işlemleri.
- İşlem tarihleri.
- İşlem saatleri.

#### Geçmiş yönetimi

- Günlere göre gruplandırma.
- Tek bir kaydı silme.
- Bir güne ait kayıtları silme.
- Tüm geçmişi temizleme.
- Günlük dışa aktarma.
- Tüm geçmişi dışa aktarma.

#### Dışa aktarma biçimleri

- CSV.
- TXT.

CSV dosyalarında tarih, saat, arama veya işlem bilgisi ve ilgili URL gibi alanlar bulunabilir.

#### Geçmiş sınırı

Geçmiş listesinde en fazla 100 kayıt tutulur.

**Depolama notu:** Geçmiş kayıtları `sessionStorage` üzerinde tutulduğu için tarayıcı oturumu ve sekme yaşam döngüsüne bağlıdır. Kalıcı bir bulut geçmişi veya cihazlar arası senkronizasyon sistemi değildir.

<a id="chapter-features-15"></a>

### 12. Google Araçları

Google servislerine hızlı erişim sağlayan kısayollar panel içerisinde bir araya getirilmiştir.

#### İletişim ve hesap

- Gmail.
- Google Mesajlar.
- Google Kişiler.

#### Dosya ve üretkenlik

- Google Drive.
- Google Fotoğraflar.
- Google Dokümanlar.
- Google E-Tablolar.
- Google Slaytlar.
- Google Keep.
- Google Forms.
- Google Takvim.
- Google Tasks.
- Google One.

#### Medya ve keşif

- YouTube.
- YouTube Music.
- Google Lens.
- Google Earth.

#### Güvenlik ve hesap yönetimi

- Google Güvenlik.
- Gizlilik ayarları.
- Hesap etkinliği.
- Şifre yöneticisi.
- Google Takeout.
- Google Pay.
- Google Hesap yönetimi.
- Hesap ekleme.
- Hesap oluşturma.

#### Tarayıcı araçları

- Chrome indirme.
- Chrome çevrimdışı indirme.
- Chrome Web Store.

Bu bölüm, ilgili Google servislerinin sayfalarına yönlendirme yapar.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Desteklenen sayfalar ve gereksinimler

| Gereksinim | Kaynak başlığındaki değer |
|---|---|
| Sayfa eşleşmeleri | `https://www.google.com/*`, `https://www.google.com.tr/*` |
| Hariç tutulan sayfalar | `https://www.google.com/recaptcha/*`, `https://www.google.com.tr/recaptcha/*`, `https://www.google.com/sorry/*`, `https://www.google.com.tr/sorry/*` |
| Başlatma aşaması | `document-idle` |
| İstenen izinler | `GM_getValue`, `GM_setValue`, `GM_xmlhttpRequest` |

Tampermonkey, Violentmonkey veya Greasemonkey kullanıyorsan yöneticinin başlıkta istenen API adlarını desteklediğini kontrol et. Başlıkta eski biçimde GM API’leri bulunuyor. Yalnızca modern GM API’lerini sunan yöneticilerde uyarlama gerekebilir.


---

<a id="guide-installation"></a>

## 📥 4. Kurulum ve güncelleme

1. Betiğin başlığındaki izinleri destekleyen userscript yöneticisini etkinleştir.
2. [JavaScript kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js). Bu bağlantı doğrudan ham dosyayı açar.
3. Yönetici kurulum ekranını gösterirse adı, `4.2.0` sürümünü, sayfa eşleşmelerini ve izinleri inceleyip kurulumu onayla. Tarayıcı düz metin gösterirse yöneticinin URL’den yükleme veya içe aktarma seçeneğinde aynı adresi kullan.
4. Eşleşen sayfayı yenile ve [kullanım senaryosunu](#guide-usage) dene.

GitHub’da önce incelemek için [kaynak dosyasına](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js) git. Oradaki **Raw** düğmesi aynı kurulum dosyasına açılır. Bu aday geliştirme dalına bağlı `@updateURL` veya `@downloadURL` tanımlamaz; kararlı yayın kaynağı bağımsız inceleme sonrasında güncellenir.

<a id="kurulum"></a>
<a id="chapter-installation-1"></a>

### 🚀 Kurulum

#### Gereksinimler

Projenin çalışması için aşağıdakiler gereklidir:

- Desteklenen bir masaüstü veya mobil tarayıcı.
- Tampermonkey tarayıcı eklentisi.
- İnternet bağlantısı.

#### 1. Tampermonkey kurulumu

Öncelikle tarayıcınıza Tampermonkey eklentisini yükleyin.

https://www.tampermonkey.net/

#### 2. Kullanıcı betiğini yükleme

Aşağıdaki bağlantıyı açarak kurulum ekranına ulaşabilirsiniz:

**[efem360 Google ControlPanel – Betiği Yükle](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js)**

Tampermonkey kurulum ekranında **Yükle** seçeneğine tıklayın.

#### 3. Kullanıma başlama

Kurulum tamamlandıktan sonra Google arama sayfasını açın veya yenileyin.

Panel, sayfanın sağ alt bölümünde bulunan kontrol düğmesi üzerinden açılabilir.

<a id="chapter-installation-2"></a>

### 🔄 Güncelleme Sistemi

Proje, sabit bir kullanıcı betiği dosyası üzerinden güncellenmektedir.

Kararlı içe aktarma adresi (inceleme sonrası yayın):

```text
https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js
```

**Önemli:** Her yeni sürümde farklı bir JavaScript dosyası oluşturulmaz. Aynı dosyanın içeriği güncellenir ve betik başlığındaki `@version` değeri değiştirilir.

Örneğin:

```javascript
// @version      4.2.0
```

Bir sonraki sürümde bu değer yeni sürüm numarasıyla değiştirilir.

Bu aday `@updateURL` ve `@downloadURL` tanımlamaz; kararlı yayın sonrasında kurulum kaynağının güncelleme sistemi kullanılır.

Sürüm geçmişi ve yayımlanan sürümler:

https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel


---

<a id="guide-usage"></a>

## 🎛️ 5. Kullanım ve ayarlar

1. Panelde bir arama operatörü dene ve panel dilini değiştir.
2. **Beklenen sonuç.** Sorgu beklenen operatörü kullanır ve panel etiketlerinin dili değişir.

<a id="chapter-usage-1"></a>

### 13. Çok Dilli Arayüz

Panel, Türkçe varsayılan dil olacak şekilde tasarlanmıştır.

#### Dil sistemi özellikleri

- İlk açılışta Türkçe arayüz.
- 130'dan fazla dil için dil paketi desteği.
- Kullanıcının dil seçimini saklama.
- Dil paketlerini gerektiğinde yükleme.
- Yüklenen dil paketlerini önbelleğe alma.
- Dil paketi bulunamadığında Türkçe geri dönüş.

#### Dil paketlerinin çalışma mantığı

Arayüz dil paketleri ihtiyaç duyulduğunda harici kaynaktan alınabilir ve kullanıcı tarafında saklanabilir.

Bu sistem, bütün dil paketlerinin her açılışta yeniden indirilmesini önlemeyi amaçlar.

Arayüz dili ile çeviri bölümündeki kaynak ve hedef diller birbirinden bağımsızdır.

<a id="chapter-usage-2"></a>

### 14. Panel Kontrolleri

| Kısayol | İşlev |
|---|---|
| `Ctrl + Shift + O` | Paneli açma veya kapatma |
| `Esc` | Paneli kapatma |

Panelin sağ alt bölümündeki kontrol düğmesi kullanılarak da panel açılıp kapatılabilir.

Panel başlığındaki küçültme ve kapatma kontrolleri arayüzü yönetmek için kullanılabilir.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Mimari ve kaynak kod başvurusu

<a id="chapter-implementation-1"></a>

### 15. Çalışma Ortamı

Proje, tarayıcı üzerinde çalışan JavaScript tabanlı bir Tampermonkey kullanıcı betiğidir.

#### Kullanılan teknolojiler

- JavaScript.
- HTML.
- CSS.
- Tampermonkey API.
- Google arama bağlantıları.
- Harici HTTP istekleri.
- Tarayıcı depolama API'leri.

#### Çalışma adresleri

Bu aday yalnızca aşağıdaki iki HTTPS alan adında çalışır. Ülke seçimi arama bağlantılarını oluşturmaya devam eder; diğer Google alan adlarında betik otomatik yüklenmez.

```text
https://www.google.com/*
https://www.google.com.tr/*
```

#### Hariç tutulan sayfalar

- Google reCAPTCHA sayfaları.
- Google erişim ve doğrulama uyarısı sayfaları.

#### Çift panel kontrolü

Betik, iframe içerisinde çalışmayı ve aynı sayfada ikinci bir panel oluşturulmasını engelleyen kontroller içerir.

Panelin kök elemanı:

```text
#goai-root
```

Bu kontrol, aynı sayfada birden fazla panel oluşmasını önlemeye yardımcı olur.

<a id="chapter-implementation-2"></a>

### Kaynak Kod Düzeyinde Teknik Başvuru

#### Userscript Meta Verileri

Bu tablo, yöneticinin betiği kurarken okuduğu ana başlığı gösterir.

| Alan | Kaynak değeri |
|---|---|
| Script adı | `efem360 Google Control Panel` |
| Sürüm | `4.2.0` |
| Eşleşen adresler | `https://www.google.com/*`<br>`https://www.google.com.tr/*` |
| Hariç tutulan adresler | `https://www.google.com/recaptcha/*`, `https://www.google.com.tr/recaptcha/*`<br>`https://www.google.com/sorry/*`, `https://www.google.com.tr/sorry/*` |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `GM_getValue`<br>`GM_setValue`<br>`GM_xmlhttpRequest` |
| Harici bağlantı izinleri | `www.piyasadoviz.com`<br>`piyasadoviz.com`<br>`translate.googleapis.com` |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje ana sayfası | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel` |
| Güncelleme adresi | Tanımlanmadı; kararlı içe aktarma kaynağı kullanılır. |
| İndirme adresi | Tanımlanmadı; kararlı içe aktarma kaynağı kullanılır. |

#### Kaynakta Kullanılan Tarayıcı API'leri

- `MutationObserver`
- `fetch`
- `setInterval`
- `setTimeout`
- `GM storage APIs`
- `localStorage / sessionStorage`
- `clipboard API`

Bu liste kaynak dosyada bulunan API kullanımlarını gösterir; her API'nin her sayfa durumunda çalıştığını garanti etmez.

#### DOM Entegrasyon Noktaları

- `#goai-dynamic-slogan`
- `.goai-choice,.goai-history,.goai-day-drawer`
- `.goai-grid`
- `.goai-choice`
- `.goai-title`
- `details.goai-drawer`
- `:scope > summary`
- `.goai-history-more`

Seçiciler web sitesinin mevcut arayüz yapısına bağlıdır. Site DOM'u veya erişilebilirlik niteliklerini değiştirdiğinde ilgili entegrasyon noktaları yeniden kontrol edilmelidir.

#### Depolama ve Veri Akışı

Ayarlar ve dil paketleri userscript ve yerel depolamada; sorgular ve çeviri geçmişi sayfa kökenine ait sessionStorage içindeki `goai_mini_v3` anahtarında tutulur. Bu alanı sitenin kendi betikleri okuyabilir; paneldeki geçmişi silme seçenekleri kullanılabilir.

Meta veride `@connect` izinleri Piyasadöviz ve Google Translate için tanımlanmıştır; oran ve çeviri istekleri kullanıcı onayıyla ve `anonymous:true` ile yapılır.
Meta veride `@require` bağımlılığı tanımlanmamıştır.

#### Manuel Doğrulama ve Bakım

1. Userscript'i eşleşen bir sayfada etkinleştirin ve başlangıç davranışını kontrol edin.
2. Scriptin temel özelliğini gerçek hedef öğe üzerinde doğrulayın.
3. Kaynakta `MutationObserver` varsa dinamik içerik veya SPA gezinmesi sonrasında yeniden çalıştığını kontrol edin.
4. Kaynakta depolama API'si varsa ayarların yeniden yükleme sonrasında korunup korunmadığını kontrol edin.
5. `@connect` veya `@require` tanımlıysa ilgili harici kaynağın erişilebilirliğini ayrıca kontrol edin.
6. Hariç tutulan URL'lerde scriptin çalışmaması gerektiğini doğrulayın.
7. Site arayüzü değiştiğinde yukarıdaki seçicileri ve meta verileri yeniden inceleyin.

Bu bölüm kaynak kodundan çıkarılan teknik başvuru bilgisidir; canlı tarayıcı testi yapıldığı anlamına gelmez.


---

<a id="guide-privacy"></a>

## 🔐 7. İzinler, veri ve gizlilik

| Başlık bildirimi | Değer |
|---|---|
| Harici bağlantı izni, `@connect` | `www.piyasadoviz.com`, `piyasadoviz.com`, `translate.googleapis.com` |
| Yüklenen bağımlılık, `@require` | belirtilmemiş |

Bu satırlar userscript yöneticisinin okuduğu başlığı özetler. Sitenin normal istekleri ve betiğin sayfa bağlamında yaptığı işlemler ayrıca değerlendirilir.

<a id="chapter-privacy-1"></a>

### 16. Tampermonkey İzinleri

Betiğin başlığında aşağıdaki izinler tanımlanmıştır:

| İzin | Açıklama |
|---|---|
| `GM_getValue` | Tampermonkey depolama alanından veri okuma |
| `GM_setValue` | Tampermonkey depolama alanına veri yazma |
| `GM_xmlhttpRequest` | Harici HTTP isteği desteği |

#### Harici bağlantı izinleri

```text
www.piyasadoviz.com
piyasadoviz.com
translate.googleapis.com
```

Bu alan adları, betiğin ihtiyaç duyduğu harici servis erişimleri için tanımlanmıştır.

<a id="chapter-privacy-2"></a>

### 17. Veri Saklama ve Depolama

Proje, farklı veri türleri için tarayıcı ve Tampermonkey depolama mekanizmalarını kullanır.

#### Tampermonkey depolama

Öncelikli olarak aşağıdaki mekanizmalar kullanılır:

```javascript
GM_getValue()
GM_setValue()
```

Bu mekanizma kullanıcı ayarlarının saklanmasını sağlar.

#### localStorage

Tampermonkey depolama mekanizmasının kullanılamadığı durumlar için yerel depolama yedeği bulunur.

#### sessionStorage

Oturum durumu ve geçmiş kayıtları için kullanılır.

Örnek anahtar:

```text
goai_mini_v3
```

#### Dil paketi önbelleği

Dil paketleri aşağıdaki isimlendirme yapısıyla saklanabilir:

```text
goai_ui_pack_<lang>
```

Kullanıcının arayüz dili de saklanır:

```text
goai_ui_language
```

**Önemli:** Farklı depolama mekanizmalarının saklama süreleri ve yaşam döngüleri birbirinden farklıdır. Özellikle `sessionStorage` kalıcı depolama olarak değerlendirilmemelidir.

<a id="chapter-privacy-3"></a>

### 18. Harici Veri Kaynakları

Projenin bazı işlevleri harici servislerle çalışır.

| Servis | Kullanım amacı |
|---|---|
| Google Search | Arama işlemleri |
| Google Translate | Metin çevirisi |
| Piyasadöviz | Döviz verileri |
| IP sorgulama servisleri | Genel IP bilgisi |
| Google Flights | Uçuş araması |
| Google Travel | Otel araması |
| Diğer Google servisleri | Araç ve servis kısayolları |

Harici servislerin erişilebilirliği, kullanım koşulları ve veri güncelleme sıklığı proje tarafından kontrol edilmez.

Servis tarafında yapılan değişiklikler bazı özelliklerin geçici olarak çalışmamasına neden olabilir.

<a id="chapter-privacy-4"></a>

### 19. Kullanıcı Verileri

efem360 Google Kontrol Paneli, tarayıcı içerisinde çalışan bir kullanıcı betiğidir.

Kullanıcı ayarları ve geçmiş kayıtları, belirtilen tarayıcı ve Tampermonkey depolama mekanizmaları üzerinden yönetilir.

Proje açıklamasında bağımsız bir kullanıcı hesabı, merkezi kullanıcı veritabanı veya proje sunucusunda çalışan bir hesap sistemi bulunmamaktadır.

#### Harici servislere gönderilen veriler

Bazı özelliklerin çalışması için kullanıcı tarafından girilen bilgiler ilgili harici servislere gönderilir.

Örnekler:

- Google araması için arama sorguları Google'a gönderilir.
- Açıkça onaylanan çeviri metni Google Translate'e iletilir; dil paketi yalnızca sabit arayüz etiketlerini içerir.
- Kur yenileme onayından sonra Piyasadöviz'den genel veri alınır; tutar/geçmiş gönderilmez.
- Genel IP bilgisi yalnızca ayrı düğme ve onaydan sonra dış IP servisinden alınır.
- Uçuş ve otel aramaları Google servislerine yönlendirilir.

#### Kullanıcının dikkat etmesi gerekenler

- Hassas bilgileri arama sorgularına eklemeyin.
- Gizli metinleri çeviri alanına göndermeyin.
- Harici servislerin gizlilik politikalarını inceleyin.
- Güvenmediğiniz kaynaklardan kullanıcı betiği yüklemeyin.
- Betiği yüklemeden önce kaynak kodunu inceleyin.

#### Güvenlik sınırları

Bu proje bir güvenlik tarayıcısı, antivirüs veya ağ izleme aracı değildir.

IP bilgisi görüntüleme özelliği, kullanıcının bütün ağ trafiğini analiz ettiği anlamına gelmez.


---

<a id="guide-limits"></a>

## ⚠️ 8. Uyumluluk ve sınırlamalar

<a id="chapter-limits-1"></a>

### 20. OSINT ve Açık Kaynak Araştırması

OSINT, açık kaynaklardan elde edilebilen bilgilerin araştırılması ve analiz edilmesi yaklaşımıdır.

efem360 Google Kontrol Paneli, Google arama operatörleri ve filtreleri aracılığıyla açık kaynak araştırmalarını kolaylaştırabilecek araçlar sunar.

#### Kullanım alanları

- Açık kaynak araştırması.
- Akademik araştırma.
- Haber ve medya araştırması.
- Belirli alan adlarında içerik arama.
- Dosya türlerine göre arama.
- Kamuya açık bilgileri inceleme.
- Araştırma sorgularını düzenleme.
- Arama işlemlerini geçmişte takip etme.

#### Sorumlu kullanım

Bu araçların kullanımı sırasında:

- Yürürlükteki mevzuata uyulmalıdır.
- Kişisel verilerin korunmasına dikkat edilmelidir.
- Yetkisiz erişim girişiminde bulunulmamalıdır.
- Özel veya erişime kapalı sistemlere izinsiz girilmemelidir.
- Bulunan bilgiler kötüye kullanılmamalıdır.
- Araştırma sonuçları doğrulanmadan kesin bilgi olarak değerlendirilmemelidir.

**Önemli:** Bu proje, izinsiz erişim, hesap ele geçirme, veri hırsızlığı veya başka herhangi bir hukuka aykırı işlem gerçekleştirmek için tasarlanmamıştır.

<a id="chapter-limits-2"></a>

### 21. Projenin Sınırları

- Google arama sonuçları Google'ın kendi algoritmalarına bağlıdır.
- Bazı arama operatörleri Google tarafından desteklenmeyebilir veya zaman içerisinde değişebilir.
- Arama sonuçları ülkeye, dile, konuma ve zamana göre farklılık gösterebilir.
- Harici servisler geçici olarak erişilemez olabilir.
- Döviz verileri veri sağlayıcısının güncelleme sıklığına bağlıdır.
- Çeviri sonuçları Google Translate tarafından oluşturulur.
- Yapay zekâ bölümü harici servis bağlantılarından oluşur.
- Uçak ve otel bölümleri arama bağlantısı oluşturur; rezervasyon yapmaz.
- Sistem bilgileri bölümü sınırlı tarayıcı ve IP bilgileri sunar.
- Geçmiş kayıtları oturum depolama alanına bağlıdır.
- Dil paketlerinin yüklenmesi internet bağlantısı gerektirebilir.

Proje, harici servislerin kesintisiz veya değişmez şekilde çalışacağını garanti etmez.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Sorun giderme

Özellik görünmüyorsa önce adresin [sayfa eşleşmesine](#guide-requirements) uyduğunu ve betiğin yöneticide etkin olduğunu doğrula. Ardından aynı sayfayı benzer işlevli betikler geçici olarak devre dışıyken yeniden yükle.

<a id="chapter-troubleshooting-1"></a>

### 22. Panel Açılmıyor

Aşağıdaki adımları kontrol edin:

1. Tampermonkey eklentisinin kurulu olduğunu doğrulayın.
2. Kullanıcı betiğinin etkin olduğundan emin olun.
3. Google arama sayfasını yenileyin.
4. Betiğin doğru sürümünün yüklü olduğunu kontrol edin.
5. Tarayıcı konsolunda JavaScript hatası olup olmadığını inceleyin.

<a id="chapter-troubleshooting-2"></a>

### 23. Dil Değişikliği Çalışmıyor

1. İnternet bağlantısını kontrol edin.
2. Dil paketinin yüklenebildiğinden emin olun.
3. Sayfayı yenileyin.
4. Seçili dilin desteklendiğini kontrol edin.

<a id="chapter-troubleshooting-3"></a>

### 24. Çeviri Yapılamıyor

1. Google Translate servisine erişimi kontrol edin.
2. Kaynak ve hedef dili kontrol edin.
3. Metni yeniden deneyin.
4. Tarayıcı konsolunda hata olup olmadığını inceleyin.

<a id="chapter-troubleshooting-4"></a>

### 25. Döviz Verileri Görüntülenmiyor

1. İnternet bağlantısını kontrol edin.
2. Seçili veri kaynağını değiştirin.
3. Veri servisinin erişilebilir olduğunu kontrol edin.
4. Bir süre sonra tekrar deneyin.

<a id="chapter-troubleshooting-5"></a>

### 26. Geçmiş Kayıtları Görünmüyor

Geçmiş kayıtlarının `sessionStorage` üzerinde tutulduğunu unutmayın.

Tarayıcı oturumunun kapanması veya oturum verilerinin temizlenmesi kayıtların kaybolmasına neden olabilir.


---

<a id="guide-verification"></a>

## ✅ 10. Doğrulama senaryoları

| Senaryo | Elle kontrol |
|---|---|
| İlk kullanım | Panelde bir arama operatörü dene ve panel dilini değiştir. Sorgu beklenen operatörü kullanır ve panel etiketlerinin dili değişir. |
| Yenileme ve gezinme | Aynı senaryoyu sayfayı yeniledikten ve site içinde başka bir sayfadan döndükten sonra tekrarla. |
| Betik etkisini ayırt etme | Yöneticiden betiği devre dışı bırak, sayfayı yenile ve aynı senaryoyu tekrar dene. |

Bu tablo manuel kontrol adımlarını gösterir. Firefox 162.0.2 kontrollü yerel sayfasında 4.1.9 ve 4.2.0 karşılaştırıldı: önceki otomatik IP/kur istekleri ve dil paketine giren sentetik özel geçmiş yeniden üretildi; aday açılış/sekme geziniminde sıfır dış istek, onay reddinde sıfır istek, onaylı IP/kur/metin işlemi ve özel verisiz dil paketi doğrulandı. Kullanıcı girdisi ve geçmişi aynen korundu. Ek kontrollü testte sayfa depolamasındaki geçersiz ülke değeri artık Google arama/harita dışında bir sunucuya yönelmedi; güvensiz geçmiş adresleri açılmadı, geçerli Google ve yapay zekâ kısayolları çalıştı. Gerçek dış servisler, Google hesabı veya kullanıcı betiği yöneticisi denenmedi.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Bakım ve sürüm geçmişi

<a id="chapter-maintenance-1"></a>

### v4.2.0 — gizlilik güncellemesi

- IP ve kur istekleri yalnızca açık düğme ve onayla yapılır.
- Dil paketi temiz varsayılan arayüzden hazırlanır; özel kullanıcı girdileri ve geçmiş hariç tutulur.
- Çeviri metni açık onayla gönderilir; gereksiz izinler ve geliştirme dalı güncelleme adresleri kaldırılır.
- Arama/harita bağlantıları doğrulanmış Google ülke listesini kullanır; geçmişten açılan bağlantılar yalnızca desteklenen HTTPS proje adresleriyle sınırlıdır.

### v4.1.9

- Gelişmiş arama paneli.
- Çoklu arama operatörü desteği.
- Gelişmiş mantıksal sorgu oluşturma.
- Site ve URL yolu filtreleri.
- Hariç tutulan kelimeler.
- Dosya türü filtreleri.
- Tarih aralığı filtreleri.
- Ülke ve Google alan adı seçimi.
- Sonuç dili seçimi.
- 130'dan fazla dil için arayüz desteği.
- Dil paketi önbellekleme sistemi.
- Geliştirilmiş çeviri bölümü.
- Google ve banka kaynaklı döviz verileri.
- Serbest piyasa seçeneği.
- Alış ve satış fiyatı desteği.
- Uçak bileti arama bağlantısı.
- Otel arama bağlantısı.
- Sistem bilgileri.
- Arama ve işlem geçmişi.
- CSV ve TXT dışa aktarma.
- Depolama ve kullanıcı arayüzü iyileştirmeleri.

<a id="chapter-maintenance-2"></a>

### v4.1.7

- Gelişmiş Google arama paneli.
- Arama operatörleri.
- Arama filtreleri.
- Ülke ve Google alan adı seçenekleri.
- Keşfet merkezi.
- Futbol merkezi.
- Yapay zekâ servislerine kısayollar.
- Çeviri bölümü.
- Döviz aracı.
- Uçak ve otel arama bağlantıları.
- Geçmiş ve dışa aktarma özellikleri.

<a id="chapter-maintenance-3"></a>

### v4.1.2

- Uçuş arama sistemi.
- Tek yön ve gidiş-dönüş seçenekleri.
- Yolcu sayısı.
- Kabin sınıfı.
- Dil ve para birimi seçenekleri.
- Google Travel bağlantıları.
- Hesap ve geçmiş araçları.

<a id="chapter-maintenance-4"></a>

### v4.1.0

- Kullanıcı arayüzü geliştirmeleri.
- Panel araçları ve işlevlerinde iyileştirmeler.

<a id="chapter-maintenance-5"></a>

### v4.0.0

- Yenilenen panel tasarımı.
- Klavye kısayolları.
- Arama sorgusu oluşturma sistemi.
- Sorgu önizleme alanı.
- Gelişmiş arama filtreleri.
- Keşfet merkezi.
- Futbol merkezi.
- Çeviri ve döviz araçları.
- Sistem bilgileri.
- Geçmiş yönetimi.

<a id="chapter-maintenance-6"></a>

### v3.0.0

- Temel OSINT arama paneli.
- Dinamik arama sorgusu oluşturma.
- Sorgu önizlemesi.
- Oturum tabanlı veri saklama.
- Klavye kısayolları.
- Temel panel mimarisi.

<a id="chapter-maintenance-7"></a>

### 🤝 Katkıda Bulunma

Projeyi geliştirmek, hata bildirmek veya yeni özellik önermek isteyen herkes GitHub deposu üzerinden katkıda bulunabilir.

#### Katkı sağlama

1. Proje deposunu inceleyin.
2. Geliştirme önerinizi veya hata bildiriminizi hazırlayın.
3. GitHub üzerinden Issue oluşturun.
4. Kod katkısı yapmak istiyorsanız Fork ve Pull Request yöntemini kullanın.

#### Geliştirme ilkeleri

- Mevcut özelliklerin çalışmasını koruyun.
- Kullanıcı arayüzünün bütünlüğünü gözetin.
- Gereksiz kod tekrarlarından kaçının.
- Harici servislerin kullanımını açıkça belirtin.
- Yeni özelliklerin mevcut yapıyla uyumlu olmasına dikkat edin.


---

<a id="guide-license"></a>

## 📄 12. Lisans ve proje bağlantıları

[Lisans belgesi](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360.readme.md)

<a id="chapter-license-1"></a>

### 📄 Lisans

**Telif:** Copyright © 2026 Kemal Kalender (efem360). Özgün proje kodu [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) kapsamındadır. Dağıtılan türevler GPL koşullarına tabidir; özel değişikliklerin yayımlanması zorunlu değildir. Üçüncü taraf bileşenleri kendi lisanslarını korur.

Bu proje **GNU Genel Kamu Lisansı v3.0 (GPL-3.0)** kapsamında lisanslanmıştır.

GNU GPL-3.0 lisansı; kaynak kodunun açık tutulması, yapılan değişikliklerin belirtilmesi ve türetilmiş çalışmaların da aynı lisans altında dağıtılması koşuluyla yazılımın özgürce kullanılmasına, incelenmesine, değiştirilmesine ve dağıtılmasına izin verir.

Detaylı bilgi için proje deposundaki `LICENSE` dosyasına göz atabilirsiniz.

<a id="chapter-license-2"></a>

### 🔗 Proje Bağlantıları

| Kaynak | Bağlantı |
|---|---|
| GitHub Deposu | https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel |
| Sürümler | https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel |
| Kullanıcı Betiği | https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js |
| Tampermonkey | https://www.tampermonkey.net/ |

---

<div align="center">

**efem360 Google Control Panel**

Geliştirici: **Kemal Kalender**

Google arama deneyimini tek panelde birleştirin.

</div>
