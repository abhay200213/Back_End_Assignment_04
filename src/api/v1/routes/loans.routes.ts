// src/api/v1/routes/loans.routes.ts
import { Router } from 'express';
import * as loansController from '../controllers/loans.controller';

const router = Router();

router.get('/', loansController.getAllLoans);
router.get('/:id', loansController.getLoanById);
router.post('/', loansController.createLoan);
router.post('/:id/review', loansController.reviewLoan);
router.post('/:id/approve', loansController.approveLoan);
router.delete('/:id', loansController.deleteLoan);

export default router;
