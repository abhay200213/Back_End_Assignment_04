// src/api/v1/errors/auth-error.ts
import { AppError } from './app-error';
import { HTTP_STATUS } from '../../../constants/http-status';

export class AuthError extends AppError {
  constructor(message: string, code?: string, details?: unknown) {
    super(message, {
      statusCode: HTTP_STATUS.UNAUTHORIZED,
      code: code ?? 'AUTH_ERROR',
      details,
    });
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string, code?: string, details?: unknown) {
    super(message, {
      statusCode: HTTP_STATUS.FORBIDDEN,
      code: code ?? 'FORBIDDEN',
      details,
    });
  }
}
