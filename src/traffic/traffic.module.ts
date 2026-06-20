// src/traffic/traffic.module.ts
import { Module } from '@nestjs/common';
import { TrafficSubscriberService } from './traffic-subscriber.service';
import { TrafficGateway } from './traffic.gateway';

@Module({
  providers: [TrafficGateway, TrafficSubscriberService],
  exports: [TrafficGateway],
})
export class TrafficModule {}
