<div align="center">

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
  <img src="https://img.shields.io/badge/Version-6.6.0?style=flat-square" alt="Version 6.6.0">
  <img src="https://img.shields.io/badge/Runtime-Browser-orange?style=flat-square" alt="Browser runtime">
  <img src="https://img.shields.io/badge/External%20Libraries-None-informational?style=flat-square" alt="No external libraries">
  <img src="https://img.shields.io/badge/Release-v6.6.0-0A66C2?style=flat-square" alt="Release v6.6.0">
</p>

**A browser userscript designed to assist with LinkedIn public-profile viewing during the access periods and conditions permitted by LinkedIn.**

[Install userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js) ·
[Installation](#section-9-installation) ·
[Features](#section-3-core-features) ·
[Architecture](#section-5-system-architecture) ·
[Limitations](#section-25-known-limitations) ·
[Source Code](./LinkedIn-External-Viewer.js)

[Türkçe](./efem360.readme.tr.md)

</div>

---

# 📖 Table of Contents

- [1. About the Project](#section-1-about-the-project)
- [2. Project Objectives](#section-2-project-objectives)
- [3. Core Features](#section-3-core-features)
- [4. Supported Websites and URL Patterns](#section-4-supported-websites-and-url-patterns)
- [5. System Architecture](#section-5-system-architecture)
- [6. Technology and Software Stack](#section-6-technology-and-software-stack)
- [7. System Requirements](#section-7-system-requirements)
- [8. Project Directory Structure](#section-8-project-directory-structure)
- [9. Installation](#section-9-installation)
- [10. Running and Using the Script](#section-10-running-and-using-the-script)
- [11. Authentication Wall Handling](#section-11-authentication-wall-handling)
- [12. Navigation and History API Handling](#section-12-navigation-and-history-api-handling)
- [13. Google Identity Services Handling](#section-13-google-identity-services-handling)
- [14. Network Request Handling](#section-14-network-request-handling)
- [15. XMLHttpRequest and Beacon Handling](#section-15-xmlhttprequest-and-beacon-handling)
- [16. Meta Refresh Monitoring](#section-16-meta-refresh-monitoring)
- [17. Overlay and Blur Cleanup](#section-17-overlay-and-blur-cleanup)
- [18. Company and School Name Extraction](#section-18-company-and-school-name-extraction)
- [19. DOM Observation and Execution Lifecycle](#section-19-dom-observation-and-execution-lifecycle)
- [20. Security and Privacy](#section-20-security-and-privacy)
- [21. Testing and Verification](#section-21-testing-and-verification)
- [22. Development and Contributions](#section-22-development-and-contributions)
- [23. Version History](#section-23-version-history)
- [24. Roadmap](#section-24-roadmap)
- [25. Known Limitations](#section-25-known-limitations)
- [26. License and Third-Party Components](#section-26-license-and-third-party-components)
- [27. Project Information](#section-27-project-information)

---

<a id="section-1-about-the-project"></a>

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

<a id="section-2-project-objectives"></a>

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

<a id="section-3-core-features"></a>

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

<a id="section-4-supported-websites-and-url-patterns"></a>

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

<a id="section-5-system-architecture"></a>

# 🏗️ 5. System Architecture

The userscript operates inside the LinkedIn page context and coordinates navigation, network, and DOM-level handling.

```mermaid
flowchart TD
    A["LinkedIn Page"] --> B["Userscript"]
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

<a id="section-6-technology-and-software-stack"></a>

# 💻 6. Technology and Software Stack

| Technology | Purpose |
|---|---|
| JavaScript | Main userscript language |
| Userscript manager | Installation and execution |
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

## 6.2. Userscript manager

The manager handles installation, matching rules, execution and update checks. Verify page-context behavior separately when using a different manager.

## 6.3. Browser APIs

The implementation relies on standard browser interfaces. Some browser properties, particularly Location methods and accessors, may be restricted or non-configurable in certain environments.

## 6.4. No External Runtime Dependencies

The userscript does not require a package manager, build step, remote JavaScript framework, or separate backend service.

---

<a id="section-7-system-requirements"></a>

# 🖥️ 7. System Requirements

## Minimum Software Requirements

| Component | Requirement |
|---|---|
| Operating system | Windows, macOS, Linux, or another supported browser platform |
| Browser | A current browser supported by Tampermonkey |
| Userscript manager | A manager that supports the header and page execution context |
| Website | LinkedIn |
| Internet connection | Required to access LinkedIn |
| JavaScript | Enabled in the browser |

## Recommended Environment

- A current browser supported by your userscript manager.
- The latest stable release of a compatible userscript manager.
- A current LinkedIn web interface.
- Automatic userscript updates enabled.

## Hardware Requirements

The userscript does not require a dedicated GPU, local model, or separate application server. Actual resource consumption depends on the browser, LinkedIn page complexity, and the number of dynamic page updates.

---

<a id="section-8-project-directory-structure"></a>

# 📁 8. Project Directory Structure

The GitHub project is distributed as a small, single-script package.

```text
Tampermonkey-Scripts/
│
└── LinkedIn/
    │
    └── LinkedIn-External-Viewer/
        │
        ├── LinkedIn-External-Viewer.js
        ├── efem360.readme.md
        ├── efem360.readme.tr.md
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

## 8.2. Guides

The [English guide](./efem360.readme.md) and [Turkish guide](./efem360.readme.tr.md) cover installation, architecture, limitations and version information.

## 8.3. `LICENSE`

The project license is GNU General Public License version 3.0.

---

<a id="section-9-installation"></a>

# ⚙️ 9. Installation

## 9.1. Install a Supported Browser

Use a current browser supported by your userscript manager.

## 9.2. Install a userscript manager

Install a compatible userscript manager from your browser’s official extension store. Tampermonkey is one option. Check matching, startup timing and the page execution context separately if you use Violentmonkey or Greasemonkey.

## 9.3. Open the Userscript Source

[Open the raw installation file](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js). If you open the [source file on GitHub](./LinkedIn-External-Viewer.js) first, choose **Raw** to reach the same URL.

## 9.4. Install the Script

1. Review version `6.6.0`, the LinkedIn URL matches and `@grant none` in the installer.
2. Confirm installation. If your browser displays plain text, use the same raw URL in your manager’s install-from-URL or import option.

## 9.5. Verify Installation

Open your manager’s dashboard and check that **LinkedIN Dışarıdan Görüntüleme** is listed and enabled.

The installed version should be:

```text
6.6.0
```

## 9.6. Update an Existing Installation

If the script is already installed, use your manager’s update check or open the raw source and install the updated version.

The userscript metadata includes `@updateURL` and `@downloadURL` entries for update discovery and download.

---

<a id="section-10-running-and-using-the-script"></a>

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

<a id="section-11-authentication-wall-handling"></a>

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

<a id="section-12-navigation-and-history-api-handling"></a>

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

<a id="section-13-google-identity-services-handling"></a>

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

<a id="section-14-network-request-handling"></a>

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

<a id="section-15-xmlhttprequest-and-beacon-handling"></a>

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

<a id="section-16-meta-refresh-monitoring"></a>

# 🔄 16. Meta Refresh Monitoring

The script creates a MutationObserver named `metaObserver`.

It observes the document element for child-list changes throughout the subtree.

When a new META element is added, the observer checks:

1. Whether the element uses `http-equiv="refresh"`.
2. Whether its `content` attribute matches the authentication-wall pattern.

If both conditions are met, the element is removed.

This mechanism targets newly added META refresh elements. It does not constitute a general interception of every possible browser redirect mechanism.

---

<a id="section-17-overlay-and-blur-cleanup"></a>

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

<a id="section-18-company-and-school-name-extraction"></a>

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

<a id="section-19-dom-observation-and-execution-lifecycle"></a>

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

<a id="section-20-security-and-privacy"></a>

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

<a id="section-21-testing-and-verification"></a>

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

<a id="section-22-development-and-contributions"></a>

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

<a id="section-23-version-history"></a>

# 🧾 23. Version History

| Version | Changes |
|---|---|
| 6.6.0 | Current documented version. Includes authentication-wall handling, navigation hooks, selected Google Identity Services prevention, Fetch/XHR/beacon handling, meta refresh monitoring, overlay and blur cleanup, company/school name extraction, DOM observation, and periodic checks. |

Only the version currently represented by the supplied userscript source is documented here. Earlier release details should be added when their corresponding source history is available.

---

<a id="section-24-roadmap"></a>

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

<a id="section-25-known-limitations"></a>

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

<a id="section-26-license-and-third-party-components"></a>

# 📄 26. License and Third-Party Components

**Copyright:** © 2026 Kemal Kalender (efem360). Original project code is licensed under [GPL-3.0-only](./LICENSE). Distributed derivatives must comply with GPL terms; private modifications need not be published. Third-party components retain their respective licenses.

This project is released under the **GNU General Public License v3.0 (GPL-3.0)**.

The GPL-3.0 license permits use, study, modification, and redistribution under the terms of the license.

If you distribute modified versions, comply with the applicable GPL-3.0 requirements, including the relevant source-code and license obligations.

## License File

The project license is available in the repository:

https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/LinkedIn-External-Viewer

## Third-Party Services and Platforms

| Name | Role |
|---|---|
| LinkedIn | Website on which the userscript operates |
| Tampermonkey | Userscript manager |
| GitHub | Source code hosting and distribution |
| Google Identity Services URLs | Selected page resources handled by the script |

LinkedIn, Google, Tampermonkey, and GitHub are third-party products and services. This project is an independent userscript and is not presented as an official product of those organizations.

---

<a id="-27-project-information"></a>

<a id="section-27-project-information"></a>

# ℹ️ 27. Project Information

<div align="center">

## ✦ efem360

**Small Improvements. Better Experiences.**

Developed by **Kemal Kalender**

[GitHub Profile](https://github.com/efem360) ·
[Project Repository](https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/LinkedIn-External-Viewer) ·
[Raw Userscript](https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js)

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

- **Repository:** https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/LinkedIn-External-Viewer
- **Userscript:** https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js
- **GitHub profile:** https://github.com/efem360

---

<div align="center">

**LinkedIn External Viewer · Version 6.6.0**

Made with care by **Kemal Kalender**

</div>

## Source-Level Technical Reference

### Userscript Metadata

This table describes the outer header read by the userscript manager during installation.

| Field | Source value |
|---|---|
| Script name | `LinkedIN Dışarıdan Görüntüleme` |
| Version | `6.6.0` |
| Matched URLs | `https://www.linkedin.com/*`<br>`https://linkedin.com/*`<br>`http://www.linkedin.com/*`<br>`http://linkedin.com/*` |
| Excluded URLs | Not declared |
| Execution stage | `document-idle` |
| Grants | `none` |
| External connection permissions | Not declared |
| External dependencies | Not declared |
| Frame scope | Not declared |
| Injection context | Not declared |
| Project homepage | `https://github.com/efem360/Tampermonkey-Scripts/tree/main/LinkedIn/LinkedIn-External-Viewer` |
| Update URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js` |
| Download URL | `https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/LinkedIn/LinkedIn-External-Viewer/LinkedIn-External-Viewer.js` |

### Browser APIs Used in the Source

- `MutationObserver`
- `XMLHttpRequest`
- `sendBeacon`
- `requestAnimationFrame`
- `setInterval`

This list records API usage found in the source file; it does not guarantee that every API path is exercised on every page state.

### DOM Integration Points

- `.blurred-overlay`
- `.blurred-content`
- `.blurred-list`
- `p.blur`
- `.sign-in-modal`
- `.blurred-overlay__sign-in-cta`
- `.blurred_overlay__title, .blurred_overlay__sub_title`
- `.blurred-overlay > .container-raised, .blurred-overlay > .container-lined`

Selectors depend on the website's current interface. Re-check these integration points if the site changes its DOM or accessibility attributes.

### Storage and Data Flow

No userscript/localStorage operation with a literal key was found in the source scan.

No additional `@connect` permission is declared. This alone does not make a claim about ordinary requests to the page's own origin.
No `@require` dependency is declared in metadata.

### Manual Verification and Maintenance

1. Enable the userscript on a matching page and inspect its initialization behavior.
2. Verify the primary feature against an actual target element.
3. If the source uses `MutationObserver`, verify that it reacts after dynamic content or SPA navigation.
4. If the source uses storage APIs, verify whether settings persist after reload.
5. If `@connect` or `@require` is declared, separately verify availability of the external resource.
6. Confirm that the script does not run on excluded URLs.
7. Re-check the selectors and metadata when the target website changes its interface.

This section describes the source. The installation file was verified during this documentation revision. Live LinkedIn features were not tested.
