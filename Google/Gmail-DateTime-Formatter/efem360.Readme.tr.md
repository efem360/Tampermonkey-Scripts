# Gmail DateTime Formatter

**Betik:** `Gmail-DateTime-Formatter.js`  
**Platform:** Google / Gmail  
**Sürüm bilgisi:** Kaynak dosya başlığı

## Hangi sorunu çözer?

Gmail'de ileti tarihleri farklı dil ve biçimlerde gösterildiği için tarih/saatleri hızlı karşılaştırmak zorlaşır.

## Platformda tam olarak neyi değiştirir?

İleti listesi ve ileti görünümündeki Gmail tarih/saat metinlerini `DD.MM.YY HH:MM` biçiminde gösterir; ay adlarının farklı dillerde yazılmasını tanımaya çalışır.

## Nasıl çalışır?

Betik, Gmail'in tarih içeren `span[title][aria-label]` öğelerini okur; tarih değerini ayrıştırıp görüntü metnini biçimlendirir. MutationObserver ile Gmail'in sonradan eklediği veya güncellediği öğeleri de izler.

## Nasıl kullanılır?

Gmail'i açıp ileti listesinde veya ileti içinde tarihlerin otomatik dönüştürülmesini bekleyin. Ayrı bir panel, düğme veya klavye kısayolu yoktur.

## Kapsam ve sınırlamalar

Yalnızca `mail.google.com` üzerinde çalışır; boş ve yardım sayfaları hariçtir. Gmail'in tarih metni/DOM yapısı değişirse bazı öğeler tanınmayabilir.

## Kurulum ve güncelleme

Önce Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Bu betiğin yanındaki `Gmail-DateTime-Formatter.js` dosyasını açıp userscript yöneticisine ekleyin. Güncelleme, dosyanın userscript başlığındaki güncelleme adresi üzerinden yapılır.

Kaynak: [Gmail-DateTime-Formatter.js](./Gmail-DateTime-Formatter.js)
