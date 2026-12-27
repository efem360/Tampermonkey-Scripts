# Instagram Sürükleme Çubuğu

**Betik:** `efem360-Instagram-Surukleme-Cubugu.js`  
**Platform:** Instagram  
**Sürüm:** 2.1.11

## Hangi sorunu çözer?

Instagram'ın akış ve Reels oynatıcılarında videonun belirli bir anına hassas biçimde gitmek veya oynatma hızını hızlıca değiştirmek için her zaman yeterli kontrol bulunmayabilir.

## Platformda tam olarak neyi değiştirir?

Desteklenen video alanlarının altına özel bir oynatma çubuğu ekler. Bu çubuk:

- Fare veya dokunmatik işaretçiyle sürüklenerek videoda ileri/geri sarma sağlar.
- Sürükleme sırasında hedef zamanı ve toplam süreyi gösterir.
- Videonun yüklenmiş/buffer edilmiş bölümünü ayrı bir dolgu olarak gösterir.
- Hız menüsünden **0.5x, 0.75x, 1x, 1.25x, 1.5x ve 2x** değerlerini seçmeye izin verir.
- Etkin videoda sol ve sağ ok tuşlarıyla 2 saniyelik geri/ileri atlama sağlar.

## Nasıl çalışır?

Betik, Instagram sayfasındaki video öğelerini bulur ve her uygun video kapsayıcısına özel kontrol çubuğu ekler. Video olayları üzerinden oynatma konumu, yüklenen bölüm ve hız görünümünü günceller. MutationObserver, sayfa içeriği dinamik olarak eklendiğinde yeni videoları tarar; History API ve popstate izleyicileri de Instagram'ın tek sayfa uygulamasındaki gezinmeleri takip eder. Ek olarak düzenli aralıklarla video taraması yapılır.

İşaretçi olayları yakalama aşamasında dinlenir; bu yaklaşım Instagram'ın kendi video kontrollerinin eklenen çubukla etkileşime girmesini engellemeyi amaçlar.

## Nasıl kullanılır?

1. Betiği Tampermonkey gibi bir userscript yöneticisine ekleyin.
2. Instagram'da ana akış, Keşfet, Reels, profil veya gönderi/video sayfasını açın.
3. Videonun altındaki özel çubuğu sürükleyerek istediğiniz zamana gidin.
4. Hız düğmesine tıklayıp listeden oynatma hızını seçin.
5. Etkin video üzerinde metin girişi yapılan bir alan odakta değilken sol/sağ ok tuşlarıyla 2 saniye atlayın.

## Kapsam ve sınırlamalar

- Betik Instagram'ın masaüstü web adreslerinde çalışacak şekilde eşleştirilmiştir.
- Kod; ana sayfa, Keşfet, Reels, tekil profil ve gönderi/reel/video rotalarını hedefler.
- Instagram'ın HTML/DOM yapısına ve video kapsayıcılarının yerleşimine bağlıdır. Instagram arayüz güncellemeleri kontrol çubuğunun konumunu veya görünürlüğünü etkileyebilir.
- Hız seçimi ve diğer durumlar sayfa belleğinde tutulur; kalıcı kullanıcı ayarı veya ayarlar paneli yoktur.
- Sürükleme tamamlandığında video duraklatılmışsa betik yeniden oynatmayı dener.
- Harici API, uzak betik veya ağ servisi çağrısı yapmaz.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `efem360-Instagram-Surukleme-Cubugu.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./efem360-Instagram-Surukleme-Cubugu.js)
