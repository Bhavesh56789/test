import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { env } from './config/env';
import { errorHandler, notFound } from './middleware/error.middleware';
import { userRouter } from './modules/users/user.routes';
import { categoryRouter } from './modules/categories/category.routes';
import { productRouter } from './modules/products/product.routes';
import { uploadRouter } from './modules/uploads/upload.routes';
import { reportRouter } from './modules/reports/report.routes';
import { jobRouter } from './modules/jobs/job.routes';

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: '5mb' }));
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 60_000, limit: 300 }));
app.use('/static/uploads', express.static(path.resolve(env.uploadDir)));

app.get('/health', (_req, res) => res.json({ success: true, message: 'API is healthy' }));
app.use('/api/users', userRouter);
app.use('/api/categories', categoryRouter);
app.use('/api/products', productRouter);
app.use('/api/uploads', uploadRouter);
app.use('/api/reports', reportRouter);
app.use('/api/jobs', jobRouter);

app.use(notFound);
app.use(errorHandler);
