// test/loans.secured.routes.test.ts
import request from 'supertest';

jest.mock('../src/config/firebase', () => ({
  auth: {
    verifyIdToken: jest.fn(),
  },
}));

import app from '../src/app';
import { HTTP_STATUS } from '../src/constants/http-status';

describe('secured loan routes', () => {
  it('GET /api/v1/loans returns 401 when no token is provided', async () => {
    const res = await request(app).get('/api/v1/loans');

    expect(res.status).toBe(HTTP_STATUS.UNAUTHORIZED);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('AUTH_MISSING_TOKEN');
  });
});
