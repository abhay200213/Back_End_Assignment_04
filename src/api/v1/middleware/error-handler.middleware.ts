import { Request, Response, NextFunction } from 'express';
import { toAppError } from '../utils/error-utils';
import { HTTP_STATUS } from '../../../constants/http-status';
import { logger } from '../../../config/logger';

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  const appError = toAppError(err);

  const statusCode = appError.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR;

  const responseBody = {
    success: false,
    error: {
      message: appError.message,
      code: appError.code ?? 'INTERNAL_ERROR',
      statusCode,
      path: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  };

  // Centralized logging
  logger.error('ErrorHandler: %s', appError.message, {
    code: appError.code,
    statusCode,
    path: req.originalUrl,
    stack: appError.stack,
  });

  res.status(statusCode).json(responseBody);
}
