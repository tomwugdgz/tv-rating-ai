import { Router } from 'express';
import { loadData } from '../services/dataService';
import type { ApiResponse, DataBundle } from '../../types';

const router = Router();

router.get('/', (_req, res) => {
  const data = loadData();
  const body: ApiResponse<DataBundle> = {
    code: 0,
    data,
    message: 'ok',
    timestamp: new Date().toISOString(),
  };
  res.json(body);
});

export { router as dataRouter };