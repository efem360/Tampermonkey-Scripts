# Master Hub 2.3.2 Yedek Sürümü

**Script:** `Master-Hub-2.3.2-backup.user.js`  
**Platform:** YouTube / YouTube Music  
**Version information:** Arşiv sürümü

## What problem does it solve?

2.3.2 sürümünün davranışını ve modül bileşimini kaybetmeden saklamak gerekir.

## What exactly changes on the platform?

Master Hub 2.3.2 arşiv paketidir. Merkezi panelle birlikte abonelik, sohbet, oynatıcı, Music, otomatik özet ve diğer yardımcı modüllerin ayrı userscript bloklarını içerir.

## How does it work?

Çoklu userscript metadata blokları her modülün kendi eşleşme ve izinlerini belirler. Panel ve modüller Tampermonkey depolamasını kullanır; bazı özellikler Gist veya Return YouTube Dislike gibi harici servislere bağlanır.

## How to use it

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Master-Hub-2.3.2-backup.user.js` file and add it to the userscript manager. Updates are handled through the update URL declared in the script metadata.

## Scope and limitations

Arşiv kopyasıdır. Modül çakışmaları, harici servis kesintileri ve YouTube arayüz değişiklikleri sonucu etkileyebilir.

## Source

[Master-Hub-2.3.2-backup.user.js](./Master-Hub-2.3.2-backup.user.js)
