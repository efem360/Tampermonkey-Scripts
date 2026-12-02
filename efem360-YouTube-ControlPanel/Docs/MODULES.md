# Module Catalog and Module Contract

## What is a module?
A module is an independently controllable feature registered in Master Hub. Each module should have a unique key, display name, description, supported hosts, default state, optional settings schema, start routine and cleanup routine.

## Required module metadata
Document these fields for every module:
- Stable key and user-facing name.
- Purpose and user-visible behavior.
- Supported and excluded hosts/page types.
- Default enabled state.
- Settings: key, type, default, allowed range/options and persistence behavior.
- Permissions, network endpoints and external dependencies.
- Conflicts or overlap with other modules.
- Start and stop behavior.
- Test IDs and current verification status.

## Lifecycle requirements
A module must not report itself stopped until its resources have been released. Cleanup must be safe to call once, must not remove resources owned by other modules and should tolerate YouTube replacing the DOM. Module startup must be idempotent.

## Master Hub 2.3.0 inventory
The documented release contains 18 modules:
1. Automatic Like
2. Blacklist
3. Auto-skip Shorts
4. Hide Top Bar
5. Return Dislike Counts
6. Premium Logo
7. Move Comments to Side
8. Subscriber Channel Highlighter
9. Subscription Filter
10. Hide Live Chat by Default
11. Playback Speed Panel
12. Hide Members-only Videos
13. Compact Watch View
14. YouTube Music Control Center
15. Disable Autoplay
16. Automatic Video Summarizer
17. AI Content Filter
18. Show Commenter Names

This list describes the documented 2.3.0 feature inventory. It is not proof that each feature has passed live browser tests. See Tests/TEST-RESULTS.md.

## Standalone source scripts not integrated in 2.3.0
The source inventory also lists Smart Automatic Like, Rainbow Theme and Animations, User Blocker, Tabbed View, Age Restriction Bypass and Comment Column and Layout Cleanup. They are not part of the 2.3.0 module count. Some overlap with existing modules; the Tabbed View source mismatch and proxy concerns are documented in Kaynaklar/README.md and Sorunlar.txt.

## Catalog maintenance
When adding or changing a module, update the English and Turkish catalogs, root README module table, permissions documentation, test plan and changelog. Do not mark a module Verified until its runtime tests pass.
