// src/itineraire-favori/itineraire-favori.service.ts
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ItineraireFavori } from './entities/itineraire-favori.entity';
import { CreateItineraireFavoriDto } from './dto/create-itineraire-favori.dto';

@Injectable()
export class ItineraireFavoriService {
  constructor(
    @InjectRepository(ItineraireFavori)
    private readonly itineraireFavoriRepo: Repository<ItineraireFavori>,
  ) {}

  async create(
    userId: number,
    dto: CreateItineraireFavoriDto,
  ): Promise<ItineraireFavori> {
    const itineraire = this.itineraireFavoriRepo.create({
      ...dto,
      utilisateur_id: userId,
    });
    return this.itineraireFavoriRepo.save(itineraire);
  }

  async findAll(userId: number): Promise<ItineraireFavori[]> {
    return this.itineraireFavoriRepo.find({
      where: { utilisateur_id: userId },
      order: { date_creation: 'DESC' },
    });
  }

  async findOne(id: number, userId: number): Promise<ItineraireFavori> {
    const itineraire = await this.itineraireFavoriRepo.findOne({
      where: { id },
    });

    if (!itineraire) {
      throw new NotFoundException(
        `Itinéraire favori avec l'ID ${id} non trouvé`,
      );
    }

    if (itineraire.utilisateur_id !== userId) {
      throw new ForbiddenException(
        "Vous n'avez pas accès à cet itinéraire favori",
      );
    }

    return itineraire;
  }

  async remove(id: number, userId: number): Promise<void> {
    const itineraire = await this.findOne(id, userId);
    await this.itineraireFavoriRepo.remove(itineraire);
  }
}
