import { NextFunction, Request, Response } from 'express';
import Joi from 'joi';
import { StatusCodes } from 'http-status-codes';
import { ApiError } from '../utils/api-error';

export type ValidationSource = 'body' | 'query' | 'params';

type RequestWithValidatedParts = Request & {
  validated?: Partial<Record<ValidationSource, unknown>>;
};

export function getValidatedRequestPart<T>(req: Request, source: ValidationSource): T {
  const request = req as RequestWithValidatedParts;
  return (request.validated?.[source] ?? req[source]) as T;
}

export function validate(schema: Joi.ObjectSchema, source: ValidationSource = 'body') {
  return (req: Request, _res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      convert: true,
      stripUnknown: true
    });

    if (error) {
      next(new ApiError(StatusCodes.BAD_REQUEST, error.details.map((d) => d.message).join(', ')));
      return;
    }

    const request = req as RequestWithValidatedParts;
    request.validated = { ...(request.validated || {}), [source]: value };

    // Express 5 exposes req.query through a getter-only property. Replacing it
    // throws: "Cannot set property query of #<IncomingMessage> which has only a getter".
    // Store validated query values on req.validated instead and let controllers
    // read them with getValidatedRequestPart(). Body and params remain writable.
    if (source === 'body') req.body = value;
    if (source === 'params') req.params = value;

    next();
  };
}
