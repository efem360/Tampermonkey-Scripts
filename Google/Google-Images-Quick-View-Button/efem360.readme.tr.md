# ✦ Google Görseller Hızlı Görüntüleyici

**Özgün görseli tek tıkla ayrı sekmede açın.** Kemal Kalender (efem360) tarafından geliştirilen ücretsiz, açık kaynaklı ve hafif bir kullanıcı betiği.

**Sürüm 1.1.1 · GPL-3.0-only · Ayrıcalıklı kullanıcı betiği izni yok**

[Kaynak kod](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js) · [Kurulum dosyası](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js) · [English](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/Google-Images-Quick-View-Button/efem360.readme.md) · [Sorun bildir](https://github.com/efem360/Tampermonkey-Scripts/issues)

## 🔎 Ne işe yarar?

Desteklenen Google Görseller arama sayfalarında **F1** tuşuna basarak tanınan sonuçları tarayın. Uygun sonuçların üzerinde küçük bir kamera düğmesi görünür. Düğmeye tıklayarak özgün görsel adresini ayrı sekmede açabilirsiniz.

- **F1 kısayolu:** Mevcut sonuçları tarar; yeni sonuçlar yüklendiğinde F1'e yeniden basın.
- **Tek tıkla görüntüleme:** Google önizlemesi yerine geçerli HTTP veya HTTPS özgün görsel adresini açar.
- **Kompakt arayüz:** Üzerine gelince renk değiştiren kamera düğmesi ve kısa süreli sayfa içi tarama bildirimi.
- **Yinelenmeyi önleme:** Daha önce işlenen bağlantıları atlar.
- **Güvenli bağlantılar:** Hatalı veya desteklenmeyen adresleri, gömülü kimlik bilgilerini ve Google statik görsel sunucularını atlar. Yeni sekmeler `noopener,noreferrer` ile açılır.

Betik otomatik görsel indirme veya açma işlemi yapmaz; görsel barındırma kısıtlamalarını aşmaz.

## 🚀 Kurulum ve kullanım

1. [Tampermonkey](https://www.tampermonkey.net/) gibi uyumlu bir kullanıcı betiği yöneticisi kurun.
2. [Kurulum dosyasını](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/Google-Images-Quick-View-Button/Google-Images-Quick-View-Button.js) açın; yönetici ekranında sürümü, site eşleşmelerini ve izinleri gözden geçirin.
3. [Google Görseller'i](https://www.google.com.tr/imghp) açın.
4. Görsel arayın, **F1** tuşuna basın ve tanınan bir sonuçtaki kamera düğmesine tıklayın.

| Desteklenen sayfalar | Ayrıntı |
|---|---|
| Google alan adları | HTTPS üzerinden `google.com`, `www.google.com`, `google.com.tr`, `www.google.com.tr` |
| Arama biçimleri | `tbm=isch` veya `udm=2` içeren `/search` |
| Betik ayarları | `@grant none`, `document-idle` |

Google'ın sayfa yapısı değişebilir. Bazı görseller `imgurl` bağlantısını veya tanınan bir kapsayıcıyı içermediği için düğme gösterilmez. Tarayıcının açılır pencere ayarları yeni sekmeyi engelleyebilir.

## 🔐 Gizlilik ve izinler

Sonuçların taranması ve düğmelerin eklenmesi sayfada yerel olarak yapılır. Analitik, hesap sistemi, harici API veya arka planda indirme yoktur. Kamera düğmesine tıkladığınızda tarayıcı yalnızca seçilen görsel sunucusuna normal bir istek yapar. Betiğin görsel dosyasının içeriğini okuması gerekmez.

## 🧪 Doğrulama ve sürüm geçmişi

1.1.1 sürümünde kontrollü JavaScript sözdizimi ve DOM testi başarılıdır: F1 taraması, yinelenmeyi önleme, geçerli HTTP(S) açma, hatalı/güvensiz URL reddi, sekme izolasyonu, ayrıcalıklı bildirim API hatasının giderilmesi ve görsel arama sayfası kontrolleri. Bu sonuç yeni bir canlı Google Görseller veya farklı betik yöneticileri testi değildir.

| Sürüm | Değişiklikler |
|---|---|
| 1.1.1 | Güvenli URL ayrıştırma ve sekme açma, yerel tarama bildirimi, desteklenen eşleşmeler, geliştirme dalına bağlı otomatik güncelleme adresinin kaldırılması. |
| 1.1 | Önceki F1 ile başlatılan hızlı görüntüleyici sürümü. |
| 1.0 | İlk hızlı görüntüleme düğmesi. |

Sorun bildirirken tarayıcı ve kullanıcı betiği yöneticisi sürümünüzü, Google alan adını ve arama biçimini, yeniden üretme adımlarını, beklenen ve gerçek sonucu belirtin. Kişisel veri veya özel bağlantı paylaşmayın.

## 📄 Lisans

Copyright © 2026 Kemal Kalender (efem360). Özgün proje kodu [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) kapsamındadır. Üçüncü taraf hakları sahiplerine aittir. Projenin Google ile resmî bağlantısı yoktur.

[GitHub projesi](https://github.com/efem360/Tampermonkey-Scripts/tree/greasyfork-stable/Google/Google-Images-Quick-View-Button) · [Sorunlar](https://github.com/efem360/Tampermonkey-Scripts/issues)
