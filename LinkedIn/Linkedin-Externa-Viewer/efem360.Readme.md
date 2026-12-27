# LinkedIn Dışarıdan Görüntüleme

**Script:** `Linkedin-Externa-Viewer.js`  
**Platform:** LinkedIn  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

LinkedIn profillerine erişim, oturum açma zorunluluğu veya oturum dışı görüntüleme kısıtları nedeniyle her zaman mümkün olmayabilir.

## What exactly changes on the platform?

LinkedIn'in herkese açık olarak sunduğu profil içeriğini, oturum açmadan görüntülemeyi kolaylaştıran bir görüntüleme akışı sağlar.

## How does it work?

LinkedIn sayfasındaki meta bilgileri ve dinamik içerik alanlarını gözlemler; mevcut sayfa durumuna göre dışarıdan görüntüleme akışını düzenler. Kimlik bilgisi toplamaz veya LinkedIn hesabı adına oturum açmaz.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Linkedin-Externa-Viewer.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

LinkedIn'in erişim politikaları, robots/oturum kontrolleri, bölgesel kısıtları ve herkese açık içerik sınırları geçerlidir. Sürekli veya sınırsız anonim erişim garantisi vermez; LinkedIn arayüz değişiklikleri davranışı etkileyebilir.

## Source

[Linkedin-Externa-Viewer.js](./Linkedin-Externa-Viewer.js)
