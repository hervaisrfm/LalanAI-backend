// src/recherche-trajet/recherche-trajet.service.ts
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RechercheTrajet } from './entities/recherche-trajet.entity';
import { CreateRechercheTrajetDto } from './dto/create-recherche-trajet.dto';

@Injectable()
export class RechercheTrajetService {
  constructor(
    @InjectRepository(RechercheTrajet)
    private readonly rechercheTrajetRepo: Repository<RechercheTrajet>,
  ) {}

  async create(
    userId: number,
    dto: CreateRechercheTrajetDto,
  ): Promise<RechercheTrajet> {
    const recherche = this.rechercheTrajetRepo.create({
      ...dto,
      utilisateur_id: userId,
    });
    return this.rechercheTrajetRepo.save(recherche);
  }

  async findAll(userId: number): Promise<RechercheTrajet[]> {
    return this.rechercheTrajetRepo.find({
      where: { utilisateur_id: userId },
      order: { date_recherche: 'DESC' },
    });
  }

  async findOne(id: number, userId: number): Promise<RechercheTrajet> {
    const recherche = await this.rechercheTrajetRepo.findOne({
      where: { id },
    });

    if (!recherche) {
      throw new NotFoundException(`Recherche avec l'ID ${id} non trouvée`);
    }

    if (recherche.utilisateur_id !== userId) {
      throw new ForbiddenException("Vous n'avez pas accès à cette recherche");
    }

    return recherche;
  }

  async remove(id: number, userId: number): Promise<void> {
    const recherche = await this.findOne(id, userId);
    await this.rechercheTrajetRepo.remove(recherche);
  }

  async clearAll(userId: number): Promise<void> {
    await this.rechercheTrajetRepo.delete({ utilisateur_id: userId });
  }

  async getLatestSearches(
    userId: number,
    limit: number = 5,
  ): Promise<RechercheTrajet[]> {
    return this.rechercheTrajetRepo.find({
      where: { utilisateur_id: userId },
      order: { date_recherche: 'DESC' },
      take: limit,
    });
  }
}
