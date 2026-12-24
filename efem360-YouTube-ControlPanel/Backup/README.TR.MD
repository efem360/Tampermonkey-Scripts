# Yedek Klasörü

## Amaç
Bu klasör, yayımlanmış Master Hub userscript sürümlerinin değiştirilemez ve sürüm numaralı kopyalarını saklar. Yedekler geri dönüş içindir; kurulum hedefi değildir.

## Mevcut yedekler

| Sürüm | Dosya | Git blob SHA |
|---|---|---|
| 2.2.0 | [Master-Hub-2.2.0-backup.user.js](./Master-Hub-2.2.0-backup.user.js) | 4a6d8e45a93331bba2c4017a9979885bac876910 |
| 2.3.2 | [Master-Hub-2.3.2-backup.user.js](./Master-Hub-2.3.2-backup.user.js) | ffc31d1c03b8be62ec99e2f5486085493b3278e1 |
| 2.3.1 | [Master-Hub-2.3.1-backup.user.js](./Master-Hub-2.3.1-backup.user.js) | da8b238da9add49059750ae5cf057e4a29d1db9e |
| 2.3.0 | [Master-Hub-2.3.0-backup.user.js](./Master-Hub-2.3.0-backup.user.js) | b86626519af7e0f12d80a5f62be02c06b3aca781 |

Aktif sürüm, proje kökündeki Master-Hub.user.js dosyasında 2.3.3'tür. 2.2.0 yedeği proje kökünden bu klasöre taşındı ve Git blob SHA değeri değişmedi. 2.3.0, 2.3.1 ve 2.3.2 sürümleri, sonraki sürüm aktif dosyanın yerini almadan önce buraya kopyalandı. Her kopya yeniden alınarak Git blob SHA değerinin önceki aktif dosyayla aynı olduğu doğrulandı.

## Her yeni sürüm için zorunlu prosedür

1. Varsayılan daldaki yayımlanmış Master-Hub.user.js dosyasının tam içeriğini al.
2. Bu klasörde arşivlenecek sürüm numarasını taşıyan Master-Hub-<sürüm>-backup.user.js adlı kopyayı oluştur.
3. Yeni yedeği tekrar al ve Git blob SHA değerini kaynak dosyayla karşılaştır. Yerel kopya varsa SHA-256 da hesapla.
4. Yalnızca doğrulamadan sonra aktif userscript'i, sürüm metadata'sını, panel sürümünü, changelog'u ve iki dildeki README dosyalarını güncelle.
5. Eski yedeklerin tamamını koru. Bir yedeğin üzerine yazma veya yedeği yerinde düzenleme.
6. Arşivlenen sürümü, tarihi, kaynak commit'i ve hash değerini bu rehbere veya proje sorun kaydına yaz.

## Geri yükleme prosedürü

İstenen sürümü seçin, hash değerini doğrulayın, metadata'yı inceleyin ve Tampermonkey üzerinden elle kurun. Seçilen yedek doğrulanmadan aktif betiğin üzerine yazmayın.

## Dil eşleşmesi

Bu dosya Türkçe yedek rehberidir. İngilizce eşleniği README.md dosyasıdır. Yedek envanteri veya prosedürü değiştiğinde iki dosya birlikte güncellenmelidir.


## Lisans kapsamı ve kaynak hakları

Kemal Kalender (efem360) tarafından hakları sahip olunan özgün kod [GPL-3.0-only](../LICENSE) kapsamındadır. Üçüncü taraf kaynakları kendi lisans ve telif bildirimlerini korur. Önceden MIT ile yayımlanan arşiv sürümlerinin hakları geriye dönük değiştirilmez. YouTube kaynaklarının köken incelemesi için [lisans denetimine](https://github.com/efem360/YouTube-Master-Hub/blob/main/docs/LICENSING.md) bakın.
