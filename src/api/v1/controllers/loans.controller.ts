// src/api/v1/controllers/loans.controller.ts
import { Request, Response, NextFunction } from 'express';
import { LoanApplication } from '../models/loan.model';

const mockLoans: LoanApplication[] = [
  {
    id: '1',
    applicantName: 'John Doe',
    amount: 10000,
    riskScore: 0.8,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const getAllLoans = (req: Request, res: Response, next: NextFunction) => {
  res.json(mockLoans);
};

export const getLoanById = (req: Request, res: Response, next: NextFunction) => {
  const loan = mockLoans.find((l) => l.id === req.params.id);
  if (!loan) return res.status(404).json({ message: 'Loan not found' });
  res.json(loan);
};

export const createLoan = (req: Request, res: Response, next: NextFunction) => {
  // just echo back for now
  res.status(201).json({ message: 'Loan created (mock)', payload: req.body });
};

export const reviewLoan = (req: Request, res: Response, next: NextFunction) => {
  res.json({ message: `Loan ${req.params.id} reviewed (mock)` });
};

export const approveLoan = (req: Request, res: Response, next: NextFunction) => {
  res.json({ message: `Loan ${req.params.id} approved (mock)` });
};

export const deleteLoan = (req: Request, res: Response, next: NextFunction) => {
  res.status(204).send();
};
