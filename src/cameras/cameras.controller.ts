import {
  Controller,
  Post,
  Param,
  UploadedFile,
  UseInterceptors,
  Get,
  UseGuards,
  ParseIntPipe,
  BadRequestException,
  Body,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CamerasService } from './cameras.service';
import { ApiTags, ApiConsumes, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CreateCameraDto } from './dto/create-camera.dto';

@ApiTags('Cameras')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cameras')
export class CamerasController {
  constructor(private readonly camerasService: CamerasService) {}

  // =========================
  // CREATE CAMERA
  // =========================
  @Post()
  async createCamera(@Body() dto: CreateCameraDto) {
    return this.camerasService.createCamera(dto);
  }

  // =========================
  // ANALYSE IMAGE CAMERA
  // =========================
  @Post(':id/analyze')
  @UseInterceptors(FileInterceptor('image'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        image: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  async analyze(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('Image manquante');
    }

    return this.camerasService.analyzeCamera(id, file.buffer);
  }

  // =========================
  // STATUS CAMERA
  // =========================
  @Get(':id/status')
  async getCameraStatus(@Param('id', ParseIntPipe) id: number) {
    return this.camerasService.getCameraStatus(id);
  }

  // =========================
  // START CAMERA
  // =========================
  @Post(':id/start')
  async startCamera(@Param('id', ParseIntPipe) id: number) {
    return this.camerasService.startCamera(id);
  }

  // =========================
  // STOP CAMERA
  // =========================
  @Post(':id/stop')
  async stopCamera(@Param('id', ParseIntPipe) id: number) {
    return this.camerasService.stopCamera(id);
  }
}
