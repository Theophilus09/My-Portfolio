// server/src/server.ts
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import contactRoutes from './routes/contact.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Trust Render / reverse proxy so express-rate-limit identifies client IPs accurately
app.set('trust proxy', 1);

const extraOrigins = (process.env.CLIENT_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:4173',
    'https://theophilus-ajibade.vercel.app',
    ...extraOrigins,
];

const corsOptions: cors.CorsOptions = {
    origin: (origin, callback) => {
        // Allow non-browser server-to-server requests (e.g. health checks, curl)
        if (!origin) return callback(null, true);

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(null, false);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(express.json({ limit: '16kb' }));

// Health check endpoint
app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/contact', contactRoutes);

app.listen(PORT, () => {
    console.log(`Portfolio backend running on port ${PORT}`);
});
