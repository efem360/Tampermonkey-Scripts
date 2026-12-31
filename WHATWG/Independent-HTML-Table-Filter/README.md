# WHATWG HTML Specification Table Filter

HTML Standard pages with visible data tables, a header and at least three ordinary rows receive a compact per-table filter. Type text to temporarily hide nonmatches; Reset restores the original rows without rewriting their contents. Tables with row spans or nested tables are intentionally skipped so structure remains intact. No network or saved state.

**Scope:** `https://html.spec.whatwg.org/*`

**License:** GPL-3.0-only. Author: Kemal Kalender / efem360.

**Testing:** Controlled native Chrome synthetic fixture in `.github/tests/independent-official-doc-utilities.cjs`; no live site or userscript-manager compatibility claimed. Site markup changes may affect behavior.
