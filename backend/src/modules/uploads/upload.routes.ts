import { Router } from 'express';
import { upload } from '../../middleware/upload.middleware';
import { asyncHandler } from '../../utils/async-handler';
import { createBulkProductUpload } from './upload.controller';

export const uploadRouter = Router();
uploadRouter.post('/products', upload.single('file'), asyncHandler(createBulkProductUpload));
