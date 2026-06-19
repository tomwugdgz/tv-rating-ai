import { Router } from 'express';
import { predict } from '../services/predictService';
import { ApiError } from '../middleware/error';
import type { ApiResponse, PredictRequest, PredictResponse } from '../../types';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const body = req.body as Partial<PredictRequest>;
    if (!body.channelId || ![6, 12, 24].includes(body.horizonHours as number)) {
      throw new ApiError('channelId 与 horizonHours (6|12|24) 必填', 400, 400);
    }
    const data = await predict({
      channelId: body.channelId,
      horizonHours: body.horizonHours as 6 | 12 | 24,
    });
    const resp: ApiResponse<PredictResponse> = {
      code: 0,
      data,
      message: 'ok',
      timestamp: new Date().toISOString(),
    };
    res.json(resp);
  } catch (e) {
    next(e);
  }
});

export { router as predictRouter };