// src/api/v1/controllers/admin.controller.ts
import { Request, Response, NextFunction } from 'express';
import { auth } from '../../../config/firebase';
import { HTTP_STATUS } from '../../../constants/http-status';
import { ValidationError } from '../errors/validation-error';

export async function setUserRole(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { uid } = req.params;
    const { role } = req.body as { role?: string };

    if (!role) {
      throw new ValidationError('Role is required in request body', { body: req.body });
    }

    const allowedRoles = ['admin', 'officer', 'reviewer', 'viewer'];

    if (!allowedRoles.includes(role)) {
      throw new ValidationError('Invalid role value', { role, allowedRoles });
    }

    await auth.setCustomUserClaims(uid, { role });

    const updatedUser = await auth.getUser(uid);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Role updated successfully',
      uid: updatedUser.uid,
      email: updatedUser.email,
      role,
    });
  } catch (err) {
    return next(err);
  }
}
