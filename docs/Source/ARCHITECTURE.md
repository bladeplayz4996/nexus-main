# Architecture

The app is one Node ESM process. Discord.js handles Discord gateway events and interactions. Express supplies the OAuth session, protected guild API and static Vite/React production dashboard, and the worker handles persistent scheduled work. MongoDB is the single state authority. No relational database or extra service is required.

```
bot/index.js              entrypoint, Discord client, lifecycle, timers
bot/command_registry.js   grouped command manifest and categories
bot/commands/             commands, permission floors, argument handling
bot/features/             modular event and domain logic
bot/global_addons/        Mongo operations, validators, config, cooldown, permissions, rendering
dashboard/api/            session/OAuth2, guild endpoints, economy, owner presence
dashboard/interface/      React UI, forms, resource selectors, shared editor
data/schemas/mongo.js     additive collections, validators, indexes
data/assets/              original branding, rank template
tests/                    unit and isolated replica-set integration/startup tests
scripts/generate-docs.js  generates actual runtime command/setting catalogs
```

## Configuration flow
OAuth verifies identity and guild list. Every protected guild request checks the live client, server availability, current member status and Administrator or ownership. Resource choices come from real guild fetches; the resource endpoint coalesces parallel reads and caches for 15 seconds. Explicit refresh and configuration save force a new fetch. A PUT validates allowed fields and types, role safety and channel types. Mongo transactions update a revision, audit and operation record. Conflicts return 409. The gateway reads the same guild-local configuration; bounded five-second cache invalidates immediately on save, then expires. One runtime lease prevents competing ordinary instances. Some Discord effects are applied by the worker, not in the HTTP response.

## Database
configurations and revisions use guild_id/module and versioned history; guilds and records use scoped unique keys. Cases use monotonic guild sequence. XP, economy account, ledger, inventory and cooldowns have compound unique keys. Transactions serialize virtual balances and stock. Jobs store scheduled intent and status; interrupted external operations are marked uncertain instead of blindly repeated. New v3 collections: legendary_games (TTL and daily uniqueness), legendary_scores, reputation, xp_periods (100-day TTL), voice_xp_ticks (minute uniqueness, TTL), global_settings (owner presence). See data/schemas/mongo.js for authoritative definitions.

## API
- /auth/login, /auth/callback, /auth/logout: Discord OAuth2 state, hashed opaque session, CSRF token.
- /api/v1/me and /api/v1/catalog: session summary and open schema/manifest.
- /api/v1/presence: owner-only revisioned global setting.
- /api/v1/guilds: eligible guild list.
- /api/v1/guilds/:guildId/: resources, overview, sync/status, config/:module, config/history, collections/:kind, audit, cases, tickets, commands, operations, leaderboard, moderation review and economy.
- /health and /ready: liveness versus database and gateway readiness.

## Extension workflow
Create typed registry settings, validate resources, write actual event/command handler and Mongo operations, protect permissions and guild scope, expose collection or configuration API, verify dashboard routes and defaults, add tests and regenerate documentation. Group additional slash functions beneath existing commands to respect Discord's limits; command restrictions and cooldowns still apply. Never implement user-provided JavaScript, raw database query or arbitrary external fetch. Avoid logging tokens or private message bodies.

## Safety
OAuth state and session tokens are high-entropy and hashed, cookies HttpOnly/SameSite/Secure outside localhost, unsafe-method requests require origin and CSRF token. Helmet, request size and rate limits, allowlisted Mongo operations, role checks and safe mention parsing. Secrets only via env. Live permission and provider acceptance are required before rollout.

## v3.1 domain extensions
Additional native MongoDB records store arcade rounds and revisions, support ticket panels and ticket lifecycle, role-panel entitlements, economic recipes/professions/pets/quests, auctions and refund credits, counting state, temporary voice ownership, lockdown snapshots, relationships, case evidence and TTL log records. See the actual index and validation definitions in data/schemas/mongo.js and bot/global_addons/db.js. Arcade updates use compare-and-swap. Economy escrow, crafting, quest transitions and bond acceptance use atomic Mongo transactions. Discord operations cannot share Mongo transactions; failed or ambiguous external effects must be reviewed rather than assumed successful. RE2 provides bounded regex evaluation. Recurrence is anchored to original UTC dates. Context menus are registered separately from slash names.
