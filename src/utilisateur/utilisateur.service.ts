import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Utilisateur } from './entities/utilisateur.entity';
import { CreateUtilisateurDto } from './dto/create-utilisateur.dto';
import { UpdateUtilisateurDto } from './dto/update-utilisateur.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UtilisateurService {
  constructor(
    @InjectRepository(Utilisateur)
    private readonly userRepo: Repository<Utilisateur>,
  ) {}

  async create(dto: CreateUtilisateurDto, photo?: string) {
    try {
      const hashedPassword = await bcrypt.hash(dto.password, 10);

      const user = this.userRepo.create({
        ...dto,
        password: hashedPassword, // 🔥 HASH ICI
        photoProfil: photo,
      });

      return await this.userRepo.save(user);
    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  findAll() {
    return this.userRepo.find();
  }

  async findOne(id: string) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Utilisateur introuvable');
    return user;
  }

  async update(id: string, dto: UpdateUtilisateurDto, photo?: string) {
    const user = await this.findOne(id);

    try {
      if (dto.password) {
        dto.password = await bcrypt.hash(dto.password, 10);
      }

      Object.assign(user, {
        ...dto,
        ...(photo && { photoProfil: photo }),
      });

      return await this.userRepo.save(user);
    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async remove(id: string) {
    const user = await this.findOne(id);
    return this.userRepo.remove(user);
  }
  private handleDBErrors(error: any): never {
    // PostgreSQL duplicate error
    if (error.code === '23505') {
      const detail = error.detail || '';

      if (detail.includes('email')) {
        throw new ConflictException('Email déjà utilisé');
      }

      if (detail.includes('telephone')) {
        throw new ConflictException('Numéro de téléphone déjà utilisé');
      }

      throw new ConflictException('Valeur déjà existante');
    }

    throw new InternalServerErrorException('Erreur serveur');
  }
}
