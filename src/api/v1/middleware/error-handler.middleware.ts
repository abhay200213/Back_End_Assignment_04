// src/api/v1/middleware/error-handler.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { toAppError } from '../utils/error-utils';
import { HTTP_STATUS } from '../../../constants/http-status';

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

  // You can log here (we’ll later connect this to proper logger)
  if (process.env.NODE_ENV !== 'test') {
    // eslint-disable-next-line no-console
    console.error('ErrorHandler:', {
      message: appError.message,
      code: appError.code,
      statusCode,
      stack: appError.stack,
    });
  }

  res.status(statusCode).json(responseBody);
}
