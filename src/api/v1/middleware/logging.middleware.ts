// src/api/v1/middleware/logging.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { logger } from '../../../config/logger';

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;

    logger.info('HTTP %s %s %d %dms', req.method, req.originalUrl, res.statusCode, duration, {
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: duration,
    });
  });

  next();
}
