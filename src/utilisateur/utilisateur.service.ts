// src/utilisateur/utilisateur.service.ts
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Utilisateur } from './entities/utilisateur.entity';
import { Ville } from '../villes/entities/ville.entity';
import { CreateUtilisateurDto } from './dto/create-utilisateur.dto';
import { UpdateUtilisateurDto } from './dto/update-utilisateur.dto';
import { Role } from '../common/enums/role.enum';
import * as bcrypt from 'bcrypt';

interface CurrentUser {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  role: Role;
}

@Injectable()
export class UtilisateurService {
  constructor(
    @InjectRepository(Utilisateur)
    private readonly userRepo: Repository<Utilisateur>,
    @InjectRepository(Ville)
    private readonly villeRepo: Repository<Ville>,
  ) {}

  async create(dto: CreateUtilisateurDto) {
    try {
      const existingEmail = await this.userRepo.findOne({
        where: { email: dto.email },
      });
      if (existingEmail) {
        throw new ConflictException('Email déjà utilisé');
      }

      if (dto.ville_id) {
        const ville = await this.villeRepo.findOne({
          where: { id: dto.ville_id },
        });
        if (!ville) {
          throw new NotFoundException('Ville non trouvée');
        }
      }

      const hashedPassword = await bcrypt.hash(dto.password, 10);

      const userData: Partial<Utilisateur> = {
        nom: dto.nom,
        prenom: dto.prenom,
        email: dto.email,
        mot_de_passe: hashedPassword,
        role: dto.role || Role.USER,
        ville_id: dto.ville_id ?? null,
      };

      const user = this.userRepo.create(userData);
      const savedUser = await this.userRepo.save(user);

      const { mot_de_passe, ...result } = savedUser;
      return result;
    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async findAll() {
    const users = await this.userRepo.find({
      relations: ['ville'],
      order: { date_creation: 'DESC' },
    });
    return users.map(({ mot_de_passe, ...user }) => user);
  }

  async findOne(id: number) {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: ['ville'],
    });
    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }
    const { mot_de_passe, ...result } = user;
    return result;
  }

  async findOneWithPassword(id: number) {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: ['ville'],
    });
    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }
    return user;
  }

  async findByEmail(email: string) {
    return this.userRepo.findOne({
      where: { email },
      relations: ['ville'],
    });
  }

  async update(
    id: number,
    dto: UpdateUtilisateurDto,
    currentUser?: CurrentUser,
  ) {
    const user = await this.findOneWithPassword(id);

    if (
      currentUser &&
      currentUser.role !== Role.ADMIN &&
      currentUser.id !== id
    ) {
      throw new ForbiddenException(
        "Vous n'avez pas la permission de modifier cet utilisateur",
      );
    }

    try {
      if (dto.email && dto.email !== user.email) {
        const existingEmail = await this.userRepo.findOne({
          where: { email: dto.email },
        });
        if (existingEmail) {
          throw new ConflictException('Email déjà utilisé');
        }
      }

      if (dto.ville_id) {
        const ville = await this.villeRepo.findOne({
          where: { id: dto.ville_id },
        });
        if (!ville) {
          throw new NotFoundException('Ville non trouvée');
        }
      }

      let hashedPassword: string | undefined;
      if (dto.password) {
        hashedPassword = await bcrypt.hash(dto.password, 10);
      }

      if (dto.role && currentUser && currentUser.role !== Role.ADMIN) {
        delete dto.role;
      }

      const updateData: Partial<Utilisateur> = {
        nom: dto.nom || user.nom,
        prenom: dto.prenom || user.prenom,
        email: dto.email || user.email,
        role: dto.role || user.role,
        ville_id: dto.ville_id !== undefined ? dto.ville_id : user.ville_id,
      };

      if (hashedPassword) {
        updateData.mot_de_passe = hashedPassword;
      }

      Object.assign(user, updateData);

      const updatedUser = await this.userRepo.save(user);
      const { mot_de_passe, ...result } = updatedUser;
      return result;
    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async remove(id: number, currentUser?: CurrentUser) {
    const user = await this.findOneWithPassword(id);

    if (
      currentUser &&
      currentUser.role !== Role.ADMIN &&
      currentUser.id !== id
    ) {
      throw new ForbiddenException(
        "Vous n'avez pas la permission de supprimer cet utilisateur",
      );
    }

    return this.userRepo.remove(user);
  }

  private handleDBErrors(error: any): never {
    const errorCode = error?.code as string;

    if (errorCode === '23505') {
      throw new ConflictException('Email déjà utilisé');
    }
    if (errorCode === '23503') {
      throw new NotFoundException("La ville référencée n'existe pas");
    }
    throw new InternalServerErrorException('Erreur serveur');
  }
}
