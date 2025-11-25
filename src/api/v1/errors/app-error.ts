// src/api/v1/errors/app-error.ts
import { HTTP_STATUS, HttpStatusCode } from '../../../constants/http-status';

export interface AppErrorOptions {
  statusCode?: HttpStatusCode;
  code?: string;
  details?: unknown;
  isOperational?: boolean;
}

export class AppError extends Error {
  public statusCode: HttpStatusCode;
  public code?: string;
  public details?: unknown;
  public isOperational: boolean;

  constructor(message: string, options: AppErrorOptions = {}) {
    super(message);

    this.statusCode = options.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR;
    this.code = options.code;
    this.details = options.details;
    this.isOperational = options.isOperational ?? true;

    Error.captureStackTrace(this, this.constructor);
  }
}
