# Instagram Akış ve Gönderi Genişletici

Instagram'ın masaüstü arayüzünde akış, tekil gönderi ve profil içeriklerinin dar bir kapsayıcı içinde kalmasını azaltmak için CSS tabanlı genişlik kuralları uygular.

## Ne yapar?

- Akış ve gönderi sayfalarındaki belirli kapsayıcıların maksimum genişlik sınırlarını kaldırır.
- Gönderi içeriği, açıklama ve yorum alanlarının kullanılabilir genişliğini artırır.
- Profil ve gönderi görünümünde hedeflenen kapsayıcıları genişletir.
- Stilleri Tampermonkey'in `GM_addStyle` API'siyle ekler; API kullanılamazsa sayfaya bir `style` öğesi ekler.
- Instagram'ın tek sayfa uygulaması yapısında sayfa içeriği değişse de CSS kuralları belge üzerinde etkin kalır.

## Kurulum

[JavaScript dosyasını aç](./efem360-Instagram-Akis-ve-Gonderi-Genisletici.js) ve Tampermonkey üzerinden yükle.

## Teknik bilgiler

- Hedef: `https://www.instagram.com/*` ve `https://instagram.com/*`
- Çalıştırma zamanı: `document-start`
- İzin: `GM_addStyle`
- Çerçevelerde çalışmaz: `@noframes`
- Harici servis, ağ isteği, depolama veya üçüncü taraf betik kullanmaz.

## Uyumluluk ve sınırlamalar

Stil seçicileri Instagram'ın sınıf adlarına ve DOM yapısına bağlıdır. Instagram arayüzünü güncellediğinde bazı seçiciler eşleşmeyebilir ve ilgili genişletme kuralları etkisini kaybedebilir. Betik, `:has()` CSS seçicisini de kullanır; bu seçici güncel Chromium tabanlı tarayıcılarda desteklenir.

Bu betik yalnızca görünüm genişliğini değiştirir; Instagram'ın içerik veya hesap işlevlerini değiştirmez.
