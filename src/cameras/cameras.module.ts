import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Camera } from './entities/camera.entity';
import { CamerasService } from './cameras.service';
import { CamerasController } from './cameras.controller';
import { AiService } from './ai.service';

@Module({
  imports: [TypeOrmModule.forFeature([Camera])],
  controllers: [CamerasController],
  providers: [CamerasService, AiService],
  exports: [CamerasService],
})
export class CamerasModule {}
