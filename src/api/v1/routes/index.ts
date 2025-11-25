// src/api/v1/routes/index.ts
import { Router } from 'express';
import loansRouter from './loans.routes';

const router = Router();

router.use('/loans', loansRouter);
