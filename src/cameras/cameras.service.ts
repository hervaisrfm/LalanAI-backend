import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Camera } from './entities/camera.entity';
import { AiService } from './ai.service';
import { CreateCameraDto } from './dto/create-camera.dto';
import { CameraStatus } from 'src/common/enums/camera-status.enum';

@Injectable()
export class CamerasService {
  constructor(
    @InjectRepository(Camera)
    private cameraRepo: Repository<Camera>,
    private aiService: AiService,
  ) {}
  async createCamera(dto: CreateCameraDto) {
    const camera = this.cameraRepo.create({
      nom: dto.nom,
      adresse: dto.adresse ?? null,
      latitude: dto.latitude ?? null,
      longitude: dto.longitude ?? null,
      ville_id: dto.ville_id,
      statut: dto.statut ?? CameraStatus.ACTIVE,
    });

    return await this.cameraRepo.save(camera);
  }
  // =========================
  // ANALYSE IA
  // =========================
  async analyzeCamera(cameraId: number, image: Buffer) {
    const camera = await this.cameraRepo.findOne({
      where: { id: cameraId },
    });

    if (!camera) {
      throw new Error('Camera introuvable');
    }

    const aiResult = await this.aiService.analyzeImage(cameraId, image);

    return {
      cameraId,
      cameraName: camera.nom,
      location: {
        latitude: camera.latitude,
        longitude: camera.longitude,
      },
      ai: aiResult,
    };
  }

  // =========================
  // STATUS CAMERA (LIVE)
  // =========================
  async getCameraStatus(cameraId: number) {
    const camera = await this.cameraRepo.findOne({
      where: { id: cameraId },
    });

    if (!camera) {
      throw new Error('Camera introuvable');
    }

    return {
      cameraId,
      status: camera.statut,
      name: camera.nom,
    };
  }

  // =========================
  // START STREAM (option hackathon)
  // =========================
  async startCamera(cameraId: number) {
    const camera = await this.cameraRepo.findOne({
      where: { id: cameraId },
    });

    if (!camera) {
      throw new NotFoundException({
        message: 'Camera introuvable',
        cameraId,
      });
    }

    const aiResult = await this.aiService.startVideo(cameraId);

    return {
      cameraId,
      cameraName: camera.nom,
      message: `Camera ${cameraId} started`,
      status: 'ACTIVE',
      ai: aiResult,
    };
  }
  async stopCamera(cameraId: number) {
    const camera = await this.cameraRepo.findOne({
      where: { id: cameraId },
    });

    if (!camera) {
      throw new NotFoundException({
        message: 'Camera introuvable',
        cameraId,
      });
    }

    const aiResult = await this.aiService.stopVideo(cameraId);

    return {
      cameraId,
      cameraName: camera.nom,
      message: `Camera ${cameraId} stopped`,
      status: 'STOPPED',
      ai: aiResult,
    };
  }
}
