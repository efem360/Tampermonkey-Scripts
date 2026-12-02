# Architecture Overview

## Purpose
This document describes the current high-level structure of the Master Hub userscript and the intended boundaries between the panel, module registry, module runners and source scripts. It is a maintenance guide, not a guarantee that every behavior is implemented correctly.

## Runtime layers
1. **Userscript bootstrap:** Tampermonkey injects the userscript on configured YouTube hosts and at the metadata-defined run time.
2. **Host and environment guards:** code determines whether the current hostname and page context are supported.
3. **Module registry:** the `MODULES` definition describes available modules, labels, defaults and settings capabilities.
4. **Persistent state:** Tampermonkey storage retains module enabled states and feature settings across page loads.
5. **Control panel:** the UI displays modules, toggles, settings and status notifications.
6. **Built-in module implementations:** functionality implemented directly inside Master Hub.
7. **Bundled source runners:** adapters that execute selected standalone source-script logic from within the Hub.
8. **Cleanup/lifecycle layer:** must own and release every resource created by a module.

## Module lifecycle contract
The intended contract is:
- `start(context)` initializes one module instance and returns or registers a cleanup function.
- `stop()` invokes cleanup exactly once and restores the page to the state before module activation where possible.
- Starting an already-running module must be idempotent.
- A failed or partially completed start must roll back resources already created.
- If asynchronous startup completes after disable, its resources must be immediately cleaned.
- Cleanup must cover event listeners, MutationObservers, intervals, timeouts, injected DOM, styles, patched methods and network hooks.

**Known 2.3.0 limitation:** the bundled runner does not consistently retain cleanup callbacks. See BUG-001 in the root Sorunlar.txt. The lifecycle contract above is the target design, not a claim that the current release satisfies it.

## Navigation model
YouTube uses client-side navigation. Modules must handle route changes and DOM replacement without assuming a full document reload. A module should subscribe only to the events it needs, debounce expensive reconciliation and release its subscriptions on stop.

## Storage model
Use namespaced, module-specific keys. Document defaults, value types, migration behavior and reset semantics. Avoid sharing keys between independent source scripts unless an explicit adapter owns the mapping.

## Dependency and network boundaries
Every module must document:
- Required Tampermonkey grants.
- Allowed network hosts and endpoints.
- Remote `@require` dependencies.
- Use of `unsafeWindow`, fetch/XHR or patched page APIs.
- Data sent to third parties and whether it contains account or browsing context.

## Current release shape
Master Hub 2.3.0 is documented as 18 modules: six built-in modules and 12 bundled source modules. The source inventory contains additional standalone scripts not integrated into 2.3.0. Refer to the root README and Kaynaklar/README.md for the current inventory and limitations.

## Change control
When the architecture changes, update this file and ARCHITECTURE.TR.MD together. Update MODULES documents when module responsibilities or lifecycle behavior changes.
