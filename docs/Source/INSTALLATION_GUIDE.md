# Installation and hosting

## Requirements
- Node.js 22.12+ (Node 24 recommended), npm and internet access for dependencies and Discord.
- MongoDB Atlas or an authenticated MongoDB replica set. Standalone MongoDB cannot perform the multi-document transactions that protect the economy and configuration.
- An application you control in the Discord Developer Portal. Never share a bot token or client secret.
- Persistent hosting that permits a Discord gateway WebSocket and outgoing HTTPS connections. Run exactly one instance per database, not a serverless function or multiple replicas.

## Local / VPS
1. Extract the ZIP and enter the NEXUS folder. Copy .env.example to .env (Windows: copy .env.example .env).
2. Create an Atlas project, cluster and dedicated database user. Configure a narrow IP allowlist, use TLS, and store the MongoDB URI in MONGODB_URI. Set MONGO_DB=nexus or an existing Nexus database to retain V2 data. Do not reuse a production database for tests.
3. In https://discord.com/developers/applications, create or select the NEXUS application. On Bot, copy the token privately to DISCORD_TOKEN. On General Information, copy the Application ID to DISCORD_CLIENT_ID. On OAuth2, copy the client secret privately to DISCORD_CLIENT_SECRET.
4. Set PUBLIC_URL to the exact origin (http://localhost:3000 for local; HTTPS for nonlocal). Add this exact origin plus /auth/callback in OAuth2 redirect URIs. Set PORT if required.
5. In Bot settings enable Server Members Intent and Message Content Intent, then set MEMBERS_INTENT=true and MESSAGE_CONTENT_INTENT=true. Enable PRESENCE_INTENT only if your application is permitted to use it. These intents require Discord approval for eligible large bots.
6. Install the bot with bot and applications.commands scopes. Grant View Channel, Send Messages, Embed Links, Attach Files, Read Message History; add Manage Messages for purges, Moderate Members for timeouts, Ban Members/Kick Members for sanctions, Manage Roles for autoroles, Manage Nicknames, Manage Channels for tickets/voice rooms/locks, View Audit Log for anti-nuke, Move Members for temporary voice rooms. Only grant what you use. Place the bot role above managed roles and targets. Administrator permission is not required or recommended.
7. Set DISCORD_TEST_GUILD to a test guild ID during verification (optional). Set BOT_OWNER_IDS to your personal Discord user ID(s) to authorize the global presence dashboard. Leave blank to disable global owner controls.
8. Install, then use the requested two commands:
   ```sh
   npm ci
   npm run build
   npm start
   ```
   On a provider that combines install and build, set build command to `npm ci && npm run build` and start command to `npm start`.
9. Visit PUBLIC_URL, authorize Discord OAuth and select a server where you are currently administrator or owner. Configure modules one at a time in the test server. Use /help and /nexus setup.
10. Upload data/assets/bot-avatar.png and, where Discord permits, data/assets/bot-banner.png in the Developer Portal. Set the application description manually; supported gateway presence is independently configurable in the owner dashboard.

## Deployment options
- Linux VPS: install Node 24 and npm; use a systemd service or process manager for npm start, and a TLS reverse proxy to the listening port. Keep .env permissions restricted.
- Docker: copy environment settings into .env, then docker compose build and docker compose up -d. The supplied Compose is a private single-node demo replica set, with no database authentication and no MongoDB host port. Do not expose that internal network to untrusted workloads. Production should use secured Atlas or a properly administered replica set.
- Railway: import the directory or a private repo; use railway.json. Attach a public HTTPS domain and set all secrets and PUBLIC_URL. Use external Atlas. Do not scale multiple bot processes.
- Render: deploy a persistent Node web service using render.yaml. Configure secrets, set PUBLIC_URL, and avoid a plan that sleeps the gateway when idle.
- Pterodactyl: Node 22/24 egg, persistent filesystem, build npm ci && npm run build once, startup npm start. Set PORT or allocation port and reverse-proxy the dashboard with HTTPS. Use Atlas.
- Other Node platforms: one install/build step, one startup step, single instance, long-lived connection, external MongoDB and HTTPS.

## Health & recovery
/health is process liveness (HTTP 200 even without Discord). /ready requires MongoDB and a ready gateway. If readiness is 503 with a working database, check token, intents, network and gateway logs. For OAuth failure check exact redirect URL and credentials. Deleted roles/channels are flagged in selectors; refresh and choose valid resources. Revisions prevent stale saves. If an interrupted job is ambiguous, review its operation status and confirm external side effect before retrying. If another runtime is active, stop it cleanly before starting this one.

## Maintenance and backup
Use Atlas snapshots or mongodump with the authenticated URI for the dedicated database; encrypt and restrict backups. Before upgrading, back up the V2 database, use a copy for smoke testing, then point the new edition at the same MONGO_DB if healthy. Additive migrations create missing collections/indexes; no old collection is dropped. Restore to a separate database with mongorestore and run checks before switching. Never run database tests on production. Retention and Discord privacy controls are documented in FEATURES.md.

## Testing
npm test runs local unit checks. Set RUN_MONGO_TESTS=1 to also launch a disposable MongoDB replica set (downloads its binary on first run, requires supported OS and outbound download). This does not use live Discord credentials. See TESTING_REPORT.md.

## Legendary 3.1 upgrade
Back up your existing MongoDB first, stop v3.0, extract the new release and run npm ci and npm run build against the same configured replica-set URI. Startup adds new collection indexes and defaults without destructive migration. Do not run two copies. Optional weather, dictionary, Steam, GitHub and translation calls require outbound HTTPS; enable only the providers you need. Test new protection and ticket permissions in an isolated guild before production.
