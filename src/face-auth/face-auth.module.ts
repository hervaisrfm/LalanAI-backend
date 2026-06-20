import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FaceAuthService } from './face-auth.service';
import { FaceAuthController } from './face-auth.controller';
import { Utilisateur } from '../utilisateur/entities/utilisateur.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Utilisateur]), AuthModule],
  controllers: [FaceAuthController],
  providers: [FaceAuthService],
})
export class FaceAuthModule {}
