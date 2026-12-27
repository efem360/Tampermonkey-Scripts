<div align="center">

<<<<<<< HEAD
# 🔎 LinkedIN External Viewer

### Public Profile Viewing Helper • Tampermonkey Userscript • Browser-Based

<p>
  <a href="https://www.linkedin.com/">
    <img src="https://img.shields.io/badge/Platform-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
  <a href="https://www.tampermonkey.net/">
    <img src="https://img.shields.io/badge/Userscript-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white" alt="Tampermonkey">
  </a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript">
    <img src="https://img.shields.io/badge/JavaScript-Native-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  </a>
  <a href="https://www.gnu.org/licenses/gpl-3.0.html">
    <img src="https://img.shields.io/badge/License-GPL--3.0--only-blue?style=for-the-badge&logo=gnu" alt="GPL-3.0">
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Version-6.6.0-success?style=flat-square" alt="Version 6.6.0">
  <img src="https://img.shields.io/badge/Runtime-Browser-orange?style=flat-square" alt="Browser runtime">
  <img src="https://img.shields.io/badge/External%20Libraries-None-informational?style=flat-square" alt="No external libraries">
  <img src="https://img.shields.io/badge/Release-v6.6.0-0A66C2?style=flat-square" alt="Release v6.6.0">
</p>

**A browser userscript designed to assist with LinkedIn public-profile viewing during the access periods and conditions permitted by LinkedIn.**

[Installation](#-9-installation) ·
[Features](#-3-core-features) ·
[Architecture](#-5-system-architecture) ·
[Limitations](#-25-known-limitations) ·
[Source Code](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Linkedin-Externa-Viewer)
=======
# ✦ efem360 Google CP

### Google Arama, Gelişmiş Operatörler ve OSINT Araştırma Paneli

**Tampermonkey için geliştirilmiş, çok dilli ve gelişmiş bir Google Arama yardımcı araç seti.**

Daha hassas arama sorguları oluşturun, gelişmiş Google operatörlerini birleştirin, ayrıntılı filtreler uygulayın, açık kaynak araştırmaları yapın ve kullanışlı araştırma araçlarına tek bir panel üzerinden erişin.

efem360 Google CP, karmaşık arama işlemlerini kolaylaştırmak ve farklı araçlar arasında geçiş ihtiyacını azaltmak amacıyla geliştirilmiştir. Arama yönetimini ve temel araştırma yardımcılarını tek bir bütünleşik arayüzde bir araya getirir.

<br>

[![Userscript](https://img.shields.io/badge/Userscript-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://www.tampermonkey.net/)
[![Version](https://img.shields.io/badge/Version-4.1.9-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP)
[![License](https://img.shields.io/badge/License-GPL--3.0--only-blue?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-Google-CP/LICENSE)
[![Languages](https://img.shields.io/badge/Languages-130%2B-DC2626?style=for-the-badge)](#dil-sistemi)
[![Platform](https://img.shields.io/badge/Platform-Google%20Search-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://www.google.com/)

<br>

[⚡ Tek Tıkla Yükle](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-Google-CP/efem360-Google-CP.js) · [GitHub Deposu](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP) · [Sürüm Geçmişi](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP) · [Modül Rehberi](#modules)

<br>

**Daha Akıllı Ara. Daha Derin Araştır. Daha Hızlı Çalış.**
>>>>>>> eb81c101f45c23ac02755f510594d4b4e7c89f61

</div>

---

<<<<<<< HEAD
# 📖 Table of Contents

- [1. About the Project](#-1-about-the-project)
- [2. Project Objectives](#-2-project-objectives)
- [3. Core Features](#-3-core-features)
- [4. Supported Websites and URL Patterns](#-4-supported-websites-and-url-patterns)
- [5. System Architecture](#-5-system-architecture)
- [6. Technology and Software Stack](#-6-technology-and-software-stack)
- [7. System Requirements](#-7-system-requirements)
- [8. Project Directory Structure](#-8-project-directory-structure)
- [9. Installation](#-9-installation)
- [10. Running and Using the Script](#-10-running-and-using-the-script)
- [11. Authentication Wall Handling](#-11-authentication-wall-handling)
- [12. Navigation and History API Handling](#-12-navigation-and-history-api-handling)
- [13. Google Identity Services Handling](#-13-google-identity-services-handling)
- [14. Network Request Handling](#-14-network-request-handling)
- [15. XMLHttpRequest and Beacon Handling](#-15-xmlhttprequest-and-beacon-handling)
- [16. Meta Refresh Monitoring](#-16-meta-refresh-monitoring)
- [17. Overlay and Blur Cleanup](#-17-overlay-and-blur-cleanup)
- [18. Company and School Name Extraction](#-18-company-and-school-name-extraction)
- [19. DOM Observation and Execution Lifecycle](#-19-dom-observation-and-execution-lifecycle)
- [20. Security and Privacy](#-20-security-and-privacy)
- [21. Testing and Verification](#-21-testing-and-verification)
- [22. Development and Contributions](#-22-development-and-contributions)
- [23. Version History](#-23-version-history)
- [24. Roadmap](#-24-roadmap)
- [25. Known Limitations](#-25-known-limitations)
- [26. License and Third-Party Components](#-26-license-and-third-party-components)
- [27. Project Information](#-27-project-information)

---

# 🔎 1. About the Project

**LinkedIn External Viewer** is a JavaScript userscript developed for use with Tampermonkey-compatible browsers.

The script is intended to assist users in viewing LinkedIn profiles without entering a LinkedIn username and password, but only during the periods and under the conditions in which LinkedIn permits public-profile access.

It combines several browser-side techniques in one userscript:

- Authentication-wall URL detection and handling.
- Navigation interception through browser History and Location APIs.
- Selected Google Identity Services script and iframe prevention.
- Handling of selected background network requests.
- Cleanup of sign-in overlays and blurred profile elements.
- Extraction of selected company or school names from profile image URLs.
- DOM observation so that supported cleanup operations can run when LinkedIn dynamically updates the page.

The project is not a LinkedIn account, authentication service, proxy, or guarantee of unrestricted access. LinkedIn controls whether a profile is available and for how long. The script cannot guarantee continuous use or bypass every access restriction.

## Main Project Components

| Component | Description |
|---|---|
| Userscript runtime | Tampermonkey-compatible browser environment |
| Main language | JavaScript |
| Navigation handling | History API and Location method hooks |
| Request handling | Fetch, XMLHttpRequest and sendBeacon wrappers |
| Dynamic page handling | MutationObserver and requestAnimationFrame |
| Interface cleanup | DOM element and style adjustments |
| Profile metadata helper | Company and school name extraction |
| Distribution | GitHub raw userscript file |

---

# 🎯 2. Project Objectives

The primary objective is to bring several page-handling mechanisms together in one lightweight userscript.

## Design Objectives

- Assist with viewing LinkedIn profiles without signing in, where LinkedIn allows it.
- Detect selected authentication-wall and login navigation paths.
- Preserve the intended profile destination when an authentication-wall URL contains a `sessionRedirect` value.
- Reduce selected Google Identity Services script and iframe activity.
- Handle selected background requests that are not required for the intended profile-viewing workflow.
- Remove selected sign-in overlays and visual blur treatments from the page DOM.
- Improve the readability of supported profile sections.
- Recover selected company and school names from profile image URL identifiers.
- Respond to dynamically inserted page content.
- Keep installation and updates simple through one userscript file.

## Design Principles

1. **Single-file distribution:** The complete userscript is delivered as one JavaScript file.
2. **No external libraries:** The script does not load a third-party JavaScript framework.
3. **Browser-side operation:** Its logic runs in the browser on matching LinkedIn pages.
4. **Targeted handling:** The script checks specific URL patterns and DOM selectors rather than applying a general-purpose page rewrite.
5. **Dynamic-page awareness:** MutationObserver is used to react to LinkedIn's changing page structure.
6. **Transparent limitations:** Access remains subject to LinkedIn's own availability and restrictions.

---

# ✨ 3. Core Features

## 3.1. Authentication-Wall URL Detection

The script identifies URLs whose pathname contains `/authwall`.

It also recognizes selected login and checkpoint paths when they contain a `sessionRedirect` parameter.

## 3.2. Destination Recovery

When an authentication-wall URL includes a `sessionRedirect` parameter, the script attempts to recover the destination URL and use it as the intended navigation target.

## 3.3. Navigation Interception

The userscript wraps selected navigation methods:

- `history.pushState()`
- `history.replaceState()`
- `window.location.href` setter, where the browser allows it to be redefined.
- `location.assign()`
- `location.replace()`

These hooks inspect navigation targets and handle recognized authentication-wall URLs.

## 3.4. Google Identity Services Handling

Selected Google Identity Services scripts and iframes are prevented from being inserted through wrapped DOM insertion methods.

The script also removes selected matching elements that already exist in the document and repeats that cleanup periodically.

## 3.5. Selected Network Request Handling

The Fetch API wrapper returns a synthetic JSON response for selected request URL patterns.

For other Fetch requests, it checks whether the completed response was redirected to a recognized authentication-wall URL.

## 3.6. XMLHttpRequest Handling

Selected XMLHttpRequest requests are marked during `open()` and completed with a synthetic status and response text when `send()` is called.

The script also checks completed XHR response URLs for authentication-wall redirects.

## 3.7. sendBeacon Handling

Selected beacon requests are intercepted and reported as accepted by the wrapper. Other beacon requests are passed to the original browser method.

## 3.8. Meta Refresh Handling

A MutationObserver watches for newly added META elements using `http-equiv="refresh"` and removes those whose content matches the authentication-wall pattern.

## 3.9. Overlay and Blur Cleanup

The script targets selected LinkedIn sign-in overlays, modal elements, call-to-action elements, blur classes, and related visual treatments.

## 3.10. Company and School Name Extraction

For supported profile cards, the script reads an identifier from the background-image URL and attempts to turn it into a readable company or school name.

---

# 🌐 4. Supported Websites and URL Patterns

The userscript metadata matches the following LinkedIn URL forms:

| Protocol | Host | Match |
|---|---|---|
| HTTPS | `www.linkedin.com` | `https://www.linkedin.com/*` |
| HTTPS | `linkedin.com` | `https://linkedin.com/*` |
| HTTP | `www.linkedin.com` | `http://www.linkedin.com/*` |
| HTTP | `linkedin.com` | `http://linkedin.com/*` |

The script is intended for LinkedIn pages. It is not configured to run as a general-purpose userscript on unrelated websites.

## Relevant URL Patterns

| Pattern | Purpose |
|---|---|
| `/authwall` | Detects an authentication-wall route |
| `/login` | Recognizes a login route |
| `/uas/login` | Recognizes an alternate login route |
| `/checkpoint` | Recognizes a checkpoint route |
| `sessionRedirect` | Reads the intended destination from a URL parameter |

**Important:** Matching a URL does not mean the target page is always accessible. LinkedIn may change its routing, access policy, or page response at any time.

---

# 🏗️ 5. System Architecture

The userscript operates inside the LinkedIn page context and coordinates navigation, network, and DOM-level handling.

```mermaid
flowchart TD
    A["LinkedIn Page"] --> B["Tampermonkey Userscript"]
    B --> C["URL and Authwall Detection"]
    B --> D["Navigation Hooks"]
    B --> E["Network Hooks"]
    B --> F["DOM Cleanup"]
    B --> G["Dynamic DOM Observer"]

    C --> H["sessionRedirect Recovery"]
    D --> H
    E --> I["Selected Request Handling"]
    F --> J["Overlay / Blur Cleanup"]
    G --> F
    G --> K["Company / School Name Extraction"]

    H --> L["Browser Navigation"]
    I --> M["Synthetic or Original Response"]
    J --> N["Updated Page Presentation"]
    K --> N
```

## 5.1. Metadata and Execution Layer

Tampermonkey reads the userscript metadata and determines when the script should run.

The configured execution point is `document-idle`.

## 5.2. Authentication and Navigation Layer

This layer detects recognized authentication-wall and login URLs, extracts a possible destination, and applies the navigation hooks.

## 5.3. Network Handling Layer

This layer wraps Fetch, XMLHttpRequest, and sendBeacon to handle only the URL patterns explicitly listed in the source code.

## 5.4. DOM Presentation Layer

This layer updates selected LinkedIn elements, including overlays, blurred content, sign-in prompts, and selected profile-card text.

## 5.5. Observation Layer

MutationObserver watches dynamic page changes. The callback schedules the cleanup routine through requestAnimationFrame to avoid running the full cleanup repeatedly for every individual mutation callback.

---

# 💻 6. Technology and Software Stack

| Technology | Purpose |
|---|---|
| JavaScript | Main userscript language |
| Tampermonkey | Userscript installation and execution |
| Browser DOM API | Reading and modifying page elements |
| History API | Intercepting selected SPA navigation |
| Location API | Handling selected navigation destinations |
| Fetch API | Intercepting selected fetch requests |
| XMLHttpRequest | Handling selected XHR requests |
| Navigator.sendBeacon | Handling selected beacon requests |
| MutationObserver | Monitoring DOM changes |
| requestAnimationFrame | Scheduling DOM cleanup |
| URL API | Parsing and inspecting URLs |
| GitHub | Source code hosting and distribution |

## 6.1. JavaScript

The project is written in native JavaScript and uses browser-provided APIs.

## 6.2. Tampermonkey

Tampermonkey manages the userscript installation, matching rules, execution, and update checks.

## 6.3. Browser APIs

The implementation relies on standard browser interfaces. Some browser properties, particularly Location methods and accessors, may be restricted or non-configurable in certain environments.

## 6.4. No External Runtime Dependencies

The userscript does not require a package manager, build step, remote JavaScript framework, or separate backend service.

---

# 🖥️ 7. System Requirements

## Minimum Software Requirements

| Component | Requirement |
|---|---|
| Operating system | Windows, macOS, Linux, or another supported browser platform |
| Browser | A current browser supported by Tampermonkey |
| Userscript manager | Tampermonkey |
| Website | LinkedIn |
| Internet connection | Required to access LinkedIn |
| JavaScript | Enabled in the browser |

## Recommended Environment

- A current Chromium-based browser or another browser supported by Tampermonkey.
- The latest stable Tampermonkey release.
- A current LinkedIn web interface.
- Automatic userscript updates enabled.

## Hardware Requirements

The userscript does not require a dedicated GPU, local model, or separate application server. Actual resource consumption depends on the browser, LinkedIn page complexity, and the number of dynamic page updates.

---

# 📁 8. Project Directory Structure

The GitHub project is distributed as a small, single-script package.

```text
Tampermonkey-Scripts/
│
└── Linkedin-Externa-Viewer/
    │
    ├── LinkedIn-External-Viewer.js
    ├── README.md
    └── LICENSE
```

The directory above represents the intended project organization. Additional repository-level files may exist outside this project directory.

## 8.1. `LinkedIn-External-Viewer.js`

The main userscript file.

It contains:

- Tampermonkey metadata.
- URL matching rules.
- Authentication-wall detection.
- Navigation hooks.
- Google Identity Services handling.
- Fetch, XHR, and sendBeacon wrappers.
- Meta refresh monitoring.
- Overlay and blur cleanup.
- Company and school name extraction.
- DOM observation and periodic authentication-wall checks.

## 8.2. `README.md`

The project documentation, installation instructions, architecture notes, limitations, and version information.

## 8.3. `LICENSE`

The project license is GNU General Public License version 3.0.

---

# ⚙️ 9. Installation

## 9.1. Install a Supported Browser

Use a browser supported by Tampermonkey.

## 9.2. Install Tampermonkey

Official website:

https://www.tampermonkey.net/

Install the extension from the official browser extension store or the Tampermonkey website.

## 9.3. Open the Userscript Source

Use the raw GitHub source:

https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Linkedin-Externa-Viewer/LinkedIn-External-Viewer.js

## 9.4. Install the Script

1. Open the raw userscript URL.
2. Tampermonkey should recognize the userscript.
3. Review the displayed script information.
4. Select **Install**.
5. Confirm that the script appears in the Tampermonkey dashboard.

## 9.5. Verify Installation

Open the Tampermonkey dashboard and check that **LinkedIN Dışarıdan Görüntüleme** is listed and enabled.

The installed version should be:

```text
6.6.0
```

## 9.6. Update an Existing Installation

If the script is already installed, use Tampermonkey's update check or open the raw source and install the updated version.

The userscript metadata includes `@updateURL` and `@downloadURL` entries for update discovery and download.

---

# ▶️ 10. Running and Using the Script

The userscript runs automatically on matching LinkedIn pages after the browser reaches the configured `document-idle` execution stage.

## Basic Usage

1. Confirm that Tampermonkey is enabled.
2. Confirm that the userscript is enabled.
3. Open LinkedIn.
4. Navigate to a public profile.
5. If LinkedIn makes the profile available without signing in, the script's supported page-handling routines may assist with its presentation.

## No Separate Application Is Required

There is no local server, command-line tool, Python environment, or manual startup process.

## Access Availability

The script does not create access rights. Profile visibility and access duration remain controlled by LinkedIn.

---

# 🧭 11. Authentication Wall Handling

Authentication-wall handling is one of the central parts of the implementation.

## 11.1. Authentication-Wall Detection

The script defines the following regular expression:

```javascript
const AUTHWALL = /\/authwall/i;
```

The helper checks the pathname of a parsed URL.

## 11.2. Login and Checkpoint Detection

The script also defines:

```javascript
const LOGIN = /\/login|\/uas\/login|\/checkpoint/i;
```

A login or checkpoint URL is treated as relevant when it also contains the `sessionRedirect` parameter.

## 11.3. Destination Extraction

The `getTarget()` helper:

1. Parses the supplied URL using the browser URL API.
2. Checks whether the pathname matches the authentication-wall pattern.
3. Reads the `sessionRedirect` query parameter.
4. Returns the decoded destination when one is present.

## 11.4. Redirect Handling

The `redirectIfAuthwall()` function checks the current page URL during script initialization.

When a matching authentication-wall URL contains a destination, the script attempts to replace the current history entry with that destination.

```mermaid
flowchart TD
    A["URL Received"] --> B["Parse URL"]
    B --> C{"Path contains /authwall?"}
    C -->|No| D["No Authwall Action"]
    C -->|Yes| E["Read sessionRedirect"]
    E --> F{"Destination exists?"}
    F -->|No| G["No Destination Recovery"]
    F -->|Yes| H["Attempt Destination Navigation"]
```

**Limitation:** This logic depends on LinkedIn's URL structure and the presence of a usable `sessionRedirect` parameter.

---

# 🧭 12. Navigation and History API Handling

LinkedIn uses a dynamic web interface. Navigation may occur without a complete page reload.

The userscript therefore wraps selected browser navigation methods.

## 12.1. `history.pushState()`

The wrapper checks the requested URL.

If the target is a recognized authentication-wall URL and a destination can be extracted, the original `pushState()` method is called with the recovered target.

## 12.2. `history.replaceState()`

The wrapper applies the same destination-checking approach to `replaceState()`.

## 12.3. `location.href`

The script attempts to redefine the `href` setter on the Location prototype.

This operation is protected by `try/catch` because browsers may restrict modification of Location properties.

## 12.4. `location.assign()` and `location.replace()`

The script attempts to wrap these methods and check their URL argument before passing it to the original method.

## Navigation Handling Overview

| API | Handling |
|---|---|
| `history.pushState()` | Checks and may replace recognized authwall target |
| `history.replaceState()` | Checks and may replace recognized authwall target |
| `location.href` setter | Attempts to intercept recognized authwall navigation |
| `location.assign()` | Attempts to intercept recognized authwall navigation |
| `location.replace()` | Attempts to intercept recognized authwall navigation |

Browser security rules may prevent some of these hooks from being installed or used consistently.

---

# 🛡️ 13. Google Identity Services Handling

The Google Identity Services handler is implemented in the `killGoogleGSI()` function.

Its purpose in this project is to prevent selected Google identity scripts and iframes from being inserted into the LinkedIn page and to remove selected matching elements already present.

## 13.1. DOM Insertion Hooks

The script wraps:

- `Node.prototype.appendChild()`
- `Node.prototype.insertBefore()`

The wrappers inspect inserted SCRIPT and IFRAME elements.

## 13.2. Script URL Patterns

The following script URL fragments are checked:

```text
accounts.google.com/gsi
gstatic.com/gsi
apis.google.com/js
```

## 13.3. Iframe URL Patterns

The following iframe URL fragments are checked:

```text
accounts.google.com/gsi
play.google.com
```

## 13.4. Existing Element Cleanup

The `removeExisting()` function searches for selected matching iframes and scripts and removes them.

It is called:

- After DOMContentLoaded when the document is still loading.
- Immediately when the document is already ready.
- Once after the window load event.
- Every 2 seconds through `setInterval()`.

## Important Implementation Detail

The script returns the attempted child node from its insertion wrapper when a matching element is detected, rather than passing that node to the original insertion method.

This is a targeted DOM insertion intervention and may interact with page code that expects the insertion operation to complete normally.

---

# 🌐 14. Network Request Handling

The userscript wraps the browser Fetch API.

## 14.1. Selected URL Patterns

The Fetch wrapper checks these URL fragments:

| URL fragment | Handling |
|---|---|
| `/public-profile/api/ingraphs/counter` | Returns a synthetic JSON response |
| `/li/track` | Returns a synthetic JSON response |
| `/apfc/collect` | Returns a synthetic JSON response |
| `/li/tscp` | Returns a synthetic JSON response |
| `/realtime/collect` | Returns a synthetic JSON response |
| `play.google.com/log` | Returns a synthetic JSON response |

## 14.2. Synthetic Response

For matching requests, the wrapper returns:

```javascript
new Response('{}', {
    status: 200,
    headers: {
        'Content-Type': 'application/json'
    }
});
```

This response is generated locally by the userscript. It is not a response received from the original remote endpoint.

## 14.3. Other Fetch Requests

Requests that do not match the selected patterns are passed to the original Fetch implementation.

The wrapper then checks whether the returned response was redirected and whether its final URL matches the authentication-wall detection logic.

If the response meets those conditions, the wrapper returns a synthetic JSON response.

## 14.4. Scope

The wrapper does not block every network request. Its behavior is limited to the URL fragments explicitly checked in the source code and the authentication-wall redirect condition.

---

# 📡 15. XMLHttpRequest and Beacon Handling

The project also includes wrappers for XMLHttpRequest and `navigator.sendBeacon()`.

## 15.1. XMLHttpRequest

The userscript replaces the global XMLHttpRequest constructor with a wrapper that creates an instance of the original constructor.

During `open()`, it checks selected URL fragments:

- `/public-profile/api/ingraphs/counter`
- `/li/track`
- `/apfc/collect`
- `play.google.com/log`

Matching requests are marked with an internal `__blocked` property.

## 15.2. Synthetic XHR Completion

When `send()` is called on a marked request, the wrapper defines selected response properties and dispatches:

- `load`
- `loadend`

The synthetic response values are:

| Property | Value |
|---|---|
| `readyState` | `4` |
| `status` | `200` |
| `responseText` | `{}` |

Requests that are not marked are sent through the original XHR implementation.

## 15.3. XHR Authentication-Wall Check

A `readystatechange` listener checks completed requests. If the response URL matches the authentication-wall logic, the script attempts to recover the destination and update the current history entry.

## 15.4. sendBeacon

The sendBeacon wrapper checks:

- `/public-profile/api/ingraphs/counter`
- `/li/track`
- `/apfc/collect`
- `play.google.com/log`

For matching URLs, it returns `true` without calling the original method. Other URLs are passed to the original sendBeacon method.

---

# 🔄 16. Meta Refresh Monitoring

The script creates a MutationObserver named `metaObserver`.

It observes the document element for child-list changes throughout the subtree.

When a new META element is added, the observer checks:

1. Whether the element uses `http-equiv="refresh"`.
2. Whether its `content` attribute matches the authentication-wall pattern.

If both conditions are met, the element is removed.

This mechanism targets newly added META refresh elements. It does not constitute a general interception of every possible browser redirect mechanism.

---

# 🧹 17. Overlay and Blur Cleanup

The `cleanOverlay()` function handles selected LinkedIn page elements associated with sign-in prompts and blurred profile content.

## 17.1. Overlay Container

Selector:

```css
.blurred-overlay
```

The script changes selected layout properties to return the overlay container to normal document flow.

## 17.2. Blurred Content

Selector:

```css
.blurred-content
```

The script removes the `blur` class, clears selected filter styles, restores opacity, and removes selected accessibility and focus attributes.

## 17.3. Blurred List

Selector:

```css
.blurred-list
```

The script removes the blur class and selected visual/accessibility attributes.

## 17.4. Paragraph Blur

Selector:

```css
p.blur
```

The script removes the class and selected blur and accessibility attributes.

## 17.5. Sign-in Modal and Call-to-Action Elements

The following selectors are hidden:

```css
.sign-in-modal
.blurred-overlay__sign-in-cta
.blurred_overlay__title
.blurred_overlay__sub_title
```

## 17.6. Overlay Containers

The following direct children of the overlay are hidden:

```css
.blurred-overlay > .container-raised
.blurred-overlay > .container-lined
```

## 17.7. Google Authentication Controls

The script hides elements matching:

```css
.google-auth-button
iframe[src*="accounts.google.com/gsi"]
```

## 17.8. Divider Inside Overlay

Elements matching `.left-right-divider` are hidden only when they are descendants of `.blurred-overlay`.

## Selector Reference

| Selector | Operation |
|---|---|
| `.blurred-overlay` | Adjusts layout properties |
| `.blurred-content` | Removes selected blur and hidden-state styling |
| `.blurred-list` | Removes selected blur and hidden-state styling |
| `p.blur` | Removes paragraph blur |
| `.sign-in-modal` | Hides element |
| `.blurred-overlay__sign-in-cta` | Hides element |
| `.blurred_overlay__title` | Hides element |
| `.blurred_overlay__sub_title` | Hides element |
| `.blurred-overlay > .container-raised` | Hides element |
| `.blurred-overlay > .container-lined` | Hides element |
| `.google-auth-button` | Hides element |
| `.left-right-divider` | Hides element when inside overlay |

**Important:** These operations modify the page presentation. They do not retrieve profile data that LinkedIn has not delivered to the browser.

---

# 🔤 18. Company and School Name Extraction

The `extractCompanyNames()` function attempts to derive a readable label from profile-card image URLs.

## 18.1. Source Selector

The script searches for:

```css
.profile-section-card__image
```

## 18.2. Background Image Parsing

The function reads the element's inline `backgroundImage` value and applies this regular expression:

```javascript
/\/([a-z0-9_\-]+)_logo/i
```

The captured identifier is used as the lookup key.

## 18.3. Known Logo Mappings

The source code contains the following mappings:

| Identifier | Display name |
|---|---|
| `pamukkale_niversitesi` | Pamukkale Üniversitesi |
| `atauni1957` | Atatürk Üniversitesi |
| `arkas_holding` | Arkas Holding |
| `cms_group` | CMS Group |

## 18.4. Fallback Name Formatting

When an identifier is not present in the known mapping table, the script:

1. Replaces underscores with spaces.
2. Applies capitalization to word initials.
3. Uses the resulting text as the extracted name.

## 18.5. Display Insertion

The script locates the closest `.profile-section-card` and searches for an `h3` element.

If the heading contains `*` and does not already contain an `.extracted-name` element, the extracted name is appended.

## 18.6. Duplicate Prevention

The source element receives:

```javascript
el.dataset.nameExtracted = '1';
```

This prevents the same image element from being processed repeatedly.

## Limitations

Name extraction depends on LinkedIn's current image URL structure, inline background-image values, card selectors, and heading markup. It is not a universal company or school identification service.

---

# 🔁 19. DOM Observation and Execution Lifecycle

LinkedIn pages can update their content dynamically. A one-time DOM cleanup would not necessarily affect elements inserted later.

The userscript therefore uses several execution points.

## 19.1. Main Cleanup Routine

The `runAll()` function calls:

1. `cleanOverlay()`
2. `fixFonts()`
3. `extractCompanyNames()`

## 19.2. Font Correction

The `fixFonts()` function searches descendants of:

```css
.blurred-content *
.blurred-list *
```

It checks and adjusts selected inline styles:

- Blur filters.
- Text shadows.
- Pixel-based letter spacing.
- Transparent text colors.
- Opacity values below 1.

## 19.3. MutationObserver

A separate observer watches `document.body` for child-list changes throughout the subtree.

When a mutation occurs, the script schedules a single pending animation-frame callback. The `scheduled` flag prevents multiple queued callbacks from being created at the same time.

## 19.4. Initial and Load Events

The cleanup routine is invoked through the following lifecycle paths:

- DOMContentLoaded, when the document is still loading.
- Immediate execution, when the document is already ready.
- The window load event.

## 19.5. Periodic Authentication-Wall Check

A separate interval checks the current pathname every 500 milliseconds.

If the current page is an authentication-wall URL and a destination can be recovered, the script attempts to replace the current history entry.

```mermaid
flowchart TD
    A["Userscript Starts"] --> B["Initial Page Check"]
    B --> C["runAll()"]
    C --> D["Overlay Cleanup"]
    C --> E["Font Correction"]
    C --> F["Name Extraction"]

    G["DOM Mutation"] --> H["MutationObserver"]
    H --> I["requestAnimationFrame"]
    I --> C

    J["500 ms Interval"] --> K["Authwall Check"]
    K -->|Matching URL + target| L["History replaceState"]
    K -->|No match| J
```

## 19.6. Periodic Google Element Cleanup

The Google Identity Services cleanup function also runs every 2 seconds to remove selected matching elements that may be reinserted by the page.

---

# 🔐 20. Security and Privacy

The userscript is distributed as a client-side JavaScript file and runs in the browser on matching LinkedIn pages.

## Privacy-Related Implementation Facts

- The userscript metadata declares `@grant none`.
- The source code does not define a project account or registration system.
- The source code does not define a remote project backend.
- The source code does not define analytics or telemetry endpoints for collecting user activity.
- The userscript does not include an external JavaScript framework.
- Its request wrappers operate on selected LinkedIn and Google-related URL patterns.

## Browser-Level Operation

The script reads and modifies the LinkedIn page DOM and wraps selected browser APIs while it is running on matching pages.

Because it changes page navigation and network behavior, users should review the source code before installation and install it only from a trusted source.

## Important Distinction

The privacy statements above describe the userscript source itself. They do not describe LinkedIn's own data collection, cookies, account systems, or website behavior.

## Permissions

The userscript metadata contains:

```javascript
// @grant        none
```

No additional Tampermonkey GM API permission is declared in the current version.

---

# 🧪 21. Testing and Verification

The following checks can be used when verifying an installation or reviewing a new release.

## 21.1. Metadata Verification

Confirm that the userscript header contains:

```text
@name         LinkedIN Dışarıdan Görüntüleme
@version      6.6.0
@author       Kemal Kalender
@license      GPL-3.0-only
@run-at       document-idle
@grant        none
```

## 21.2. URL Matching Verification

Check that the script is enabled on the four LinkedIn URL patterns listed in Section 4.

## 21.3. Console Verification

The source contains diagnostic messages such as:

```text
[GSI Killer] Aktif
[Blocker] location.href hook kuruldu
[Blocker] location.assign/replace hook kuruldu
```

Some messages are conditional and appear only when the relevant code path is reached.

## 21.4. DOM Cleanup Verification

On a LinkedIn page where the corresponding elements are present, inspect whether the supported selectors are processed.

## 21.5. Dynamic Content Verification

Observe whether newly inserted DOM elements are handled after MutationObserver schedules the cleanup routine.

## 21.6. Regression Checks

After LinkedIn interface changes or userscript updates, verify:

- Normal profile navigation.
- Public profile availability.
- Authentication-wall URL handling.
- Dynamic profile section rendering.
- Company and school card presentation.
- Browser console errors.
- Unintended changes to unrelated page elements.

## Test Scope

These checks verify the userscript's browser-side behavior. They do not establish that LinkedIn will permit access to a particular profile or that the script will work with every LinkedIn account, region, or page state.

---

# 🧑‍💻 22. Development and Contributions

Contributions, issue reports, and technical suggestions are welcome.

## Development Workflow

1. Review the current userscript source.
2. Identify the relevant function or selector.
3. Make a focused change.
4. Test on a current LinkedIn page.
5. Check browser console output.
6. Verify that existing behavior has not been unintentionally changed.
7. Update the version number when publishing a release.
8. Update the documentation when behavior or limitations change.

## Contribution Guidelines

When reporting an issue, include:

- Browser name and version.
- Tampermonkey version.
- Userscript version.
- The LinkedIn page type where the issue occurred.
- A concise description of the observed behavior.
- Expected behavior.
- Relevant console errors, with personal information removed.

Do not include passwords, session cookies, private messages, personal profile data, or other sensitive account information in issue reports.

## Compatibility-First Development

LinkedIn changes its page structure and access behavior over time. Changes should therefore be tested against the current website and should avoid assuming that undocumented selectors or URL formats will remain stable.

---

# 🧾 23. Version History

| Version | Changes |
|---|---|
| 6.6.0 | Current documented version. Includes authentication-wall handling, navigation hooks, selected Google Identity Services prevention, Fetch/XHR/beacon handling, meta refresh monitoring, overlay and blur cleanup, company/school name extraction, DOM observation, and periodic checks. |

Only the version currently represented by the supplied userscript source is documented here. Earlier release details should be added when their corresponding source history is available.

---

# 🛣️ 24. Roadmap

Possible future improvements may include:

- More resilient detection of LinkedIn authentication-wall URL changes.
- Better compatibility checks for browser-restricted Location methods.
- More precise handling of dynamically inserted profile elements.
- Expanded known company and school logo mappings.
- Improved diagnostics for selector changes.
- A structured regression checklist for LinkedIn interface updates.
- Documentation updates for each published release.

Roadmap items are proposals, not features guaranteed to exist in version 6.6.0.

---

# ⚠️ 25. Known Limitations

The project depends on LinkedIn's website behavior, browser APIs, and page structure.

## 25.1. LinkedIn Access Restrictions

LinkedIn decides which profiles can be viewed publicly and when access is limited. The userscript cannot guarantee continuous profile access.

## 25.2. Temporary Availability

The script is **not intended for uninterrupted or permanent use**. Availability depends on the access period and conditions permitted by LinkedIn.

## 25.3. Website Changes

LinkedIn may change:

- Authentication-wall routes.
- Query parameter names.
- Profile page selectors.
- Overlay and blur class names.
- Company and school card structures.
- Network request paths.

Such changes may require userscript updates.

## 25.4. Browser API Restrictions

Some browsers restrict modification of Location methods and properties. The corresponding hooks are attempted inside `try/catch` blocks and may not work in every browser.

## 25.5. DOM Selector Dependency

Overlay cleanup, blur correction, and name extraction rely on specific CSS selectors. If LinkedIn changes those selectors, the corresponding functionality may stop working.

## 25.6. Profile Data Availability

Removing a visual blur or overlay does not mean that missing profile information has been downloaded. The script cannot reconstruct data that LinkedIn has not sent to the browser.

## 25.7. Synthetic Network Responses

Selected request wrappers return synthetic responses. Website code may change its expectations, and synthetic responses may not be compatible with future LinkedIn implementations.

## 25.8. No Guaranteed Compatibility

The project is provided as-is. Compatibility may vary by browser, LinkedIn page state, region, and future website updates.

---

# 📄 26. License and Third-Party Components

This project is released under the **GNU General Public License v3.0 (GPL-3.0)**.

The GPL-3.0 license permits use, study, modification, and redistribution under the terms of the license.

If you distribute modified versions, comply with the applicable GPL-3.0 requirements, including the relevant source-code and license obligations.

## License File

The project license is available in the repository:

https://github.com/efem360/Tampermonkey-Scripts/tree/main/Linkedin-Externa-Viewer

## Third-Party Services and Platforms

| Name | Role |
|---|---|
| LinkedIn | Website on which the userscript operates |
| Tampermonkey | Userscript manager |
| GitHub | Source code hosting and distribution |
| Google Identity Services URLs | Selected page resources handled by the script |

LinkedIn, Google, Tampermonkey, and GitHub are third-party products and services. This project is an independent userscript and is not presented as an official product of those organizations.

---

# ℹ️ 27. Project Information

<div align="center">

## ✦ efem360

**Small Improvements. Better Experiences.**

Developed by **Kemal Kalender**

[GitHub Profile](https://github.com/efem360) ·
[Project Repository](https://github.com/efem360/Tampermonkey-Scripts/tree/main/Linkedin-Externa-Viewer) ·
[Raw Userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Linkedin-Externa-Viewer/LinkedIn-External-Viewer.js)

</div>

## Project Details

| Property | Value |
|---|---|
| Project name | LinkedIn External Viewer |
| Userscript name | LinkedIN Dışarıdan Görüntüleme |
| Current version | 6.6.0 |
| Author | Kemal Kalender |
| Namespace | `https://github.com/efem360` |
| Language | JavaScript |
| Runtime | Browser / Tampermonkey |
| License | GPL-3.0 |
| Distribution | GitHub |

## Userscript Metadata

```javascript
// ==UserScript==
// @name         LinkedIN Dışarıdan Görüntüleme
// @namespace    https://github.com/efem360
// @version      6.6.0
// @author       Kemal Kalender
// @license      GPL-3.0-only
// @run-at       document-idle
// @grant        none
// ==/UserScript==
```

## Official Project Links

- **Repository:** https://github.com/efem360/Tampermonkey-Scripts/tree/main/Linkedin-Externa-Viewer
- **Userscript:** https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Linkedin-Externa-Viewer/LinkedIn-External-Viewer.js
- **GitHub profile:** https://github.com/efem360

---

<div align="center">

**LinkedIn External Viewer · Version 6.6.0**

Made with care by **Kemal Kalender**

</div>
=======
## Genel Bakış

efem360 Google CP, Google Arama deneyimini gelişmiş sorgu oluşturma araçları, arama operatörleri, hassas filtreler ve bütünleşik araştırma yardımcılarıyla geliştiren bir Tampermonkey userscript'idir.

Kullanıcıların karmaşık arama ifadelerini elle oluşturmak veya farklı web siteleri arasında sürekli geçiş yapmak yerine, birçok arama ve araştırma işlemini tek bir kayan panel üzerinden yönetmesini sağlar.

### Öne Çıkan Özellikler

- **Gelişmiş Arama Oluşturucu:** Düzenli ve kullanışlı bir arayüz üzerinden karmaşık Google arama sorguları oluşturun.
- **Arama Operatörleri:** Desteklenen Google operatörlerini ve mantıksal ifadeleri bir arada kullanın.
- **Hassas Filtreleme:** Alan adı, URL yolu, dosya türü, hariç tutulan kelimeler, tarihler, ülke ve dil üzerinden aramaları daraltın.
- **OSINT Araştırma Araçları:** Açık kaynak araştırmalarında kullanılabilecek arama kısayollarına ve araçlara erişin.
- **Bütünleşik Yardımcılar:** Çeviri, döviz dönüştürme, uçuş arama, otel arama ve futbol arama kısayollarını kullanın.
- **Çok Dilli Arayüz:** Paneli 130'dan fazla arayüz diliyle kullanın.
- **Arama Geçmişi:** Desteklenen işlemleri görüntüleyin ve CSV veya TXT formatında dışa aktarın.
- **Google ile Bütünleşik Kullanım:** Google Arama sayfasından kayan panel aracılığıyla araçlara doğrudan erişin.

<a id="moduller"></a>

## Modüller

| Modül | Açıklama |
|---|---|
| Gelişmiş Arama | Ayrıntılı Google arama sorguları oluşturma ve yönetme |
| Arama Operatörleri | Desteklenen Google arama operatörlerini kullanma |
| Arama Filtreleri | Gelişmiş arama parametreleriyle sonuçları daraltma |
| Keşfet Merkezi | Google arama kategorilerine ve kullanışlı kısayollara erişme |
| Futbol Merkezi | Futbol liglerini, fikstürleri, sonuçları ve takımları arama |
| Yapay Zekâ Merkezi | Popüler yapay zekâ servislerine hızlı bağlantılar |
| Dil Çevirisi | Desteklenen diller arasında metin çevirisi |
| Döviz Çevirici | Google, serbest piyasa ve desteklenen bankalardan döviz verilerini görüntüleme |
| Uçuş Arama | Google Flights arama bağlantıları oluşturma |
| Otel Arama | Google Travel konaklama arama bağlantıları oluşturma |
| Sistem Bilgileri | Tarayıcı, platform, ekran, saat dilimi ve genel IP bilgilerini görüntüleme |
| Arama Geçmişi | Desteklenen işlemleri görüntüleme, yönetme ve dışa aktarma |
| Google Araçları | Sık kullanılan Google servislerine erişme |


<a id="dil-sistemi"></a>

## Dil Sistemi

efem360 Google CP, 130'dan fazla dil seçeneğine sahip çok dilli bir arayüz sunar. Kullanıcılar tercih ettikleri arayüz dilini doğrudan panel üzerinden seçebilir.

### Desteklenen Diller

| | | | |
|---|---|---|---|
| Afrikaanca | Arnavutça | Amharca | Arapça |
| Ermenice | Assamca | Aymaraca | Azerice |
| Bambara | Baskça | Belarusça | Bengalce |
| Bhojpuri | Boşnakça | Bulgarca | Birmanca |
| Katalanca | Cebuano | Çince (Basitleştirilmiş) | Çince (Geleneksel) |
| Chichewa | Korsikaca | Hırvatça | Çekçe |
| Danca | Dhivehi | Dogri | Felemenkçe |
| İngilizce | Esperanto | Estonca | Ewece |
| Filipince | Fince | Fransızca | Frizce |
| Galiçyaca | Gürcüce | Almanca | Yunanca |
| Guaranice | Guceratça | Haiti Kreolcesi | Hausaca |
| Hawaiice | İbranice | Hmongca | Macarca |
| İzlandaca | İgboca | Ilocano | Endonezce |
| İrlandaca | İtalyanca | Japonca | Cava dili |
| Kannadaca | Kazakça | Kmerce | Kinyarwanda |
| Konkani | Korece | Krio | Kürtçe |
| Kırgızca | Laoca | Latince | Letonca |
| Lingala | Litvanca | Lugandaca | Lüksemburgca |
| Makedonca | Maithili | Malgaşça | Malayca |
| Malayalamca | Maltaca | Maorice | Marathice |
| Meitei (Manipuri) | Mizo | Moğolca | Nepalce |
| Norveççe | Nyanja | Odia | Oromoca |
| Peştuca | Farsça | Lehçe | Portekizce |
| Pencapça | Keçuva | Romence | Rusça |
| Samoaca | Sanskritçe | İskoç Galcesi | Sırpça |
| Sesotho | Kuzey Sotho | Shona | Sindhi |
| Seylanca | Slovakça | Slovence | Somalice |
| İspanyolca | Sundaca | Svahilice | İsveççe |
| Tacikçe | Tamilce | Tatarca | Teluguca |
| Tayca | Tigrinya | Tsongaca | Türkçe |
| Türkmence | Twi | Ukraynaca | Urduca |
| Uygurca | Özbekçe | Vietnamca | Galce |
| Xhosa | Yidiş | Yorubaca | Zuluca |

**Ek seçenek:** Otomatik dil algılama.

Seçilen arayüz dili kaydedilir ve panelin dil seçim alanından değiştirilebilir.

---

[Kurulum Rehberi](#kurulum) · [Özellikler](#ozellikler) · [Gizlilik](#gizlilik) · [Sürümler](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP)

---

## Genel Bakış

efem360 Google CP; güçlü sorgu oluşturma yeteneklerini, arama operatörlerini, filtreleme araçlarını ve pratik araştırma yardımcı programlarını tek bir entegre arayüzde birleştirerek Google Arama deneyimini geliştiren gelişmiş bir Tampermonkey kullanıcı betiğidir (userscript).

Kullanıcılar, karmaşık arama ifadelerini manuel olarak oluşturmak veya birden fazla web sitesi ile araç arasında geçiş yapmak yerine, arama iş akışlarını merkezi bir panel üzerinden yönetebilirler.

### Onu Farklı Kılan Nedir?

- **Gelişmiş Arama Oluşturucu:** Her bir operatörü manuel olarak yazmak yerine görsel kontroller kullanarak karmaşık Google sorguları oluşturun.
- **Operatör Yönetimi:** Arama sonuçlarını daraltmak için desteklenen arama operatörlerini ve mantıksal ifadeleri birleştirin.
- **Hassas Filtreleme:** Aramaları alan adı (domain), URL yolu, dosya türü, hariç tutulan terimler, tarihler, ülke ve sonuç diline göre daraltın.
- **OSINT Araştırma Araçları:** Google arama yeteneklerini ve önceden tanımlanmış arama kısayollarını kullanarak açık kaynak istihbaratı (OSINT) araştırma iş akışlarını düzenleyin.
- **Entegre Yardımcı Araçlar:** Çeviri, döviz çevirici, uçuş arama, otel arama, futbol aramaları ve diğer kullanışlı araçlara erişin.
- **Çok Dilli Arayüz:** Paneli 130'dan fazla arayüz dili desteğiyle kullanın.
- **Arama Geçmişi:** Desteklenen işlemleri inceleyin ve geçmişi CSV veya TXT formatında dışa aktarın.
- **Sorunsuz Entegrasyon:** Doğrudan Google Arama içinde çalışmak üzere tasarlanmış yüzen (floating) bir arayüz.

## Modüller

| Modül | Açıklama |
|---|---|
| Gelişmiş Arama | Karmaşık Google arama sorguları oluşturun ve yönetin |
| Arama Operatörleri | Desteklenen Google arama operatörlerini kullanın |
| Arama Filtreleri | Sonuçları gelişmiş arama parametreleriyle daraltın |
| Keşfet Merkezi | Google arama kategorilerine ve kullanışlı kısayollara erişin |
| Futbol Merkezi | Futbol liglerini, fikstürleri, sonuçları ve takımları arayın |
| Yapay Zeka Merkezi | Popüler yapay zeka hizmetlerine hızlı bağlantılar |
| Çeviri | Desteklenen diller arasında metin çevirin |
| Döviz Çevirici | Google, serbest piyasa ve bankalardan alınan döviz verilerini karşılaştırın |
| Uçuş Arama | Google Uçuşlar (Google Flights) arama bağlantıları oluşturun |
| Otel Arama | Google Seyahat (Google Travel) konaklama arama bağlantıları oluşturun |
| Sistem Bilgileri | Genel tarayıcı, platform ve genel IP bilgilerini görüntüleyin |
| Arama Geçmişi | Desteklenen işlemleri inceleyin, yönetin ve dışa aktarın |
| Google Araçları | Sık kullanılan Google hizmetlerine erişin |

---

## 📌 Proje Hakkında

**efem360 Google CP**, Google arama sayfasına doğrudan entegre olan, gelişmiş arama operatörlerini, sorgu oluşturma araçlarını, filtreleri ve çeşitli yardımcı servisleri tek bir kontrol panelinde birleştiren bir kullanıcı betiğidir.

Projenin temel amacı, Google arama işlemlerini daha kolay yönetilebilir hâle getirmek ve farklı arama araçlarını tek bir arayüz altında toplamaktır.

Kullanıcılar karmaşık Google arama sorgularını elle yazmak yerine paneldeki kontrolleri kullanarak oluşturabilir, sorgularını anlık olarak görüntüleyebilir ve istedikleri filtreleri uygulayabilir.

Proje yalnızca bir Google arama kısayolu değildir. Arama, keşif, çeviri, döviz, uçuş, konaklama, geçmiş ve yardımcı araçları bir araya getiren kapsamlı bir tarayıcı panelidir.

### Projenin temel hedefleri

- Google arama işlemlerini kolaylaştırmak.
- Gelişmiş arama operatörlerini görsel bir arayüzle yönetmek.
- Karmaşık sorguları otomatik oluşturmak.
- Arama filtrelerini tek merkezden kontrol etmek.
- Farklı Google servislerine hızlı erişim sağlamak.
- Yardımcı araçları aynı panelde birleştirmek.
- Çok dilli bir kullanıcı arayüzü sunmak.
- Kullanıcı deneyimini mümkün olduğunca sade ve işlevsel tutmak.

## 🚀 Kurulum

### Gereksinimler

Projenin çalışması için aşağıdakiler gereklidir:

- Desteklenen bir masaüstü veya mobil tarayıcı.
- Tampermonkey tarayıcı eklentisi.
- İnternet bağlantısı.

### 1. Tampermonkey kurulumu

Öncelikle tarayıcınıza Tampermonkey eklentisini yükleyin.

https://www.tampermonkey.net/

### 2. Kullanıcı betiğini yükleme

Aşağıdaki bağlantıyı açarak kurulum ekranına ulaşabilirsiniz:

**[efem360 Google CP – Betiği Yükle](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-Google-CP/efem360-Google-CP.js)**

Tampermonkey kurulum ekranında **Yükle** seçeneğine tıklayın.

### 3. Kullanıma başlama

Kurulum tamamlandıktan sonra Google arama sayfasını açın veya yenileyin.

Panel, sayfanın sağ alt bölümünde bulunan kontrol düğmesi üzerinden açılabilir.

---

## 🔄 Güncelleme Sistemi

Proje, sabit bir kullanıcı betiği dosyası üzerinden güncellenmektedir.

Güncelleme adresi:

```text
https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-Google-CP/efem360-Google-CP.js
```

**Önemli:** Her yeni sürümde farklı bir JavaScript dosyası oluşturulmaz. Aynı dosyanın içeriği güncellenir ve betik başlığındaki `@version` değeri değiştirilir.

Örneğin:

```javascript
// @version      4.1.9
```

Bir sonraki sürümde bu değer yeni sürüm numarasıyla değiştirilir.

Tampermonkey, güncelleme adresi üzerinden yeni sürümü kontrol edebilir.

Sürüm geçmişi ve yayımlanan sürümler:

https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP

---

# ✨ Özellikler

## 1. Gelişmiş Google Arama

Panelin temel modülü, Google arama sorgularını gelişmiş operatörlerle oluşturmayı sağlar.

Kullanıcı, farklı arama parametrelerini bir araya getirerek sorgusunu oluşturabilir ve arama işlemini Google üzerinde gerçekleştirebilir.

### Desteklenen arama operatörleri

| Operatör | Açıklama |
|---|---|
| `intitle:` | Başlık içerisinde kelime arama |
| `allintitle:` | Başlık içerisinde bütün kelimeleri arama |
| `inurl:` | URL içerisinde kelime arama |
| `allinurl:` | URL içerisinde bütün kelimeleri arama |
| `intext:` | Sayfa metninde kelime arama |
| `allintext:` | Sayfa metninde bütün kelimeleri arama |
| `define:` | Kelime veya terim tanımı arama |
| `source:` | Belirli bir haber kaynağında arama |

Bazı operatörler sorgu oluşturulurken Google'ın desteklediği biçime dönüştürülür.

### Sorgu mantığı ve yardımcı işlemler

- Tam ifade araması.
- OR operatörü.
- AROUND(3) yakınlık araması.
- Joker karakter (`*`) kullanımı.
- Sorguları gruplandırma.
- Birden fazla operatörü bir arada kullanma.
- Sorgu önizlemesi.

### Canlı sorgu önizlemesi

Panelde seçilen arama parametreleri, oluşturulan sorgu üzerinde anlık olarak gösterilir.

Bu bölüm sayesinde kullanıcı:

- Oluşturulan sorguyu aramadan önce görebilir.
- Aktif parametreleri kontrol edebilir.
- Sorguya eklenen filtreleri takip edebilir.
- İstemediği parametreleri kaldırabilir.
- Sorgunun son hâlini kolayca inceleyebilir.

Sorgu oluşturma alanı, karmaşık arama kombinasyonlarını daha anlaşılır hâle getirmek için tasarlanmıştır.

## 2. Gelişmiş Arama Filtreleri

Arama işlemlerini daha kontrollü hâle getirmek için çeşitli filtreler kullanılabilir.

### Site filtresi

Belirli bir internet sitesi veya alan adı içerisinde arama yapılmasını sağlar.

Örnek:

```text
site:example.com
```

### URL yolu filtresi

Belirli bir URL yolu veya dizin içerisinde arama yapılmasına yardımcı olur.

### Hariç tutulan kelimeler

Arama sonuçlarında bulunması istenmeyen kelimeler sorguya eklenebilir.

### Dosya türü filtresi

Belirli dosya uzantılarına göre arama yapılabilir.

Desteklenen dosya grupları arasında:

- Belgeler.
- Elektronik tablolar.
- Sunumlar.
- Arşiv dosyaları.
- Görsel ve tasarım dosyaları.
- Ses ve video dosyaları.
- Veri ve yazılım dosyaları.

Örnek dosya uzantıları:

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

### Tarih filtreleri

- Başlangıç tarihi.
- Bitiş tarihi.
- Belirli tarih aralığında yayımlanan içerikleri arama.

### Ülke ve Google alan adı seçimi

- Google alan adı üzerinden ülke seçimi.
- Geniş ülke ve alan adı listesi.
- Aktif Google alan adını algılama.
- Manuel ülke seçimi.

### Sonuç dili

Google arama sonuçlarının dilini belirlemek için desteklenen dil filtreleri kullanılabilir.

### Arama modları

Panelde farklı Google arama modları bulunur:

- Standart web araması.
- Forum araması.
- Yapay zekâ destekli arama.

### Ek Google filtreleri

- Kişiselleştirilmiş sonuçları devre dışı bırakma.
- Yalnızca tam eşleşen sonuçları gösterme.
- Sonuçları tarihe göre sıralama.

---

## 3. Keşfet Merkezi

Keşfet bölümü, farklı Google servislerine ve hazır arama kategorilerine hızlı erişim sağlar.

Mevcut kısayollar:

| Araç | İşlev |
|---|---|
| Haritalar | Konum ve yer araması |
| Hava durumu | Hava durumu sorgusu |
| Görseller | Görsel araması |
| Videolar | Video araması |
| Haberler | Haber araması |
| Alışveriş | Ürün araması |
| Hesap makinesi | Matematiksel hesaplama |
| Google Trends | Arama trendleri |
| Hisse senetleri | Finansal arama |
| Birim dönüştürme | Ölçü birimi dönüşümü |
| Kitaplar | Kitap araması |
| Google Scholar | Akademik yayın araması |
| Patentler | Patent araması |
| Kalori | Besin ve kalori araması |
| Renk | Renk araması |
| Oyunlar | Oyun araması |

Bu araçlar ilgili Google servislerine veya Google arama sonuçlarına yönlendirme yapar.

Arama alanı boş bırakıldığında bazı hazır aramalar varsayılan olarak Ankara konumunu kullanır.

---

## 4. Futbol Merkezi

Futbol Merkezi, futbol karşılaşmaları, ligler ve takımlarla ilgili bilgilere hızlı erişim sağlayan bir kısayol bölümüdür.

### Desteklenen aramalar

- Puan durumu.
- Fikstür.
- Gelecek karşılaşmalar.
- Canlı maçlar.
- Maç sonuçları.
- Takım istatistikleri.
- Transferler.
- UEFA Şampiyonlar Ligi.
- Süper Lig.
- Premier League.
- La Liga.
- Serie A.
- Bundesliga.
- Uluslararası karşılaşmalar.

Bu bölüm, ilgili futbol bilgilerini Google üzerinden aratır. Bağımsız bir canlı skor veya istatistik veri tabanı değildir.

---

## 5. Yapay Zekâ Merkezi

Panel içerisinden farklı yapay zekâ servislerine hızlı erişim sağlanabilir.

Desteklenen servisler:

| Servis | Bağlantı |
|---|---|
| ChatGPT | https://chatgpt.com/ |
| Google Gemini | https://gemini.google.com/ |
| DeepSeek | https://chat.deepseek.com/ |
| Claude | https://claude.ai/ |
| Microsoft Copilot | https://copilot.microsoft.com/ |
| Perplexity | https://www.perplexity.ai/ |

**Önemli:** Bu bölüm, ilgili servislerin internet sitelerine yönlendirme yapan kısayollardan oluşur. Yapay zekâ modelleri doğrudan kullanıcı betiğinin içerisinde çalışmaz.

---

## 6. Dil Çevirisi

Çeviri bölümü, metinlerin farklı dillere çevrilmesini sağlar.

### Özellikler

- Kaynak dil seçimi.
- Hedef dil seçimi.
- Otomatik kaynak dil algılama.
- Diller arasında hızlı geçiş.
- Metin giriş alanı.
- Çeviri işlemi.
- Sonuç görüntüleme.
- Sonucu kopyalama.
- Geniş dil desteği.

### Çeviri sistemi

Çeviri işlemleri Google Translate servisinin aşağıdaki uç noktası üzerinden gerçekleştirilir:

```text
https://translate.googleapis.com/
```

Çeviri isteği, kullanıcı tarafından girilen metni ve seçilen dil bilgilerini içerir.

Çeviri servisine erişilememesi durumunda işlem başarısız olabilir.

**Gizlilik notu:** Çeviri için girilen metin Google'ın çeviri servisine gönderilir. Gizli veya hassas bilgilerin çeviri alanına yazılmaması önerilir.

---

## 7. Döviz Çevirici

Döviz Çevirici, farklı veri kaynaklarından alınan döviz bilgileriyle para birimleri arasında dönüşüm yapılmasını sağlar.

### Veri kaynakları

- Google araması.
- Serbest piyasa.
- Banka kaynakları.

### Desteklenen banka kaynakları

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

### Döviz özellikleri

- Veri kaynağı seçimi.
- Serbest piyasa seçeneği.
- Banka bazında veri seçimi.
- Alış fiyatı.
- Satış fiyatı.
- Dinamik para birimi listesi.
- Para birimleri arasında dönüşüm.
- Kaynak bilgisinin gösterilmesi.
- Veri zamanının gösterilmesi.
- Otomatik veri yenileme.
- Veri alınamadığında hata bildirimi.

### Veri kaynağı

Piyasadöviz veri servisi:

```text
https://www.piyasadoviz.com/eklenti/veri.json
```

Döviz paneli açıkken otomatik yenileme yaklaşık 60 saniyelik aralıklarla gerçekleştirilir.

### Veri doğruluğu hakkında

Döviz değerleri seçilen veri kaynağına bağlıdır.

Veri sağlayıcısının güncelleme sıklığı, erişilebilirliği ve banka fiyatlandırmaları nedeniyle gösterilen değerler gerçek işlem anındaki fiyatlarla farklılık gösterebilir.

Bu nedenle gösterilen değerler kesin işlem veya yatırım fiyatı garantisi olarak değerlendirilmemelidir.

---

## 8. Uçak Bileti Arama

Uçuş arama bölümü, kullanıcı tarafından seçilen bilgilerle Google Flights bağlantısı oluşturur.

### Desteklenen alanlar

- Kalkış noktası.
- Varış noktası.
- Gidiş tarihi.
- Dönüş tarihi.
- Tek yön uçuş.
- Gidiş-dönüş uçuş.
- Yolcu sayısı.
- Kabin sınıfı.
- Dil seçimi.
- Para birimi seçimi.

### Yolcu seçenekleri

1–9 yolcu arasında seçim yapılabilir.

### Kabin sınıfları

- Economy.
- Premium Economy.
- Business.
- First.

### Ek özellikler

- Tarih doğrulaması.
- Uçuş bağlantısı oluşturma.
- Oluşturulan bağlantıyı kopyalama.
- Google Flights üzerinde arama yapma.

**Not:** Bu bölüm uçak bileti satın almaz ve rezervasyon gerçekleştirmez. Google Flights arama sayfasını açar.

---

## 9. Otel Arama

Otel arama bölümü, Google Travel üzerinden konaklama araması oluşturur.

### Desteklenen alanlar

- Şehir veya konum.
- Giriş tarihi.
- Çıkış tarihi.
- Misafir sayısı.
- Para birimi.

### Çalışma mantığı

Kullanıcının belirlediği bilgiler kullanılarak Google Travel arama bağlantısı hazırlanır.

**Not:** Otel rezervasyonu veya ödeme işlemi gerçekleştirilmez.

---

## 10. Sistem Bilgileri

Panelin sistem bilgileri bölümü, tarayıcı ve cihaz hakkında bazı genel bilgileri görüntüler.

### Görüntülenen bilgiler

- Genel IP adresi.
- Tarayıcı bilgisi.
- İşletim sistemi/platform.
- Ekran çözünürlüğü.
- Tarayıcı dili.
- Saat dilimi.

### IP sorgulama sistemi

Genel IP adresini belirlemek için farklı servisler kullanılabilir:

```text
https://api.ipify.org/?format=json
https://api64.ipify.org/?format=json
https://ipwho.is/
```

İlk servis üzerinden sonuç alınamaması durumunda diğer servisler denenebilir.

**Önemli:** Burada görüntülenen IP adresi internet bağlantısının genel IP adresidir. Yerel ağ IP adresi veya cihazın bütün ağ bağlantılarını gösteren bir analiz değildir.

---

## 11. Arama ve İşlem Geçmişi

Panel üzerinden gerçekleştirilen desteklenen işlemler geçmiş bölümünde görüntülenebilir.

### Geçmiş kayıtları

- Arama işlemleri.
- Keşfet işlemleri.
- Futbol aramaları.
- Döviz işlemleri.
- Çeviri işlemleri.
- İşlem tarihleri.
- İşlem saatleri.

### Geçmiş yönetimi

- Günlere göre gruplandırma.
- Tek bir kaydı silme.
- Bir güne ait kayıtları silme.
- Tüm geçmişi temizleme.
- Günlük dışa aktarma.
- Tüm geçmişi dışa aktarma.

### Dışa aktarma biçimleri

- CSV.
- TXT.

CSV dosyalarında tarih, saat, arama veya işlem bilgisi ve ilgili URL gibi alanlar bulunabilir.

### Geçmiş sınırı

Geçmiş listesinde en fazla 100 kayıt tutulur.

**Depolama notu:** Geçmiş kayıtları `sessionStorage` üzerinde tutulduğu için tarayıcı oturumu ve sekme yaşam döngüsüne bağlıdır. Kalıcı bir bulut geçmişi veya cihazlar arası senkronizasyon sistemi değildir.

---

## 12. Google Araçları

Google servislerine hızlı erişim sağlayan kısayollar panel içerisinde bir araya getirilmiştir.

### İletişim ve hesap

- Gmail.
- Google Mesajlar.
- Google Kişiler.

### Dosya ve üretkenlik

- Google Drive.
- Google Fotoğraflar.
- Google Dokümanlar.
- Google E-Tablolar.
- Google Slaytlar.
- Google Keep.
- Google Forms.
- Google Takvim.
- Google Tasks.
- Google One.

### Medya ve keşif

- YouTube.
- YouTube Music.
- Google Lens.
- Google Earth.

### Güvenlik ve hesap yönetimi

- Google Güvenlik.
- Gizlilik ayarları.
- Hesap etkinliği.
- Şifre yöneticisi.
- Google Takeout.
- Google Pay.
- Google Hesap yönetimi.
- Hesap ekleme.
- Hesap oluşturma.

### Tarayıcı araçları

- Chrome indirme.
- Chrome çevrimdışı indirme.
- Chrome Web Store.

Bu bölüm, ilgili Google servislerinin sayfalarına yönlendirme yapar.

---

# 🌍 Arayüz ve Dil Sistemi

## 13. Çok Dilli Arayüz

Panel, Türkçe varsayılan dil olacak şekilde tasarlanmıştır.

### Dil sistemi özellikleri

- İlk açılışta Türkçe arayüz.
- 130'dan fazla dil için dil paketi desteği.
- Kullanıcının dil seçimini saklama.
- Dil paketlerini gerektiğinde yükleme.
- Yüklenen dil paketlerini önbelleğe alma.
- Dil paketi bulunamadığında Türkçe geri dönüş.

### Dil paketlerinin çalışma mantığı

Arayüz dil paketleri ihtiyaç duyulduğunda harici kaynaktan alınabilir ve kullanıcı tarafında saklanabilir.

Bu sistem, bütün dil paketlerinin her açılışta yeniden indirilmesini önlemeyi amaçlar.

Arayüz dili ile çeviri bölümündeki kaynak ve hedef diller birbirinden bağımsızdır.

---

# ⌨️ Klavye Kısayolları

## 14. Panel Kontrolleri

| Kısayol | İşlev |
|---|---|
| `Ctrl + Shift + O` | Paneli açma veya kapatma |
| `Esc` | Paneli kapatma |

Panelin sağ alt bölümündeki kontrol düğmesi kullanılarak da panel açılıp kapatılabilir.

Panel başlığındaki küçültme ve kapatma kontrolleri arayüzü yönetmek için kullanılabilir.

---

# ⚙️ Teknik Mimari

## 15. Çalışma Ortamı

Proje, tarayıcı üzerinde çalışan JavaScript tabanlı bir Tampermonkey kullanıcı betiğidir.

### Kullanılan teknolojiler

- JavaScript.
- HTML.
- CSS.
- Tampermonkey API.
- Google arama bağlantıları.
- Harici HTTP istekleri.
- Tarayıcı depolama API'leri.

### Çalışma adresleri

Betik aşağıdaki Google alan adlarında çalışacak şekilde yapılandırılmıştır:

```text
*://www.google.com/*
*://www.google.com.tr/*
*://www.google.*/*
```

### Hariç tutulan sayfalar

- Google reCAPTCHA sayfaları.
- Google erişim ve doğrulama uyarısı sayfaları.

### Çift panel kontrolü

Betik, iframe içerisinde çalışmayı ve aynı sayfada ikinci bir panel oluşturulmasını engelleyen kontroller içerir.

Panelin kök elemanı:

```text
#goai-root
```

Bu kontrol, aynı sayfada birden fazla panel oluşmasını önlemeye yardımcı olur.

---

## 16. Tampermonkey İzinleri

Betiğin başlığında aşağıdaki izinler tanımlanmıştır:

| İzin | Açıklama |
|---|---|
| `GM_getValue` | Tampermonkey depolama alanından veri okuma |
| `GM_setValue` | Tampermonkey depolama alanına veri yazma |
| `GM_addStyle` | Özel CSS stilleri ekleme |
| `GM_registerMenuCommand` | Tampermonkey menü komutu kaydetme |
| `GM_notification` | Tarayıcı bildirimi desteği |
| `GM_xmlhttpRequest` | Harici HTTP isteği desteği |
| `GM.xmlHttpRequest` | Harici HTTP isteği desteği |

### Harici bağlantı izinleri

```text
www.piyasadoviz.com
piyasadoviz.com
translate.googleapis.com
```

Bu alan adları, betiğin ihtiyaç duyduğu harici servis erişimleri için tanımlanmıştır.

---

## 17. Veri Saklama ve Depolama

Proje, farklı veri türleri için tarayıcı ve Tampermonkey depolama mekanizmalarını kullanır.

### Tampermonkey depolama

Öncelikli olarak aşağıdaki mekanizmalar kullanılır:

```javascript
GM_getValue()
GM_setValue()
```

Bu mekanizma kullanıcı ayarlarının saklanmasını sağlar.

### localStorage

Tampermonkey depolama mekanizmasının kullanılamadığı durumlar için yerel depolama yedeği bulunur.

### sessionStorage

Oturum durumu ve geçmiş kayıtları için kullanılır.

Örnek anahtar:

```text
goai_mini_v3
```

### Dil paketi önbelleği

Dil paketleri aşağıdaki isimlendirme yapısıyla saklanabilir:

```text
goai_ui_pack_<lang>
```

Kullanıcının arayüz dili de saklanır:

```text
goai_ui_language
```

**Önemli:** Farklı depolama mekanizmalarının saklama süreleri ve yaşam döngüleri birbirinden farklıdır. Özellikle `sessionStorage` kalıcı depolama olarak değerlendirilmemelidir.

---

## 18. Harici Veri Kaynakları

Projenin bazı işlevleri harici servislerle çalışır.

| Servis | Kullanım amacı |
|---|---|
| Google Search | Arama işlemleri |
| Google Translate | Metin çevirisi |
| Piyasadöviz | Döviz verileri |
| IP sorgulama servisleri | Genel IP bilgisi |
| Google Flights | Uçuş araması |
| Google Travel | Otel araması |
| Diğer Google servisleri | Araç ve servis kısayolları |

Harici servislerin erişilebilirliği, kullanım koşulları ve veri güncelleme sıklığı proje tarafından kontrol edilmez.

Servis tarafında yapılan değişiklikler bazı özelliklerin geçici olarak çalışmamasına neden olabilir.

---

# 🔐 Gizlilik ve Güvenlik

## 19. Kullanıcı Verileri

efem360 Google CP, tarayıcı içerisinde çalışan bir kullanıcı betiğidir.

Kullanıcı ayarları ve geçmiş kayıtları, belirtilen tarayıcı ve Tampermonkey depolama mekanizmaları üzerinden yönetilir.

Proje açıklamasında bağımsız bir kullanıcı hesabı, merkezi kullanıcı veritabanı veya proje sunucusunda çalışan bir hesap sistemi bulunmamaktadır.

### Harici servislere gönderilen veriler

Bazı özelliklerin çalışması için kullanıcı tarafından girilen bilgiler ilgili harici servislere gönderilir.

Örnekler:

- Google araması için arama sorguları Google'a gönderilir.
- Çeviri için girilen metin Google Translate servisine iletilir.
- Döviz verileri ilgili veri sağlayıcısından alınır.
- IP bilgisi harici IP sorgulama servislerinden alınabilir.
- Uçuş ve otel aramaları Google servislerine yönlendirilir.

### Kullanıcının dikkat etmesi gerekenler

- Hassas bilgileri arama sorgularına eklemeyin.
- Gizli metinleri çeviri alanına göndermeyin.
- Harici servislerin gizlilik politikalarını inceleyin.
- Güvenmediğiniz kaynaklardan kullanıcı betiği yüklemeyin.
- Betiği yüklemeden önce kaynak kodunu inceleyin.

### Güvenlik sınırları

Bu proje bir güvenlik tarayıcısı, antivirüs veya ağ izleme aracı değildir.

IP bilgisi görüntüleme özelliği, kullanıcının bütün ağ trafiğini analiz ettiği anlamına gelmez.

---

# ⚖️ Sorumlu OSINT Kullanımı

## 20. OSINT ve Açık Kaynak Araştırması

OSINT, açık kaynaklardan elde edilebilen bilgilerin araştırılması ve analiz edilmesi yaklaşımıdır.

efem360 Google CP, Google arama operatörleri ve filtreleri aracılığıyla açık kaynak araştırmalarını kolaylaştırabilecek araçlar sunar.

### Kullanım alanları

- Açık kaynak araştırması.
- Akademik araştırma.
- Haber ve medya araştırması.
- Belirli alan adlarında içerik arama.
- Dosya türlerine göre arama.
- Kamuya açık bilgileri inceleme.
- Araştırma sorgularını düzenleme.
- Arama işlemlerini geçmişte takip etme.

### Sorumlu kullanım

Bu araçların kullanımı sırasında:

- Yürürlükteki mevzuata uyulmalıdır.
- Kişisel verilerin korunmasına dikkat edilmelidir.
- Yetkisiz erişim girişiminde bulunulmamalıdır.
- Özel veya erişime kapalı sistemlere izinsiz girilmemelidir.
- Bulunan bilgiler kötüye kullanılmamalıdır.
- Araştırma sonuçları doğrulanmadan kesin bilgi olarak değerlendirilmemelidir.

**Önemli:** Bu proje, izinsiz erişim, hesap ele geçirme, veri hırsızlığı veya başka herhangi bir hukuka aykırı işlem gerçekleştirmek için tasarlanmamıştır.

---

# ⚠️ Bilinen Sınırlar ve Dikkat Edilmesi Gerekenler

## 21. Projenin Sınırları

- Google arama sonuçları Google'ın kendi algoritmalarına bağlıdır.
- Bazı arama operatörleri Google tarafından desteklenmeyebilir veya zaman içerisinde değişebilir.
- Arama sonuçları ülkeye, dile, konuma ve zamana göre farklılık gösterebilir.
- Harici servisler geçici olarak erişilemez olabilir.
- Döviz verileri veri sağlayıcısının güncelleme sıklığına bağlıdır.
- Çeviri sonuçları Google Translate tarafından oluşturulur.
- Yapay zekâ bölümü harici servis bağlantılarından oluşur.
- Uçak ve otel bölümleri arama bağlantısı oluşturur; rezervasyon yapmaz.
- Sistem bilgileri bölümü sınırlı tarayıcı ve IP bilgileri sunar.
- Geçmiş kayıtları oturum depolama alanına bağlıdır.
- Dil paketlerinin yüklenmesi internet bağlantısı gerektirebilir.

Proje, harici servislerin kesintisiz veya değişmez şekilde çalışacağını garanti etmez.

---

# 🛠️ Sorun Giderme

## 22. Panel Açılmıyor

Aşağıdaki adımları kontrol edin:

1. Tampermonkey eklentisinin kurulu olduğunu doğrulayın.
2. Kullanıcı betiğinin etkin olduğundan emin olun.
3. Google arama sayfasını yenileyin.
4. Betiğin doğru sürümünün yüklü olduğunu kontrol edin.
5. Tarayıcı konsolunda JavaScript hatası olup olmadığını inceleyin.

## 23. Dil Değişikliği Çalışmıyor

1. İnternet bağlantısını kontrol edin.
2. Dil paketinin yüklenebildiğinden emin olun.
3. Sayfayı yenileyin.
4. Seçili dilin desteklendiğini kontrol edin.

## 24. Çeviri Yapılamıyor

1. Google Translate servisine erişimi kontrol edin.
2. Kaynak ve hedef dili kontrol edin.
3. Metni yeniden deneyin.
4. Tarayıcı konsolunda hata olup olmadığını inceleyin.

## 25. Döviz Verileri Görüntülenmiyor

1. İnternet bağlantısını kontrol edin.
2. Seçili veri kaynağını değiştirin.
3. Veri servisinin erişilebilir olduğunu kontrol edin.
4. Bir süre sonra tekrar deneyin.

## 26. Geçmiş Kayıtları Görünmüyor

Geçmiş kayıtlarının `sessionStorage` üzerinde tutulduğunu unutmayın.

Tarayıcı oturumunun kapanması veya oturum verilerinin temizlenmesi kayıtların kaybolmasına neden olabilir.

---

# 📦 Sürüm Geçmişi

## v4.1.9

- Gelişmiş arama paneli.
- Çoklu arama operatörü desteği.
- Gelişmiş mantıksal sorgu oluşturma.
- Site ve URL yolu filtreleri.
- Hariç tutulan kelimeler.
- Dosya türü filtreleri.
- Tarih aralığı filtreleri.
- Ülke ve Google alan adı seçimi.
- Sonuç dili seçimi.
- 130'dan fazla dil için arayüz desteği.
- Dil paketi önbellekleme sistemi.
- Geliştirilmiş çeviri bölümü.
- Google ve banka kaynaklı döviz verileri.
- Serbest piyasa seçeneği.
- Alış ve satış fiyatı desteği.
- Uçak bileti arama bağlantısı.
- Otel arama bağlantısı.
- Sistem bilgileri.
- Arama ve işlem geçmişi.
- CSV ve TXT dışa aktarma.
- Depolama ve kullanıcı arayüzü iyileştirmeleri.

## v4.1.7

- Gelişmiş Google arama paneli.
- Arama operatörleri.
- Arama filtreleri.
- Ülke ve Google alan adı seçenekleri.
- Keşfet merkezi.
- Futbol merkezi.
- Yapay zekâ servislerine kısayollar.
- Çeviri bölümü.
- Döviz aracı.
- Uçak ve otel arama bağlantıları.
- Geçmiş ve dışa aktarma özellikleri.

## v4.1.2

- Uçuş arama sistemi.
- Tek yön ve gidiş-dönüş seçenekleri.
- Yolcu sayısı.
- Kabin sınıfı.
- Dil ve para birimi seçenekleri.
- Google Travel bağlantıları.
- Hesap ve geçmiş araçları.

## v4.1.0

- Kullanıcı arayüzü geliştirmeleri.
- Panel araçları ve işlevlerinde iyileştirmeler.

## v4.0.0

- Yenilenen panel tasarımı.
- Klavye kısayolları.
- Arama sorgusu oluşturma sistemi.
- Sorgu önizleme alanı.
- Gelişmiş arama filtreleri.
- Keşfet merkezi.
- Futbol merkezi.
- Çeviri ve döviz araçları.
- Sistem bilgileri.
- Geçmiş yönetimi.

## v3.0.0

- Temel OSINT arama paneli.
- Dinamik arama sorgusu oluşturma.
- Sorgu önizlemesi.
- Oturum tabanlı veri saklama.
- Klavye kısayolları.
- Temel panel mimarisi.

---

# 🤝 Katkıda Bulunma

Projeyi geliştirmek, hata bildirmek veya yeni özellik önermek isteyen herkes GitHub deposu üzerinden katkıda bulunabilir.

### Katkı sağlama

1. Proje deposunu inceleyin.
2. Geliştirme önerinizi veya hata bildiriminizi hazırlayın.
3. GitHub üzerinden Issue oluşturun.
4. Kod katkısı yapmak istiyorsanız Fork ve Pull Request yöntemini kullanın.

### Geliştirme ilkeleri

- Mevcut özelliklerin çalışmasını koruyun.
- Kullanıcı arayüzünün bütünlüğünü gözetin.
- Gereksiz kod tekrarlarından kaçının.
- Harici servislerin kullanımını açıkça belirtin.
- Yeni özelliklerin mevcut yapıyla uyumlu olmasına dikkat edin.

---

# 📄 Lisans

**Telif:** Copyright © 2026 Kemal Kalender (efem360). Özgün proje kodu [GPL-3.0-only](./LICENSE) kapsamındadır. Dağıtılan türevler GPL koşullarına tabidir; özel değişikliklerin yayımlanması zorunlu değildir. Üçüncü taraf bileşenleri kendi lisanslarını korur.

Bu proje **GNU Genel Kamu Lisansı v3.0 (GPL-3.0)** kapsamında lisanslanmıştır.

GNU GPL-3.0 lisansı; kaynak kodunun açık tutulması, yapılan değişikliklerin belirtilmesi ve türetilmiş çalışmaların da aynı lisans altında dağıtılması koşuluyla yazılımın özgürce kullanılmasına, incelenmesine, değiştirilmesine ve dağıtılmasına izin verir.

Detaylı bilgi için proje deposundaki `LICENSE` dosyasına göz atabilirsiniz.

---

# 🔗 Proje Bağlantıları

| Kaynak | Bağlantı |
|---|---|
| GitHub Deposu | https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP |
| Sürümler | https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP |
| Kullanıcı Betiği | https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-Google-CP/efem360-Google-CP.js |
| Tampermonkey | https://www.tampermonkey.net/ |

---

<div align="center">

**efem360 Google CP**

Geliştirici: **Kemal Kalender**

Google arama deneyimini tek panelde birleştirin.

</div>
>>>>>>> eb81c101f45c23ac02755f510594d4b4e7c89f61
