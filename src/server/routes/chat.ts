import { Router } from 'express';
import { chat } from '../services/chatService';
import { ApiError } from '../middleware/error';
import type { ApiResponse, ChatRequest } from '../../types';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const body = req.body as Partial<ChatRequest>;
    if (!body.message || body.message.trim().length === 0) {
      throw new ApiError('message 必填', 400, 400);
    }
    const data = await chat({ sessionId: body.sessionId, message: body.message });
    const resp: ApiResponse<typeof data> = {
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

export { router as chatRouter };