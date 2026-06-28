import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Job, JobType } from '../../models';
import { ApiError } from '../../utils/api-error';

export async function createBulkProductUpload(req: Request, res: Response) {
  if (!req.file) throw new ApiError(StatusCodes.BAD_REQUEST, 'CSV/XLSX file is required');

  const job = await Job.create({
    type: JobType.BULK_PRODUCT_UPLOAD,
    inputFile: req.file.path,
    outputFile: null,
    error: null,
    meta: { originalName: req.file.originalname }
  });

  res.status(StatusCodes.ACCEPTED).json({
    success: true,
    message: 'Bulk upload accepted. Poll the job endpoint for progress.',
    data: { jobUniqueId: job.uniqueId }
  });
}
