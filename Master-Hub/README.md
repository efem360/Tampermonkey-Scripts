# YouTube Kontrol Merkezi • Master Hub

**Geliştirici:** Kemal Kalender (@efem360)

Bu klasör, YouTube ve YouTube Music için tek panelden yönetilen kullanıcı betiği çalışmasının sürüm alanıdır.

## Ana dosya

`Master-Hub.js` — ana Tampermonkey betiği.

## Durum ve kapsam

Mevcut çalışma; ana Master Hub modüllerini, video hız kontrolünü, otomatik oynatma kontrolünü, üyelere özel içerik filtrelemesini, abone kayıtlarından yararlanan filtre/işaretleme özelliklerini, otomatik soru panelini, temel AI etiket filtresini ve YouTube Music için temel reklam atlama kontrolünü tek panelde toplar.

Bazı özellikler, önceki kaynak betiklerin tüm gelişmiş davranışları bire bir taşınmadan, mevcut teknik açıklamalara göre yeniden oluşturulmuştur. Özellikle YouTube Music'in gelişmiş EQ/önbellek/Opus özellikleri ve Slopout'un InnerTube tabanlı sınıflandırıcısı bu sürümde tam karşılık değildir. Bu nedenle bu sürüm, kaynakların eksiksiz bire bir birleşimi olarak değerlendirilmemelidir.

## Kurulum

Ana betik dosyası GitHub'a eklendikten sonra Tampermonkey üzerinden `Master-Hub.js` dosyasını açıp **Raw** görünümünden kurabilirsiniz.

Panel kısayolu: **Ctrl + Alt + Y**

## Veri güvenliği

Abonelik kayıtları ve kullanıcı ayarları için mevcut depolama anahtarları korunmaya çalışılır. Betiği güncellemeden önce Tampermonkey dışa aktarma/yedekleme özelliğiyle mevcut betik ve ayarlarınızı yedeklemeniz önerilir.

## Test notu

Sözdizimi kontrolü Node.js ile yapılmıştır. YouTube üzerinde tarayıcı içi çalışma testi bu depoda henüz doğrulanmamıştır.
