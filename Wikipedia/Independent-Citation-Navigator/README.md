# Wikipedia Citation Navigator

Open an English or Turkish Wikipedia main-space article with visible inline references. Use **Previous citation** and **Next citation** to move among existing citation anchors, wrapping at the endpoints. The count reflects the current article DOM and updates after edits to the page content. The controls do not follow external source links or edit the article. Namespace pages are excluded.

**Scope:** `https://en.wikipedia.org/wiki/*`, `https://tr.wikipedia.org/wiki/*`

**License:** GPL-3.0-only. Author: Kemal Kalender / efem360.

**Testing:** Controlled synthetic Chrome fixture is in `.github/tests/independent-public-reading-tools.cjs`; it mocks page structure, not a signed-in site or real userscript manager. Live-site compatibility remains subject to site markup changes.
