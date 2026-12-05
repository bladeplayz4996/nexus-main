# Implemented features — Legendary Edition 3.1

This is an additive upgrade of the existing v3.0 MongoDB project, preserving command names and existing settings. The dashboard registry, API validation and runtime share configuration. The following describes actual delivered scope, not blanket acceptance of the full original specification.

| Domain | Delivered behavior |
|---|---|
| Moderation | Ban/softban/unban/tempban, kick, timeout, warns/history, case IDs, notes, appeals/reports, nickname and filtered purge, warning escalation, punishment notifications, slowmode, channel lock, owner emergency lockdown, bounded case evidence (Discord attachments, 1 MB each, private authorized API retrieval). |
| Protection | Account age/avatar gates, honeypot, audit anti-nuke, join waves, spam/flood/duplicate/caps/emoji/mention/invite/domain checks, administrator-defined RE2 rules with channel/role exclusions and actions, configured emergency lockdown on join threshold. |
| Welcome | Join/leave/DM/boost/ban messages and embeds, avatar-aware welcome PNG templates, title/subtitle/font/color/layout, bot/human/delayed roles, optional math verification. |
| Roles | Persistent/temporary and reaction roles, multi-role button/select panels, prerequisites, blacklists, exclusive selection and limits, multiple XP rewards and safe-role validation. |
| Leveling | Text/voice XP, bonuses, exclusions/ranges/cooldowns, admin adjustments, UTC weekly/monthly scores, original rank card, role tiers, stack/non-stack and prestige. |
| Economy | Virtual wallet/bank, atomic transfers, daily/weekly/monthly/work/fish/mine/hunt, shop/stock/inventory, consent item swaps, admin adjustment, ledger, professions, atomic recipes, pet care, one-per-day quests and item auctions with bid escrow, outbid credits and idempotent settlement. |
| Social | Curated jokes/riddles/facts/friendly actions, reputation, birthdays, opt-in social permissions and mutual virtual bonds. |
| Games | Original tic-tac-toe, Connect Four, RPS and puzzles; hangman, scramble, number/math/trivia, higher/lower, memory, typing speed and daily puzzle; 2048, turn-based Snake, solo Battleship and timed reaction challenge. Persistent records and scores, timeouts and limits. |
| Tickets | Original basic ticket workflow plus configurable multiple ticket panels/categories, buttons/select, one custom question modal, staff roles, limits, claim/priority/participants, latest 100-message transcript, close/reopen, customer rating, inactivity closure and queue. |
| Automation | Join/leave/boost actions, custom responders and templates, exact/contains/prefix/suffix/wildcard/safe RE2 triggers, channel/role filters, cooldowns, scheduled and recurring UTC delivery. |
| Community | Giveaways with entry requirements and rerolls, polls/forms/suggestions, starboard, statistics, temporary voice room controls, counting, AFK, bookmarks, reminders, Discord information and avatar/banner, timestamps and unit conversion. |
| External utilities | Optional live public dictionary, weather, Steam, GitHub and translation calls; local timezone utility. Provider errors return honest failures rather than invented data. |
| Logs | Cases/audits, event filters and per-event log destinations, metadata retention and searchable dashboard records; configurable evidence retention. |
| Dashboard | OAuth2, authorized guild selection, live searchable channel/role/emoji resources, role colors/types, multi-select, refresh and missing-resource indicators, theme, embed/message preview, versioned save/reset, JSON import/export and real data tables. |
| Commands | 100 top-level slash commands, 184 slash invocations, 2 context menus, help autocomplete, nested command restriction/cooldown configuration, three opt-in text commands. |
| Presence | Owner-only persistent rotating activity/status, original SVG and PNG avatar/banner/emblem/card assets. Portal-only profile configuration documented. |
| Deployment | Root npm build/start, production UI/REST/gateway/worker integrated, MongoDB replica set, dependency lock, health/readiness and hosting examples. |

## Operational boundaries
- Live Discord gateway, OAuth, resource retrieval and permission-sensitive event delivery need a configured test application and guild. Third-party services and platform hosting are not verified live here.
- Lockdown changes the selected channels' @everyone SendMessages overwrite; it preserves prior values and does not override all custom role permission rules. Guard windows are process-local; no full automatic nuke recovery or external malware reputation feed.
- Evidence is bounded and expires per policy; moderation appeals are not an automatic reversible punishment workflow. Full dashboard punishment execution, moderator analytics and comprehensive incident recovery are not included.
- Welcome cards use supplied templates rather than arbitrary uploads/overlays; math verification is not a CAPTCHA service.
- Voice XP is minute-sampled; global/seasonal rankings, arbitrary custom rank-background uploads and advanced progression analytics are outside the delivered scope.
- Economy has no real currency, cash-out, investment market, automatic paid role fulfillment, simultaneous multi-item swaps or complex quest/achievement trees.
- Social does not include a comprehensive licensed GIF library or full friend graph. Games have bounded modes; no real-time multiplayer Battleship, quiz battles or multiplayer word games. Timed reaction includes network delay.
- Ticket forms have one custom question; there is no elaborate multi-question form designer, assignment transfer SLA, full analytics or complete blacklist workflow. Closed channels remain available to staff according to their Discord permissions. Ambiguous failed permission operations are marked needs_review.
- Regex is RE2 only (no backreferences/lookaround); scheduled recurrence is UTC, not locale/DST aware. No arbitrary scripts, complex action graph or complete reaction-triggered automation.
- Logs retain metadata rather than a complete message-content archive. Poll/survey and events lack full lifecycle analytics. Slash aliases are fixed, not dynamically registered; prefix adapter is limited.
- Single-active-instance runtime, no claim of full sharding, sustained load, penetration or exhaustive browser accessibility tests. MongoDB replica set required for atomic operations. See TESTING_REPORT.md.
