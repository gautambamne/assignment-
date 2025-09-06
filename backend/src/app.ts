import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { errorMiddleware } from './middleware/error.middleware';
import authRouter from './routers/auth.routes';
import PostRouter from './routers/post.routes';

const app = express();

app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true,
}));

app.use(express.json({
    limit: '50kb',
}));

app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use(cookieParser());

// routes
app.use("/api/v1",authRouter)
app.use("/api/v1",PostRouter)

// middlewares 
app.use(errorMiddleware);

export default app;