# Yedek Klasörü

## Amaç
Bu klasör, yayımlanmış Master Hub userscript'lerinin değiştirilmeyen, sürüm numarası içeren anlık görüntülerini saklamak için ayrılmıştır. Yedek, aktif kurulum dosyası değil, geri dönüş/kurtarma kaynağıdır.

## Mevcut korunan yedek
Şu anda belgelenen korunan yedek proje kök dizininde bulunur:
[`Master-Hub-2.2.0-backup.user.js`](../Master-Hub-2.2.0-backup.user.js).

Dosya byte düzeyinde değiştirilmeden korunmalıdır. Bu klasöre taşınmamış veya kopyalanmamıştır.

## Yedek alma prosedürü
Gelecekteki her sürüm için geri dönüş noktası gerektiğinde:
1. Yayımlanan userscript'in tam kopyasını bu klasöre alın.
2. Sürümü açıkça belirten dosya adı kullanın; ör. `Master-Hub-2.3.0-backup.user.js`.
3. Kopyayı yayımlanan dosyayla SHA-256 gibi kriptografik hash üzerinden karşılaştırın.
4. Kaynak sürümü, tarihi, commit'i ve hash'i yedek manifestine kaydedin.
5. Yedeği yerinde düzenlemeyin; yeni sürüm için yeni anlık görüntü oluşturun.

## Geri yükleme prosedürü
İstenen anlık görüntüyü seçin, hash değerini doğrulayın, metadata'yı inceleyin ve Tampermonkey üzerinden elle kurun. Seçilen yedek doğrulanmadan aktif betiğin üzerine yazmayın.

## İngilizce / Türkçe
İngilizce açıklama [README.md](./README.md) dosyasındadır. İki dildeki prosedürler birlikte güncellenmelidir.
