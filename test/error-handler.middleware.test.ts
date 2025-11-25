import request from 'supertest';
import express from 'express';
import { errorHandler } from '../src/api/v1/middleware/error-handler.middleware';
import { AppError } from '../src/api/v1/errors/app-error';
import { HTTP_STATUS } from '../src/constants/http-status';

describe('Global Error Handler Middleware', () => {
  const app = express();

  app.get('/boom', () => {
    throw new AppError('Test error', {
      statusCode: HTTP_STATUS.BAD_REQUEST,
      code: 'TEST_ERROR',
    });
  });

  app.use(errorHandler);

  it('formats AppError into standardized response', async () => {
    const res = await request(app).get('/boom');

    expect(res.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(res.body.success).toBe(false);
    expect(res.body.error).toMatchObject({
      message: 'Test error',
      code: 'TEST_ERROR',
      statusCode: HTTP_STATUS.BAD_REQUEST,
    });
    expect(res.body.error.path).toBe('/boom');
  });
});
