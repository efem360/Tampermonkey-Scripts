# efem360 Tampermonkey Scripts

Bu depo, **efem360 tarafından geliştirilen Tampermonkey kullanıcı betiklerinin (userscript)** merkezi arşividir. Depo tek bir uygulamayı veya yalnızca Google Control Panel projesini tanıtmaz; YouTube, Google, LinkedIn ve Instagram gibi platformlara yönelik birbirinden bağımsız betikleri ve projeleri bir arada düzenler.

## Depo yapısı

Her platformun kendi ana klasörü bulunur. Platform klasörünün içindeki her proje/betik, mümkün olduğunda kendine ait ayrı bir klasörde tutulur. Böylece betiklerin kaynak kodu, açıklaması, sürüm geçmişi ve ilgili belgeleri birbirinden ayrılır.

```text
Tampermonkey-Scripts/
├── YouTube/
│   ├── efem360-YouTube-ControlPanel/
│   ├── efem360 YouTube Premium Logo/
│   ├── efem360 YouTube Kullanıcı Engelleyici/
│   ├── ... diğer bağımsız YouTube betikleri
│   └── ...
├── Google/
│   ├── efem360-Google-ControlPanel/
│   ├── Gmail-DateTime-Formatter/
│   ├── Google-Images-Quick-View-Button/
│   └── Search-Gmail-History/
├── LinkedIn/
│   └── Linkedin-Externa-Viewer/
└── Instagram/
    └── (yeni projeler için hazır)
```

Klasörler ve içlerindeki projeler zamanla yeni betikler eklendikçe genişletilir. Bir platform klasöründe henüz proje bulunmaması, o alanın yeni çalışmalar için ayrıldığı anlamına gelir.

### Platform klasörleri

| Platform | İçerik |
|---|---|
| [YouTube](./YouTube/) | YouTube için bağımsız kullanıcı betikleri ve YouTube Control Panel projesi |
| [Google](./Google/) | Google arama, Gmail ve diğer Google servisleri için betikler |
| [LinkedIn](./LinkedIn/) | LinkedIn üzerinde çalışan bağımsız betikler |
| [Instagram](./Instagram/) | Instagram betikleri için ayrılmış proje alanı |

## Betikler nasıl bulunur ve kurulur?

1. Yukarıdaki platform bağlantılarından ilgili platformun klasörüne girin.
2. Kullanmak istediğiniz betiğin/projenin klasörünü açın.
3. Projenin `README.TR.md` veya `README.md` dosyası varsa açıklamayı, gereksinimleri ve kurulum notlarını okuyun.
4. Kurulacak `.js` veya `.user.js` dosyasını açın. GitHub dosya görünümündeki **Raw** seçeneğiyle ham dosyayı açın.
5. Tampermonkey kuruluysa tarayıcı betiği yükleme ekranını açar. Betik bilgilerini kontrol edip **Yükle** seçeneğini kullanın.

**Genel gereksinim:** Uyumlu bir tarayıcı ve Tampermonkey eklentisi. Her betiğin desteklediği siteler, izinleri ve ek gereksinimleri farklı olabilir; kurulumdan önce ilgili proje açıklamasını ve betik başlığındaki `@match`, `@grant` ve benzeri metadata alanlarını kontrol edin.

[Tampermonkey resmî sitesi](https://www.tampermonkey.net/)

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
