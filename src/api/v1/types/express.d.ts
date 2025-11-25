// src/api/v1/types/express.d.ts
import 'express';

declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      uid: string;
      email?: string;
      role?: string;
      rawToken?: unknown;
    };
  }
}
