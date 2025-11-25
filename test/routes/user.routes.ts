// src/api/v1/routes/users.routes.ts
import { Router } from 'express';
import { getUserById } from '../controllers/users.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/authorization.middleware';

const router = Router();

// Only admins can query arbitrary users:
router.get(
  '/:uid',
  authenticate,
  authorize({ roles: ['admin'] }),
  getUserById
);

export default router;
