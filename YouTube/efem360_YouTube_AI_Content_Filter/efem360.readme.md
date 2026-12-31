# YouTube Visible AI Disclosure Filter (Local)

**Review candidate only. Not published on Greasy Fork.**

Independent local implementation: uses explicit, rendered disclosure badge text in supported video cards, with off/hide/dim/only-labelled modes. Disabled by default. It does not search video titles or claim to determine whether unlabeled video content is human-made.

The only-labelled menu command requires confirmation and hides unknown/unlabelled cards, potentially all cards on a page. YouTube often does not render disclosure badges in lists, so this cannot replace the earlier broad lookup or automatic Shorts skip. No background requests, credentials, history scan, click automation or account action exist. Only the user's selected mode is stored by the manager. Use the restore/off command to undo visual filtering.

The earlier idea was adapted from Slopout (SMarioMan) and Weedout (masteranza); the intermediate source has no redistribution license notice. This implementation is independent and includes no copied implementation. GPL-3.0-only for this new source. Syntax and targeted synthetic mode smoke checks passed; actual manager and visible YouTube badge coverage still require verification before publication.
