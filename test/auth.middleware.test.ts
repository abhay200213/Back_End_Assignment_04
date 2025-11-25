// test/auth.middleware.test.ts
import express from 'express';
import request from 'supertest';

jest.mock('../src/config/firebase', () => ({
  auth: {
    verifyIdToken: jest.fn(),
  },
}));

import { authenticate } from '../src/api/v1/middleware/auth.middleware';
import { errorHandler } from '../src/api/v1/middleware/error-handler.middleware';
import { HTTP_STATUS } from '../src/constants/http-status';
import { auth } from '../src/config/firebase';

describe('authenticate middleware', () => {
  const app = express();

  app.get('/protected', authenticate, (req, res) => {
    return res.json({ uid: req.user?.uid, role: req.user?.role });
  });

  app.use(errorHandler);

  it('allows access with a valid token', async () => {
    (auth.verifyIdToken as jest.Mock).mockResolvedValueOnce({
      uid: 'user-123',
      email: 'test@example.com',
      role: 'officer',
    });

    const res = await request(app)
      .get('/protected')
      .set('Authorization', 'Bearer VALID_TOKEN');

    expect(res.status).toBe(HTTP_STATUS.OK);
    expect(res.body).toMatchObject({ uid: 'user-123', role: 'officer' });
  });

  it('returns 401 when token is missing', async () => {
    const res = await request(app).get('/protected');

    expect(res.status).toBe(HTTP_STATUS.UNAUTHORIZED);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('AUTH_MISSING_TOKEN');
  });
});
