> Historical V2 reference. For Legendary Edition, use the root Markdown files; concepts may still apply but counts/scope can differ.

# Operations and hosting

## Provision and start
Use a Node host with the README build/start commands and a MongoDB replica set or Atlas, a persistent database, private environment variables, firewall and TLS. Container setup is included for local evaluation; the production app image runs as non-root. The Discord gateway and HTTP service are in the same process and cannot be separately scaled without redesign. Set the host restart policy and allow outgoing TLS to Discord and enabled provider endpoints. Configure the reverse proxy with the correct PUBLIC_URL; restrict access to MongoDB. Do not expose database ports, secrets, or logs containing private content.

## Backup and migration
MongoDB collection/index initialization is additive and version-stamped in migrations. It does not remove data. Back up the DB before any version change using Atlas snapshots or a secured `mongodump --uri="$MONGODB_URI" --db="$MONGO_DB" --archive=<private-backup> --gzip`; encrypt and retain off-host, and do not put secrets in shell history. Test restore using `mongorestore` into an isolated database and a test bot, not the production database. To roll back, stop Nexus, restore compatible backed-up data to a separate database if required, deploy the previous release, then start it with its own correctly scoped credentials. Never automatically restore Discord permission grants from MongoDB backup.

Discord /backup stores role and channel metadata; the server owner can preview and explicitly restore up to ten existing names, not create/delete/regrant permissions. External Discord changes are not transactionally rolled back. There is no full automated Discord snapshot/restore or disaster recovery executor in this release.

## Runtime and incidents
- health = HTTP reachable. ready = DB ping + gateway available. A missing token results in a reachable dashboard but readiness 503. Missing DB/standalone DB causes startup to fail. Monitor logs and database lease health.
- If Discord gateway login fails, inspect the token, intents, network, and application; logs intentionally redact secret material. Restart after correction.
- If config save has a revision conflict, reload and re-enter changes. A config-only revision does not guarantee that every future external action will succeed. Profile/slowmode effects use the bot and revalidate actor permissions; their failure is surfaced. Retry failed config operations via UI, not duplicate messages.
- Scheduled sends are durable but at-least-once guarantees for external Discord creates are limited. Interrupted 'running' jobs become 'unknown'; inspect actual destination before any replacement. Do not replay destructive or ambiguous jobs indiscriminately.
- MongoDB lease is 30 seconds with 10-second renewal. Multiple process deployments are not supported; use a single replica of the app, separate Discord environments and separate MongoDB databases. A failed renewal makes the process exit.
- Timed roles and thread mapping have provenance records, but external administrator changes can invalidate them. Audit and repair manually if a role/channel is changed or unavailable.

## Permissions/intents matrix (implemented scope)
| Area | Discord bot permissions | Gateway intents |
|---|---|---|
| Dashboard inventory | View Channels, read guild metadata; no Administrator default | Guilds |
| Welcome, DMs, role restoration | Send Messages, Embed Links, Attach Files (cards), Manage Roles | Guild Members (privileged) |
| Message automation, AFK, XP | View Channel, Send Messages, Read Message History, Embed Links, Create Public Threads as needed | Guild Messages, Message Content (privileged) |
| Tickets and private voice text | Manage Channels, View Channels, Send Messages | Guilds / Voice States |
| XP, role panels and reactions | Manage Roles, Add Reactions, Read Message History | Guild Messages, Message Reactions |
| Temporary voice and counters | Manage Channels, Move Members, View Channels, Connect | Guild Voice States |
| Moderation commands | Ban Members / Kick Members / Moderate Members / Manage Messages / Manage Channels depending on action | Guild Moderation |
| Anti-nuke alert/quarantine | View Audit Log, Send Messages; quarantine additionally Manage Roles and hierarchy | Guild Moderation |
| Join gate, automod | Kick Members / Moderate Members / Manage Messages according to configured action | Guild Members, Message Content |
| Backup names | Manage Roles / Manage Channels, role hierarchy | Guilds |
| Schedules, reminders and feeds | Send Messages, Embed Links; user DMs may be blocked by privacy | Guilds |
| Economy, most fun utilities | Send Messages, application command permission | Guilds |
| Profile nickname | Change Nickname | Guilds |

Permission checks use current actor permissions and Discord failures; not all feature-specific capability diagnostics are implemented. Review official docs before enabling optional privileged intents:
- https://discord.com/developers/docs/topics/gateway
- https://discord.com/developers/docs/topics/permissions
- https://discord.com/developers/docs/interactions/application-commands
- https://discord.com/developers/docs/resources/message
- https://www.mongodb.com/docs/drivers/node/v6.x/crud/transactions/

## Privacy, retention and security
Sessions are opaque, stored as hashed IDs with TTL; OAuth state is short-lived, one-use and browser-bound. The access and refresh tokens are not retained. Re-login is required to refresh the OAuth guild list. API access is checked against actual membership and administrator permissions and fails closed without the gateway. Session secrets never enter the client bundle. CSRF origin and token, same-site cookies, JSON bounds and request rate limit apply. Role grants are constrained to safe, manageable roles; the administrator must review channel overwrites too. The middleware does not yet implement custom scoped staff grants or complete data-retention administration.

The optional privacy command removes birthday/AFK/robbery consent/bookmarks and exports current profile records. Moderation and economy integrity records remain. Do not collect private credentials or sensitive data using forms, messages or transcripts. Configure encrypted backups and appropriate MongoDB access controls; establish a community-specific retention and privacy policy before production.

All virtual points are free, guild-scoped and nonconvertible, with no real-money payments or cash-out. Chance commands simulate outcomes only, off by default. Robbery requires the target's opt-in. 

Owner-configured quarantine is opt-in, limited to manageable dangerous roles, and records a recovery snapshot. A partial failure or interruption may require manual recovery; a changed role permission bitset blocks automatic restoration. Review all trusted roles and test in an isolated guild. One-time rescue keys only restore locks created by Nexus, expire after ten minutes, are hashed, and require the server owner and the same channel. Reports and appeals are private administrator review records; approval does not automatically reverse sanctions.
