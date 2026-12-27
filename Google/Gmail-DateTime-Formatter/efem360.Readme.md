# Gmail DateTime Formatter

**Script:** `Gmail-DateTime-Formatter.js`  
**Platform:** Google / Gmail

## Problem addressed

Gmail displays message dates in different locale-specific formats, making timestamps harder to compare.

## What it changes on the platform

Reformats dates and times in Gmail message lists and message views as `DD.MM.YY HH:MM`, with recognition for month names in multiple languages.

## How it works

Finds Gmail date elements matching `span[title][aria-label]`, parses their date values and rewrites the displayed text. A MutationObserver handles elements Gmail inserts or updates later.

## How to use

Open Gmail. Matching dates are reformatted automatically; there is no separate button, panel or keyboard shortcut.

## Scope and limitations

Runs on mail.google.com only. Changes to Gmail's date-element markup may prevent some dates from being detected.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `Gmail-DateTime-Formatter.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./Gmail-DateTime-Formatter.js)
