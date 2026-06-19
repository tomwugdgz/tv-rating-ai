import type { Request, Response, NextFunction } from 'express';
import type { ApiResponse } from '../../types';

export class ApiError extends Error {
  code: number;
  status: number;
  constructor(message: string, code = 500, status = 500) {
    super(message);
    this.code = code;
    this.status = status;
    this.name = 'ApiError';
  }
}

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ApiError) {
    const body: ApiResponse<null> = {
      code: err.code,
      data: null,
      message: err.message,
      timestamp: new Date().toISOString(),
    };
    res.status(err.status).json(body);
    return;
  }
  console.error('[error]', err);
  const body: ApiResponse<null> = {
    code: 500,
    data: null,
    message: err.message || 'Internal Server Error',
    timestamp: new Date().toISOString(),
  };
  res.status(500).json(body);
}