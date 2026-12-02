# Test Documentation

This directory contains the test strategy, repeatable test cases and execution records for Master Hub.

## Files
- [TEST-PLAN.md](./TEST-PLAN.md): test scope, environment, scenarios, pass criteria and release gates.
- [TEST-RESULTS.md](./TEST-RESULTS.md): dated execution records, observed outcomes, defects and evidence.

## Test status definitions
- **PASS:** the stated expected result was observed and evidence was recorded.
- **FAIL:** actual behavior differs from expected behavior.
- **BLOCKED:** the test could not be executed because a prerequisite was unavailable.
- **NOT TESTED:** no execution has been performed.
- **NOT APPLICABLE:** the test does not apply to the module; explain why.

A syntax check is not a browser test. A module shown as disabled in the panel is not proven stopped until its listeners, observers, timers, hooks and injected UI have been checked.

## How to use this directory
1. Follow TEST-PLAN.md using a clean, documented browser profile.
2. Record exact browser, Tampermonkey and userscript versions.
3. Execute each scenario and record actual results, not assumptions.
4. Link console output, screenshots or logs only after removing account identifiers and private data.
5. Update TEST-RESULTS.md and Sorunlar.txt when defects are found.
6. Do not mark a test PASS without direct evidence.
