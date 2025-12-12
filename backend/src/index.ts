import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const PORT = Number(process.env.PORT) || 3001;

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok', service: 'padel-backend', uptime: process.uptime() });
});

app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
});
