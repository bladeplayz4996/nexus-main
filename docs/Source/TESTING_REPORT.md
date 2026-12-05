# Testing report — Legendary Edition

## Actually executed — v3.1.0
Environment: Node.js v24.22.3, MongoDB 7.0.24 disposable single-node replica set, native MongoDB driver, production Vite bundle.

| Check | Result |
|---|---|
| npm run check | PASS — all checked server JS syntax |
| npm run build | PASS — production Vite bundle and favicon generated |
| Unit: adaptive filtering and domain boundaries | PASS |
| Unit: puzzle state transitions | PASS |
| Unit: configuration constraints and presence owner validation | PASS |
| Unit: XP exclusions and multiplier | PASS |
| Unit: grouped manifest and navigation | PASS |
| Unit: safe variables and mentions | PASS |
| Unit: wildcard trigger matching | PASS |
| Unit: 100 distinct command names | PASS |
| Unit: real rank PNG rendering | PASS |
| Unit: 2048, Snake, Battleship, reaction rules | PASS |
| Unit: bounded RE2, UTC recurrence, role panel/menu constraints | PASS |
| Unit: original welcome card PNGs, recipe validation, nested permissions | PASS |
| Real MongoDB integration | PASS — index creation, revision update, cache invalidation, guild isolation, stale revision rejection, global presence owner/revision, concurrent transfer conservation, concurrent trade acceptance with no duplicate items, concurrent crafting and daily quest claims, relationship acceptance, auction bid/settlement/refund checks, anonymous API denial, health, readiness/offline, complete process startup, static frontend and catalog served, SIGTERM exit 0 |
| npm audit --omit=dev | PASS — 0 reported vulnerabilities at time of test |

18 tests, 18 passed, 0 failed, 0 skipped with RUN_MONGO_TESTS=1. The integration suite intentionally launches a disposable MongoDB replica set and starts the full process **without a Discord token**. A 503 readiness result is correct while gateway is disconnected. No production credentials used or bundled.

## Not executed
Live Discord gateway login, registration REST calls, live OAuth callback with real codes, server resource API in a real guild, actual moderation/role hierarchy side effects, welcome, ticket interactions, real game interactions, component updates, scheduled Discord delivery, bot status changes, third-party providers, Docker runtime, browser mobile/accessibility evaluation, load and penetration tests, replication/failover. These require credentials, real guild, infrastructure or additional testing. Prior V2 tests remain historical under docs/.

## Test guild checklist (before production)
1. Install separate test Discord application and configure matching redirect and intents. Confirm /ready 200, /nexus status and /help.
2. Sign in, inspect server list, verify a non-admin is rejected. Refresh resource pickers; select valid and missing resources.
3. Save a config, reload page and reconnect/restart. Verify command and event behavior matches settings; disable module and retest.
4. Use disposable users/roles/channels. Confirm moderation permission floors, adaptive rate thresholds, logs, group controls and warning escalation. Do not test anti-nuke against real valuable roles/channels.
5. Verify tempban reason marker and job expiry. Test tickets, private transcript and role placement, delayed autorole, welcome PNG, XP minute and role rewards.
6. Verify all puzzle modes and original multiplayer games; confirm scores and guild isolation, virtual reward caps/stock and cooldowns.
7. Test provider credentials only for enabled external features. Verify owner presence persists after restart. Conduct backup and restore rehearsal and review privacy.
