import 'dotenv/config';
import { WebSocketServer } from 'ws';
import { handleWsConnection } from './utils/wsHandler.js';

const port = Number(process.env.PORT ?? 3001);
const server = new WebSocketServer({ port });

server.on('connection', handleWsConnection);
server.on('listening', () => {
  console.info(`Zing signaling server listening on port ${port}`);
});

