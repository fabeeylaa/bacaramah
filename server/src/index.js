import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.js';
import documentRoutes from './routes/documents.js';
import profileRoutes from './routes/profile.js';
import sharedRoutes from './routes/shared.js';

const app = express();
const PORT = process.env.PORT || 5000;

// di belakang proxy (Render/Vercel): pakai IP asli dari X-Forwarded-For
app.set('trust proxy', 1);
app.use(helmet());

// batasi tebak-tebak kata sandi: per email, hanya percobaan yang gagal yang dihitung
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => `login:${String(req.body?.email || '').trim().toLowerCase()}`,
  message: { message: 'Terlalu banyak percobaan masuk. Coba lagi dalam 15 menit.' },
});
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 60,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Terlalu banyak pendaftaran. Coba lagi nanti.' },
});

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());
app.use('/api/auth/login', loginLimiter);
app.use('/api/auth/register', registerLimiter);
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/shared', sharedRoutes);
app.use('/api/profile', profileRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`server jalan di port ${PORT}`);
});