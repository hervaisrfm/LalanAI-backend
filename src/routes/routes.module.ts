// src/routes/routes.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Route } from './entities/route.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Route])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class RoutesModule {}
