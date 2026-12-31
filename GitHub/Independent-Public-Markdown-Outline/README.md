# GitHub Public Markdown Heading Navigator

Open a Markdown (.md or .markdown) file in a public GitHub repository. Expand **On-page headings** and choose a heading to scroll it into view. It observes document changes and updates when the rendered Markdown article or headings change. It deliberately does nothing on private/unknown visibility repositories or non-Markdown files. No network requests, storage, file modification or code execution.

**Scope:** `https://github.com/*/*/blob/*`

**License:** GPL-3.0-only. Author: Kemal Kalender / efem360.

**Testing:** Controlled synthetic Chrome fixture is in `.github/tests/independent-public-reading-tools.cjs`; it mocks page structure, not a signed-in site or real userscript manager. Live-site compatibility remains subject to site markup changes.
