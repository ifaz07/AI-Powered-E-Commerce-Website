import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoutes.js';
import cors from 'cors';
import helmet from 'helmet';
import { getAllowedOrigins } from './config/origins.js';

dotenv.config();
let port = process.env.PORT || 6000;
const app = express();

// Behind a reverse proxy the real visitor address is in a header; without this every visitor shares the proxy's address and the rate limits.
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY));

app.use(helmet());
app.use(cors({
    origin: getAllowedOrigins(),
    credentials: true,
}));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use("/api/auth", authRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    connectDB();
});
