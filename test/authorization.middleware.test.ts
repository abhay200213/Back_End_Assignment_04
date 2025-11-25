// test/authorization.middleware.test.ts
import express from 'express';
import request from 'supertest';
import { authorize } from '../src/api/v1/middleware/authorization.middleware';
import { HTTP_STATUS } from '../src/constants/http-status';
import { errorHandler } from '../src/api/v1/middleware/error-handler.middleware';

describe('authorization middleware', () => {
  it('allows access when user has required role', async () => {
    const app = express();

    // fake auth that sets req.user
    app.use((req, _res, next) => {
      (req as any).user = { uid: 'u1', role: 'admin' };
      next();
    });

    app.get('/admin-only', authorize({ roles: ['admin'] }), (_req, res) => {
      res.json({ ok: true });
    });

    app.use(errorHandler);

    const res = await request(app).get('/admin-only');

    expect(res.status).toBe(HTTP_STATUS.OK);
    expect(res.body).toEqual({ ok: true });
  });

  it('returns 403 when user role is insufficient', async () => {
    const app = express();

    app.use((req, _res, next) => {
      (req as any).user = { uid: 'u1', role: 'officer' };
      next();
    });

    app.get('/admin-only', authorize({ roles: ['admin'] }), (_req, res) => {
      res.json({ ok: true });
    });

    app.use(errorHandler);

    const res = await request(app).get('/admin-only');

    expect(res.status).toBe(HTTP_STATUS.FORBIDDEN);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('AUTH_INSUFFICIENT_ROLE');
  });

  it('allows same-user access when allowSameUser is true', async () => {
    const app = express();

    app.use((req, _res, next) => {
      (req as any).user = { uid: 'user-123', role: 'viewer' };
      next();
    });

    app.get(
      '/users/:uid',
      authorize({ allowSameUser: true }),
      (_req, res) => {
        res.json({ ok: true });
      }
    );

    app.use(errorHandler);

    const res = await request(app).get('/users/user-123');

    expect(res.status).toBe(HTTP_STATUS.OK);
    expect(res.body).toEqual({ ok: true });
  });
});
