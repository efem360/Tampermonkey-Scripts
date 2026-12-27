# efem360 Tampermonkey Scripts

Bu depo, **efem360 tarafından geliştirilen Tampermonkey kullanıcı betiklerinin (userscript)** merkezi arşividir. Depo tek bir uygulamayı veya yalnızca Google Control Panel projesini tanıtmaz; YouTube, Google, LinkedIn, Instagram ve WhatsApp gibi platformlara yönelik birbirinden bağımsız betikleri ve projeleri bir arada düzenler.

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
| [YouTube](./YouTube/) | YouTube için bağımsız kullanıcı betikleri ve YouTube Control Panel projesi |
| [Google](./Google/) | Google arama, Gmail ve diğer Google servisleri için betikler |
| [LinkedIn](./LinkedIn/) | LinkedIn üzerinde çalışan bağımsız betikler |
| [Instagram](./Instagram/) | Instagram için bağımsız kullanıcı betikleri |
| [WhatsApp](./WhatsApp/) | WhatsApp Web için bağımsız kullanıcı betikleri |

## Betikler nasıl bulunur ve kurulur?

1. Yukarıdaki platform bağlantılarından ilgili platformun klasörüne girin.
2. Kullanmak istediğiniz betiğin/projenin klasörünü açın.
3. Projenin `README.TR.md` veya `README.md` dosyası varsa açıklamayı, gereksinimleri ve kurulum notlarını okuyun.
4. Kurulacak `.js` veya `.user.js` dosyasını açın. GitHub dosya görünümündeki **Raw** seçeneğiyle ham dosyayı açın.
5. Tampermonkey kuruluysa tarayıcı betiği yükleme ekranını açar. Betik bilgilerini kontrol edip **Yükle** seçeneğini kullanın.

**Genel gereksinim:** Uyumlu bir tarayıcı ve desteklenen bir userscript yöneticisi. Her betiğin desteklediği siteler, izinleri ve ek gereksinimleri farklı olabilir; kurulumdan önce ilgili proje açıklamasını ve betik başlığındaki `@match`, `@grant` ve benzeri metadata alanlarını kontrol edin.

## Hangi kullanıcı betiği yöneticileriyle kullanılabilir?

Bu depodaki dosyalar **userscript** biçimindedir. Tampermonkey dışında, userscript desteği sunan **Greasemonkey** ve **Violentmonkey** gibi yöneticilerde de çalışabilirler. Ancak bu, her betiğin üç yöneticide de test edildiği veya tüm özelliklerinin aynı şekilde çalışacağının garanti edildiği anlamına gelmez.

| Yönetici | Genel bilgi | Uyumluluk notu |
|---|---|---|
| [Tampermonkey](https://www.tampermonkey.net/) | Chrome, Firefox, Edge ve desteklenen diğer tarayıcılar için yaygın userscript yöneticisi. | Bu depodaki betikler için temel/referans kurulum seçeneğidir. |
| [Greasemonkey](https://www.greasespot.net/) | Firefox için geliştirilen userscript yöneticisi. | Greasemonkey 4 ile API adları ve çalışma modeli değişmiştir. Eski `GM_getValue`, `GM_setValue`, `GM_xmlhttpRequest` gibi çağrılar yerine yeni `GM.getValue()`, `GM.setValue()`, `GM.xmlHttpRequest()` biçimi kullanılır. Eski API'lere dayanan betiklerde uyarlama gerekebilir. |
| [Violentmonkey](https://violentmonkey.github.io/) | Firefox, Chrome ve WebExtensions destekleyen çeşitli tarayıcılarda kullanılabilen açık kaynaklı yönetici. | Greasemonkey ve Tampermonkey betiklerinin çoğunu destekler; hem eski `GM_*` biçimini hem de belirli sürümlerden itibaren `GM.*` uyumlu API'lerini sunar. Yine de her API ve enjeksiyon davranışı birebir aynı değildir. |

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

Depodaki betikler tek tek Greasemonkey ve Violentmonkey üzerinde doğrulanmış değildir. Bu nedenle en güvenli başlangıç seçeneği Tampermonkey'dir. Diğer yöneticilerde kurulum yapabilirsiniz; ancak bir betiğin yüklenmesi, tüm özelliklerinin sorunsuz çalıştığını tek başına kanıtlamaz. Sorun yaşanırsa ilgili proje klasöründeki README dosyasını, betiğin `@grant` ve diğer metadata alanlarını ve tarayıcı konsolundaki hataları kontrol edin.

Aynı betiği birden fazla userscript yöneticisinde aynı anda etkinleştirmeyin. Aksi hâlde betik aynı sayfada iki kez çalışabilir; arayüz öğeleri, olay dinleyicileri veya otomasyonlar çakışabilir.

## Güncelleme

Tampermonkey, betiğin metadata bölümünde tanımlı güncelleme adresini kullanarak güncellemeleri denetleyebilir. Güncelleme yöntemi ve adresi her projede farklı olabilir. Betiğin `@updateURL` ve `@downloadURL` alanlarını veya proje README dosyasındaki talimatları esas alın.

## Katkı ve yeni proje düzeni

Yeni bir betik eklenirken:

- Betik, hedef platformun klasörüne yerleştirilir.
- Her bağımsız betik kendi proje klasöründe tutulur.
- Betiğin kaynak dosyası ve projeye ait README, lisans, değişiklik günlüğü gibi belgeler aynı proje klasöründe bulunur.
- Birden fazla betiği tek bir projeye aitmiş gibi bir klasörde toplamayın; yalnızca gerçekten aynı projenin parçalarıysa birlikte tutun.
- Var olan betiklerin işlevi veya metadata bilgileri, yalnızca klasör düzenlemesi yapılırken değiştirilmez.

## Lisans

Depo kökündeki [LICENSE](./LICENSE) dosyasını inceleyin. Bir proje kendi klasöründe ayrıca lisans belirtiyorsa o projenin lisans koşullarını da dikkate alın. Üçüncü taraf kaynaklı betiklerde ilgili özgün lisans ve atıflar korunmalıdır.
