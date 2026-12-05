> Historical V2 reference. For Legendary Edition, use the root Markdown files; concepts may still apply but counts/scope can differ.

# Release acceptance — MongoDB edition

## Scope and decision
This is a buildable integrated source package. It is **not** a claim of full V2 acceptance. The original prompt is preserved byte-for-byte in MASTER_SPECIFICATION.txt. The owner's subsequent explicit requirement selects MongoDB as sole authoritative store; this supersedes the original PostgreSQL text. There is no PostgreSQL driver, SQL migration, SQL adapter, or second database in the delivered code. No earlier bot/dashboard source archive was provided with the prompt, so the package is a new original implementation.

Implementation status categories: **Implemented** means source, real persistence/effect path and available controls are present, but live Discord/provider behavior remains unverified unless stated. **Partial** means only the specifically stated behavior exists. **Missing** means not implemented; a page may display a status rather than pretend to support it. Credentials are needed for all real Discord tests.

## Master specification trace
| Part | Status | Delivered scope / gaps |
|---|---|---|
| 01 | Partial | Integrated Discord bot, dashboard, shared identity, nine sections; exhaustive production assurance not complete. |
| 02 | Implemented/override | Node ESM, Discord.js v14, React/Vite, CSS/Tailwind, Express, MongoDB, Docker/Atlas, npm lock. Latest owner overrides relational database. |
| 03 | Partial | Shared parser/builder/permission/cooldown/DB; actual OAuth/resource lookup; no full rich components/attachments, per-field smart mention suggestions, capability delegation or distributed cache. |
| 04 | Partial | All nine navigation groups and core modules present. Feature level detail below. |
| 05 | Partial | Responsive blue-glass layout, search/collapse groups, live data, configuration editor, revision save/discard, tables, preview. Missing full keyboard/accessibility audit, advanced drawers/favorites/deep-link navigator and all list interactions. |
| 06 | Partial | 100 unique slash-command names; original names covered except unsupported aliases/subcommand variants and richer behavior. Command registered by manifest rather than separate bot. |
| 07 | Partial | All original listed variable names in one registry; available context maps per implemented event. Not every expanded variable is populated in every context. |
| 08 | Partial | Content, multiple embeds, all usual embed fields, limits, colors, JSON, templates, basic mentions & preview. Missing media uploads, full component/attachment editor, rich Discord formatting renderer, contextual smart mentions, per-variable scope diagnostics. |
| 09 | Implemented structurally | Original root, bot/global_addons/commands/features, API, interface/layout/shared/pages, data folders; additional Mongo-specific files. Nine page entrypoints share reusable workspace renderer. |
| 10 | Partial | Modular domains, bounded server-side validation, per-guild isolation, OAuth/CSRF, permission floors, durable data. Not a complete threat model or production security certification. |
| 11 | Partial | Root, runtime, data, shared services, major modules, API, UI, copied testing and deployment artifacts present. Original 18 steps not fully complete because advanced modules and live acceptance tests remain open. |
| 12 | Partial | Single repository and DB, typed 197-setting registry, supported collections with revisions and CRUD, no formal test files in deliverable. Full per-setting/per-collection universal contract incomplete. |
| 13 | Partial | Actual Discord guild & role/channel fetching, authorization per protected request, Mongo revisions/operation records/polling, external failures exposed. Missing persisted full Discord inventory, SSE, drift reconciliation, scoped grants, resource tombstones, full idempotent external operation reconciliation, retry/fencing at scale. |
| 14 | Partial | Original blue-glass visual system, server picker, nav/search, mobile drawer, status/save controls, no invented guilds or metrics. Missing comprehensive accessibility and full UX design acceptance. |
| 15 | Partial | Individual typed settings listed in SETTINGS_CATALOG.md, all nine feature groups below. The much larger complete catalog is not fully implemented. |
| 16 | Partial | 100 manifest names, settings/status/privacy/bookmarks/reminders plus selectable feature actions; no complete expanded grouped slash catalog, full scheduler, notification center, workflows or component builder. |
| 17 | Partial / MongoDB override | Native MongoDB indexes, unique keys, transactions, TTL, validators, one database, lease, durable jobs, REST validation/rate limits and secret handling. Document model not complete for every proposed entity; complete performance, retention, highly available operations, encryption at rest and systematic penetration test remain. |
| 18 | Partial | Source ZIP, lock, build, documentation and 13 isolated integration checks. No live credentialed Discord/provider acceptance. Full acceptance matrix remains open. |

## Feature-by-feature inventory
| Category / feature | Implemented | Missing or partial |
|---|---|---|
| General / Main | Real guild metadata, channels/roles, permissions, intents, operation/job status | Setup preset diff, exact online counts, full resource snapshots |
| General / Settings | Slash enabled + default command cooldown; command role/channel overrides | Prefix engine, locale/timezone formatting, full staff grants, privacy/retention controls |
| General / Custom Profile | Guild nickname via revision worker | App-wide profile/avatar/banner/activity controls |
| General / Role Connections | — | Linked-role OAuth metadata and integration center |
| Messaging / Join, DM, Leave, Ban, Boost | Separate enabled settings and messages; actual events | Complex delays/retries/returners/screening/milestones, ban/unban distinctions |
| Messaging / Welcome Image | Actual PNG card with title/subtitle/colors and initial | Asset uploads, avatar/image positioning/font controls |
| Messaging / Message Builder | Content, embed fields, JSON, preview, explicit no-ping send | Advanced rich components, media asset library, message deployment editing |
| Messaging / Templates | MongoDB revisioned CRUD | Version history retrieval, bindings/share policy |
| Messaging / Actions | Join/leave/boost event → configurable message | Full workflow condition/action graph |
| Messaging / Auto Responders | Contains/exact/starts/ends matching, case/channel/cooldown/reply | Multiple rule collection, safe regex, time windows, actions |
| Messaging / Auto Threads | Configured source and min length | Forum/advanced conditions and thread cleanup |
| Messaging / Sticky | Repost cooldown, old bot message removal | Repost counts/quiet windows/pin policy |
| Messaging / Ticketing | Private channel creation, owner/support access and close archive | Panels/categories, transcript, claim/reopen, full support queue |
| Messaging / Giveaways | Slash start, durable entries/draw job, secure unique winners | Eligibility/weighting/reroll/claim management |
| Messaging / Forms | Two-question persistent modal, private review channel, one submission | Arbitrary questions, reviewer statuses/role effects |
| Messaging / Calendar | One-time scheduled messages CRUD and durable jobs | Discord scheduled events, recurrence/timezone/DST calendar UI |
| Messaging / Tags | CRUD + slash response | Scoped aliases/permissions/usage |
| Messaging / Polls, Suggestions | Two-option persistent voting and suggestion reactions | Advanced options, scheduled close/end jobs and review lifecycle |
| Commands / Custom | Name + template via /custom | Dynamic registration, typed arguments/aliases and rule actions |
| Commands / Slash | Manifest/enable/cooldown/role/channel restrictions | Per-subcommand policy, scoped registration diff and full command options |
| Engagement / Levels | Text XP range/cooldown/min length, rank, admin adjustments, rewards | Voice XP, custom curve, multipliers, prestige, full rank card editor |
| Engagement / Leaderboard, Stats | Opt-in global XP ranking toggle; real overview and admin XP table | Period/privacy per-member analytics and activity buckets |
| Engagement / Temporary Voice | Hub-to-room and cleanup | Ownership UI, transfer, permissions, restart reconciliation |
| Engagement / Statistics Channels | Member counter name template | Multiple metric rules and schedules |
| Engagement / Starboard | Source/destination/emoji/threshold, link-only posts, deletion below threshold | Weighted stars and exact viewer equivalence checks |
| Engagement / Birthdays | Opt-in month/day, UTC message, removal | Per-user timezone, roles and precise before/after policy |
| Engagement / Voice Text Linking | Per-member voice session private text channel and archive | Shared session chat mapping, recovery and cleanup |
| Roles / Auto Roles | Single configurable safe role | Multi/delay/rules |
| Roles / Reaction Roles | Single message emoji role plus two-button single/multi panel, deployment UI and provenance | Dropdown and advanced panel options |
| Roles / Temporary Roles | Expiry job, configured role, staff command | Full role records/reconciliation/lifecycle UI |
| Roles / Persistent Roles | Single restore record | Multiple-role policies, reconciliation on manual edits |
| Roles / Tag Role | — | Server tag assignment |
| Roles / Factions | CRUD and join role | Exclusive teams, permissions, leaderboards |
| Moderation / Auto Nicks | Join event format | Continuous sanitizer and exclusions |
| Moderation / Anti-Nuke | Real sensitive audit threshold, dedup, owner-configured quarantine and bounded owner release | Per-action distinct limits, full partial-failure/restart reconciliation |
| Moderation / Backups | Metadata snapshot, owner-only bounded name restore preview | Full structural/data restore, scheduling/retention |
| Moderation / Anti-Raid | Account age/default avatar, alert/timeout/kick; manual channel lock/unlock | Raid wave detection, all panic/lockdown variants, unauthorized bot gate |
| Moderation / Verification | Explicit instant role command | Captcha/web flows, role protection |
| Moderation / Automod | Mention/length/invite/word filters, delete/timeout, case log | Heat scoring, advanced content/attachment/phishing filters |
| Moderation / Permits, Rescue, Appeals | One-time owner key for Nexus locks, staff report/appeal review | Granular permits, full automatic case reversal and appeal lifecycle |
| Moderation / Honeypot | Explicit configured channel, alert/timeout, staff exemption | Counters, dry-run, case appeals |
| Moderation / Moderation | Ban/kick/timeout/unmute/unban/softban/purge/slowmode/lock with actual APIs; required reasons on punishments | Complex filters, dashboard mutation, autoban, full DM policy |
| Moderation / Warnings, Cases | Warn/history/clear, guild case list and case lookup | Warnings escalation, editing/reversal/export |
| Moderation / Logs | Selected event logs, audit history; avoids private text logging | Full toggles/categories/diffs and audience/retention controls |
| Moderation / Auto Delete, Purge | Per-channel delayed delete, bounded manual purge | Scheduled purge, automatic velocity rules and advanced filters |
| Moderation / Slowmode | Config worker and slash update | Auto velocity/hysteresis and restore timer |
| Feeds / YouTube, Twitch | Fixed official provider requests, cursor, future-only bootstrap, notification | Full webhook signature/retry and provider status/history, other networks |
| Utilities / LoveCalc, Misc | Entertainment, latency, user/server/channel/role, avatar/banner, AFK, color, animal-provider commands, teams, reminders, bookmarks, privacy | Some options/aliases, richer apps and original media |
| Utilities / Mini-games | TTT/Connect4 persistent multiplayer, bot RPS, trivia/wordguess, 8ball, TD, free chance simulations | Multiplayer RPS, multiple question sets, structured game sessions/match history |
| Utilities / Audit | Scoped append-only dashboard table | Cursor/export/filter/details |
| Economy / Settings | Virtual-only balances, start/caps/currency/transfers and leaderboard toggle | Season and bank upgrade/fee/retention/privacy details |
| Economy / Earning | Work/daily/weekly/hunt/fish, configurable rewards/cooldowns; opt-in robbery, fictional crime risk; free chance off default | Full action-specific risk models, quest/achievement/coupon systems, virtual stake mode |
| Economy / Shop | Atomic stock purchase, collectible inventory, usage; shared free role-panel builder on same page | Paid virtual-point role-selection shop, asynchronous fulfillment/refund, all item types/limits |
| Economy / Member & Logs | Balance/admin credit/debit/ledger/read lists, bank, transfer | Dashboard adjustment, full inventory/audited reversals/privacy ranking controls |

## Verification
The latest integration run was in a separate copied project using a real MongoDB **7.0.24 single-node replica set** running locally. A deterministic fake Discord client was used only for authorization HTTP fixtures. It is not live Discord. Actual tests are not shipped in main project, per master prompt.

Passed:
1. MongoDB collection/index migration repeatability.
2. Message/embedded size limits, color validation, sample variables and no default mentions.
3. Versioned configuration, audit/outbox persistence, rejection of unknown fields, cross-guild separation, and stale revision conflict.
4. Collection CRUD and guild isolation.
5. Concurrent virtual transfers: one succeeds when funds are insufficient for two, ledger duplicate rejected, total points preserved.
6. Concurrent stock purchase: one buyer succeeds for one item.
7. HTTP health, real compiled frontend asset served, anonymous API denial.
8. Cross-guild unauthorized routes and invalid CSRF rejected.
9. Missing OAuth credentials and forged callback rejected.
10. Fresh bot/API process startup against real MongoDB without credentials, health 200, readiness 503 (correctly offline), unique 100-command manifest and graceful SIGTERM.
11. Atomic one-time rescue-key redemption under concurrency.
12. Guild-local case ID sequence and revision-checked private appeal review.
13. Only the server owner can configure automatic quarantine, including rejection of other administrator actors.

Not tested: actual Discord gateway login or command deployment, live OAuth authorization, gateway events, external side effects, webhook/provider responses, mobile browser accessibility/visual audit, real rate limits, multi-process failover beyond basic lease, Docker Compose startup, security penetration tests, load and backup restore drills. No fake pass is assigned to any of these. Run an isolated test guild with authorized credentials before production. 
