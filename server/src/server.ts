import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'API is running' });
});

import authRoutes from './routes/auth.routes';
import platformRoutes from './routes/platform.routes';
import accountRoutes from './routes/account.routes';

app.use('/api/auth', authRoutes);
app.use('/api/platforms', platformRoutes);
app.use('/api/accounts', accountRoutes);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
