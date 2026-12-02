# Mimari Genel Bakış

## Amaç
Bu belge Master Hub userscript'inin üst düzey yapısını ve panel, modül kaydı, modül çalıştırıcıları ve kaynak betikler arasındaki hedef sınırları açıklar. Bir bakım kılavuzudur; her davranışın doğru uygulandığına dair garanti değildir.

## Çalışma zamanı katmanları
1. **Userscript başlangıcı:** Tampermonkey betiği tanımlı YouTube alan adlarında ve metadata'da belirtilen zamanda yükler.
2. **Alan adı ve ortam kontrolleri:** Kod geçerli hostname ve sayfa bağlamının desteklenip desteklenmediğini belirler.
3. **Modül kaydı:** `MODULES` tanımı kullanılabilir modülleri, etiketleri, varsayılanları ve ayar yeteneklerini açıklar.
4. **Kalıcı durum:** Tampermonkey depolaması modül etkinlik durumlarını ve özellik ayarlarını sayfa yüklemeleri arasında saklar.
5. **Kontrol paneli:** Arayüz modülleri, anahtarları, ayarları ve durum bildirimlerini gösterir.
6. **Yerleşik modül uygulamaları:** Doğrudan Master Hub içinde yazılmış işlevler.
7. **Entegre kaynak çalıştırıcıları:** Seçilen bağımsız kaynak betik mantığını Hub içinde çalıştıran adaptörler.
8. **Temizleme/yaşam döngüsü katmanı:** Modülün oluşturduğu her kaynağın sahibidir ve kapatıldığında serbest bırakır.

## Modül yaşam döngüsü sözleşmesi
Hedeflenen sözleşme:
- `start(context)` tek bir modül örneğini başlatır ve temizleme fonksiyonu döndürür veya kaydeder.
- `stop()` temizliği tam bir kez çağırır ve mümkün olduğunda sayfayı modül öncesi durumuna döndürür.
- Çalışan modülün tekrar başlatılması yinelenen kaynak oluşturmamalıdır.
- Başlatma başarısız veya yarım kalırsa o ana kadar oluşturulan kaynaklar geri alınmalıdır.
- Asenkron başlatma modül kapatıldıktan sonra tamamlanırsa oluşturduğu kaynaklar hemen temizlenmelidir.
- Temizlik; olay dinleyicilerini, MutationObserver'ları, interval/timeout'ları, eklenen DOM öğelerini, stilleri, yamalanan metotları ve ağ kancalarını kapsamalıdır.

**2.3.0 sürümündeki bilinen sınırlama:** entegre çalıştırıcı temizleme geri çağrılarını tutarlı biçimde saklamıyor. Kök dizindeki Sorunlar.txt içindeki BUG-001 kaydına bakın. Yukarıdaki yaşam döngüsü sözleşmesi hedef mimaridir; mevcut sürümün bunu karşıladığı iddiası değildir.

## Gezinme modeli
YouTube istemci taraflı gezinme kullanır. Modüller tam sayfa yenilemesi varsaymadan rota değişimlerini ve DOM yenilenmesini yönetmelidir. Modül yalnızca ihtiyaç duyduğu olaylara abone olmalı, maliyetli yeniden taramaları geciktirmeli ve kapatılırken aboneliklerini kaldırmalıdır.

## Depolama modeli
Ad alanı içeren, modüle özel anahtarlar kullanın. Varsayılanları, değer türlerini, geçiş davranışını ve sıfırlama kurallarını belgeleyin. Açık bir adaptör yönetmiyorsa bağımsız kaynak betiklerinin aynı anahtarı paylaşmasını önleyin.

## Bağımlılık ve ağ sınırları
Her modül şunları belgelemelidir:
- Gerekli Tampermonkey izinleri.
- İzin verilen ağ hostları ve uç noktaları.
- Uzak `@require` bağımlılıkları.
- `unsafeWindow`, fetch/XHR veya sayfa API yamalarının kullanımı.
- Üçüncü taraflara gönderilen veriler ve bunların hesap/gezinme bağlamı içerip içermediği.

## Güncel sürüm yapısı
Master Hub 2.3.0; altı yerleşik ve 12 entegre kaynak modülü olmak üzere 18 modül olarak belgelenmiştir. Kaynak envanterinde 2.3.0'a entegre edilmemiş ek bağımsız betikler vardır. Güncel envanter ve sınırlamalar için kök README ve Kaynaklar/README.md dosyalarına bakın.

## Değişiklik yönetimi
Mimari değiştiğinde bu dosyayı ve ARCHITECTURE.md'nin Türkçe/İngilizce eşini birlikte güncelleyin. Modül sorumlulukları veya yaşam döngüsü değiştiğinde MODULES belgelerini de güncelleyin.
