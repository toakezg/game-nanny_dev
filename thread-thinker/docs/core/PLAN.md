# Plan

## Current Direction

Keep Thread Thinker small, playable, and verifiable while using the DCS evidence trail to create a reusable `dcs-recursive-forge` skill.

## Near-Term Path

1. Forward-test the tightened skill on a docs-only target outside Thread Thinker.
2. Forward-test the tightened skill on one implementation-ready node.
3. Use Thread Thinker again only for targeted gameplay polish or a later higher-layer cycle.
4. Only return to gameplay if user playtesting identifies concrete friction.

## Watchpoints

- Do not let DCS workflow work mutate runtime code.
- Do not let gameplay polish turn into a broader puzzle platform.
- Keep generated/cache folders out of DCS evidence scans.
- Keep handoff packets short enough to guide the next pass.
- Keep skill text concise; move detail into references only when it is repeatedly needed.
- Treat DCS-7 persistence as a separate approval gate from session-local diagnostics.

## Forward Look

The higher-layer slice, first `--cycle 1` forward test, and skill-text tightening pass have verified. The next work is docs-only forward-testing outside Thread Thinker. If playtesting finds friction, run a bounded gameplay-polish pass with browser verification.
