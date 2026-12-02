# Katkı Rehberi

Bu belge efem360 YouTube Kontrol Paneli projesine değişiklik önerme, inceleme ve katkı gönderme kurallarını tanımlar. Master Hub veya kaynak betiklerini değiştirmeden önce okuyun.

## Kodu değiştirmeden önce
1. Kök README dosyasını, Kaynaklar envanterini ve Docs içindeki ilgili mimari/modül belgelerini okuyun.
2. Bilinen işleri tekrar etmemek için Sorunlar.txt ve güncel yol haritasını inceleyin.
3. Etkilenen betiği, modülü, hostu ve kullanıcıya görünen davranışı belirleyin.
4. Değişiklik yapmadan önce mevcut uygulamayı inceleyin; değişiklik açıkça gerektirmedikçe mevcut davranışı koruyun.
5. Korunan `Master-Hub-2.2.0-backup.user.js` dosyasını değiştirmeyin.

## Kod ve userscript metadata
- Userscript metadata başlığını koruyun; @match, @exclude, @run-at, @grant, @connect, @require, @updateURL ve @downloadURL alanlarını doğru tutun.
- Gerekli en az sayıda izin ve ağ hostu isteyin.
- Her harici bağımlılığı ve ağ hedefini açıklayın.
- Genel ad alanı çakışmalarından kaçının; projeye özel önekler ve benzersiz depolama anahtarları kullanın.
- Başlatma işlemini yinelenmeye dayanıklı tasarlayın.
- Her modül olay dinleyicileri, gözlemciler, zamanlayıcılar, stiller, DOM düğümleri ve kancalar için kesin temizleme sağlamalıdır.
- YouTube SPA gezinmesini ve değişen DOM yapısını sınırsız polling veya tekrarlı tarama olmadan yönetin.
- Tanılama için gerekli hataları sessizce yutmayın.

## Test gereksinimleri
- Değiştirilen her betik için JavaScript sözdizimi kontrolü çalıştırın.
- Mümkün olduğunda etkilenen modülü Tampermonkey kurulu gerçek tarayıcıda test edin.
- Etkinleştirme, devre dışı bırakma, yeniden etkinleştirme, yenileme, SPA gezinmesi ve temizliği test edin.
- Yapılamayan testleri Test edilmedi olarak kaydedin; statik kontrolü uçtan uca test gibi göstermeyin.
- Davranış değiştiğinde veya kusur bulunduğunda test senaryolarını ve sorun kaydını güncelleyin.

## Dokümantasyon ve pull request
- İngilizce ve Türkçe dokümantasyonu birlikte güncelleyin.
- Kullanıcıya görünen değişiklikleri her iki değişiklik günlüğüne ekleyin.
- Yol haritası durumunu yalnızca gerçek ilerlemeye göre güncelleyin.
- Pull request açıklamasında gerekçeyi, uygulamayı, riski, izin/ağ etkisini ve test kanıtını belirtin.
- Değişiklikleri odaklı tutun; ilgisiz yeniden düzenlemelerden kaçının.

## Üçüncü taraf kodu
Gerekli telif hakkı ve lisans bildirimlerini koruyun. Üçüncü taraf betiklerini yeniden dağıtmadan veya değiştirmeden önce upstream kaynağı ve lisansı belirleyin. Depodaki GPL-3.0 lisansının üçüncü taraf bileşenlerin özgün koşullarını geçersiz kıldığını varsaymayın.
