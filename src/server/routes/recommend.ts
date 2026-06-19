import { Router } from 'express';
import { recommend } from '../services/recommendService';
import { ApiError } from '../middleware/error';
import type { ApiResponse, AIRecommendation, RecommendRequest } from '../../types';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const body = req.body as Partial<RecommendRequest>;
    // Support both `tags` (primary) and `audience` (legacy alias)
    const tags = body.tags ?? body.audience;
    if (!tags || !Array.isArray(tags) || tags.length === 0) {
      throw new ApiError('tags 必填且非空', 400, 400);
    }
    const timeSlot = body.timeSlot ?? 'prime';
    const data = await recommend({
      channelId: body.channelId,
      tags,
      timeSlot,
      goals: body.goals ?? [],
    });
    const resp: ApiResponse<AIRecommendation[]> = {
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

export { router as recommendRouter };