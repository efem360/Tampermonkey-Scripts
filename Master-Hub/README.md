# YouTube Kontrol Merkezi • Master Hub

**Geliştirici:** Kemal Kalender (@efem360)  
**Çalışma sürümü:** 2.3.0

Bu klasör, YouTube ve YouTube Music için merkezi kullanıcı betiği projesidir.

## Ana dosya

- `Master-Hub.js` — yerel çalışma dosyası bu sürümde 2.3.0 olarak güncellendi; GitHub'a ana kaynak dosya aktarımı henüz tamamlanmadı.

## Mevcut modüller

Ana panelde otomatik beğeni, karaliste, Shorts otomatik geçişi, üst bar gizleme, dislike sayıları, Premium logo, yorum yerleşimi, otomatik oynatma müdahalesi, video hız kontrolü, üyelere özel videoları gizleme, canlı sohbet gizleme, küçük kartlar, abone tabanlı filtre/işaretleme, soru paneli, AI etiket filtresi ve temel YouTube Music reklam atlama modülleri bulunur.

## Bilinen kapsam sınırları

Bu sürüm, yüklenen dört yardımcı betiğin tamamının bire bir ve eksiksiz birleştirilmiş hâli değildir:

- Abone Kontrolü kaynak betiğinin kapsamlı kanal tarama, devam belirteciyle senkronizasyon, periyodik senkronizasyon ve sıfırlama iş akışları henüz Master Hub içine taşınmadı. Mevcut modüller kayıtlı abonelik verilerini okur.
- Otomatik Soru Sordur kaynağının otomatik özet/soru yürütme, kuyruk ve tanılama iş akışları tam aktarılmadı; mevcut modül düzenlenebilir soru paneli sağlar.
- YouTube Music kaynak betiğinin 5 bant EQ, ses önbelleği, Opus bitrate, tema ve sanatçı başlığı özellikleri tam aktarılmadı; mevcut modül temel reklam atlama denetimidir.
- Slopout modülü, kaynak InnerTube sınıflandırıcısının eşdeğeri değildir; sayfada görünen AI ibarelerine dayalı basit bir filtre uygular.

## Kurulum

Ana JavaScript dosyası bu klasöre yüklendiğinde Tampermonkey üzerinden **Raw** görünümünden kurulabilir.

Panel kısayolu: **Ctrl + Alt + Y**

## Veri güvenliği

Abonelik kayıtlarının mevcut anahtarları korunur; bu betik mevcut kayıtları silmek veya yeniden biçimlendirmek üzere tasarlanmamıştır. Yine de güncellemeden önce Tampermonkey yedeklemesi alın.

## Test durumu

Node.js `--check` sözdizimi kontrolü başarılıdır. YouTube üzerinde gerçek tarayıcı çalışma testi yapılmamıştır. Sözdizimi kontrolü, YouTube arayüzüyle çalışma garantisi anlamına gelmez.
