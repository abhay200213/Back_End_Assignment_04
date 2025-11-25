// src/api/v1/errors/validation-error.ts
import { AppError } from './app-error';
import { HTTP_STATUS } from '../../../constants/http-status';

export class ValidationError extends AppError {
  constructor(message: string, details?: unknown, code?: string) {
    super(message, {
      statusCode: HTTP_STATUS.BAD_REQUEST,
      code: code ?? 'VALIDATION_ERROR',
      details,
    });
  }
}
