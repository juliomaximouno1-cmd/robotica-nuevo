const express    = require('express');
const cors       = require('cors');
const compression = require('compression');
const helmet     = require('helmet');
const morgan     = require('morgan');
require('dotenv').config({ path: __dirname + '/../.env' });

const app = express();

// ─── Security headers (helmet) ────────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: false,
}));

// ─── Gzip / Brotli compression ─────────────────────────────────────────────────
app.use(compression({
  level: 6,
  threshold: 1024,
}));

// ─── CORS — allow the Vite dev server and same-origin production ───────────────
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:4173',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials: true,
}));

// ─── Body parsing ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── HTTP request logging ──────────────────────────────────────────────────────
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// ─── Routes ───────────────────────────────────────────────────────────────────
const usersRouter   = require('./routes/users');
const lessonsRouter = require('./routes/lessons');

app.use('/users',   usersRouter);
app.use('/lessons', lessonsRouter);

// ─── /achievements at root for backward compatibility ─────────────────────────
const prisma = require('./prisma');
app.get('/achievements', async (req, res) => {
  try {
    const ach = await prisma.achievement.findMany({ orderBy: { id: 'asc' } });
    res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    res.json(ach);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

// ─── 404 handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// ─── Global error handler ──────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('[server error]', err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

// ─── Start ────────────────────────────────────────────────────────────────────
const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`\n🚀 RoboKids API running on http://localhost:${port}`);
  console.log(`   Compression: gzip level 6`);
  console.log(`   Logging:     ${process.env.NODE_ENV === 'production' ? 'combined' : 'dev'}`);
  console.log(`   Allowed origins: ${allowedOrigins.join(', ')}\n`);
});
