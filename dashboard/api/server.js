
import { isOwner, getPresence, setPresence } from '../../bot/features/presence.js';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { auth, session, requireAuth, csrf } from './auth_routes.js';
import { guildRoutes } from './guild_routes.js';
import { registry, navigation } from '../../bot/global_addons/config_registry.js';
import { collections } from '../../bot/global_addons/collections.js';
import { variables } from '../../bot/global_addons/variable_parser.js';
import { q } from '../../bot/global_addons/db.js';
import { AppError, logError } from '../../bot/global_addons/error_logger.js';

export function proxyHops(value = process.env.TRUST_PROXY_HOPS ?? '0') {
    if (!/^[0-5]$/.test(value)) {
        throw new Error('TRUST_PROXY_HOPS must be an integer from 0 to 5');
    }
    return Number(value);
}

export function createServer(client) {
    const app = express();

    const hops = proxyHops();
    app.set('trust proxy', hops || false);

    app.disable('x-powered-by');

    app.use(helmet({
        contentSecurityPolicy: {
            directives: {
                imgSrc: ["'self'", 'https:', 'data:'],
                upgradeInsecureRequests: null
            }
        },
        crossOriginEmbedderPolicy: false
    }));

    app.use(express.json({
        limit: '128kb'
    }));

    app.use(rateLimit({
        windowMs: 60000,
        limit: 180,
        standardHeaders: true,
        legacyHeaders: false
    }));

    app.get('/health', (req, res) => {
        res.json({
            status: 'running',
            bot: client.isReady()
        });
    });

    app.get('/ready', async (req, res) => {
        await q('health.ping');

        res.status(client.isReady() ? 200 : 503).json({
            database: true,
            bot: client.isReady()
        });
    });

    app.use(session);
    app.use('/auth', auth);

    app.get('/api/v1/me', (req, res) => {
        res.json({
            user: req.session ? {
                id: req.session.user_data.id,
                username: req.session.user_data.username,
                avatar: req.session.user_data.avatar
            } : null,
            csrf: req.session?.csrf ?? null,
            configured: !!process.env.DISCORD_CLIENT_ID,
            online: client.isReady(),
            owner: isOwner(req.session?.user_data.id)
        });
    });

    app.get('/api/v1/catalog', (req, res) => {
        res.json({
            registry,
            navigation,
            collections,
            variables,
            commands: [...client.nexusCommands.values()]
                .map(c => c.manifest)
        });
    });

    app.get('/api/v1/presence', requireAuth, async (req, res) => {
        if (!isOwner(req.session.user_data.id)) {
            throw new AppError('Bot owner required', 403);
        }

        res.json(await getPresence());
    });

    app.put('/api/v1/presence', requireAuth, csrf, async (req, res) => {
        res.json(await setPresence(
            req.session.user_data.id,
            req.body.value,
            req.body.revision
        ));
    });

    app.use(
        '/api/v1/guilds',
        requireAuth,
        csrf,
        guildRoutes(client)
    );

    app.use('/api', (req, res) => {
        res.status(404).json({
            error: 'Unknown API route'
        });
    });

    const dist = resolve('dist');

    if (existsSync(dist)) {
        app.use(express.static(dist));

        app.get(/.*/, (req, res) => {
            res.sendFile(resolve(dist, 'index.html'));
        });
    } else {
        app.get('/', (req, res) => {
            res.status(503).send(
                'Run npm run build before npm start.'
            );
        });
    }

    app.use((e, req, res, next) => {
        logError('http', e);

        res.status(e.status ?? 500).json({
            error: e instanceof AppError
                ? e.message
                : 'Request failed; inspect server logs'
        });
    });

    return app;
}
