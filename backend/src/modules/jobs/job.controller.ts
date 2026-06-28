import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Job } from '../../models';
import { ApiError } from '../../utils/api-error';

export async function getJob(req: Request, res: Response) {
  const job = await Job.findOne({ where: { uniqueId: req.params.uniqueId } });
  if (!job) throw new ApiError(StatusCodes.NOT_FOUND, 'Job not found');
  res.json({ success: true, data: job });
}
