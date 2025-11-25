// src/api/v1/controllers/users.controller.ts
import { Request, Response, NextFunction } from 'express';
import { auth } from '../../../config/firebase';
import { HTTP_STATUS } from '../../../constants/http-status';

export async function getUserById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { uid } = req.params;

    const userRecord = await auth.getUser(uid);

    const role = (userRecord.customClaims as any)?.role;

    return res.status(HTTP_STATUS.OK).json({
      uid: userRecord.uid,
      email: userRecord.email,
      displayName: userRecord.displayName,
      disabled: userRecord.disabled,
      role,
    });
  } catch (err) {
    return next(err);
  }
}
