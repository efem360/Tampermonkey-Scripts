# GitHub Public Release Asset Links

Open a **public** repository's Releases page and expand its Assets list. Choose **Show visible release links** to collect only visible canonical HTTPS GitHub release-download links for the same repository. Press **Copy links**; if the Clipboard API is unavailable, select and copy the displayed text manually. Duplicate links and query strings are removed. The script does not download files, inspect cookies, access repositories marked private or send data anywhere. It deliberately does nothing if a public visibility marker cannot be verified.

**Scope:** `https://github.com/*/*/releases*`

**License:** GPL-3.0-only. Author: Kemal Kalender / efem360.

**Testing:** Controlled synthetic Chrome fixture is in `.github/tests/independent-public-reading-tools.cjs`; it mocks page structure, not a signed-in site or real userscript manager. Live-site compatibility remains subject to site markup changes.
