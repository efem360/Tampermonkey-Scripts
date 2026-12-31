# MDN Code Block Wrap Toggle

Open an MDN documentation page with a rendered code example. Each visible `<pre><code>` block gets a **Wrap long lines** button. Press it to use visual wrapping, then **Restore long lines** to return the original CSS behavior. The text and syntax markup stay unchanged. No network, persistent preferences or copying; handles late-arriving and removed code blocks.

**Scope:** `https://developer.mozilla.org/*/docs/*`

**License:** GPL-3.0-only. Author: Kemal Kalender / efem360.

**Testing:** Controlled synthetic Chrome fixture is in `.github/tests/independent-public-reading-tools.cjs`; it mocks page structure, not a signed-in site or real userscript manager. Live-site compatibility remains subject to site markup changes.
