import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { FaceAuthService } from './face-auth.service';
import { FaceAuthController } from './face-auth.controller';
import { Utilisateur } from '../utilisateur/entities/utilisateur.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Utilisateur]),

    JwtModule.register({
      secret: process.env.JWT_SECRET || 'SECRET_KEY',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [FaceAuthController],
  providers: [FaceAuthService],
})
export class FaceAuthModule {}
