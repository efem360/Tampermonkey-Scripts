<div align="center">

# 🔎 LinkedIN External Viewer

### Herkese Açık Profil Görüntüleme Yardımcısı • Userscript • Tarayıcıda Çalışır

<p>
  <a href="https://www.linkedin.com/">
    <img src="https://img.shields.io/badge/Platform-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
  <a href="https://www.tampermonkey.net/">
    <img src="https://img.shields.io/badge/Userscript-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white" alt="Tampermonkey">
  </a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript">
    <img src="https://img.shields.io/badge/JavaScript-Native-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  </a>
  <a href="https://www.gnu.org/licenses/gpl-3.0.html">
    <img src="https://img.shields.io/badge/License-GPL--3.0--only-blue?style=for-the-badge&logo=gnu" alt="GPL-3.0">
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Version-6.6.0?style=flat-square" alt="Version 6.6.0">
  <img src="https://img.shields.io/badge/Runtime-Browser-orange?style=flat-square" alt="Tarayıcıda çalışır">
  <img src="https://img.shields.io/badge/External%20Libraries-None-informational?style=flat-square" alt="Harici kütüphane yok">
  <img src="https://img.shields.io/badge/Release-v6.6.0-0A66C2?style=flat-square" alt="Release v6.6.0">
</p>

**LinkedIn’in izin verdiği süre ve koşullarda herkese açık profillerin görüntülenmesine yardımcı olan bir tarayıcı userscript’i.**

[Betiği kur](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js) ·
[Kurulum](#section-9-installation) ·
[Özellikler](#section-3-core-features) ·
[Mimari](#section-5-system-architecture) ·
[Sınırlamalar](#section-25-known-limitations) ·
[Kaynak kod](./LinkedIn-External-Viewer.js)

[English](./efem360.readme.md)

</div>

---

# 📖 İçindekiler

- [1. Proje hakkında](#section-1-about-the-project)
- [2. Proje hedefleri](#section-2-project-objectives)
- [3. Temel özellikler](#section-3-core-features)
- [4. Desteklenen siteler ve URL kalıpları](#section-4-supported-websites-and-url-patterns)
- [5. Sistem mimarisi](#section-5-system-architecture)
- [6. Teknoloji ve yazılım bileşenleri](#section-6-technology-and-software-stack)
- [7. Sistem gereksinimleri](#section-7-system-requirements)
- [8. Proje dizin yapısı](#section-8-project-directory-structure)
- [9. Kurulum](#section-9-installation)
- [10. Betiği çalıştırma ve kullanma](#section-10-running-and-using-the-script)
- [11. Kimlik doğrulama duvarı](#section-11-authentication-wall-handling)
- [12. Gezinme ve History API](#section-12-navigation-and-history-api-handling)
- [13. Google Identity Services öğeleri](#section-13-google-identity-services-handling)
- [14. Ağ istekleri](#section-14-network-request-handling)
- [15. XMLHttpRequest ve Beacon](#section-15-xmlhttprequest-and-beacon-handling)
- [16. Meta Refresh gözlemi](#section-16-meta-refresh-monitoring)
- [17. Katman ve bulanıklık temizliği](#section-17-overlay-and-blur-cleanup)
- [18. Şirket ve okul adını çıkarma](#section-18-company-and-school-name-extraction)
- [19. DOM gözlemi ve çalışma döngüsü](#section-19-dom-observation-and-execution-lifecycle)
- [20. Güvenlik ve gizlilik](#section-20-security-and-privacy)
- [21. Test ve doğrulama](#section-21-testing-and-verification)
- [22. Geliştirme ve katkı](#section-22-development-and-contributions)
- [23. Sürüm geçmişi](#section-23-version-history)
- [24. Yol haritası](#section-24-roadmap)
- [25. Bilinen sınırlamalar](#section-25-known-limitations)
- [26. Lisans ve üçüncü taraf bileşenleri](#section-26-license-and-third-party-components)
- [27. Proje bilgileri](#section-27-project-information)

---

<a id="section-1-about-the-project"></a>

# 🔎 1. Proje hakkında

LinkedIn External Viewer, tarayıcıda erişilebilen herkese açık LinkedIn profillerinin görüntülenmesine yardımcı olan bir JavaScript userscript’idir. Gösterilebilen içerik LinkedIn’in herkese açık profil koşullarına ve erişim süresine bağlıdır.

Betik belirli gezinme yollarını ve ağ isteklerini işler, profil sayfasındaki seçili görsel katmanları düzenler ve bazı şirket veya okul adlarını logolardan çıkarmayı dener. Sayfa sonradan yeni öğeler eklediğinde DOM gözlemcisi ilgili düzenlemeleri yeniden uygular.

## Projenin ana bileşenleri

| Bileşen | Açıklama |
|---|---|
| Çalışma ortamı | Tarayıcı ve uyumlu userscript yöneticisi |
| Dil | JavaScript |
| Gezinme | History API ve Location yöntemleri |
| İstekler | Fetch, XMLHttpRequest ve sendBeacon sarmalayıcıları |
| Dinamik sayfa | MutationObserver ve requestAnimationFrame |
| Arayüz | Seçili DOM öğeleri ve stilleri |
| Profil bilgisi | Görsel adreslerinden şirket ve okul adı çıkarma |
| Dağıtım | GitHub’daki ham JavaScript dosyası |


---

<a id="section-2-project-objectives"></a>

# 🎯 2. Proje hedefleri

Betiğin amacı, herkese açık profil görüntüleme akışında birden fazla tarayıcı işlemini tek dosyada birleştirmektir.

## Tasarım hedefleri

- Herkese açık profil görünümünü ve seçili yönlendirmeleri yönetmek.
- URL’deki mevcut profil hedefini korumaya çalışmak.
- Belirli kimlik hizmeti öğelerini ve seçili arka plan isteklerini işlemek.
- Profil bölümlerinin okunabilirliğini artırmak ve tanınan logolardan ad çıkarmak.
- Dinamik olarak eklenen içeriği işlemek ve kurulumu tek dosyadan yönetmek.

## Tasarım ilkeleri

1. **Tek dosya.** Betiğin tamamı bir JavaScript dosyasında dağıtılır.
2. **Tarayıcıda çalışma.** İşlem eşleşen sayfalarda gerçekleşir.
3. **Belirli hedefler.** İşlevler tanımlı URL’lere ve DOM seçicilerine dayanır.
4. **Dinamik içerik desteği.** Sayfa yeniden yüklenmeden eklenen öğeler gözlemlenir.
5. **Açık sınırlar.** Profil erişimi LinkedIn’in koşullarına bağlıdır. Kaynak bir üçüncü taraf JavaScript çatısı bildirmez.


---

<a id="section-3-core-features"></a>

# ✨ 3. Temel özellikler

## 3.1. Kimlik doğrulama duvarı adreslerini tanıma

Betiğin URL denetimi, yolunda `/authwall` bulunan adresleri ve hedef parametresi taşıyan belirli oturum açma veya kontrol sayfalarını tanır.

## 3.2. Hedef adresi alma

Eşleşen adreste `sessionRedirect` varsa betik URL’de belirtilen profil hedefine dönmeyi dener. Sonuç LinkedIn’in erişim yanıtına bağlıdır.

## 3.3. Gezinmeyi denetleme

History API ve Location yöntemlerinin bir bölümü seçili yönlendirmeler için sarılır. Tarayıcının koruduğu Location özelliklerinde sarmalayıcı kurulamayabilir.

## 3.4. Google Identity Services öğeleri

Sayfaya eklenen belirli script ve iframe öğeleri denetlenir. Betik ayrıca sayfada önceden bulunan eşleşen öğeleri kontrol eder.

## 3.5. Seçili ağ istekleri

Fetch sarmalayıcısı kaynakta tanımlanan istekleri ayrı işler. Diğer istekler tarayıcının asıl Fetch uygulamasına iletilir.

## 3.6. XMLHttpRequest işlemleri

XHR sarmalayıcısı tanınan istekleri işaretler ve bu istekler için yerel tamamlanma bilgisi sağlayabilir.

## 3.7. sendBeacon işlemleri

Betik, tanınan telemetri URL’lerini `navigator.sendBeacon()` üzerinden değerlendirir. Diğer adresler tarayıcının asıl yöntemine iletilir.

## 3.8. Meta Refresh gözlemi

Sonradan eklenen yenileme amaçlı META öğeleri gözlemlenir. Yalnızca ilgili adres desenine uyanlar işlenir.

## 3.9. Görsel katman ve bulanıklık temizliği

Betik seçili profil kapsayıcılarının görünürlüğünü ve stilini düzenler. Etki, LinkedIn’in kullandığı HTML yapısına bağlıdır.

## 3.10. Şirket ve okul adı çıkarma

Profil kartındaki logo adresi tanınıyorsa ilgili ad başlığa eklenebilir. Aynı öğe ikinci kez işlenmez.


---

<a id="section-4-supported-websites-and-url-patterns"></a>

# 🌐 4. Desteklenen siteler ve URL kalıpları

| Protokol | Alan adı | Eşleşme |
|---|---|---|
| HTTPS | `www.linkedin.com` | `https://www.linkedin.com/*` |
| HTTPS | `linkedin.com` | `https://linkedin.com/*` |
| HTTP | `www.linkedin.com` | `http://www.linkedin.com/*` |
| HTTP | `linkedin.com` | `http://linkedin.com/*` |

## İlgili URL kalıpları

| Kalıp | Görevi |
|---|---|
| `/authwall` | Kimlik doğrulama duvarı yolunu tanır |
| `/login` | Oturum açma yolunu tanır |
| `/uas/login` | Alternatif oturum açma yolunu tanır |
| `/checkpoint` | Kontrol noktası yolunu tanır |
| `sessionRedirect` | URL’ye yazılmış hedef adresi okur |

Adres eşleşmesi betiğin hangi sayfalarda çalışabileceğini belirler. Bir profilin erişilebilir olması ayrıca LinkedIn’in koşullarına bağlıdır.


---

<a id="section-5-system-architecture"></a>

# 🏗️ 5. Sistem mimarisi

Betik LinkedIn sayfasında gezinme, ağ ve DOM işlemlerini bir araya getirir.

```mermaid
flowchart TD
    A["LinkedIn sayfası"] --> B["Userscript"]
    B --> C["URL ve authwall tespiti"]
    B --> D["Gezinme sarmalayıcıları"]
    B --> E["Ağ sarmalayıcıları"]
    B --> F["DOM temizliği"]
    B --> G["Dinamik DOM gözlemcisi"]
    C --> H["sessionRedirect hedefi"]
    D --> H
    E --> I["Seçili istek işleme"]
    F --> J["Katman ve bulanıklık temizliği"]
    G --> F
    G --> K["Şirket veya okul adını çıkarma"]
    H --> L["Tarayıcı gezinmesi"]
    I --> M["Yerel veya özgün yanıt"]
    J --> N["Güncellenen sayfa görünümü"]
    K --> N
```

## 5.1. Meta veri ve çalıştırma katmanı

Yönetici, eşleşen URL’lerde betiği `document-idle` aşamasında çalıştırır. Başlık `@grant none` bildirir.

## 5.2. Kimlik doğrulama ve gezinme katmanı

URL denetimi ilgili sayfa yollarını tanır ve varsa belirtilen hedefi okur. Gezinme işlemleri tarayıcı API’leri üzerinden gerçekleşir.

## 5.3. Ağ işleme katmanı

Fetch, XHR ve Beacon sarmalayıcıları kaynakta listelenen adresleri değerlendirir. Eşleşmeye göre özgün çağrı kullanılır veya tarayıcı içinde yanıt oluşturulur.

## 5.4. DOM görünüm katmanı

Seçiciler üzerinden profil katmanları, yazı stilleri ve kurum adı etiketleri düzenlenir.

## 5.5. Gözlem katmanı

DOM değişiklikleri tekrar işleme alınır. `requestAnimationFrame` aynı anda birden fazla temizlik çağrısının sıraya girmesini önlemeye yardımcı olur.


---

<a id="section-6-technology-and-software-stack"></a>

# 💻 6. Teknoloji ve yazılım bileşenleri

| Teknoloji | Görevi |
|---|---|
| JavaScript | Betiğin ana dili |
| Userscript yöneticisi | Kurulum, sayfa eşleşmesi ve güncelleme |
| Tarayıcı DOM API’si | Sayfa öğelerini okuma ve düzenleme |
| History API | Seçili tek sayfa gezinmesini işleme |
| Location API | Belirli hedef adreslerle çalışma |
| Fetch API | Seçili Fetch isteklerini işleme |
| XMLHttpRequest | Seçili XHR isteklerini işleme |
| Navigator.sendBeacon | Seçili Beacon isteklerini işleme |
| MutationObserver | DOM değişikliklerini izleme |
| requestAnimationFrame | DOM temizliğini zamanlama |
| URL API | Adresleri ayrıştırma ve inceleme |
| GitHub | Kaynak kod barındırma ve dağıtım |

## 6.1. JavaScript

Betik, tarayıcı API’lerini doğrudan çağıran tek bir JavaScript dosyasından oluşur.

## 6.2. Userscript yöneticisi

Tampermonkey bir kurulum seçeneğidir. Violentmonkey veya Greasemonkey ile sayfa eşleşmesinin, çalışma aşamasının ve sayfa bağlamındaki tarayıcı API’lerinin çalıştığını ayrıca doğrula.

## 6.3. Tarayıcı API’leri

DOM, History, Location, Fetch, XMLHttpRequest, Beacon ve gözlem API’lerinin tarayıcıdaki davranışı betiğin etkisini belirler.

## 6.4. Harici çalışma zamanı bağımlılığı

Başlıkta `@require` tanımlı değildir. Betik çalışırken ayrı bir JavaScript kütüphanesi yükleme talebi bildirmez.


---

<a id="section-7-system-requirements"></a>

# 🖥️ 7. Sistem gereksinimleri

## Asgari yazılım gereksinimleri

| Bileşen | Gereksinim |
|---|---|
| İşletim sistemi | Windows, macOS, Linux veya uyumlu bir tarayıcı platformu |
| Tarayıcı | Güncel, JavaScript etkin bir tarayıcı |
| Userscript yöneticisi | Meta veri ve çalışma bağlamını destekleyen bir yönetici |
| Site | LinkedIn |
| İnternet bağlantısı | LinkedIn sayfalarını açmak için gerekli |
| JavaScript | Tarayıcıda etkin |

## Önerilen ortam

Güncel bir tarayıcı ve güncel bir userscript yöneticisi kullan. İlk doğrulamada benzer işlevli eklentileri kapalı tutarak sayfa davranışını karşılaştır.

## Donanım gereksinimleri

Betiğin ayrı bir donanım gereksinimi belgelenmemiştir. Sayfa yükü, LinkedIn içeriğine ve tarayıcı kaynaklarına bağlıdır.


---

<a id="section-8-project-directory-structure"></a>

# 📁 8. Proje dizin yapısı

```text
LinkedIn/LinkedIn-External-Viewer/
├── LinkedIn-External-Viewer.js
├── efem360.readme.md
├── efem360.readme.tr.md
└── LICENSE
```

## 8.1. `LinkedIn-External-Viewer.js`

Kurulum başlığını, URL eşleşmelerini, gezinme ve ağ sarmalayıcılarını, görsel düzenlemeleri, kurum adı çıkarımını ve gözlemcileri içerir.

## 8.2. Kılavuzlar

[İngilizce kılavuz](./efem360.readme.md) ve [Türkçe kılavuz](./efem360.readme.tr.md) kurulum, mimari, doğrulama ve sürüm bilgilerini kapsar.

## 8.3. `LICENSE`

Projedeki lisans koşulları [LICENSE](./LICENSE) dosyasında bulunur.


---

<a id="section-9-installation"></a>

# ⚙️ 9. Kurulum

## 9.1. Desteklenen tarayıcıyı hazırla

Tarayıcının güncel olduğundan ve JavaScript’in etkin olduğundan emin ol.

## 9.2. Userscript yöneticisini kur

Tarayıcının resmî eklenti mağazasından uyumlu bir userscript yöneticisi kur ve etkinleştir.

## 9.3. Ham JavaScript dosyasını aç

[Kurulum dosyasını aç](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js). GitHub’da [kaynak dosyasını](./LinkedIn-External-Viewer.js) açarsan **Raw** düğmesi aynı adrese götürür.

## 9.4. Betiği yükle

1. Kurulum ekranında `6.6.0` sürümünü, LinkedIn adres eşleşmelerini ve `@grant none` değerini kontrol et.
2. Yöneticide kurulumu onayla. Tarayıcı düz metin açarsa yöneticinin URL’den kurma veya içe aktarma seçeneğinde aynı ham adresi kullan.

## 9.5. Kurulumu doğrula

Yöneticide **LinkedIN Dışarıdan Görüntüleme** kaydının etkin olduğunu kontrol et. Tarayıcıda zaten erişilebilen bir herkese açık profili aç ve [doğrulama bölümündeki](#section-21-testing-and-verification) adımları uygula.

```text
6.6.0
```

## 9.6. Mevcut kurulumu güncelle

Yöneticinin güncelleme denetimini kullan veya yeni sürümün ham dosyasını aç. Yöneticinde aynı betiğin birden fazla etkin kopyası varsa eski kopyayı devre dışı bırak.


---

<a id="section-10-running-and-using-the-script"></a>

# ▶️ 10. Betiği çalıştırma ve kullanma

## Temel kullanım

1. Yöneticide betiği etkinleştir.
2. Eşleşen bir LinkedIn sayfası aç.
3. Zaten erişilebilen herkese açık profilde, desteklenen profil bölümlerini ve tanınan şirket veya okul etiketlerini kontrol et.

## Ek uygulama gereksinimi

Betiğin ayrı bir uygulama penceresi veya ayar paneli yoktur. Sayfa eşleştiğinde tarayıcı içinde çalışır.

## Erişilebilirlik

Görüntülenebilen içerik, bölge ve oturum durumu dahil LinkedIn’in geçerli erişim koşullarına bağlıdır.


---

<a id="section-11-authentication-wall-handling"></a>

# 🧭 11. Kimlik doğrulama duvarı

## 11.1. Kimlik doğrulama duvarını tanıma

Kaynak, ayrıştırılmış URL’nin yolunda `/authwall` kalıbını arar.

```javascript
const AUTHWALL = /\/authwall/i;
```

## 11.2. Oturum açma ve kontrol noktalarını tanıma

`/login`, `/uas/login` ve `/checkpoint` yolları, ilgili hedef parametresinin bulunduğu durumlarda değerlendirilir.

```javascript
const LOGIN = /\/login|\/uas\/login|\/checkpoint/i;
```

## 11.3. Hedefi çıkarma

`getTarget()`, tarayıcının URL API’siyle adresi ayrıştırır ve kullanılabilir bir `sessionRedirect` değeri varsa hedefi döndürür.

## 11.4. Yönlendirme işlemi

Başlatma sırasında `redirectIfAuthwall()` geçerli adresi kontrol eder. Hedef bulunursa mevcut geçmiş kaydını bu hedefle değiştirmeyi dener. Geçerli bir hedef yoksa bu yol uygulanmaz.

```mermaid
flowchart TD
    A["Gelen adres"] --> B["URL’yi ayrıştır"]
    B --> C{"Yol authwall içeriyor mu?"}
    C -->|Hayır| D["İşlem yok"]
    C -->|Evet| E["sessionRedirect değerini oku"]
    E --> F{"Kullanılabilir hedef var mı?"}
    F -->|Hayır| G["Hedef yok"]
    F -->|Evet| H["Hedefe gezinmeyi dene"]
```


---

<a id="section-12-navigation-and-history-api-handling"></a>

# 🧭 12. Gezinme ve History API

## 12.1. `history.pushState()`

Yeni geçmiş kaydı eklenmeden önce seçili hedef türleri değerlendirilir.

## 12.2. `history.replaceState()`

Mevcut geçmiş kaydını değiştiren çağrıda da ilgili URL denetimi uygulanır.

## 12.3. `location.href`

Betik, tarayıcı nesne tanımlayıcısının izin verdiği yerde adres atamasını denetlemeyi dener.

## 12.4. `location.assign()` ve `location.replace()`

Bu yöntemlerin sarmalanabilmesi tarayıcıya ve çalıştırma bağlamına bağlıdır. Eşleşmeyen gezinmeler özgün yönteme bırakılır.

## Gezinme davranışı

| API | İşlem |
|---|---|
| `history.pushState()` | Tanınan hedefi değerlendirir |
| `history.replaceState()` | Tanınan hedefi değerlendirir |
| `location.href` | Adres atamasını denetlemeyi dener |
| `location.assign()` | İlgili gezinmeyi denetlemeyi dener |
| `location.replace()` | İlgili gezinmeyi denetlemeyi dener |


---

<a id="section-13-google-identity-services-handling"></a>

# 🛡️ 13. Google Identity Services öğeleri

## 13.1. DOM ekleme işlemleri

Betiğin `appendChild()` ve `insertBefore()` sarmalayıcıları yeni script ve iframe öğelerini tanımlı desenlere karşı kontrol eder.

## 13.2. Script adresleri

Kaynakta `accounts.google.com/gsi`, `gstatic.com/gsi` ve `apis.google.com/js` gibi seçili kalıplar bulunur.

```text
accounts.google.com/gsi
gstatic.com/gsi
apis.google.com/js
```

## 13.3. Iframe adresleri

Iframe öğeleri de kaynakta belirtilen seçili adresler üzerinden değerlendirilir. Kontrol ilgili DOM ekleme yollarıyla sınırlıdır.

```text
accounts.google.com/gsi
play.google.com
```

## 13.4. Mevcut öğelerin temizliği

Sayfada zaten bulunan eşleşen öğeler başlangıçta ve aralıklı olarak taranır.

## Uygulama ayrıntısı

Bu işlem sayfanın DOM’una bağlıdır. Betiğin anahtar kelime eşleşmeleri, tarayıcının tüm ağ trafiğine uygulanmaz.


---

<a id="section-14-network-request-handling"></a>

# 🌐 14. Ağ istekleri

## 14.1. Seçili URL kalıpları

| URL parçası | İşlem |
|---|---|
| `/public-profile/api/ingraphs/counter` | Yerel JSON yanıtı |
| `/li/track` | Yerel JSON yanıtı |
| `/apfc/collect` | Yerel JSON yanıtı |
| `/li/tscp` | Yerel JSON yanıtı |
| `/realtime/collect` | Yerel JSON yanıtı |
| `play.google.com/log` | Yerel JSON yanıtı |

## 14.2. Yerel yanıt

Eşleşen Fetch işlemi boş bir JSON nesnesi, `200` durum kodu ve `application/json` içerik türüyle yerel bir Response alabilir. Bu değerler tarayıcıda oluşturulur.

```javascript
new Response('{}', {
    status: 200,
    headers: {
        'Content-Type': 'application/json'
    }
});
```

## 14.3. Diğer Fetch istekleri

Eşleşmeyen istekler özgün Fetch’e iletilir. Sarmalayıcı, dönen yanıt bir yönlendirme içeriyorsa nihai adresi ilgili URL denetiminden geçirir.

## 14.4. Kapsam

Davranış, kaynakta belirtilen kalıplar ve tanınan yönlendirme koşullarıyla sınırlıdır. Diğer istekler normal ağ akışını izler.


---

<a id="section-15-xmlhttprequest-and-beacon-handling"></a>

# 📡 15. XMLHttpRequest ve Beacon

## 15.1. XMLHttpRequest

Sarmalayıcı özgün XHR kurucusundan bir örnek oluşturur. `open()` çağrısında profil sayacı, takip ve toplama adreslerine ait tanınan eşleşmeler işaretlenir.

## 15.2. Yerel XHR tamamlanması

İşaretli çağrıda `load` ve `loadend` olayları oluşturulabilir. Diğer çağrılar özgün XHR yöntemini kullanır.

| Özellik | Değer |
|---|---|
| `readyState` | `4` |
| `status` | `200` |
| `responseText` | `{}` |

## 15.3. XHR kimlik doğrulama duvarı kontrolü

`readystatechange` dinleyicisi tamamlanan isteğin yanıt adresini kontrol eder. İlgili adreste kullanılabilir hedef varsa geçmiş kaydı bu hedefle güncellenmeye çalışılır.

## 15.4. sendBeacon

Beacon sarmalayıcısı belirli sayaç ve telemetri adreslerini tanır. Eşleşen çağrıda özgün yöntemi çağırmadan `true` döndürebilir.


---

<a id="section-16-meta-refresh-monitoring"></a>

# 🔄 16. Meta Refresh gözlemi

`metaObserver`, belge öğesinin alt ağacında sonradan eklenen öğeleri izler. Yeni bir META öğesi `http-equiv="refresh"` kullanıyor ve `content` değeri tanımlı adres kalıbına uyuyorsa öğe kaldırılır. Bu denetim yeni META öğeleriyle sınırlıdır.


---

<a id="section-17-overlay-and-blur-cleanup"></a>

# 🧹 17. Katman ve bulanıklık temizliği

## 17.1. Katman kapsayıcısı

`.blurred-overlay` kapsayıcısının seçili yerleşim özellikleri düzenlenir.

```css
.blurred-overlay
```

## 17.2. Bulanık içerik

`.blurred-content` üzerindeki seçili bulanıklık ve gizlilik stilleri düzenlenir.

```css
.blurred-content
```

## 17.3. Bulanık liste

`.blurred-list` için de seçim kapsamındaki görsel stiller değiştirilir.

```css
.blurred-list
```

## 17.4. Paragraf bulanıklığı

`p.blur` seçicisindeki paragraf bulanıklığı kaldırılır.

```css
p.blur
```

## 17.5. Oturum açma penceresi ve çağrı öğeleri

Tanınan oturum açma penceresi, çağrı düğmeleri ve ilgili başlıklar gizlenir.

```css
.sign-in-modal
.blurred-overlay__sign-in-cta
.blurred_overlay__title
.blurred_overlay__sub_title
```

## 17.6. Katman kapsayıcıları

Seçili yükseltilmiş veya çizgili iç kapsayıcılar işlenir.

```css
.blurred-overlay > .container-raised
.blurred-overlay > .container-lined
```

## 17.7. Google kimlik doğrulama kontrolleri

Tanınan Google kimlik düğmesi hedeflenen öğeler arasındadır.

```css
.google-auth-button
iframe[src*="accounts.google.com/gsi"]
```

## 17.8. Katman içindeki ayırıcı

Ayırıcı yalnızca ilgili katman içinde bulunduğunda gizlenir.

## Seçici başvurusu

| Seçici | İşlem |
|---|---|
| `.blurred-overlay` | Yerleşimi düzenler |
| `.blurred-content` | Seçili bulanıklık ve gizleme stillerini kaldırır |
| `.blurred-list` | Seçili bulanıklık ve gizleme stillerini kaldırır |
| `p.blur` | Paragraf bulanıklığını kaldırır |
| `.sign-in-modal` | Öğeyi gizler |
| `.blurred-overlay__sign-in-cta` | Öğeyi gizler |
| `.blurred_overlay__title` | Öğeyi gizler |
| `.blurred_overlay__sub_title` | Öğeyi gizler |
| `.blurred-overlay > .container-raised` | Öğeyi gizler |
| `.blurred-overlay > .container-lined` | Öğeyi gizler |
| `.google-auth-button` | Öğeyi gizler |
| `.left-right-divider` | İlgili katmanın içindeyse gizler |


---

<a id="section-18-company-and-school-name-extraction"></a>

# 🔤 18. Şirket ve okul adını çıkarma

## 18.1. Kaynak seçici

Betik profil kartındaki `.profile-section-card__image` öğelerini arar.

```css
.profile-section-card__image
```

## 18.2. Arka plan görselini ayrıştırma

Öğenin satır içi `backgroundImage` değeri okunur. Logo adresinden ayrıştırılan tanımlayıcı arama anahtarı olarak kullanılır.

```javascript
/\/([a-z0-9_\-]+)_logo/i
```

## 18.3. Bilinen logo eşleştirmeleri

| Tanımlayıcı | Görünen ad |
|---|---|
| `pamukkale_niversitesi` | Pamukkale Üniversitesi |
| `atauni1957` | Atatürk Üniversitesi |
| `arkas_holding` | Arkas Holding |
| `cms_group` | CMS Group |

## 18.4. Bilinmeyen adları biçimlendirme

Eşleştirme tablosunda bulunmayan bir tanımlayıcının alt çizgileri boşluğa dönüştürülür ve sözcük başlangıçları büyük harfle yazılır.

## 18.5. Adı kartta gösterme

En yakın `.profile-section-card` içindeki `h3` başlığı incelenir. Başlık `*` içeriyorsa ve `.extracted-name` henüz yoksa ad eklenir.

## 18.6. Tekrarlı işlemeyi önleme

`el.dataset.nameExtracted = '1'` işareti aynı görsel öğesinin yeniden işlenmesini önler.

```javascript
el.dataset.nameExtracted = '1';
```

## Sınırlamalar

Sonuç, mevcut görsel URL düzenine, satır içi stil bilgisine ve profil kartı HTML’ine bağlıdır. Bilinmeyen bir logo hatalı veya eksik bir ad üretebilir.


---

<a id="section-19-dom-observation-and-execution-lifecycle"></a>

# 🔁 19. DOM gözlemi ve çalışma döngüsü

## 19.1. Ana temizleme yordamı

`runAll()`, sırasıyla `cleanOverlay()`, `fixFonts()` ve `extractCompanyNames()` işlemlerini çağırır.

## 19.2. Yazı görünümü

`fixFonts()`, ilgili profil kapsayıcılarının alt öğelerinde bulanıklık filtresini, metin gölgesini, harf aralığını, saydam metin rengini ve opaklığı kontrol eder.

```css
.blurred-content *
.blurred-list *
```

## 19.3. MutationObserver

Gözlemci, `document.body` alt ağacında çocuk öğe değişikliklerini izler. `scheduled` işareti tek bir bekleyen animasyon karesinin işlenmesini sağlar.

## 19.4. Başlangıç ve yükleme olayları

Belge hâlâ yükleniyorsa DOMContentLoaded beklenir. Belge hazırsa işlem hemen denenir. Pencerenin load olayı da bir çalışma noktasıdır.

## 19.5. Aralıklı adres kontrolü

Geçerli adres 500 ms aralıklarla denetlenir. Tanınan adres ve kullanılabilir hedef varsa ilgili gezinme işlemi denenir.

```mermaid
flowchart TD
    A["Userscript başlar"] --> B["İlk sayfa denetimi"]
    B --> C["runAll()"]
    C --> D["Katman temizliği"]
    C --> E["Yazı düzeni"]
    C --> F["Ad çıkarma"]
    G["DOM değişikliği"] --> H["MutationObserver"]
    H --> I["requestAnimationFrame"]
    I --> C
    J["500 ms aralık"] --> K["Adres denetimi"]
    K -->|Eşleşme ve hedef| L["History replaceState"]
    K -->|Eşleşme yok| J
```

## 19.6. Aralıklı Google öğesi temizliği

Seçili Google Identity Services öğelerinin tekrar eklenmesi olasılığına karşı ilgili yordam iki saniyede bir çalışır.


---

<a id="section-20-security-and-privacy"></a>

# 🔐 20. Güvenlik ve gizlilik

## Veri işleme

Betik, eşleşen sayfanın adresini, profil DOM’unu ve seçili görsel URL’lerini okur. Tanımlı istekleri tarayıcı içinde işler. Ayrı bir kullanıcı hesabı, parola toplama formu veya kalıcı userscript ayarı belgelenmemiştir.

## Tarayıcı düzeyinde çalışma

Sayfa düzenlemeleri tarayıcıda yapılır. LinkedIn’in sunucuda sağladığı içerik ve uyguladığı erişim kuralları ayrı bir katmandır.

## Yerel yanıtların sınırı

Betiğin oluşturduğu yerel yanıtlar, kaynak sunucunun bir isteği kabul ettiğini veya profil içeriğine erişim sağladığını göstermez.

## İzinler

Başlıkta `@grant none` tanımlıdır. `@connect` veya `@require` bildirilmez. Normal sayfa istekleri tarayıcının ve LinkedIn’in kendi çalışma akışına bağlıdır.

```javascript
// @grant        none
```

---

<a id="section-21-testing-and-verification"></a>

# 🧪 21. Test ve doğrulama

## 21.1. Başlık doğrulaması

Adı, `6.6.0` sürümünü, Kemal Kalender yazar bilgisini, GPL-3.0-only lisansını, `document-idle` başlangıcını ve `@grant none` değerini ham dosyanın başlığından doğrula.

```text
@name         LinkedIN Dışarıdan Görüntüleme
@version      6.6.0
@author       Kemal Kalender
@license      GPL-3.0-only
@run-at       document-idle
@grant        none
```

## 21.2. Adres eşleşmesi

Yöneticinin [4. bölümdeki](#section-4-supported-websites-and-url-patterns) URL’lerde betiği etkin gösterdiğini kontrol et.

## 21.3. Konsol doğrulaması

Kaynakta `[GSI Killer] Aktif` ve Location sarmalayıcılarına ilişkin tanı mesajları bulunur. İlgili kod yolu çalışmadığında bu mesajlar görünmeyebilir.

```text
[GSI Killer] Aktif
[Blocker] location.href hook kuruldu
[Blocker] location.assign/replace hook kuruldu
```

## 21.4. DOM temizliğini doğrulama

Zaten erişilebilen bir profilde, tanınan görsel öğelerin nasıl işlendiğini betik açıkken ve kapalıyken karşılaştır.

## 21.5. Dinamik içeriği doğrulama

Sayfa yeni bir profil bölümü eklediğinde gözlemcinin düzenleme yordamını tetikleyip tetiklemediğini kontrol et.

## 21.6. Regresyon kontrolleri

Profil gezinmesini, şirket ve okul kartlarını, dinamik sayfa bölümlerini, konsol hatalarını ve ilgisiz sayfa öğelerinin görünümünü karşılaştır.

## Test kapsamı

Bu adımlar tarayıcıdaki betik davranışını ele alır. Bu belge düzenlemesinde kurulum dosyası doğrulandı. Canlı LinkedIn işlev testi yapılmadı.


---

<a id="section-22-development-and-contributions"></a>

# 🧑‍💻 22. Geliştirme ve katkı

## Geliştirme akışı

İlgili kaynak işlevini veya seçiciyi belirle. Değişikliği dar kapsamlı tut, eşleşen bir sayfada dene ve konsol mesajlarını incele. Davranış veya sınırlama değişirse iki kılavuzu da güncelle. Bir sürüm yayımlarken sürüm bilgisini kaynağa ve belgelere işle.

## Katkı kuralları

Sorun bildirirken tarayıcı, userscript yöneticisi ve betik sürümünü, sayfa türünü, gözlenen ve beklenen sonucu belirt. Konsol çıktısını paylaşmadan önce hesap bilgilerini, oturum değerlerini ve kişisel profil verilerini çıkar.

## Uyumluluk önceliği

LinkedIn’in HTML yapısı ve erişim davranışı değişebilir. Belgelenmemiş seçicilerin kalıcı olduğunu varsaymadan değişiklikleri mevcut sayfada doğrula.


---

<a id="section-23-version-history"></a>

# 🧾 23. Sürüm geçmişi

| Sürüm | Değişiklikler |
|---|---|
| 6.6.0 | Kimlik doğrulama duvarı ve gezinme denetimleri, seçili Google Identity Services işlemleri, Fetch/XHR/Beacon sarmalayıcıları, Meta Refresh gözlemi, görsel temizlik, şirket ve okul adı çıkarımı, DOM gözlemi ve aralıklı denetimler. |

Bu kılavuz mevcut kaynak sürümünü açıklar. Önceki sürümlerin ayrıntıları ilgili kaynak geçmişiyle doğrulanmalıdır.


---

<a id="section-24-roadmap"></a>

# 🛣️ 24. Yol haritası

Olası geliştirmeler arasında LinkedIn adres değişikliklerine uyum, tarayıcıya göre Location kontrollerinin doğrulanması, dinamik profil öğelerinin daha kesin işlenmesi ve logo eşleştirmelerinin genişletilmesi yer alır. Seçici değişiklikleri için tanı çıktıları, düzenli regresyon kontrolleri ve sürüm belgeleri de bakım kapsamındadır. Bunlar gelecek çalışma başlıklarıdır.


---

<a id="section-25-known-limitations"></a>

# ⚠️ 25. Bilinen sınırlamalar

## 25.1. LinkedIn erişim kısıtları

Hangi profillerin görüntülenebileceğine LinkedIn karar verir.

## 25.2. Geçici erişilebilirlik

Herkese açık görünüm, oturum durumuna, bölgeye ve sitenin zaman içindeki erişim koşullarına göre değişebilir.

## 25.3. Site değişiklikleri

Adres yolları, profil HTML’i, logo URL biçimi veya arka plan istekleri değişirse ilgili işlevler etkilenebilir.

## 25.4. Tarayıcı API kısıtları

Bazı tarayıcılar Location özelliklerinin değiştirilmesini engelleyebilir.

## 25.5. DOM seçicilerine bağımlılık

Mevcut sınıf ve kapsayıcı adları değişirse temizleme veya ad çıkarma uygulanmayabilir.

## 25.6. Profil verilerinin bulunabilirliği

Ad çıkarma, sayfada zaten bulunan görsel ve HTML bilgileriyle sınırlıdır.

## 25.7. Yerel ağ yanıtları

Betiğin oluşturduğu yanıt, özgün sunucu yanıtını temsil etmez. Sayfa bir isteğin özgün yanıtına bağımlıysa davranış değişebilir.

## 25.8. Yönetici ve tarayıcı uyumluluğu

Çalıştırma bağlamı ve tarayıcı API kısıtları yöneticiler arasında farklılık gösterebilir. Kurulumun açılması, bütün işlevlerin çalıştığını göstermez.


---

<a id="section-26-license-and-third-party-components"></a>

# 📄 26. Lisans ve üçüncü taraf bileşenleri

Özgün proje kodu Kemal Kalender’e (efem360) aittir ve GPL-3.0-only koşullarıyla sunulur. Değiştirilmiş bir sürümü dağıtırken lisansın kaynak kod ve lisans bildirimleriyle ilgili koşullarını incele.

## Lisans dosyası

Tam lisans metni [LICENSE](./LICENSE) dosyasında yer alır.

## Üçüncü taraf servisler ve platformlar

| Ad | Rol |
|---|---|
| LinkedIn | Betiğin çalıştığı site |
| Userscript yöneticisi | Kurulum ve çalıştırma |
| GitHub | Kaynak kod ve dağıtım |
| Google Identity Services | Betiğin işlediği seçili sayfa kaynakları |

Proje bağımsızdır. Adı geçen hizmetler kendi kullanım koşullarını ve lisanslarını uygular.


---

<a id="section-27-project-information"></a>

# ℹ️ 27. Proje bilgileri

<div align="center">

## ✦ efem360

**Geliştiren Kemal Kalender**

[GitHub profili](https://github.com/efem360) · [Proje deposu](https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/LinkedIn-External-Viewer) · [Ham JavaScript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js)

</div>

## Proje ayrıntıları

| Özellik | Değer |
|---|---|
| Proje adı | LinkedIn External Viewer |
| Betik adı | LinkedIN Dışarıdan Görüntüleme |
| Güncel sürüm | 6.6.0 |
| Yazar | Kemal Kalender |
| Ad alanı | `https://github.com/efem360` |
| Dil | JavaScript |
| Çalışma ortamı | Tarayıcı ve uyumlu userscript yöneticisi |
| Lisans | GPL-3.0-only |
| Dağıtım | GitHub |

## Userscript meta verileri

```javascript
// ==UserScript==
// @name         LinkedIN Dışarıdan Görüntüleme
// @namespace    https://github.com/efem360
// @version      6.6.0
// @author       Kemal Kalender
// @license      GPL-3.0-only
// @run-at       document-idle
// @grant        none
// ==/UserScript==
```

## Proje bağlantıları

- [Kurulum ve güncelleme dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js)
- [GitHub’daki kaynak dosyası](./LinkedIn-External-Viewer.js)
- [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [English](./efem360.readme.md)

---

<div align="center">

**LinkedIn External Viewer · Sürüm 6.6.0**

**Kemal Kalender** tarafından geliştirildi.

</div>

## Kaynak kod düzeyinde teknik başvuru

### Userscript meta verileri

Bu tablo, yöneticinin kurulum sırasında okuduğu ana başlığı gösterir.

| Alan | Kaynaktaki değer |
|---|---|
| Betik adı | `LinkedIN Dışarıdan Görüntüleme` |
| Sürüm | `6.6.0` |
| Eşleşen adresler | `https://www.linkedin.com/*`<br>`https://linkedin.com/*`<br>`http://www.linkedin.com/*`<br>`http://linkedin.com/*` |
| Hariç tutulan adresler | Belirtilmemiş |
| Çalıştırma aşaması | `document-idle` |
| İzinler | `none` |
| Harici bağlantı izinleri | Belirtilmemiş |
| Harici bağımlılıklar | Belirtilmemiş |
| Çerçeve kapsamı | Belirtilmemiş |
| Enjeksiyon bağlamı | Belirtilmemiş |
| Proje sayfası | [LinkedIn External Viewer](https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/LinkedIn-External-Viewer) |
| Güncelleme adresi | [Ham JavaScript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js) |
| İndirme adresi | [Ham JavaScript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js) |

### Tarayıcı API’leri

- `MutationObserver`
- `XMLHttpRequest`
- `sendBeacon`
- `requestAnimationFrame`
- `setInterval`

Bu API’lere kaynakta başvurulur. Hangi yolun çalışacağı, açılan sayfa ve tarayıcıya bağlıdır.

### DOM entegrasyon noktaları

- `.blurred-overlay`
- `.blurred-content`
- `.blurred-list`
- `p.blur`
- `.sign-in-modal`
- `.blurred-overlay__sign-in-cta`
- `.blurred_overlay__title, .blurred_overlay__sub_title`
- `.blurred-overlay > .container-raised, .blurred-overlay > .container-lined`

Site DOM yapısını veya erişilebilirlik özniteliklerini değiştirirse seçicileri yeniden kontrol et.

### Depolama ve veri akışı

Kaynakta sabit anahtar kullanan userscript veya localStorage işlemi saptanmadı. Başlık ek `@connect` izni veya `@require` bağımlılığı bildirmez. Site kendi normal ağ isteklerini sürdürebilir.

### Elle doğrulama ve bakım

1. Betiği eşleşen bir sayfada etkinleştir ve başlangıç davranışını kontrol et.
2. İlgili özelliği, tarayıcıda erişilebilen bir hedef öğede dene.
3. Sayfa içi gezinmeden sonra gözlemcinin yeni içeriği işleyip işlemediğini incele.
4. Yeni bir sürüm depolama kullanırsa yenileme sonrasında ayarların kalıcılığını kontrol et.
5. Yeni bir harici bağlantı veya bağımlılık eklenirse kaynağın erişilebilirliğini doğrula.
6. Eşleşme dışındaki sayfalarda çalışmadığını kontrol et.
7. Site arayüzü değiştiğinde seçicileri ve meta verileri yeniden incele.

Bu bölüm kaynak kodu açıklar. Bu belge düzenlemesinde kurulum dosyası doğrulandı. Canlı LinkedIn işlev testi yapılmadı.
