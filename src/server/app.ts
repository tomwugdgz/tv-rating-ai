import express from 'express';
import type { Express } from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { dataRouter } from './routes/data';
import { predictRouter } from './routes/predict';
import { recommendRouter } from './routes/recommend';
import { chatRouter } from './routes/chat';
import { errorHandler } from './middleware/error';

export function createApp(): Express {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  // API 路由
  app.use('/api/data', dataRouter);
  app.use('/api/predict', predictRouter);
  app.use('/api/recommend', recommendRouter);
  app.use('/api/chat', chatRouter);

  // 健康检查
  app.get('/health', (_req, res) => {
    res.json({ code: 0, data: { ok: true }, message: 'ok', timestamp: new Date().toISOString() });
  });

  // 静态资源托管（生产构建后 dist/client 存在即生效）
  // prod 模式 __dirname = dist，client 就在 dist/client
  // dev 模式 __dirname = src/server，client 在 ../../dist/client
  const candidatePaths = [
    path.join(__dirname, 'client'),
    path.join(__dirname, '../dist/client'),
    path.join(__dirname, '../../dist/client'),
  ];
  const clientDist = candidatePaths.find((p) => fs.existsSync(p));
  if (clientDist) {
    app.use(express.static(clientDist));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(clientDist, 'index.html'));
    });
    console.log(`[server] serving static from ${clientDist}`);
  }

  // 错误处理
  app.use(errorHandler);

  return app;
}