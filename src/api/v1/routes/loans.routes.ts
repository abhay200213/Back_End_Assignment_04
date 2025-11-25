// src/api/v1/routes/loans.routes.ts
import { Router } from 'express';
import * as loansController from '../controllers/loans.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/authorization.middleware';

const router = Router();

// Get all loans - officer or admin
router.get(
  '/',
  authenticate,
  authorize({ roles: ['officer', 'admin'] }),
  loansController.getAllLoans
);

// Get a single loan - officer or admin
router.get(
  '/:id',
  authenticate,
  authorize({ roles: ['officer', 'admin'] }),
  loansController.getLoanById
);

// Create a loan - officer or admin
router.post(
  '/',
  authenticate,
  authorize({ roles: ['officer', 'admin'] }),
  loansController.createLoan
);

// Review a loan - officer or admin
router.post(
  '/:id/review',
  authenticate,
  authorize({ roles: ['officer', 'admin'] }),
  loansController.reviewLoan
);

// Approve a loan - admin only
router.post(
  '/:id/approve',
  authenticate,
  authorize({ roles: ['admin'] }),
  loansController.approveLoan
);

// Delete a loan - admin only
router.delete(
  '/:id',
  authenticate,
  authorize({ roles: ['admin'] }),
  loansController.deleteLoan
);

export default router;
