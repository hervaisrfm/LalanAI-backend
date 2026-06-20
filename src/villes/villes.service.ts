// src/villes/villes.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ville } from './entities/ville.entity';
import { CreateVilleDto } from './dto/create-ville.dto';
import { UpdateVilleDto } from './dto/update-ville.dto';

@Injectable()
export class VillesService {
  constructor(
    @InjectRepository(Ville)
    private villeRepo: Repository<Ville>,
  ) {}

  async create(createVilleDto: CreateVilleDto): Promise<Ville> {
    const ville = this.villeRepo.create(createVilleDto);
    return this.villeRepo.save(ville);
  }

  async findAll(): Promise<Ville[]> {
    return this.villeRepo.find({
      relations: ['utilisateurs'],
    });
  }

  async findOne(id: number): Promise<Ville> {
    // Changé string en number
    const ville = await this.villeRepo.findOne({
      where: { id }, // id est maintenant number
      relations: ['utilisateurs'],
    });
    if (!ville) {
      throw new NotFoundException(`Ville avec l'ID ${id} non trouvée`);
    }
    return ville;
  }

  async update(id: number, updateVilleDto: UpdateVilleDto): Promise<Ville> {
    // Changé string en number
    const ville = await this.findOne(id);
    Object.assign(ville, updateVilleDto);
    return this.villeRepo.save(ville);
  }

  async remove(id: number): Promise<void> {
    // Changé string en number
    const result = await this.villeRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Ville avec l'ID ${id} non trouvée`);
    }
  }
}
