import 'dotenv/config';
import { createApp } from './src/server/app';
import { config } from './src/server/config';

const app = createApp();
app.listen(config.port, config.host, () => {
  console.log(`[TV-Rating AI] Listening on http://${config.host}:${config.port} (frontend + API on same port)`);
  console.log(`[TV-Rating AI] MiniMax API key: ${config.minimaxKey ? 'configured' : 'MISSING (will use mock fallback)'}`);
});
