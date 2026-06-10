import {
  Injectable,
  UnauthorizedException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not, IsNull } from 'typeorm';

import { Utilisateur } from '../utilisateur/entities/utilisateur.entity';
import { FaceMatchUtil } from './utils/face-match.util';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class FaceAuthService {
  constructor(
    @InjectRepository(Utilisateur)
    private readonly utilisateurRepository: Repository<Utilisateur>,

    private readonly jwtService: JwtService,
  ) {}

  // ======================
  // REGISTER FACE
  // ======================
  async registerFace(id: string, image: Express.Multer.File) {
    const user = await this.utilisateurRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    const result = await FaceMatchUtil.registerFace(id, image.path);

    if (!result.success) {
      throw new BadRequestException(result.message);
    }

    if (!result.encoding) {
      throw new BadRequestException('Encoding visage invalide');
    }

    user.photoFace = image.path;
    user.faceEncoding = result.encoding;

    await this.utilisateurRepository.save(user);

    return {
      message: 'Visage enregistré avec succès',
    };
  }

  // ======================
  // LOGIN FACE (FIXED)
  // ======================
  async loginFace(file: Express.Multer.File) {
    const users = await this.utilisateurRepository.find({
      where: { faceEncoding: Not(IsNull()) },
    });

    const result = await FaceMatchUtil.verifyFace(file.path, users);

    console.log('FACE RESULT:', result);

    if (!result.matched) {
      throw new UnauthorizedException('Visage non reconnu');
    }

    if (!result.userId) {
      throw new BadRequestException('userId manquant depuis Face API');
    }

    // 🔥 FIX IMPORTANT : éviter findOne (source bug possible)
    const user = users.find((u) => u.id === result.userId);

    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    // 🔐 JWT
    const access_token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });

    const payload = {
      sub: user.id,
      email: user.email,
    };
    // 🔥 CLEAN USER (NE JAMAIS EXPOSER SENSIBLE DATA)
    const { password, faceEncoding, photoFace, ...safeUser } = user;

    return {
      access_token: this.jwtService.sign(payload),
      user: safeUser,
    };
  }
}
