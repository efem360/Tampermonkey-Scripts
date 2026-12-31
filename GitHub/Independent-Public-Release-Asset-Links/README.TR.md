# GitHub Herkese Açık Sürüm Dosya Bağlantıları

Herkese açık bir GitHub deposunun Releases sayfasını açıp Assets listesini genişletin. **Görünen sürüm bağlantılarını göster** seçeneği yalnızca aynı depodaki görünür, standart HTTPS GitHub sürüm indirme bağlantılarını toplar. **Bağlantıları kopyala** düğmesine basın; pano API'si yoksa seçilen metni elle kopyalayın. Tekrarlanan bağlantılar ve sorgu parametreleri çıkarılır. Dosya indirmez; çerezleri, özel depoları veya hesap verilerini okumaz, dışarıya veri göndermez. Herkese açıklık doğrulanamazsa çalışmaz.

**Kapsam:** `https://github.com/*/*/releases*`

**Lisans:** GPL-3.0-only. Yazar: Kemal Kalender / efem360.

**Test:** Kontrollü sentetik Chrome testi `.github/tests/independent-public-reading-tools.cjs` içindedir; gerçek oturum veya kullanıcı betiği yöneticisi kullanmaz. Gerçek site işaretlemesi değişebilir.
