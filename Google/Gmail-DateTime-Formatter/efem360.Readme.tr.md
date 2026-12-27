# Gmail DateTime Formatter

**Betik:** `Gmail-DateTime-Formatter.js`  
**Platform:** Google / Gmail

## Hangi sorunu çözer?

Gmail'de tarihler farklı dil ve biçimlerde gösterildiğinden iletilerin zamanını hızlı karşılaştırmak zorlaşır.

## Platformda tam olarak neyi değiştirir?

Gmail ileti listesi ve ileti görünümündeki tarih/saat metinlerini `DD.MM.YY HH:MM` biçimine dönüştürür; farklı dillerdeki ay adlarını tanımaya çalışır.

## Nasıl çalışır?

`span[title][aria-label]` tarih öğelerini ayrıştırır. MutationObserver, Gmail'in sonradan eklediği veya güncellediği tarih öğelerini de yeniden işler.

## Nasıl kullanılır?

Gmail'i açın. Tarihler otomatik biçimlendirilir; ayrıca düğme, panel veya kısayol kullanmanız gerekmez.

## Kapsam ve sınırlamalar

Yalnızca mail.google.com kapsamındadır. Gmail tarih öğelerinin HTML yapısı değişirse bazı tarihlerin tanınması etkilenebilir.

## Kurulum ve güncelleme

Tampermonkey gibi bir userscript yöneticisinin kurulu ve etkin olduğundan emin olun. Yanındaki `Gmail-DateTime-Formatter.js` dosyasını userscript yöneticisine ekleyin. Güncellemeler betiğin metadata başlığındaki güncelleme adresinden alınır.

[Kaynak dosyası](./Gmail-DateTime-Formatter.js)
