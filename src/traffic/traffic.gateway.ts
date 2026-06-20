// src/traffic/traffic.gateway.ts
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class TrafficGateway {
  @WebSocketServer()
  server: Server;

  // 🔥 envoyer vers frontend
  sendTrafficUpdate(data: any) {
    this.server.emit('traffic:update', data);
  }
}
