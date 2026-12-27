# YouTube Subscription Filter

**Script:** `efem360-YouTube-Subscription-Feed-Filter.js`  
**Platform:** YouTube

## Problem addressed

Videos from channels you do not follow can clutter the home page, Explore and watch recommendations.

## What it changes on the platform

Filters home, recommendation and Explore feeds against the subscription list, with synchronization and a subscribed-only mode.

## How it works

Stores subscription data in userscript storage, synchronizes it from the subscriptions page and compares channel details on video cards.

## How to use

Use the script's controls on YouTube to synchronize subscriptions and enable filtering. Turn the mode off to restore the regular feed.

## Scope and limitations

Initial synchronization requires access to your YouTube subscriptions. Cards without channel data may not be classified correctly.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Subscription-Feed-Filter.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Subscription-Feed-Filter.js)
