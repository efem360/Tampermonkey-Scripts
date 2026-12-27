# Gmail DateTime Formatter

**Script:** `Gmail-DateTime-Formatter.js`  
**Platform:** Google / Gmail  
**Version information:** Kaynak dosya başlığı

## What problem does it solve?

Gmail'de ileti tarihleri farklı dil ve biçimlerde gösterildiği için tarih/saatleri hızlı karşılaştırmak zorlaşır.

## What exactly changes on the platform?

İleti listesi ve ileti görünümündeki Gmail tarih/saat metinlerini `DD.MM.YY HH:MM` biçiminde gösterir; ay adlarının farklı dillerde yazılmasını tanımaya çalışır.

## How does it work?

Betik, Gmail'in tarih içeren `span[title][aria-label]` öğelerini okur; tarih değerini ayrıştırıp görüntü metnini biçimlendirir. MutationObserver ile Gmail'in sonradan eklediği veya güncellediği öğeleri de izler.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Gmail-DateTime-Formatter.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Yalnızca `mail.google.com` üzerinde çalışır; boş ve yardım sayfaları hariçtir. Gmail'in tarih metni/DOM yapısı değişirse bazı öğeler tanınmayabilir.

## Source

[Gmail-DateTime-Formatter.js](./Gmail-DateTime-Formatter.js)
