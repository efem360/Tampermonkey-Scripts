# efem360 YouTube Control Panel

YouTube deneyimini merkezi bir panel üzerinden yönetmek için geliştirilen Tampermonkey userscript projesi.

## Mevcut sürüm

- **Master Hub:** 2.2.0
- **Kullanıcı betiği yöneticisi:** [Tampermonkey](https://www.tampermonkey.net/)
- **Geliştirici:** [Kemal Kalender (@efem360)](https://github.com/efem360)

Master Hub, YouTube üzerinde çalışan modülleri tek panelden etkinleştirmeyi ve devre dışı bırakmayı sağlar. Panel **Ctrl + Alt + Y** kısayoluyla veya Tampermonkey menü komutuyla açılır.

## Yerleşik modüller

| Modül | İşlev |
|---|---|
| Otomatik Beğeni | Video belirlenen oynatma yüzdesine ulaştığında beğeni verir. |
| Kanal Karaliste | Engellenen kanallara ait içerikleri filtreler ve karaliste yönetimi sunar. |
| Shorts'ları Oto Geç | Shorts videosunun sonuna yaklaşınca sonraki videoya geçer. |
| Üst Bar Gizle | YouTube üst başlık alanını gizler. |
| Beğenmeme Sayılarını Aktif Et | Return YouTube Dislike hizmetinden beğenmeme bilgisi alır. |
| Premium İconu Aktif Et | YouTube logosuna Premium tarzı görünüm uygular; Premium erişimi sağlamaz. |
| Yorumları Yana Taşı | Geniş ekranlarda yorum alanını yan tarafa taşır. |

## Kurulum

1. [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user.js) dosyasını açın.
2. GitHub sayfasında **Raw** görünümüne geçin.
3. Tampermonkey kurulum ekranında kaynak kodunu ve izinleri inceleyin.
4. Kurulumu tamamlayıp betiği etkinleştirin.

## Kullanım ve uyumluluk

Modül durumları ve desteklenen ayarlar Tampermonkey depolama alanında saklanır. YouTube arayüzü ve dahili yapıları zaman içinde değişebildiğinden, çalışma uyumluluğu kullanılan YouTube sürümüne bağlıdır.

Betik izinlerini kurulumdan önce inceleyin. Harici servis kullanan özelliklerin çalışması ilgili servisin erişilebilirliğine de bağlıdır.

## Yedek ve sürüm politikası

**2.2.0** sürümü için korunan yedek proje kökünde tutulur. Yeni sürümler ayrı dosya ve sürüm numarasıyla yayımlanmalı; mevcut yedek üzerine yazılmamalıdır.

Bu README mevcut 2.2.0 temel sürümünü açıklar; daha yeni bir sürümün yayımlandığını iddia etmez.

## Destek

- **Repository:** [efem360/Tampermonkey-Scripts](https://github.com/efem360/Tampermonkey-Scripts)
- **Issues:** [Hata bildirimi ve destek](https://github.com/efem360/Tampermonkey-Scripts/issues)
- **Geliştirici:** [@efem360](https://github.com/efem360)
