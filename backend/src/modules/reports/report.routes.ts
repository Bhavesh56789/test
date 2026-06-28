import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler';
import { createProductReport, downloadProductReport } from './report.controller';

export const reportRouter = Router();
reportRouter.post('/products', asyncHandler(createProductReport));
reportRouter.get('/products/:uniqueId/download', asyncHandler(downloadProductReport));
