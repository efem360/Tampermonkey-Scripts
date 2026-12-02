# efem360 YouTube Control Panel

YouTube deneyimini tek bir Tampermonkey userscript'i ve merkezi yönetim paneli üzerinden düzenleyen proje.

## Güncel sürüm

- **Master Hub:** 2.3.0
- **Betik yöneticisi:** [Tampermonkey](https://www.tampermonkey.net/)
- **Geliştirici:** [Kemal Kalender (@efem360)](https://github.com/efem360)
- **Lisans:** GPL-3.0

**[Master Hub 2.3.0 — Kur / Güncelle](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-YouTube-ControlPanel/Master-Hub.user.js)**

Paneli **Ctrl + Alt + Y** kısayoluyla veya Tampermonkey menüsündeki komutla açabilirsiniz.

## Modüller

| Modül | İşlev |
|---|---|
| Otomatik Beğeni | Belirlenen oynatma yüzdesinde videoyu beğenir. |
| Karaliste Oluştur | Belirlenen kanalların video, Shorts ve yorum içeriklerini filtreler. |
| Shorts'ları Oto Geç | Shorts videosunun sonuna yaklaşınca sonraki videoya geçer. |
| Üst Bar Gizle | YouTube üst başlık alanını gizler. |
| Beğenmeme Sayılarını Aktif Et | Return YouTube Dislike hizmetinden beğenmeme bilgisi alır. |
| Premium Logo | YouTube logosunun görünümünü Premium tarzına dönüştürür; Premium erişimi sağlamaz. |
| Yorumları Yana Taşı | Geniş ekranlarda yorum alanını yan tarafa taşır. |
| Abone Kanal Vurgulayıcı | Abone olunan kanalları sayfalardaki bağlantılar üzerinden vurgular. |
| Abonelik Filtresi | Akış ve önerileri abonelik durumuna göre filtreler. |
| Canlı Sohbeti Varsayılan Gizle | Canlı yayın sohbetini varsayılan olarak kapalı başlatır. |
| Hız Kontrol Paneli | Oynatıcıya 0.5x adımlarla 5.0x hız kontrolü ekler. |
| Katıl'a Özel Videoları Gizle | Üyelere özel içerik etiketli video kartlarını gizler. |
| Kompakt İzleme Görünümü | İzleme sayfasındaki öneri küçük resimlerini ve başlıklarını küçültür. |
| YouTube Music Kontrol Merkezi | YouTube Music için tema, kontrol paneli, ekolayzır, tekrar ve önbellek özellikleri sunar. |
| Otomatik Oynatmayı Kapat | Önizleme, oynatma listesi ve Shorts otomatik oynatmasını devre dışı bırakır. |
| Otomatik Video Özetleyici | YouTube Soru paneli üzerinden otomatik özet istemi gönderir. |
| Yapay Zekâ İçerik Filtresi | İçerikleri Yapay Zekâ etiketi durumuna göre filtreler. |
| Yorumcu İsimlerini Göster | Desteklenen YouTube yüzeylerinde @handle yerine kanal adını gösterir. |

## Kullanım

Modül durumları Tampermonkey depolama alanında saklanır. Altı yerleşik modül panelden anında açılıp kapatılabilir. Kaynak betiklerden entegre edilen 12 modülün (Premium Logo dâhil) açma/kapatma değişikliği sayfa yenilemesiyle uygulanır. Kaynak betiklerden entegre edilen modüllerin açma/kapatma değişikliği sayfa yenilemesiyle uygulanır; bu modüllerin bir bölümü kendi ayar arayüzünü veya Tampermonkey menü komutlarını sağlar.

YouTube Music Kontrol Merkezi yalnızca `music.youtube.com` üzerinde; yorumcu isimlerini gösterme özelliği ise YouTube, YouTube Music ve YouTube Studio yüzeylerinde çalışacak şekilde tanımlanmıştır.

## İzinler ve uyumluluk

Betik; Tampermonkey depolama, stil, menü, bildirim, XMLHttpRequest, `unsafeWindow` ve değer değişikliği API'lerini kullanır. Harici bağlantı izni Return YouTube Dislike servisi ile abone kanal vurgulayıcının Gist uç noktaları için tanımlıdır. Kurulum sırasında Tampermonkey'in gösterdiği izinleri inceleyin.

YouTube'un dahili arayüzü ve API'leri değişebildiğinden çalışma uyumluluğu zaman içinde etkilenebilir. JavaScript sözdizimi doğrulaması yapılmıştır; canlı YouTube oturumunda ve Tampermonkey altında uçtan uca çalışma testi yapılmış değildir.

## Sürümler ve yedek

- **2.3.0:** Birleşik 18 modüllü güncel sürüm — [Master-Hub.user.js](./Master-Hub.user.js)
- **2.2.0:** Korunan eski sürüm yedeği — [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user.js)

2.2.0 yedeği değiştirilmemelidir. Kaynak betiklerin envanteri ve kaynak notları [Kaynaklar/README.md](./Kaynaklar/README.md) dosyasındadır.

## Destek

- [GitHub deposu](https://github.com/efem360/Tampermonkey-Scripts)
- [Hata bildirimi ve destek](https://github.com/efem360/Tampermonkey-Scripts/issues)
- [Geliştirici: @efem360](https://github.com/efem360)
