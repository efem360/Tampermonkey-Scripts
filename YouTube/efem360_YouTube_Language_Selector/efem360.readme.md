# YouTube Language Selector

**Script:** `efem360-YouTube-Language-Selector.js`  
**Platform:** YouTube

## Problem addressed

Changing the YouTube interface language may require navigating account or cookie settings.

## What it changes on the platform

Provides a control that changes the `hl` language preference in the YouTube URL.

## How it works

Applies the selected language code to the `hl` URL parameter; YouTube's own preference system determines the interface language.

## How to use

Use the language control provided on YouTube. The selection is applied through the `hl` parameter.

## Scope and limitations

Changes interface language only; it does not change audio, subtitles or country/region. Supported YouTube language codes apply.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Language-Selector.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Language-Selector.js)
