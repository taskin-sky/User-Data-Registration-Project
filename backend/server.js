import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './src/configs/db.config.js';
import userRoutes from './src/routes/auth.route.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use('/api/v1/auth', userRoutes);

connectDB();
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
