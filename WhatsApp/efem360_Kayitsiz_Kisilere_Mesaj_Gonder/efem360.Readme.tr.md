# WhatsApp Kayıtsız Kişilere Mesaj Gönder

WhatsApp Web üzerinde telefon rehberinizde kayıtlı olmayan bir numara için doğrudan sohbet ekranı açan Tampermonkey betiğidir.

## Ne yapar?

- WhatsApp Web'in sohbet listesi başlığındaki alt gezinme alanına telefon simgeli bir düğme ekler.
- Düğmeye basıldığında ülke koduyla telefon numarası girilebilen bir alan açar.
- Girilen değerdeki rakam dışındaki karakterleri temizler.
- Numara uzunluğunu 7–15 rakam aralığında doğrular.
- Enter tuşuyla WhatsApp'ın telefon numarası üzerinden sohbet başlatma adresine yönlendirir.
- Escape tuşuyla giriş alanını kapatır; alan dışına tıklanınca da kapatır.
- WhatsApp arayüzü yeniden oluşturulduğunda düğmenin eklenmesini MutationObserver ile takip eder.

## Nasıl kullanılır?

1. WhatsApp Web'i açın ve oturumunuzun açık olduğundan emin olun.
2. Sohbet listesindeki telefon simgeli düğmeye tıklayın.
3. Telefon numarasını ülke koduyla birlikte girin. Örnek: `905551234567`.
4. Enter tuşuna basın. WhatsApp ilgili numara için sohbet ekranını açmayı dener.

## Teknik çalışma

Betik, WhatsApp Web'in `header[data-testid="chatlist-header"]` ve `[data-testid="navbar-footer-section"]` alanlarını arar. Düğmeyi, `aria-label="Medya"` düğmesinin bulunduğu alana yerleştirir. Giriş alanı sabit konumlandırılır ve düğmenin ekran koordinatlarına göre sağa veya sola yerleştirilir.

Sohbet açma işlemi şu WhatsApp Web adresine yönlendirme yapar:

`https://web.whatsapp.com/send/?phone=NUMARA&text&type=phone_number&app_absent=0`

## Kapsam ve sınırlamalar

- Numara ülke koduyla girilmelidir; betik ülke kodunu kendisi eklemez.
- Betik yalnızca sohbet ekranını açmayı dener. Mesajı otomatik olarak yazmaz veya göndermez.
- Numaranın WhatsApp hesabına bağlı olup olmadığını önceden sorgulamaz.
- WhatsApp Web'in DOM seçicileri ve arayüz yerleşimi değişirse düğmenin eklenmesi etkilenebilir.
- Numara uzunluğu kontrolü temel biçim doğrulamasıdır; numaranın gerçekten geçerli veya WhatsApp'ta kayıtlı olduğunu kanıtlamaz.

## Teknik bilgiler

- Hedef: `https://web.whatsapp.com/*`
- Sürüm: 2.2.0
- Çalıştırma zamanı: `document-idle`
- İzin: `@grant none`
- Çerçevelerde çalışmaz: `@noframes`
- Harici kütüphane veya ağ isteği kullanmaz.

## Kaynak dosya

[JavaScript dosyasını aç](./efem360-WhatsApp-Kayitsiz-Kisilere-Mesaj-Gonder.js)
