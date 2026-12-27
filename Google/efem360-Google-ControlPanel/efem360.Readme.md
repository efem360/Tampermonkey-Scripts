# efem360 Google Control Panel

**Script:** `efem360-Google-ControlPanel.js`  
**Platform:** Google / Gmail

## Problem addressed

Using advanced search operators and helper tools separately can slow down Google research workflows.

## What it changes on the platform

Adds a central panel to Google Search with advanced search/OSINT operators, panel-language controls, translation, currency conversion and flight-link preparation tools.

## How it works

Injects the panel and interactive controls into Google Search. It stores preferences through the userscript manager, falling back to localStorage, and can contact external translation and currency services.

## How to use

Open the panel on a Google Search page, choose a tool and fill in its fields. Start search, copy, translation or conversion actions from the corresponding controls.

## Scope and limitations

Some tools require network access to Google Translate and PiyasaDöviz services. External service availability, responses and data freshness affect results.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-Google-ControlPanel.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-Google-ControlPanel.js)
