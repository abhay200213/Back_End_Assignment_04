import { Router } from 'express';
import loansRouter from './loans.routes';
import usersRouter from './users.routes';
import adminRouter from './admin.routes';

const router = Router();

router.use('/loans', loansRouter);
router.use('/users', usersRouter);
router.use('/admin', adminRouter);

export default router;
