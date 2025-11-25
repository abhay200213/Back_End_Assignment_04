// src/api/v1/routes/admin.routes.ts
import { Router } from 'express';
import { setUserRole } from '../controllers/admin.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/authorization.middleware';

const router = Router();

// Only admin can set roles
router.post(
  '/users/:uid/claims',
  authenticate,
  authorize({ roles: ['admin'] }),
  setUserRole
);

export default router;
