<div align="center">

# ✦ efem360 Google Control Panel

**An advanced, multilingual Google Search enhancement toolkit for Tampermonkey.**

[![Platform: Google](https://img.shields.io/badge/Platform-Google-4285F4?style=for-the-badge&logo=google&logoColor=white)](#guide-requirements)
[![Userscript](https://img.shields.io/badge/Runtime-Userscript-0F766E?style=for-the-badge)](#guide-requirements)
[![Version 4.2.0](https://img.shields.io/badge/Version-4.2.0-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-7C3AED?style=for-the-badge)](#guide-license)

[Installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js) · [Features](#guide-features) · [Architecture](#guide-implementation) · [Troubleshooting](#guide-troubleshooting) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360.readme.tr.md)

**Kemal Kalender · efem360**

**4.2.0 development candidate:** Privacy correction verified in a controlled Firefox test; independent review and stable publication are still pending.

</div>

---

## 📖 Table of contents

- [1. About the project](#guide-project)
- [2. Features](#guide-features)
  - [Modules](#chapter-features-1)
  - [Language System](#chapter-features-2)
  - [1. Advanced Google Search](#chapter-features-3)
  - [2. Advanced Search Filters](#chapter-features-4)
  - [3. Discover Center](#chapter-features-5)
  - [4. Football Center](#chapter-features-6)
  - [5. AI Center](#chapter-features-7)
  - [6. Language Translation](#chapter-features-8)
  - [7. Currency Converter](#chapter-features-9)
  - [8. Flight Search](#chapter-features-10)
  - [9. Hotel Search](#chapter-features-11)
  - [10. System Information](#chapter-features-12)
  - [11. Search and Activity History](#chapter-features-13)
  - [12. Google Tools](#chapter-features-14)
- [3. Supported pages and requirements](#guide-requirements)
- [4. Installation and updates](#guide-installation)
- [5. Usage and configuration](#guide-usage)
- [6. Architecture and source reference](#guide-implementation)
- [7. Permissions, data and privacy](#guide-privacy)
  - [16. Tampermonkey Permissions](#chapter-privacy-1)
  - [17. Data Storage](#chapter-privacy-2)
  - [18. External Data Sources](#chapter-privacy-3)
  - [19. User Data](#chapter-privacy-4)
- [8. Compatibility and limitations](#guide-limits)
- [9. Troubleshooting](#guide-troubleshooting)
  - [22. The Panel Does Not Open](#chapter-troubleshooting-1)
  - [23. Language Switching Does Not Work](#chapter-troubleshooting-2)
  - [24. Translation Does Not Work](#chapter-troubleshooting-3)
  - [25. Currency Data Is Not Displayed](#chapter-troubleshooting-4)
  - [26. History Records Are Missing](#chapter-troubleshooting-5)
- [10. Verification scenarios](#guide-verification)
- [11. Maintenance and version history](#guide-maintenance)
  - [v4.2.0](#chapter-maintenance-1)
  - [v4.1.7](#chapter-maintenance-2)
  - [v4.1.2](#chapter-maintenance-3)
  - [v4.1.0](#chapter-maintenance-4)
  - [v4.0.0](#chapter-maintenance-5)
  - [v3.0.0](#chapter-maintenance-6)
  - [Contributing](#chapter-maintenance-7)
- [12. License and project links](#guide-license)

---

<a id="guide-project"></a>

## 🔎 1. About the project

<a id="chapter-project-1"></a>

### Overview

efem360 Google Control Panel is a Tampermonkey userscript that enhances Google Search with advanced query-building tools, search operators, precision filters, and integrated research utilities.

Instead of manually constructing complicated search expressions or switching between multiple websites, users can manage many search and research operations through a single floating panel.

#### Key Highlights

- **Advanced Search Builder:** Create complex Google search queries using an organized interface.
- **Search Operators:** Combine supported Google operators and logical expressions.
- **Precision Filters:** Refine searches by domain, URL path, file type, excluded terms, dates, country, and language.
- **OSINT Research Tools:** Access search shortcuts and tools useful for open-source research.
- **Integrated Utilities:** Use translation, currency conversion, flight search, hotel search, and football-related search shortcuts.
- **Multilingual Interface:** Use the panel in more than 130 interface languages.
- **Search History:** Review supported operations and export records in CSV or TXT format.
- **Seamless Integration:** Access the panel directly from Google Search through a floating interface.

<a id="chapter-project-2"></a>

### 📌 About the Project

**efem360 Google Control Panel** is a userscript that integrates directly into Google Search, bringing advanced search operators, query-building tools, filters, and various utility services together in a single control panel.

The primary goal of the project is to make Google searches easier to manage and to consolidate different search tools within a single interface.

Instead of manually writing complex Google search queries, users can build them using visual controls, preview queries in real time, and apply their preferred filters.

The project is more than just a Google search shortcut. It is a comprehensive browser panel that combines search, discovery, translation, currency conversion, flights, accommodation, history, and utility tools.

#### Main Objectives

- Simplify Google search operations.
- Manage advanced search operators through a visual interface.
- Automatically build complex search queries.
- Control search filters from a single location.
- Provide quick access to different Google services.
- Combine utility tools within the same panel.
- Offer a multilingual user interface.
- Keep the user experience as simple and functional as possible.


---

<a id="guide-features"></a>

## ✨ 2. Features

<a id="modules"></a>
<a id="chapter-features-1"></a>

### Modules

| Module | Description |
|---|---|
| Advanced Search | Build and manage detailed Google search queries |
| Search Operators | Use supported Google search operators |
| Search Filters | Refine results with advanced search parameters |
| Discover Center | Access Google search categories and useful shortcuts |
| Football Center | Search football leagues, fixtures, results, and teams |
| AI Center | Quick links to popular AI services |
| Translation | Translate text between supported languages |
| Currency Converter | View currency data from Google, free market, and supported banks |
| Flight Search | Generate Google Flights search links |
| Hotel Search | Generate Google Travel accommodation search links |
| System Information | View browser, platform, screen, timezone, and public IP information |
| Search History | Review, manage, and export supported operations |
| Google Tools | Access commonly used Google services |

<a id="language-system"></a>
<a id="chapter-features-2"></a>

### Language System

efem360 Google Control Panel includes a multilingual interface with more than 130 language options. Users can select their preferred interface language directly from the panel.

#### Supported Languages

| | | | |
|---|---|---|---|
| Afrikaans | Albanian (Shqip) | Amharic | Arabic |
| Armenian | Assamese | Aymara | Azerbaijani |
| Bambara | Basque | Belarusian | Bengali |
| Bhojpuri | Bosnian | Bulgarian | Burmese |
| Catalan | Cebuano | Chinese (Simplified) | Chinese (Traditional) |
| Chichewa | Corsican | Croatian | Czech |
| Danish | Dhivehi | Dogri | Dutch |
| English | Esperanto | Estonian | Ewe |
| Filipino | Finnish | French | Frisian |
| Galician | Georgian | German | Greek |
| Guarani | Gujarati | Haitian Creole | Hausa |
| Hawaiian | Hebrew | Hmong | Hungarian |
| Icelandic | Igbo | Ilocano | Indonesian |
| Irish | Italian | Japanese | Javanese |
| Kannada | Kazakh | Khmer | Kinyarwanda |
| Konkani | Korean | Krio | Kurdish |
| Kyrgyz | Lao | Latin | Latvian |
| Lingala | Lithuanian | Luganda | Luxembourgish |
| Macedonian | Maithili | Malagasy | Malay |
| Malayalam | Maltese | Maori | Marathi |
| Meitei (Manipuri) | Mizo | Mongolian | Nepali |
| Norwegian | Nyanja | Odia | Oromo |
| Pashto | Persian | Polish | Portuguese |
| Punjabi | Quechua | Romanian | Russian |
| Samoan | Sanskrit | Scottish Gaelic | Serbian |
| Sesotho | Sesotho sa Leboa | Shona | Sindhi |
| Sinhala | Slovak | Slovenian | Somali |
| Spanish | Sundanese | Swahili | Swedish |
| Tajik | Tamil | Tatar | Telugu |
| Thai | Tigrinya | Tsonga | Turkish |
| Turkmen | Twi | Ukrainian | Urdu |
| Uyghur | Uzbek | Vietnamese | Welsh |
| Xhosa | Yiddish | Yoruba | Zulu |

**Additional option:** Automatic language detection.

The selected interface language is saved and can be changed from the panel's language selection area.

---

[Installation Guide](#installation) · [Features](#features) · [Privacy](#guide-privacy) · [Releases](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel)

<a id="chapter-features-3"></a>

### 1. Advanced Google Search

The core module of the panel allows users to build Google search queries using advanced operators.

Users can combine different search parameters, create queries through visual controls, and perform searches directly on Google.

#### Supported Search Operators

| Operator | Description |
|---|---|
| `intitle:` | Search for words in page titles |
| `allintitle:` | Search for all specified words in page titles |
| `inurl:` | Search for words in URLs |
| `allinurl:` | Search for all specified words in URLs |
| `intext:` | Search for words in page content |
| `allintext:` | Search for all specified words in page content |
| `define:` | Search for a word or term definition |
| `source:` | Search within a specific news source |

Some operators are converted into the format supported by Google while the query is being built.

#### Query Logic and Utility Functions

- Exact phrase search.
- OR operator.
- AROUND(3) proximity search.
- Wildcard (`*`) support.
- Query grouping.
- Combining multiple operators.
- Live query preview.

#### Live Query Preview

Search parameters selected in the panel are displayed instantly in the generated query.

This allows users to:

- View the generated query before searching.
- Check active parameters.
- Track filters added to the query.
- Remove unwanted parameters.
- Easily review the final query.

The query-building interface is designed to make complex search combinations easier to understand.

<a id="chapter-features-4"></a>

### 2. Advanced Search Filters

Various filters are available to provide greater control over search operations.

#### Site Filter

Allows searches to be restricted to a specific website or domain.

Example:

```text
site:example.com
```

#### URL Path Filter

Helps search within a specific URL path or directory.

#### Excluded Words

Words that should not appear in search results can be excluded from the query.

#### File Type Filter

Searches can be performed according to specific file extensions.

Supported file categories include:

- Documents.
- Spreadsheets.
- Presentations.
- Archive files.
- Image and design files.
- Audio and video files.
- Data and software files.

Example file extensions:

```text
pdf
doc
docx
xls
xlsx
ppt
pptx
zip
rar
7z
jpg
png
mp3
mp4
csv
json
xml
sql
```

#### Date Filters

- Start date.
- End date.
- Search for content published within a specific date range.

#### Country and Google Domain Selection

- Select a country through its Google domain.
- Extensive country and domain list.
- Detect the active Google domain.
- Manual country selection.

#### Result Language

Supported language filters can be used to specify the language of Google search results.

#### Search Modes

The panel provides different Google search modes:

- Standard web search.
- Forum search.
- AI-powered search.

#### Additional Google Filters

- Disable personalized results.
- Show only exact-match results.
- Sort results by date.

<a id="chapter-features-5"></a>

### 3. Discover Center

The Discover section provides quick access to different Google services and predefined search categories.

Available shortcuts:

| Tool | Function |
|---|---|
| Maps | Location and place searches |
| Weather | Weather queries |
| Images | Image search |
| Videos | Video search |
| News | News search |
| Shopping | Product search |
| Calculator | Mathematical calculations |
| Google Trends | Search trends |
| Stocks | Financial searches |
| Unit Conversion | Measurement unit conversion |
| Books | Book search |
| Google Scholar | Academic publication search |
| Patents | Patent search |
| Calories | Food and calorie searches |
| Color | Color search |
| Games | Game searches |

These tools redirect users to the relevant Google services or Google search results.

When the search field is empty, some predefined searches use Ankara as the default location.

<a id="chapter-features-6"></a>

### 4. Football Center

The Football Center is a shortcut section that provides quick access to information about football matches, leagues, and teams.

#### Supported Searches

- League standings.
- Fixtures.
- Upcoming matches.
- Live matches.
- Match results.
- Team statistics.
- Transfers.
- UEFA Champions League.
- Süper Lig.
- Premier League.
- La Liga.
- Serie A.
- Bundesliga.
- International matches.

This section searches for relevant football information through Google. It is not an independent live-score or statistics database.

<a id="chapter-features-7"></a>

### 5. AI Center

Quick access to different AI services is available directly from the panel.

Supported services:

| Service | Link |
|---|---|
| ChatGPT | https://chatgpt.com/ |
| Google Gemini | https://gemini.google.com/ |
| DeepSeek | https://chat.deepseek.com/ |
| Claude | https://claude.ai/ |
| Microsoft Copilot | https://copilot.microsoft.com/ |
| Perplexity | https://www.perplexity.ai/ |

**Important:** This section consists of shortcuts that redirect users to the websites of the respective services. AI models do not run directly inside the userscript.

<a id="chapter-features-8"></a>

### 6. Language Translation

The translation section allows users to translate text into different languages.

#### Features

- Source language selection.
- Target language selection.
- Automatic source language detection.
- Quick language swapping.
- Text input field.
- Translation operation.
- Result display.
- Copy translation.
- Extensive language support.

#### Translation System

Translation operations are performed through the Google Translate service endpoint:

```text
https://translate.googleapis.com/
```

Translation requests contain the text entered by the user and the selected language information.

The translation operation may fail if the translation service is unavailable.

**Privacy note:** Only the entered text you explicitly confirm on Translate is sent to Google Translate. Avoid confidential or sensitive text. Language-pack requests use clean default UI labels, excluding history, searches, entered text, results and system values.

<a id="chapter-features-9"></a>

### 7. Currency Converter

The Currency Converter allows users to convert between currencies using exchange-rate information obtained from different data sources.

#### Data Sources

- Google Search.
- Free market.
- Banking sources.

#### Supported Banking Sources

- Akbank.
- Albaraka Türk.
- Alternatif Bank.
- Anadolubank.
- DenizBank.
- Destekbank.
- Dünya Katılım.
- Emlak Katılım.
- Enpara.
- Fibabanka.
- Garanti BBVA.
- Halkbank.
- HSBC.
- ING.
- İş Bankası.
- Kuveyt Türk.
- QNB.
- Şekerbank.
- TEB.
- Türkiye Finans.
- VakıfBank.
- Vakıf Katılım.
- Yapı Kredi.
- Ziraat Bankası.
- Ziraat Katılım.

#### Currency Features

- Data source selection.
- Free market option.
- Bank-specific data selection.
- Buying rates.
- Selling rates.
- Dynamic currency list.
- Currency conversion.
- Display of source information.
- Display of data timestamps.
- Exchange-rate refresh only on explicit user action.
- Error notifications when data cannot be retrieved.

#### Data Source

Piyasadöviz data service:

```text
https://www.piyasadoviz.com/eklenti/veri.json
```

The rate request runs only after the refresh button and confirmation. Opening the panel, changing a source or generating a language pack does not automatically contact the rate service; amount and history are not sent.

#### About Data Accuracy

Exchange-rate values depend on the selected data source.

Due to the provider's update frequency, availability, and bank pricing policies, displayed values may differ from actual transaction prices.

Therefore, displayed values should not be considered a guarantee of final transaction or investment prices.

<a id="chapter-features-10"></a>

### 8. Flight Search

The flight search section creates Google Flights links using information selected by the user.

#### Supported Fields

- Departure location.
- Destination.
- Departure date.
- Return date.
- One-way flight.
- Round-trip flight.
- Number of passengers.
- Cabin class.
- Language selection.
- Currency selection.

#### Passenger Options

Users can select between 1 and 9 passengers.

#### Cabin Classes

- Economy.
- Premium Economy.
- Business.
- First.

#### Additional Features

- Date validation.
- Flight URL generation.
- Copy generated URL.
- Search through Google Flights.

**Note:** This section does not purchase flight tickets or make reservations. It opens the Google Flights search page.

<a id="chapter-features-11"></a>

### 9. Hotel Search

The hotel search section creates accommodation search links through Google Travel.

#### Supported Fields

- City or location.
- Check-in date.
- Check-out date.
- Number of guests.
- Currency.

#### How It Works

A Google Travel search link is generated using the information specified by the user.

**Note:** Hotel reservations and payment transactions are not performed.

<a id="chapter-features-12"></a>

### 10. System Information

The system information section displays general information about the browser and device.

#### Displayed Information

- Public IP address.
- Browser information.
- Operating system/platform.
- Screen resolution.
- Browser language.
- Time zone.

#### IP Lookup System

Public IP lookup is performed only after selecting Show IP address and confirming the service connection. The following services may be used:

```text
https://api.ipify.org/?format=json
https://api64.ipify.org/?format=json
https://ipwho.is/
```

During the consented lookup, alternatives may be tried if the first service fails; requests omit credentials and referrer information.

**Important:** The IP address displayed here is the public IP address of the internet connection. It is not the local network IP address and does not represent a complete analysis of all network connections on the device.

<a id="chapter-features-13"></a>

### 11. Search and Activity History

Supported operations performed through the panel can be viewed in the history section.

#### History Records

- Search operations.
- Discover operations.
- Football searches.
- Currency operations.
- Translation operations.
- Operation dates.
- Operation times.

#### History Management

- Group records by day.
- Delete individual records.
- Delete records for a specific day.
- Clear all history.
- Export daily records.
- Export all history.

#### Export Formats

- CSV.
- TXT.

CSV files may contain fields such as date, time, search or operation information, and the associated URL.

#### History Limit

A maximum of 100 records are kept in the history list.

**Storage Note:** History records are stored in `sessionStorage`, so they depend on the browser session and tab lifecycle. This is not a permanent cloud history or a cross-device synchronization system.

<a id="chapter-features-14"></a>

### 12. Google Tools

Shortcuts to Google services are collected in one place within the panel.

#### Communication and Accounts

- Gmail.
- Google Messages.
- Google Contacts.

#### Files and Productivity

- Google Drive.
- Google Photos.
- Google Docs.
- Google Sheets.
- Google Slides.
- Google Keep.
- Google Forms.
- Google Calendar.
- Google Tasks.
- Google One.

#### Media and Discovery

- YouTube.
- YouTube Music.
- Google Lens.
- Google Earth.

#### Security and Account Management

- Google Security.
- Privacy settings.
- Account activity.
- Password Manager.
- Google Takeout.
- Google Pay.
- Google Account management.
- Add account.
- Create account.

#### Browser Tools

- Chrome download.
- Chrome offline installer download.
- Chrome Web Store.

This section redirects users to the corresponding Google service pages.


---

<a id="guide-requirements"></a>

## 🖥️ 3. Supported pages and requirements

| Requirement | Value in the source header |
|---|---|
| Page matches | `https://www.google.com/*`, `https://www.google.com.tr/*` |
| Excluded pages | `https://www.google.com/recaptcha/*`, `https://www.google.com.tr/recaptcha/*`, `https://www.google.com/sorry/*`, `https://www.google.com.tr/sorry/*` |
| Startup phase | `document-idle` |
| Requested grants | `GM_getValue`, `GM_setValue`, `GM_xmlhttpRequest` |

With Tampermonkey, Violentmonkey or Greasemonkey, check that your manager supports the exact API names requested by the header. This header declares legacy GM APIs. Managers that only expose modern GM APIs may need an adaptation.


---

<a id="guide-installation"></a>

## 📥 4. Installation and updates

1. Enable a userscript manager that supports the grants in the script header.
2. [Open the JavaScript installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js). This link opens the raw file directly.
3. If your manager opens an installer, review the script name, version `4.2.0`, site matches and grants before confirming. If the browser displays plain text, use the same URL in the manager’s install-from-URL or import option.
4. Reload a matching page and try the [usage scenario](#guide-usage).

To browse the code on GitHub first, open the [source file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js). The **Raw** button there opens the same installation file. This candidate does not declare development-branch `@updateURL` or `@downloadURL` entries; the stable publication source is updated after review.

<a id="installation"></a>
<a id="chapter-installation-1"></a>

### 🚀 Installation

#### Requirements

The following are required to run the project:

- A supported desktop or mobile browser.
- The Tampermonkey browser extension.
- An internet connection.

#### 1. Install Tampermonkey

First, install the Tampermonkey extension in your browser.

https://www.tampermonkey.net/

#### 2. Install the Userscript

Open the following link to access the installation page:

**[Install efem360 Google ControlPanel](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js)**

Click **Install** on the Tampermonkey installation screen.

#### 3. Getting Started

After installation, open or refresh a Google Search page.

The panel can be opened using the control button located in the bottom-right corner of the page.

<a id="chapter-installation-2"></a>

### 🔄 Update System

The project is updated through a single, stable userscript file.

Stable import URL (publication after review):

```text
https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js
```

**Important:** A separate JavaScript file is not created for every new release. The contents of the same file are updated, and the `@version` value in the userscript header is changed.

For example:

```javascript
// @version      4.2.0
```

This value is changed to the new version number for the next release.

This candidate does not declare `@updateURL` or `@downloadURL`; the installation source's update mechanism is used after stable publication.

Version history and published releases:

https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel


---

<a id="guide-usage"></a>

## 🎛️ 5. Usage and configuration

1. Try a search operator in the panel and switch the panel language.
2. **Expected result.** The query uses the expected operator and the panel labels change language.

<a id="chapter-usage-1"></a>

### 13. Multilingual Interface

The panel is designed with Turkish as its default language.

#### Language System Features

- Turkish interface on first launch.
- Interface language package support for more than 130 languages.
- Saving the user's language selection.
- Loading language packages when needed.
- Caching loaded language packages.
- Fallback to Turkish when a language package is unavailable.

#### How Language Packages Work

Interface language packages can be retrieved from an external source when needed and stored on the user's side.

This system aims to prevent all language packages from being downloaded again every time the panel is opened.

The interface language is independent of the source and target languages used in the translation section.

<a id="chapter-usage-2"></a>

### 14. Panel Controls

| Shortcut | Function |
|---|---|
| `Ctrl + Shift + O` | Open or close the panel |
| `Esc` | Close the panel |

The panel can also be opened and closed using the control button in the bottom-right corner.

The minimize and close controls in the panel header can be used to manage the interface.


---

<a id="guide-implementation"></a>

## 🏗️ 6. Architecture and source reference

<a id="chapter-implementation-1"></a>

### 15. Runtime Environment

The project is a JavaScript-based Tampermonkey userscript that runs in the browser.

#### Technologies Used

- JavaScript.
- HTML.
- CSS.
- Tampermonkey API.
- Google Search URLs.
- External HTTP requests.
- Browser storage APIs.

#### Supported URLs

This candidate runs only on the following two HTTPS hosts. Country selection still builds search links; the userscript does not automatically load on other Google domains.

```text
https://www.google.com/*
https://www.google.com.tr/*
```

#### Excluded Pages

- Google reCAPTCHA pages.
- Google access and verification warning pages.

#### Duplicate Panel Prevention

The userscript includes checks that prevent execution inside iframes and prevent a second panel from being created on the same page.

The panel's root element is:

```text
#goai-root
```

This check helps prevent multiple instances of the panel from appearing on the same page.

<a id="chapter-implementation-2"></a>

### Source-Level Technical Reference

#### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `efem360 Google Control Panel` |
| Version | `4.2.0` |
| Matched URLs | `https://www.google.com/*`<br>`https://www.google.com.tr/*` |
| Excluded URLs | `https://www.google.com/recaptcha/*`, `https://www.google.com.tr/recaptcha/*`<br>`https://www.google.com/sorry/*`, `https://www.google.com.tr/sorry/*` |
| Execution stage | `document-idle` |
| Grants | `GM_getValue`<br>`GM_setValue`<br>`GM_xmlhttpRequest` |
| External connection permissions | `www.piyasadoviz.com`<br>`piyasadoviz.com`<br>`translate.googleapis.com` |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel` |
| Update URL | Not declared; use the stable import source. |
| Download URL | Not declared; use the stable import source. |

#### Browser APIs Used in the Source

- `MutationObserver`
- `fetch`
- `setInterval`
- `setTimeout`
- `GM storage APIs`
- `localStorage / sessionStorage`
- `clipboard API`

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

#### DOM Integration Points

- `#goai-dynamic-slogan`
- `.goai-choice,.goai-history,.goai-day-drawer`
- `.goai-grid`
- `.goai-choice`
- `.goai-title`
- `details.goai-drawer`
- `:scope > summary`
- `.goai-history-more`

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

#### Storage and Data Flow

Settings and language packs use userscript and local storage; queries and translation history are stored under `goai_mini_v3` in page-origin sessionStorage. Site scripts can access this storage; use the panel history-clear actions as needed.

The header declares `@connect` permissions for Piyasadöviz and Google Translate; rate and translation requests use `anonymous:true` after user confirmation.
No `@require` dependency is declared in metadata.

#### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section is a source-derived technical reference; it is not a claim that live browser tests were performed.


---

<a id="guide-privacy"></a>

## 🔐 7. Permissions, data and privacy

| Header declaration | Value |
|---|---|
| Cross-origin permission, `@connect` | `www.piyasadoviz.com`, `piyasadoviz.com`, `translate.googleapis.com` |
| Loaded dependency, `@require` | not declared |

These rows describe declarations read by the userscript manager. Review ordinary site requests and the script’s page-context behavior separately.

<a id="chapter-privacy-1"></a>

### 16. Tampermonkey Permissions

The following permissions are declared in the userscript header:

| Permission | Description |
|---|---|
| `GM_getValue` | Read data from Tampermonkey storage |
| `GM_setValue` | Write data to Tampermonkey storage |
| `GM_xmlhttpRequest` | External HTTP request support |

#### External Connection Permissions

```text
www.piyasadoviz.com
piyasadoviz.com
translate.googleapis.com
```

These domains are declared to allow access to the external services required by the userscript.

<a id="chapter-privacy-2"></a>

### 17. Data Storage

The project uses browser and Tampermonkey storage mechanisms for different types of data.

#### Tampermonkey Storage

The following mechanisms are used as the primary storage method:

```javascript
GM_getValue()
GM_setValue()
```

These mechanisms allow user settings to be stored.

#### localStorage

Local storage is available as a fallback mechanism when Tampermonkey storage cannot be used.

#### sessionStorage

Used for session state and history records.

Example key:

```text
goai_mini_v3
```

#### Language Package Cache

Language packages can be stored using the following naming pattern:

```text
goai_ui_pack_<lang>
```

The user's interface language is also stored:

```text
goai_ui_language
```

**Important:** Different storage mechanisms have different lifetimes and behaviors. In particular, `sessionStorage` should not be considered permanent storage.

<a id="chapter-privacy-3"></a>

### 18. External Data Sources

Some project features operate through external services.

| Service | Purpose |
|---|---|
| Google Search | Search operations |
| Google Translate | Text translation |
| Piyasadöviz | Currency data |
| IP lookup services | Public IP information |
| Google Flights | Flight search |
| Google Travel | Hotel search |
| Other Google services | Tool and service shortcuts |

The project does not control the availability, terms of use, or data update frequency of external services.

Changes made by external service providers may temporarily prevent certain features from working.

<a id="chapter-privacy-4"></a>

### 19. User Data

efem360 Google Control Panel is a userscript that runs inside the browser.

User settings and history records are managed through the specified browser and Tampermonkey storage mechanisms.

The project description does not include a separate user account, centralized user database, or account system running on a project server.

#### Data Sent to External Services

Some features require information entered by the user to be sent to the relevant external services.

Examples:

- Search queries are sent to Google for Google searches.
- Explicitly confirmed translation text is sent to Google Translate; the interface language pack includes only static UI labels.
- A confirmed refresh obtains general rates from Piyasadöviz; amount/history are not sent.
- Public IP information is obtained only after its separate button and confirmation.
- Flight and hotel searches are redirected to Google services.

#### What Users Should Keep in Mind

- Do not include sensitive information in search queries.
- Do not submit confidential text to the translation field.
- Review the privacy policies of external services.
- Do not install userscripts from untrusted sources.
- Review the source code before installing the userscript.

#### Security Limitations

This project is not a security scanner, antivirus program, or network monitoring tool.

Displaying IP information does not mean that the project analyzes all network traffic generated by the user.


---

<a id="guide-limits"></a>

## ⚠️ 8. Compatibility and limitations

<a id="chapter-limits-1"></a>

### 20. OSINT and Open-Source Research

OSINT is an approach to researching and analyzing information available from open sources.

efem360 Google Control Panel provides tools that can help facilitate open-source research through Google search operators and filters.

#### Use Cases

- Open-source research.
- Academic research.
- News and media research.
- Searching within specific domains.
- Searching by file type.
- Reviewing publicly available information.
- Organizing research queries.
- Tracking search operations through history.

#### Responsible Use

When using these tools:

- Comply with applicable laws and regulations.
- Respect personal data protection requirements.
- Do not attempt unauthorized access.
- Do not access private or restricted systems without permission.
- Do not misuse information that is discovered.
- Do not treat research results as verified facts without checking them.

**Important:** This project is not designed to perform unauthorized access, account hijacking, data theft, or any other unlawful activity.

<a id="chapter-limits-2"></a>

### 21. Project Limitations

- Google search results depend on Google's own algorithms.
- Some search operators may not be supported by Google or may change over time.
- Search results may vary by country, language, location, and time.
- External services may become temporarily unavailable.
- Currency data depends on the update frequency of the data provider.
- Translation results are generated by Google Translate.
- The AI section consists of shortcuts to external services.
- Flight and hotel sections generate search links; they do not make reservations.
- The system information section provides limited browser and IP information.
- History records depend on session storage.
- Loading language packages may require an internet connection.

The project does not guarantee that external services will operate continuously or without changes.


---

<a id="guide-troubleshooting"></a>

## 🧰 9. Troubleshooting

If the feature is missing, check the [page match](#guide-requirements) and confirm the script is enabled. Reload the same page with overlapping scripts temporarily disabled.

<a id="chapter-troubleshooting-1"></a>

### 22. The Panel Does Not Open

Check the following steps:

1. Make sure the Tampermonkey extension is installed.
2. Ensure that the userscript is enabled.
3. Refresh the Google Search page.
4. Check that the correct userscript version is installed.
5. Check the browser console for JavaScript errors.

<a id="chapter-troubleshooting-2"></a>

### 23. Language Switching Does Not Work

1. Check your internet connection.
2. Make sure the language package can be loaded.
3. Refresh the page.
4. Check whether the selected language is supported.

<a id="chapter-troubleshooting-3"></a>

### 24. Translation Does Not Work

1. Check access to the Google Translate service.
2. Check the source and target languages.
3. Try the translation again.
4. Check the browser console for errors.

<a id="chapter-troubleshooting-4"></a>

### 25. Currency Data Is Not Displayed

1. Check your internet connection.
2. Change the selected data source.
3. Check whether the data service is accessible.
4. Try again later.

<a id="chapter-troubleshooting-5"></a>

### 26. History Records Are Missing

Remember that history records are stored in `sessionStorage`.

Closing the browser session or clearing session data may cause records to disappear.


---

<a id="guide-verification"></a>

## ✅ 10. Verification scenarios

| Scenario | Manual check |
|---|---|
| First use | Try a search operator in the panel and switch the panel language. The query uses the expected operator and the panel labels change language. |
| Reload and navigation | Repeat after a full reload and after visiting another page on the site and returning. |
| Isolate the script’s effect | Disable the script in your manager, reload and repeat the same scenario. |

This is a manual checklist. A controlled local Firefox 162.0.2 page compared 4.1.9 and 4.2.0: the previous automatic IP/rate requests and synthetic private history in the language catalog were reproduced; the candidate had zero external calls on startup/tab navigation or declined consent, verified consented IP/rate/text actions and a private-data-free language pack, with user input/history restored. An additional controlled test verified that a corrupted stored country cannot redirect Google search/maps off the approved host list; unsafe history URLs were rejected while valid Google and AI shortcuts were retained. No real external service, Google account or userscript manager was tested.


---

<a id="guide-maintenance"></a>

## 🛠️ 11. Maintenance and version history

<a id="chapter-maintenance-1"></a>

### v4.2.0 — privacy candidate

- IP and rate requests require an explicit button and confirmation.
- The language pack is generated from a clean default interface; private user inputs and history are excluded.
- Translation text requires explicit confirmation; unused grants and development-branch update URLs removed.
- Search/maps links use the validated Google country list; history navigation is restricted to supported HTTPS project destinations.

### v4.1.9

- Advanced search panel.
- Multiple search operator support.
- Advanced logical query building.
- Site and URL path filters.
- Excluded words.
- File type filters.
- Date range filters.
- Country and Google domain selection.
- Result language selection.
- Interface support for more than 130 languages.
- Language package caching system.
- Improved translation section.
- Currency data from banks and Google sources.
- Free market option.
- Buying and selling rate support.
- Flight search links.
- Hotel search links.
- System information.
- Search and activity history.
- CSV and TXT export.
- Storage and user interface improvements.

<a id="chapter-maintenance-2"></a>

### v4.1.7

- Advanced Google search panel.
- Search operators.
- Search filters.
- Country and Google domain options.
- Discover Center.
- Football Center.
- AI service shortcuts.
- Translation section.
- Currency tool.
- Flight and hotel search links.
- History and export features.

<a id="chapter-maintenance-3"></a>

### v4.1.2

- Flight search system.
- One-way and round-trip options.
- Passenger count.
- Cabin class.
- Language and currency options.
- Google Travel links.
- Account and history tools.

<a id="chapter-maintenance-4"></a>

### v4.1.0

- User interface improvements.
- Improvements to panel tools and functionality.

<a id="chapter-maintenance-5"></a>

### v4.0.0

- Redesigned panel interface.
- Keyboard shortcuts.
- Search query building system.
- Query preview area.
- Advanced search filters.
- Discover Center.
- Football Center.
- Translation and currency tools.
- System information.
- History management.

<a id="chapter-maintenance-6"></a>

### v3.0.0

- Basic OSINT search panel.
- Dynamic search query building.
- Query preview.
- Session-based data storage.
- Keyboard shortcuts.
- Core panel architecture.

<a id="chapter-maintenance-7"></a>

### 🤝 Contributing

Anyone interested in improving the project, reporting bugs, or suggesting new features can contribute through the GitHub repository.

#### How to Contribute

1. Review the project repository.
2. Prepare your development suggestion or bug report.
3. Create an Issue on GitHub.
4. If you want to contribute code, use the Fork and Pull Request workflow.

#### Development Guidelines

- Preserve the functionality of existing features.
- Maintain the integrity of the user interface.
- Avoid unnecessary code duplication.
- Clearly document the use of external services.
- Ensure that new features are compatible with the existing architecture.


---

<a id="guide-license"></a>

## 📄 12. License and project links

[License file](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE) · [Source code](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js) · [Report an issue](https://github.com/efem360/Tampermonkey-Scripts/issues) · [Türkçe](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360.readme.tr.md)

<a id="chapter-license-1"></a>

### 📄 License

**Copyright:** © 2026 Kemal Kalender (efem360). Original project code is licensed under [GPL-3.0-only](https://github.com/efem360/Tampermonkey-Scripts/blob/greasyfork-stable/LICENSE). Distributed derivatives must comply with GPL terms; private modifications need not be published. Third-party components retain their respective licenses.

This project is released under the **GNU General Public License v3.0 (GPL-3.0)**.

The GNU GPL-3.0 permits the use, study, modification, and distribution of the software, provided that the source code remains open, changes are documented, and any derivative works are distributed under the same license terms.

See the `LICENSE` file in the project repository for details.

<a id="chapter-license-2"></a>

### 🔗 Project Links

| Resource | Link |
|---|---|
| GitHub Repository | https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel |
| Releases | https://github.com/efem360/Tampermonkey-Scripts/tree/main/Google/efem360-Google-ControlPanel |
| Userscript | https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/greasyfork-stable/Google/efem360-Google-ControlPanel/efem360-Google-ControlPanel.js |
| Tampermonkey | https://www.tampermonkey.net/ |

---

<div align="center">

**efem360 Google Control Panel**

Developer: **Kemal Kalender**

Bring your Google search experience together in one panel.

</div>
