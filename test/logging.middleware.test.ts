import request from 'supertest';
import express from 'express';

// We import the real middleware, but mock the logger
jest.mock('../src/config/logger', () => {
  return {
    logger: {
      info: jest.fn(),
      error: jest.fn(),
    },
  };
});

import { requestLogger } from '../src/api/v1/middleware/logging.middleware';
import { logger } from '../src/config/logger';

describe('requestLogger middleware', () => {
  const app = express();

  app.use(requestLogger);

  app.get('/test', (_req, res) => {
    res.status(200).send('ok');
  });

  it('logs request info on response finish', async () => {
    await request(app).get('/test').send();

    expect(logger.info).toHaveBeenCalled();
    const call = (logger.info as jest.Mock).mock.calls[0];

    // call[0] is the message string, call[1] is first arg, call[2] is meta
    expect(call[0]).toContain('HTTP');
  });
});
