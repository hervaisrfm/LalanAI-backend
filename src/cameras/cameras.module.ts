// src/cameras/cameras.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Camera } from './entities/camera.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Camera])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class CamerasModule {}
