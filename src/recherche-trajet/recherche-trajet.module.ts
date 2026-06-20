// src/recherche-trajet/recherche-trajet.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RechercheTrajet } from './entities/recherche-trajet.entity';
import { RechercheTrajetService } from './recherche-trajet.service';
import { RechercheTrajetController } from './recherche-trajet.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RechercheTrajet])],
  providers: [RechercheTrajetService],
  controllers: [RechercheTrajetController],
  exports: [RechercheTrajetService],
})
export class RechercheTrajetModule {}
