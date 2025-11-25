// src/api/v1/models/loan.model.ts
export type LoanStatus = 'PENDING' | 'REVIEWED' | 'APPROVED' | 'REJECTED';

export interface LoanApplication {
  id: string;
  applicantName: string;
  amount: number;
  riskScore: number;
  status: LoanStatus;
  createdAt: string;
  updatedAt: string;
}
