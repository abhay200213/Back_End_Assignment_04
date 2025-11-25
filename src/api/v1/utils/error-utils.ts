// src/api/v1/utils/error-utils.ts
import { AppError } from '../errors/app-error';
import { HTTP_STATUS } from '../../../constants/http-status';

export function toAppError(err: unknown): AppError {
  if (err instanceof AppError) {
    return err;
  }

  if (err instanceof Error) {
    return new AppError(err.message, {
      statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
      details: { stack: err.stack },
      isOperational: false,
    });
  }

  return new AppError('Unknown error occurred', {
    statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    details: { raw: err },
    isOperational: false,
  });
}
