import express from 'express';
import cors from 'cors'
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.routes.js';
import interviewRouter from './routes/interview.routes.js';

const app = express();

app.use(cors({
  origin: [process.env.FRONTEND_URL, "http://localhost:5173"].filter(Boolean),
  credentials: true,
}));
app.set("trust proxy", 1)
app.use(express.json());
app.use(cookieParser());

/* initialize the authentication routes */
app.use('/api/auth', authRouter);

/* initialize the interview routes*/
app.use('/api/interview',interviewRouter);

export default app;