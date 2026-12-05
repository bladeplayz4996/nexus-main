# NEXUS — Legendary Edition v3.1.0
**One Bot. Complete Server Management.** Original Nexus dark-navy/electric-blue identity.

This ZIP contains the entire integrated repository, not source snippets. One Node process runs the Discord gateway, REST API, React production dashboard and background worker. MongoDB is the **only** data store. The latest owner instruction overrides the relational-database text in the supplied master specification. No PostgreSQL server or driver is required.

## Quick deploy — two commands
Prerequisites: Node.js **22.12+** (Node 24 LTS recommended), npm, a MongoDB Atlas database or MongoDB replica set, and your Discord application credentials. Copy `.env.example` to `.env` and edit it locally or configure environment variables in the hosting provider's Secrets dashboard. Never publish credentials.

**Build command**
```sh
npm ci && npm run build
```
**Start command**
```sh
npm start
```
The runtime automatically creates MongoDB collections/indexes, validates replica-set availability, starts the single-instance lease, serves the compiled UI, starts the worker and connects to Discord if configured. Hosting platforms should expose the `PORT` environment variable and route HTTP(S) traffic to that port. Production use requires HTTPS. The API and UI are same-origin.

### Use MongoDB Atlas
1. Create a MongoDB Atlas deployment, a database user permitted to read/write the designated `nexus` database and create its collections/indexes, and allow the host's outbound IP/network according to your provider's security controls.
2. Copy the Atlas connection string into `MONGODB_URI` (for example `mongodb+srv://<db-user>:<url-encoded-password>@<cluster>/nexus?retryWrites=true&w=majority`). Keep it secret. Set `MONGO_DB=nexus`.
3. Use the build/start commands above. MongoDB standalone mode is rejected because the economy and versioned config need multi-document transactions.

### Bundled Docker Compose (local/VPS evaluation)
Copy `.env.example` to `.env` and fill it with Discord credentials and the public HTTPS URL or `http://localhost:3000` for local tests. With Docker Engine and Compose v2:
```sh
docker compose build
docker compose up -d
```
Compose initializes a single-node MongoDB replica set on the internal network and persists its data volume. The database is not port-published. This bundled local evaluation topology has no database authentication; do not connect untrusted containers or expose the database publicly. For Internet production use an authenticated/tls Atlas or secured replica set and run the app with that URI. The Docker commands were not executed here because Docker is unavailable.

## Discord setup
1. Open https://discord.com/developers/applications and create a bot application named **Nexus**.
2. Enter `DISCORD_TOKEN` (Bot), `DISCORD_CLIENT_ID` (Application ID), `DISCORD_CLIENT_SECRET` (OAuth2).
3. Set `PUBLIC_URL` to the exact base URL, with no path; add `PUBLIC_URL/auth/callback` as a Redirect URI in OAuth2. Example: `https://nexus.example.com/auth/callback`.
4. In Bot settings, enable privileged Server Members and Message Content intents if you intend to use member events and content-based moderation/XP/responders; set matching env flags true. Presence is optional and not used for a real online count in this release.
5. Install the app using Bot + applications.commands scopes. Initially grant View Channels and Send Messages. Add feature-specific permissions in an isolated test server, and position the bot role above only the roles or members it must manage. Do not grant Administrator by default.
6. Optionally set `DISCORD_TEST_GUILD` to an isolated guild ID for faster development command deployment. Leave blank for global registration. This manifest contains 100 slash-command names; do not install a second competing copy of the app with the same database.
7. Open the dashboard URL, sign in with Discord and select a manageable server. Only actual server owners/administrators with current verified Discord memberships are authorized.
8. Enable each automated module explicitly after choosing valid channels/roles. For sensitive moderation controls use a test guild first.

## Environment
| Variable | Meaning |
|---|---|
| PORT | HTTP listen port, default 3000 |
| PUBLIC_URL | Exact dashboard base URL, HTTPS outside loopback |
| MONGODB_URI | MongoDB replica-set or Atlas connection string |
| MONGO_DB | Database name, default nexus |
| DISCORD_TOKEN | Private bot token (server only) |
| DISCORD_CLIENT_ID | Discord application ID |
| DISCORD_CLIENT_SECRET | Private OAuth client secret |
| DISCORD_TEST_GUILD | Optional test-guild command registration scope |
| MEMBERS_INTENT | true only after enabling privileged member intent |
| MESSAGE_CONTENT_INTENT | true only after enabling privileged message content intent |
| BOT_OWNER_IDS | Comma-separated Discord user IDs authorized for application-wide presence |
| PRESENCE_INTENT | optional presence intent |
| TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET | optional Twitch API credentials |

## What is included
- The bot, React & Tailwind-compatible blue-glass dashboard, Express REST API, MongoDB indexes/validators, durable jobs, command and setting registry, reusable embed and resource editor, scoped audit/cases, economy with virtual-only points and atomic transactions, persistent button/modal workflows, provider integrations, source assets, dependency lock and production build.
- **100 distinct top-level slash commands**, **184 slash command invocations**, **2 context-menu commands** including grouped extensions, **59 configuration modules**, **313 typed settings**, and **75 navigation entries**. Unsupported standalone legacy pages are not advertised.
- The entire original master specification, API and architecture reference, generated settings & command catalogs, release acceptance and test evidence.

## Release status
This is an integrated upgrade of the supplied V2 and Legendary v3.0 project, **not full acceptance of every item of the Legendary Edition specification**. Some advanced workflows and individual settings are partial or absent. The dashboard exposes implemented settings and real effect paths. The features report explicitly identifies remaining gaps. The isolated MongoDB tests do not validate actual Discord profiles, live gateway events, production OAuth or third-party notification APIs. Read [Features](FEATURES.md), [Testing report](TESTING_REPORT.md), and the historical [V2 release acceptance](docs/RELEASE_ACCEPTANCE.md) before exposing a real server. Do not interpret passing tests as approval for unrestricted production moderation.

## Operations
- `GET /health`: confirms HTTP process is responding and reports bot status.
- `GET /ready`: MongoDB ping plus live Discord gateway status; returns 503 without gateway.
- `npm run check`: non-mutating server syntax check.
- One MongoDB-backed runtime lease prevents ordinary duplicate startup. A lost lease terminates the process rather than allowing duplicate workers.
- Config saves have a revision and operation status; pending jobs/deployments are visible on the overview page. Interrupted external jobs are marked unknown rather than blindly repeated.
- Keep a separate Discord application/database for development. See [Runbook](docs/OPERATIONS.md).

## New in v3.1
Persistent arcade games, configurable ticket panels and role menus, virtual auctions, professions, recipes, pets and quests, RE2 guard rules, recurring announcements, configurable emergency lockdown, retained logs, case evidence, welcome card customization, prestige, counting and voice ownership, optional utility providers, nested command controls and context menus. See FEATURES.md.

## Legendary additions
Adaptive protection, join-wave alerts, configurable warning escalation, persistent temporary bans, filtered purge, staff notes/history, ticket claim/priority/private transcript, delayed and multiple autoroles, voice XP and role/channel XP bonuses, original rendered rank cards, configurable prefix commands, multi-rule keyword automation, persistent puzzles, virtual monthly and mining rewards, reputation, searchable multi-resource selectors, original visual branding, global owner-only presence, dark/light mode, and per-module settings import/export. See FEATURES.md for precise boundaries.

## Additional documentation
 "docs/Source/"
[Install](INSTALLATION_GUIDE.md) · [Commands](COMMANDS.md) · [Variables](VARIABLES.md) · [Configuration](CONFIGURATION.md) · [Architecture](ARCHITECTURE.md) · [Changelog](CHANGELOG.md) · [Testing](TESTING_REPORT.md) · [References](docs/REFERENCE_RESEARCH.md).
