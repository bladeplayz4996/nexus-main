> Historical V2 reference. For Legendary Edition, use the root Markdown files; concepts may still apply but counts/scope can differ.

# Architecture

One Node.js ESM package with a single Discord.js v14 gateway connection. Express serves the compiled Vite/React frontend, authenticated same-origin REST API, and one background worker. PostgreSQL is not used: the owner explicitly selected MongoDB. The sole authoritative Nexus persistent storage is MongoDB; Discord itself remains authoritative for membership, resources and capabilities. Frontend stores only unsaved draft UI state.

```
Discord gateway + slash / components
             | 
             v
   bot/features + shared services <---- REST API <---- React dashboard
             |
             v
    Named MongoDB operations / sessions / transactions
             |
             v
        MongoDB replica set
```

Persistence: document collections with compound unique indexes; config, revision, audit, operations written atomically in a MongoDB transaction. A guild document mutation serializes the economy/config critical section; ledger references are unique and balances/XP/inventory are schema-validated nonnegative. MongoDB dates use UTC BSON Date. Records are scoped by guild+kind+id; ObjectIds are internal, not Discord identifiers. TTL indexes expire OAuth/session/cooldown records. The runtime lease guards the one-process model.

Source dictionary:
- bot/index.js: start, event listeners, registration, component routing, periodic worker and shutdown.
- bot/global_addons/db.js, db_operations.js: official MongoDB driver, named bounded queries, transactions, lease.
- data/schemas/mongo.js: version-stamped initialization/indexes/validators.
- config_registry.js/config_service.js: typed setting contract, defaults, validation, revisions and outbox.
- embed_renderer.js/message_validator.js/variable_parser.js: one validated payload format, variable registry, mention defaults.
- permission_guard.js/cooldown_manager.js/error_logger.js: shared checks, durable cooldown and redacted logs.
- discord_resources.js/discord_capabilities.js: live guild resource/catalog reads.
- collections.js: versioned collection CRUD and scheduling.
- operation_worker.js/job_scheduler.js/component_router.js: durable execution and interactive routing.
- safe_url.js: fixed external provider host allowlist and bounded requests.
- bot/commands/: thin command entries and option descriptors (moderation/economy/shop/leveling/games/fun utilities/platform).
- bot/features/: Discord-side messaging, community forms/polls/tickets/roles/engagement, moderation/backup/security and virtual economy, provider feeds.
- dashboard/api/: Express middleware, Discord OAuth, guild authorization, scoped API, economy reads.
- dashboard/interface/: React app, blue-glass CSS, topbar/sidebar, shared typed settings/embeds/resource pickers and tables, original nine page entrypoints.
- data/templates/: default message strings. data/assets/: original Nexus mark.
- dist/: compiled production dashboard.
- docs/: original specification, acceptance, setup/API/catalog/test results.

No duplicate package manifests, disconnected dashboard, or bundled secret credentials. Node modules are installed from the lockfile using npm ci. No formal test code is included in this project (owner specification); tests were run on a separate copy.
