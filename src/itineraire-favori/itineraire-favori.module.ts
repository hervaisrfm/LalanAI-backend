// src/itineraire-favori/itineraire-favori.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItineraireFavori } from './entities/itineraire-favori.entity';
import { ItineraireFavoriService } from './itineraire-favori.service';
import { ItineraireFavoriController } from './itineraire-favori.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ItineraireFavori])],
  providers: [ItineraireFavoriService],
  controllers: [ItineraireFavoriController],
  exports: [ItineraireFavoriService],
})
export class ItineraireFavoriModule {}
