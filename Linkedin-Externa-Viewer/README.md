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
    <img src="https://img.shields.io/badge/License-GPL--3.0-blue?style=for-the-badge&logo=gnu" alt="GPL-3.0">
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

### Google Search, Advanced Operators & OSINT Research Panel

**An advanced, multilingual Google Search enhancement toolkit for Tampermonkey.**

Build precise search queries, combine advanced Google operators, apply detailed filters, explore open-source information, and access practical research tools — all from one integrated panel.

Designed to simplify complex search workflows, efem360 Google CP brings search management and essential research utilities together in a streamlined interface.

<br>

[![Userscript](https://img.shields.io/badge/Userscript-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://www.tampermonkey.net/)
[![Version](https://img.shields.io/badge/Version-4.1.9-2563EB?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP)
[![License](https://img.shields.io/badge/License-GPL--3.0-blue?style=for-the-badge)](https://github.com/efem360/Tampermonkey-Scripts/blob/main/efem360-Google-CP/LICENSE)
[![Languages](https://img.shields.io/badge/Languages-130%2B-DC2626?style=for-the-badge)](#language-system)
[![Platform](https://img.shields.io/badge/Platform-Google%20Search-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://www.google.com/)

<br>

[⚡ Install with One Click](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-Google-CP/efem360-Google-CP.js) · [GitHub Repository](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP) · [Release History](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP) · [Module Guide](#modules)

<br>

**Search Smarter. Research Deeper. Work Faster.**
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
    ├── Linkedin-Externa-Viewer.js
    ├── README.md
    └── LICENSE
```

The directory above represents the intended project organization. Additional repository-level files may exist outside this project directory.

## 8.1. `Linkedin-Externa-Viewer.js`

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

https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js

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
@license      GPL-3.0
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
[Raw Userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js)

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
// @license      GPL-3.0
// @run-at       document-idle
// @grant        none
// ==/UserScript==
```

## Official Project Links

- **Repository:** https://github.com/efem360/Tampermonkey-Scripts/tree/main/Linkedin-Externa-Viewer
- **Userscript:** https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Linkedin-Externa-Viewer/Linkedin-Externa-Viewer.js
- **GitHub profile:** https://github.com/efem360

---

<div align="center">

**LinkedIn External Viewer · Version 6.6.0**

Made with care by **Kemal Kalender**

</div>
=======
## Overview

efem360 Google CP is a Tampermonkey userscript that enhances Google Search with advanced query-building tools, search operators, precision filters, and integrated research utilities.

Instead of manually constructing complicated search expressions or switching between multiple websites, users can manage many search and research operations through a single floating panel.

### Key Highlights

- **Advanced Search Builder:** Create complex Google search queries using an organized interface.
- **Search Operators:** Combine supported Google operators and logical expressions.
- **Precision Filters:** Refine searches by domain, URL path, file type, excluded terms, dates, country, and language.
- **OSINT Research Tools:** Access search shortcuts and tools useful for open-source research.
- **Integrated Utilities:** Use translation, currency conversion, flight search, hotel search, and football-related search shortcuts.
- **Multilingual Interface:** Use the panel in more than 130 interface languages.
- **Search History:** Review supported operations and export records in CSV or TXT format.
- **Seamless Integration:** Access the panel directly from Google Search through a floating interface.

<a id="modules"></a>

## Modules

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

## Language System

efem360 Google CP includes a multilingual interface with more than 130 language options. Users can select their preferred interface language directly from the panel.

### Supported Languages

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

[Installation Guide](#installation) · [Features](#features) · [Privacy](#privacy) · [Releases](https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP)

---

## 📌 About the Project

**efem360 Google CP** is a userscript that integrates directly into Google Search, bringing advanced search operators, query-building tools, filters, and various utility services together in a single control panel.

The primary goal of the project is to make Google searches easier to manage and to consolidate different search tools within a single interface.

Instead of manually writing complex Google search queries, users can build them using visual controls, preview queries in real time, and apply their preferred filters.

The project is more than just a Google search shortcut. It is a comprehensive browser panel that combines search, discovery, translation, currency conversion, flights, accommodation, history, and utility tools.

### Main Objectives

- Simplify Google search operations.
- Manage advanced search operators through a visual interface.
- Automatically build complex search queries.
- Control search filters from a single location.
- Provide quick access to different Google services.
- Combine utility tools within the same panel.
- Offer a multilingual user interface.
- Keep the user experience as simple and functional as possible.

## 🚀 Installation

### Requirements

The following are required to run the project:

- A supported desktop or mobile browser.
- The Tampermonkey browser extension.
- An internet connection.

### 1. Install Tampermonkey

First, install the Tampermonkey extension in your browser.

https://www.tampermonkey.net/

### 2. Install the Userscript

Open the following link to access the installation page:

**[Install efem360 Google CP](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-Google-CP/efem360-Google-CP.js)**

Click **Install** on the Tampermonkey installation screen.

### 3. Getting Started

After installation, open or refresh a Google Search page.

The panel can be opened using the control button located in the bottom-right corner of the page.

---

## 🔄 Update System

The project is updated through a single, stable userscript file.

Update URL:

```text
https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-Google-CP/efem360-Google-CP.js
```

**Important:** A separate JavaScript file is not created for every new release. The contents of the same file are updated, and the `@version` value in the userscript header is changed.

For example:

```javascript
// @version      4.1.9
```

This value is changed to the new version number for the next release.

Tampermonkey can check for new versions through the update URL.

Version history and published releases:

https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP

---

# ✨ Features

## 1. Advanced Google Search

The core module of the panel allows users to build Google search queries using advanced operators.

Users can combine different search parameters, create queries through visual controls, and perform searches directly on Google.

### Supported Search Operators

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

### Query Logic and Utility Functions

- Exact phrase search.
- OR operator.
- AROUND(3) proximity search.
- Wildcard (`*`) support.
- Query grouping.
- Combining multiple operators.
- Live query preview.

### Live Query Preview

Search parameters selected in the panel are displayed instantly in the generated query.

This allows users to:

- View the generated query before searching.
- Check active parameters.
- Track filters added to the query.
- Remove unwanted parameters.
- Easily review the final query.

The query-building interface is designed to make complex search combinations easier to understand.

## 2. Advanced Search Filters

Various filters are available to provide greater control over search operations.

### Site Filter

Allows searches to be restricted to a specific website or domain.

Example:

```text
site:example.com
```

### URL Path Filter

Helps search within a specific URL path or directory.

### Excluded Words

Words that should not appear in search results can be excluded from the query.

### File Type Filter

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

### Date Filters

- Start date.
- End date.
- Search for content published within a specific date range.

### Country and Google Domain Selection

- Select a country through its Google domain.
- Extensive country and domain list.
- Detect the active Google domain.
- Manual country selection.

### Result Language

Supported language filters can be used to specify the language of Google search results.

### Search Modes

The panel provides different Google search modes:

- Standard web search.
- Forum search.
- AI-powered search.

### Additional Google Filters

- Disable personalized results.
- Show only exact-match results.
- Sort results by date.

---

## 3. Discover Center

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

---

## 4. Football Center

The Football Center is a shortcut section that provides quick access to information about football matches, leagues, and teams.

### Supported Searches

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

---

## 5. AI Center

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

---

## 6. Language Translation

The translation section allows users to translate text into different languages.

### Features

- Source language selection.
- Target language selection.
- Automatic source language detection.
- Quick language swapping.
- Text input field.
- Translation operation.
- Result display.
- Copy translation.
- Extensive language support.

### Translation System

Translation operations are performed through the Google Translate service endpoint:

```text
https://translate.googleapis.com/
```

Translation requests contain the text entered by the user and the selected language information.

The translation operation may fail if the translation service is unavailable.

**Privacy Note:** Text entered for translation is sent to Google's translation service. Avoid entering confidential or sensitive information into the translation field.

---

## 7. Currency Converter

The Currency Converter allows users to convert between currencies using exchange-rate information obtained from different data sources.

### Data Sources

- Google Search.
- Free market.
- Banking sources.

### Supported Banking Sources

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

### Currency Features

- Data source selection.
- Free market option.
- Bank-specific data selection.
- Buying rates.
- Selling rates.
- Dynamic currency list.
- Currency conversion.
- Display of source information.
- Display of data timestamps.
- Automatic data refresh.
- Error notifications when data cannot be retrieved.

### Data Source

Piyasadöviz data service:

```text
https://www.piyasadoviz.com/eklenti/veri.json
```

While the currency panel is open, automatic refresh is performed at approximately 60-second intervals.

### About Data Accuracy

Exchange-rate values depend on the selected data source.

Due to the provider's update frequency, availability, and bank pricing policies, displayed values may differ from actual transaction prices.

Therefore, displayed values should not be considered a guarantee of final transaction or investment prices.

---

## 8. Flight Search

The flight search section creates Google Flights links using information selected by the user.

### Supported Fields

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

### Passenger Options

Users can select between 1 and 9 passengers.

### Cabin Classes

- Economy.
- Premium Economy.
- Business.
- First.

### Additional Features

- Date validation.
- Flight URL generation.
- Copy generated URL.
- Search through Google Flights.

**Note:** This section does not purchase flight tickets or make reservations. It opens the Google Flights search page.

---

## 9. Hotel Search

The hotel search section creates accommodation search links through Google Travel.

### Supported Fields

- City or location.
- Check-in date.
- Check-out date.
- Number of guests.
- Currency.

### How It Works

A Google Travel search link is generated using the information specified by the user.

**Note:** Hotel reservations and payment transactions are not performed.

---

## 10. System Information

The system information section displays general information about the browser and device.

### Displayed Information

- Public IP address.
- Browser information.
- Operating system/platform.
- Screen resolution.
- Browser language.
- Time zone.

### IP Lookup System

Different services may be used to identify the public IP address:

```text
https://api.ipify.org/?format=json
https://api64.ipify.org/?format=json
https://ipwho.is/
```

If the first service does not return a result, the other services may be tried.

**Important:** The IP address displayed here is the public IP address of the internet connection. It is not the local network IP address and does not represent a complete analysis of all network connections on the device.

---

## 11. Search and Activity History

Supported operations performed through the panel can be viewed in the history section.

### History Records

- Search operations.
- Discover operations.
- Football searches.
- Currency operations.
- Translation operations.
- Operation dates.
- Operation times.

### History Management

- Group records by day.
- Delete individual records.
- Delete records for a specific day.
- Clear all history.
- Export daily records.
- Export all history.

### Export Formats

- CSV.
- TXT.

CSV files may contain fields such as date, time, search or operation information, and the associated URL.

### History Limit

A maximum of 100 records are kept in the history list.

**Storage Note:** History records are stored in `sessionStorage`, so they depend on the browser session and tab lifecycle. This is not a permanent cloud history or a cross-device synchronization system.

---

## 12. Google Tools

Shortcuts to Google services are collected in one place within the panel.

### Communication and Accounts

- Gmail.
- Google Messages.
- Google Contacts.

### Files and Productivity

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

### Media and Discovery

- YouTube.
- YouTube Music.
- Google Lens.
- Google Earth.

### Security and Account Management

- Google Security.
- Privacy settings.
- Account activity.
- Password Manager.
- Google Takeout.
- Google Pay.
- Google Account management.
- Add account.
- Create account.

### Browser Tools

- Chrome download.
- Chrome offline installer download.
- Chrome Web Store.

This section redirects users to the corresponding Google service pages.

---

# 🌍 Interface and Language System

## 13. Multilingual Interface

The panel is designed with Turkish as its default language.

### Language System Features

- Turkish interface on first launch.
- Interface language package support for more than 130 languages.
- Saving the user's language selection.
- Loading language packages when needed.
- Caching loaded language packages.
- Fallback to Turkish when a language package is unavailable.

### How Language Packages Work

Interface language packages can be retrieved from an external source when needed and stored on the user's side.

This system aims to prevent all language packages from being downloaded again every time the panel is opened.

The interface language is independent of the source and target languages used in the translation section.

---

# ⌨️ Keyboard Shortcuts

## 14. Panel Controls

| Shortcut | Function |
|---|---|
| `Ctrl + Shift + O` | Open or close the panel |
| `Esc` | Close the panel |

The panel can also be opened and closed using the control button in the bottom-right corner.

The minimize and close controls in the panel header can be used to manage the interface.

---

# ⚙️ Technical Architecture

## 15. Runtime Environment

The project is a JavaScript-based Tampermonkey userscript that runs in the browser.

### Technologies Used

- JavaScript.
- HTML.
- CSS.
- Tampermonkey API.
- Google Search URLs.
- External HTTP requests.
- Browser storage APIs.

### Supported URLs

The userscript is configured to run on Google domains, including:

```text
*://www.google.com/*
*://www.google.com.tr/*
*://www.google.*/*
```

### Excluded Pages

- Google reCAPTCHA pages.
- Google access and verification warning pages.

### Duplicate Panel Prevention

The userscript includes checks that prevent execution inside iframes and prevent a second panel from being created on the same page.

The panel's root element is:

```text
#goai-root
```

This check helps prevent multiple instances of the panel from appearing on the same page.

---

## 16. Tampermonkey Permissions

The following permissions are declared in the userscript header:

| Permission | Description |
|---|---|
| `GM_getValue` | Read data from Tampermonkey storage |
| `GM_setValue` | Write data to Tampermonkey storage |
| `GM_addStyle` | Add custom CSS styles |
| `GM_registerMenuCommand` | Register Tampermonkey menu commands |
| `GM_notification` | Browser notification support |
| `GM_xmlhttpRequest` | External HTTP request support |
| `GM.xmlHttpRequest` | External HTTP request support |

### External Connection Permissions

```text
www.piyasadoviz.com
piyasadoviz.com
translate.googleapis.com
```

These domains are declared to allow access to the external services required by the userscript.

---

## 17. Data Storage

The project uses browser and Tampermonkey storage mechanisms for different types of data.

### Tampermonkey Storage

The following mechanisms are used as the primary storage method:

```javascript
GM_getValue()
GM_setValue()
```

These mechanisms allow user settings to be stored.

### localStorage

Local storage is available as a fallback mechanism when Tampermonkey storage cannot be used.

### sessionStorage

Used for session state and history records.

Example key:

```text
goai_mini_v3
```

### Language Package Cache

Language packages can be stored using the following naming pattern:

```text
goai_ui_pack_<lang>
```

The user's interface language is also stored:

```text
goai_ui_language
```

**Important:** Different storage mechanisms have different lifetimes and behaviors. In particular, `sessionStorage` should not be considered permanent storage.

---

## 18. External Data Sources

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

---

# 🔐 Privacy and Security

## 19. User Data

efem360 Google CP is a userscript that runs inside the browser.

User settings and history records are managed through the specified browser and Tampermonkey storage mechanisms.

The project description does not include a separate user account, centralized user database, or account system running on a project server.

### Data Sent to External Services

Some features require information entered by the user to be sent to the relevant external services.

Examples:

- Search queries are sent to Google for Google searches.
- Text entered for translation is sent to Google Translate.
- Currency data is retrieved from the selected data provider.
- IP information may be retrieved through external IP lookup services.
- Flight and hotel searches are redirected to Google services.

### What Users Should Keep in Mind

- Do not include sensitive information in search queries.
- Do not submit confidential text to the translation field.
- Review the privacy policies of external services.
- Do not install userscripts from untrusted sources.
- Review the source code before installing the userscript.

### Security Limitations

This project is not a security scanner, antivirus program, or network monitoring tool.

Displaying IP information does not mean that the project analyzes all network traffic generated by the user.

---

# ⚖️ Responsible OSINT Usage

## 20. OSINT and Open-Source Research

OSINT is an approach to researching and analyzing information available from open sources.

efem360 Google CP provides tools that can help facilitate open-source research through Google search operators and filters.

### Use Cases

- Open-source research.
- Academic research.
- News and media research.
- Searching within specific domains.
- Searching by file type.
- Reviewing publicly available information.
- Organizing research queries.
- Tracking search operations through history.

### Responsible Use

When using these tools:

- Comply with applicable laws and regulations.
- Respect personal data protection requirements.
- Do not attempt unauthorized access.
- Do not access private or restricted systems without permission.
- Do not misuse information that is discovered.
- Do not treat research results as verified facts without checking them.

**Important:** This project is not designed to perform unauthorized access, account hijacking, data theft, or any other unlawful activity.

---

# ⚠️ Known Limitations and Considerations

## 21. Project Limitations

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

# 🛠️ Troubleshooting

## 22. The Panel Does Not Open

Check the following steps:

1. Make sure the Tampermonkey extension is installed.
2. Ensure that the userscript is enabled.
3. Refresh the Google Search page.
4. Check that the correct userscript version is installed.
5. Check the browser console for JavaScript errors.

## 23. Language Switching Does Not Work

1. Check your internet connection.
2. Make sure the language package can be loaded.
3. Refresh the page.
4. Check whether the selected language is supported.

## 24. Translation Does Not Work

1. Check access to the Google Translate service.
2. Check the source and target languages.
3. Try the translation again.
4. Check the browser console for errors.

## 25. Currency Data Is Not Displayed

1. Check your internet connection.
2. Change the selected data source.
3. Check whether the data service is accessible.
4. Try again later.

## 26. History Records Are Missing

Remember that history records are stored in `sessionStorage`.

Closing the browser session or clearing session data may cause records to disappear.

---

# 📦 Version History

## v4.1.9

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

## v4.1.7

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

## v4.1.2

- Flight search system.
- One-way and round-trip options.
- Passenger count.
- Cabin class.
- Language and currency options.
- Google Travel links.
- Account and history tools.

## v4.1.0

- User interface improvements.
- Improvements to panel tools and functionality.

## v4.0.0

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

## v3.0.0

- Basic OSINT search panel.
- Dynamic search query building.
- Query preview.
- Session-based data storage.
- Keyboard shortcuts.
- Core panel architecture.

---

# 🤝 Contributing

Anyone interested in improving the project, reporting bugs, or suggesting new features can contribute through the GitHub repository.

### How to Contribute

1. Review the project repository.
2. Prepare your development suggestion or bug report.
3. Create an Issue on GitHub.
4. If you want to contribute code, use the Fork and Pull Request workflow.

### Development Guidelines

- Preserve the functionality of existing features.
- Maintain the integrity of the user interface.
- Avoid unnecessary code duplication.
- Clearly document the use of external services.
- Ensure that new features are compatible with the existing architecture.

---

# 📄 License

This project is released under the **GNU General Public License v3.0 (GPL-3.0)**.

The GNU GPL-3.0 permits the use, study, modification, and distribution of the software, provided that the source code remains open, changes are documented, and any derivative works are distributed under the same license terms.

See the `LICENSE` file in the project repository for details.

---

# 🔗 Project Links

| Resource | Link |
|---|---|
| GitHub Repository | https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP |
| Releases | https://github.com/efem360/Tampermonkey-Scripts/tree/main/efem360-Google-CP |
| Userscript | https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/efem360-Google-CP/efem360-Google-CP.js |
| Tampermonkey | https://www.tampermonkey.net/ |

---

<div align="center">

**efem360 Google CP**

Developer: **Kemal Kalender**

Bring your Google search experience together in one panel.

</div>
>>>>>>> eb81c101f45c23ac02755f510594d4b4e7c89f61
