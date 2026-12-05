> Historical V2 reference. For Legendary Edition, use the root Markdown files; concepts may still apply but counts/scope can differ.

# API contract (v1)
Same-origin JSON routes. Errors use `{"error":"..."}` with HTTP status. Protected routes require HttpOnly session cookie, current Discord administrator/owner access to the guild, and membership in the authorized OAuth list. POST/PUT/DELETE also require a matching `Origin` and `X-CSRF-Token` from /api/v1/me. All resource IDs are strings.

| Method | Route | Purpose |
|---|---|---|
| GET | /health, /ready | Runtime / readiness |
| GET | /auth/login | Initial OAuth redirect |
| GET | /auth/callback | One-use state exchange |
| POST | /auth/logout | Delete current session |
| GET | /api/v1/me | Public/current session info + CSRF |
| GET | /api/v1/catalog | Typed module and command manifest |
| GET | /api/v1/guilds | Authorized guilds/install status |
| GET | /api/v1/guilds/:guildId/overview | Live metadata |
| GET | .../capabilities | Current bot intents and permissions |
| GET | .../resources | Channels, roles, emoji |
| POST | .../sync/refresh | Fetch resources again |
| GET | .../sync/status | Operations and jobs |
| GET | .../config/:module | Saved value + revision |
| PUT | .../config/:module | Body {value,revision}; validated and conflict checked |
| GET | .../config/history | Last config revisions |
| GET | .../operations/:id | Status and error |
| POST | .../operations/:id/retry | Retry failed config operation |
| GET | .../commands | Slash commands & restrictions |
| PUT | .../commands/:name | {enabled,cooldown,channel,allowRole,denyRole} |
| GET | .../collections/:kind | Up to 100 guild-scoped records |
| POST | .../collections/:kind | {data} |
| PUT | .../collections/:kind/:id | {data,revision} |
| DELETE | .../collections/:kind/:id?revision=N | Scoped revision-checked deletion |
| POST | .../messages/send | {channel,message,confirm:true}; immediate explicit send with mentions disabled |
| GET | .../leaderboard | XP leaderboard (admin) |
| GET | .../audit | Recent audit events |
| GET | .../cases | Recent moderation cases |
| GET | .../quarantine | Scoped quarantine snapshots |
| POST | .../quarantine/:id/release | Explicit owner-only release |
| GET | .../reviews/:kind | Private member reports or appeals |
| POST | .../reviews/:kind/:id | Revisioned approve/decline with reason |
| POST | .../role-panels/:id/publish | Explicit confirmed publish/update |
| GET | .../backups | Metadata snapshots |
| GET | .../backups/:id/preview | Existing names and missing object report |
| POST | .../backups/:id/restore-names | Owner only; {selected:[type:id],confirm:true}, max 10 |
| GET | .../economy/accounts | Admin account list |
| GET | .../economy/ledger | Admin virtual-point ledger |

Supported collection kinds: templates, tags, custom, shop, schedules, forms, factions, role_panels. Date input for schedule is parsed to UTC. Search exists in UI over the bounded result; cursor-paginated general queries and SSE are not implemented. Dashboard polls resources and operation status. A global API cannot be used to operate on arbitrary guild IDs. See API source for actual schemas and error handling.
