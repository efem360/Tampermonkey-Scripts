<div align="center">

# ✦ efem360 Userscripts

**Farklı web siteleri ve çevrim içi hizmetler için bağımsız kullanıcı betikleri.**

[![Userscripts](https://img.shields.io/badge/Userscripts-Bağımsız%20Projeler-0F766E?style=for-the-badge)](#platform-klasörleri)
[![Platformlar](https://img.shields.io/badge/Platformlar-Çoklu-2563EB?style=for-the-badge)](#platform-klasörleri)
[![Lisans](https://img.shields.io/badge/Lisans-GPL--3.0-7C3AED?style=for-the-badge)](./LICENSE)
[![English](https://img.shields.io/badge/Language-English-1D4ED8?style=for-the-badge)](./README.md)

[![YouTube](https://img.shields.io/badge/YouTube-EA4335?style=for-the-badge&logo=youtube&logoColor=white)](./YouTube/README.TR.md)
[![Google](https://img.shields.io/badge/Google-4285F4?style=for-the-badge&logo=google&logoColor=white)](./Google/README.TR.md)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](./LinkedIn/README.TR.md)
[![Instagram](https://img.shields.io/badge/Instagram-C13584?style=for-the-badge&logo=instagram&logoColor=white)](./Instagram/README.TR.md)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-128C7E?style=for-the-badge&logo=whatsapp&logoColor=white)](./WhatsApp/README.TR.md)

[![Depo Yapısı](https://img.shields.io/badge/Depo%20Yapısı-2563EB?style=for-the-badge)](#depo-yapısı)
[![Kurulum](https://img.shields.io/badge/Kurulum-0F766E?style=for-the-badge)](#betikler-nasıl-bulunur-ve-kurulur)
[![Betik Yöneticileri](https://img.shields.io/badge/Betik%20Yöneticileri-Çoklu-2563EB?style=for-the-badge)](#hangi-kullanıcı-betiği-yöneticileriyle-kullanılabilir)
[![Katkı Rehberi](https://img.shields.io/badge/Katkı-6D28D9?style=for-the-badge)](./CONTRIBUTING.md)
[![Davranış Kuralları](https://img.shields.io/badge/Davranış%20Kuralları-6D28D9?style=for-the-badge)](./CODE_OF_CONDUCT.md)
[![Güvenlik](https://img.shields.io/badge/Güvenlik-DC2626?style=for-the-badge)](./SECURITY.md)

[![Hata Bildir](https://img.shields.io/badge/Hata%20Bildir-475569?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-bug-report.md)
[![Özellik Öner](https://img.shields.io/badge/Özellik%20Öner-475569?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/issues/new?template=userscript-feature-request.md)

</div>

---

Bu depo, **efem360 tarafından geliştirilen bağımsız userscript'lerin** koleksiyonudur. Betikler farklı web sitelerini ve çevrim içi hizmetleri hedefler; uyumlu kullanıcı betiği yöneticileriyle çalışabilir. Tek bir uygulama değildir: her proje kendi hedef sitesi ve işlevi kapsamında bağımsız olarak geliştirilir. YouTube, Google, LinkedIn, Instagram ve WhatsApp gibi platformlara yönelik betikler içerir.

## Depo yapısı

Her platformun kendi ana klasörü bulunur. Platform klasörünün içindeki her proje/betik, mümkün olduğunda kendine ait ayrı bir klasörde tutulur. Böylece betiklerin kaynak kodu, açıklaması, sürüm geçmişi ve ilgili belgeleri birbirinden ayrılır.

```text
Tampermonkey-Scripts/
├── YouTube/
│   ├── efem360-YouTube-ControlPanel/
│   ├── efem360_YouTube_Premium_Logo/
│   ├── efem360_YouTube_User_Blocker/
│   ├── ... diğer bağımsız YouTube betikleri
│   └── ...
├── Google/
│   ├── efem360-Google-ControlPanel/
│   ├── Gmail-DateTime-Formatter/
│   ├── Google-Images-Quick-View-Button/
│   └── Search-Gmail-History/
├── LinkedIn/
│   └── LinkedIn-External-Viewer/
├── Instagram/
│   └── ... bağımsız Instagram betikleri
└── WhatsApp/
    ├── efem360_Message_Unsaved_Contacts/
    └── efem360_Translation_Center/
```

Klasörler ve içlerindeki projeler zamanla yeni betikler eklendikçe genişletilir. Bir platform klasöründe henüz proje bulunmaması, o alanın yeni çalışmalar için ayrıldığı anlamına gelir.

### Platform klasörleri

| Platform | İçerik |
|---|---|
| [YouTube](./YouTube/README.TR.md) | YouTube için bağımsız kullanıcı betikleri ve YouTube Control Panel projesi |
| [Google](./Google/README.TR.md) | Google arama, Gmail ve diğer Google servisleri için betikler |
| [LinkedIn](./LinkedIn/README.TR.md) | LinkedIn üzerinde çalışan bağımsız betikler |
| [Instagram](./Instagram/README.TR.md) | Instagram için bağımsız kullanıcı betikleri |
| [WhatsApp](./WhatsApp/README.TR.md) | WhatsApp Web için bağımsız kullanıcı betikleri |

## Betikler nasıl bulunur ve kurulur?

1. Yukarıdaki platform bağlantılarından ilgili platformun klasörüne girin.
2. Kullanmak istediğiniz betiğin/projenin klasörünü açın.
3. Projenin `efem360.readme.tr.md` (Türkçe) veya `efem360.readme.md` (İngilizce) dosyasından açıklamayı, gereksinimleri ve kurulum notlarını okuyun.
4. Kurulacak `.js` veya `.user.js` dosyasını açın. GitHub dosya görünümündeki **Raw** seçeneğiyle ham dosyayı açın.
5. Kurulu ve uyumlu userscript yöneticisi yükleme ekranını açmalıdır. Betik bilgilerini ve istenen izinleri kontrol edip **Yükle** seçeneğini kullanın.

**Genel gereksinim:** Seçilen betiğin kullandığı API'leri destekleyen uyumlu bir tarayıcı ve userscript yöneticisi. Hedef siteler, izinler, tarayıcı desteği ve yönetici uyumluluğu projeye göre değişir. Kurulumdan önce proje açıklamasını ve `@match`, `@grant`, `@connect` gibi metadata alanlarını inceleyin.

## Hangi kullanıcı betiği yöneticileriyle kullanılabilir?

Bu depodaki dosyalar tek bir yöneticiye bağlı olmayan **userscript**'lerdir. Kullandıkları API ve metadata'ya bağlı olarak **Tampermonkey**, **Greasemonkey**, **Violentmonkey** ve diğer uyumlu yöneticilerde çalışabilirler. Uyumluluk her betik için ayrıdır; test edilmemiş bir yönetici için destek garantisi verilmez.

| Yönetici | Genel bilgi | Uyumluluk notu |
|---|---|---|
| [Tampermonkey](https://www.tampermonkey.net/) | Chrome, Firefox, Edge ve desteklenen diğer tarayıcılar için yaygın userscript yöneticisi. | Uyumluluk, her betiğin kullandığı API'lere bağlıdır. |
| [Greasemonkey](https://www.greasespot.net/) | Firefox için geliştirilen userscript yöneticisi. | Greasemonkey 4 ile API adları ve çalışma modeli değişmiştir. Eski `GM_getValue`, `GM_setValue`, `GM_xmlhttpRequest` gibi çağrılar yerine yeni `GM.getValue()`, `GM.setValue()`, `GM.xmlHttpRequest()` biçimi kullanılır. Eski API'lere dayanan betiklerde uyarlama gerekebilir. |
| [Violentmonkey](https://violentmonkey.github.io/) | Firefox, Chrome ve WebExtensions destekleyen çeşitli tarayıcılarda kullanılabilen açık kaynaklı yönetici. | Yaygın userscript API'leri için uyumluluk sunar. API kullanılabilirliği ve sayfaya enjeksiyon davranışı yönetici sürümüne ve betiğe göre değişir. |

### Kurulum

Kullanacağınız tarayıcıya uygun yöneticiyi yalnızca resmî mağazasından veya geliştiricisinin resmî sayfasından kurun:

- **Tampermonkey:** [Resmî web sitesi](https://www.tampermonkey.net/)
- **Greasemonkey:** [Resmî web sitesi](https://www.greasespot.net/)
- **Violentmonkey:** [Resmî web sitesi ve kurulum bağlantıları](https://violentmonkey.github.io/)

Yönetici kurulduktan sonra yukarıdaki [Betikler nasıl bulunur ve kurulur?](#betikler-nasıl-bulunur-ve-kurulur) bölümündeki GitHub Raw adımları izlenir. Raw betik bağlantısı, kurulu olan uyumlu userscript yöneticisinin yükleme ekranını açar.

### Uyumluluğu etkileyen teknik farklar

Userscript yöneticileri aynı temel amacı taşısa da API ve betiğin sayfaya enjekte edilme biçimi bakımından farklılık gösterebilir:

- **GM API'leri:** `GM_getValue`, `GM_setValue`, `GM_xmlhttpRequest` gibi eski `GM_*` çağrıları ile Greasemonkey 4'te kullanılan `GM.getValue()`, `GM.setValue()`, `GM.xmlHttpRequest()` gibi yeni çağrılar aynı adlandırma ve dönüş modeline sahip değildir. Yeni API'ler çoğunlukla asenkron çalışır ve `Promise` döndürür.
- **Sayfa bağlamı ve `unsafeWindow`:** Sayfanın JavaScript değişkenlerine, fonksiyonlarına veya iç nesnelerine erişen betikler yöneticinin enjeksiyon/sandbox yaklaşımına bağlı olabilir. Bu tür betikler yöneticiler arasında farklı davranabilir.
- **İzinler ve metadata:** `@grant`, `@connect`, `@require`, `@resource`, `@run-at` ve `@match` gibi alanların desteklenmesi ve yorumlanması yöneticiye göre değişebilir.
- **Tarayıcı ve site değişiklikleri:** Tarayıcı sürümü, eklenti kısıtlamaları ve hedef sitenin güncellenmesi de çalışma sonucunu etkileyebilir.

### Bu depodaki betikler için uyumluluk durumu

Depo genelinde tek bir uyumluluk garantisi yoktur. Her userscript'in API'leri, izinleri, çalışma gereksinimleri ve bakım durumu farklıdır. Proje belgelerinde test edilen yönetici ve sürümler açıkça belirtilmiyorsa uyumluluğu doğrulanmamış kabul edin. Bir betiğin yüklenmesi, tüm özelliklerinin doğru çalıştığını kanıtlamaz.

Aynı betiği birden fazla userscript yöneticisinde aynı anda etkinleştirmeyin. Aksi hâlde betik aynı sayfada iki kez çalışabilir; arayüz öğeleri, olay dinleyicileri veya otomasyonlar çakışabilir.

## Güncelleme

Uyumlu userscript yöneticileri, betiğin metadata bölümünde tanımlı güncelleme adresini kullanabilir. Güncelleme yöntemi ve metadata desteği yöneticiye ve projeye göre değişebilir. Betiğin `@updateURL` ve `@downloadURL` alanlarını veya proje README dosyasındaki talimatları esas alın.

## Katkı ve yeni proje düzeni

Yeni bir betik eklenirken:

- Betik, hedef platformun klasörüne yerleştirilir.
- Her bağımsız betik kendi proje klasöründe tutulur.
- Betiğin kaynak dosyası ve projeye ait README, lisans, değişiklik günlüğü gibi belgeler aynı proje klasöründe bulunur.
- Birden fazla betiği tek bir projeye aitmiş gibi bir klasörde toplamayın; yalnızca gerçekten aynı projenin parçalarıysa birlikte tutun.
- Var olan betiklerin işlevi veya metadata bilgileri, yalnızca klasör düzenlemesi yapılırken değiştirilmez.

## Lisans

Depo kökündeki [LICENSE](./LICENSE) dosyasını inceleyin. Bir proje kendi klasöründe ayrıca lisans belirtiyorsa o projenin lisans koşullarını da dikkate alın. Üçüncü taraf kaynaklı betiklerde ilgili özgün lisans ve atıflar korunmalıdır.
