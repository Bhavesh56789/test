import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { StatusCodes } from 'http-status-codes';
import { Job, JobStatus, JobType } from '../../models';
import { ApiError } from '../../utils/api-error';

export async function createProductReport(req: Request, res: Response) {
  const format = String(req.query.format || 'csv').toLowerCase();
  if (!['csv', 'xlsx'].includes(format)) throw new ApiError(StatusCodes.BAD_REQUEST, 'format must be csv or xlsx');

  const job = await Job.create({
    type: JobType.PRODUCT_REPORT,
    inputFile: null,
    outputFile: null,
    error: null,
    meta: {
      format,
      search: req.query.search || '',
      category: req.query.category || '',
      sortPrice: req.query.sortPrice || ''
    }
  });

  res.status(StatusCodes.ACCEPTED).json({
    success: true,
    message: 'Report generation accepted. Poll the job endpoint and download when completed.',
    data: { jobUniqueId: job.uniqueId }
  });
}

export async function downloadProductReport(req: Request, res: Response) {
  const job = await Job.findOne({ where: { uniqueId: req.params.uniqueId } });
  if (!job) throw new ApiError(StatusCodes.NOT_FOUND, 'Job not found');
  if (job.type !== JobType.PRODUCT_REPORT) throw new ApiError(StatusCodes.BAD_REQUEST, 'Job is not a report job');
  if (job.status !== JobStatus.COMPLETED || !job.outputFile) throw new ApiError(StatusCodes.CONFLICT, 'Report is not ready');
  if (!fs.existsSync(job.outputFile)) throw new ApiError(StatusCodes.NOT_FOUND, 'Report file is missing');

  res.download(job.outputFile, path.basename(job.outputFile));
}
