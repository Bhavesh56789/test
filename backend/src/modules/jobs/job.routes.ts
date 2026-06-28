import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler';
import { getJob } from './job.controller';

export const jobRouter = Router();
jobRouter.get('/:uniqueId', asyncHandler(getJob));
