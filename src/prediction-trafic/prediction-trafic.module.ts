// src/prediction-trafic/prediction-trafic.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PredictionTrafic } from './entities/prediction-trafic.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PredictionTrafic])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class PredictionTraficModule {}
