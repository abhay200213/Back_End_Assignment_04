// src/api/v1/middleware/authorization.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { ForbiddenError, AuthError } from '../errors/auth-error';

export interface AuthorizationOptions {
  roles?: string[];      // allowed roles
  allowSameUser?: boolean; // allow if req.user.uid === req.params.uid
}

export function authorize(options: AuthorizationOptions) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return next(new AuthError('User not authenticated', 'AUTH_NOT_AUTHENTICATED'));
    }

    const { roles, allowSameUser } = options;

    // same-user shortcut
    if (allowSameUser && req.params.uid && req.params.uid === user.uid) {
      return next();
    }

    if (roles && roles.length > 0) {
      if (!user.role || !roles.includes(user.role)) {
        return next(
          new ForbiddenError('Insufficient permissions', 'AUTH_INSUFFICIENT_ROLE', {
            requiredRoles: roles,
            userRole: user.role,
          })
        );
      }
    }

    return next();
  };
}
