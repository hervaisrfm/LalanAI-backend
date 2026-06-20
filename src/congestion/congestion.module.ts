// src/congestion/congestion.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Congestion } from './entities/congestion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Congestion])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class CongestionModule {}
