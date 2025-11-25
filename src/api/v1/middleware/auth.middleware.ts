// src/api/v1/middleware/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { auth } from '../../../config/firebase';
import { AuthError } from '../errors/auth-error';

export async function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthError('Missing or malformed Authorization header', 'AUTH_MISSING_TOKEN');
    }

    const token = authHeader.substring('Bearer '.length).trim();
    if (!token) {
      throw new AuthError('Empty token provided', 'AUTH_EMPTY_TOKEN');
    }

    const decoded = await auth.verifyIdToken(token);

    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      role: (decoded as any).role, // from custom claims
      rawToken: decoded,
    };

    return next();
  } catch (err: any) {
    if (err instanceof AuthError) {
      return next(err);
    }

    // firebase errors
    return next(
      new AuthError('Invalid or expired token', 'AUTH_INVALID_TOKEN', {
        originalMessage: err?.message,
      })
    );
  }
}
