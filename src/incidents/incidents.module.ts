// src/incidents/incidents.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Incident } from './entities/incident.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Incident])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class IncidentsModule {}
