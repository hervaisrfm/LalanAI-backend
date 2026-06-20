// src/traffic/traffic-subscriber.service.ts
import { Injectable, OnModuleInit } from '@nestjs/common';
import { createClient } from 'redis';
import { TrafficGateway } from './traffic.gateway';

@Injectable()
export class TrafficSubscriberService implements OnModuleInit {
  private subscriber;

  constructor(private readonly gateway: TrafficGateway) {}

  async onModuleInit() {
    console.log('🚀 Connecting Redis subscriber...');

    this.subscriber = createClient({
      url: 'redis://localhost:6379',
    });

    await this.subscriber.connect();

    await this.subscriber.subscribe('traffic', (message) => {
      const data = JSON.parse(message);

      console.log('📡 DATA RECEIVED FROM FASTAPI:', data);

      // 🔥 envoyer aux clients WebSocket
      this.gateway.sendTrafficUpdate(data);
    });

    console.log('✅ Redis subscribed to "traffic" channel');
  }
}
