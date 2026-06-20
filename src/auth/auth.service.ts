// src/auth/auth.service.ts
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Utilisateur } from '../utilisateur/entities/utilisateur.entity';
import { Ville } from '../villes/entities/ville.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Utilisateur)
    private userRepo: Repository<Utilisateur>,
    @InjectRepository(Ville)
    private villeRepo: Repository<Ville>,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    // Check if email exists
    const existing = await this.userRepo.findOne({
      where: { email: dto.email },
    });

    if (existing) {
      throw new ConflictException('Email déjà utilisé');
    }

    // Verify ville if provided
    let ville: Ville | null = null;
    if (dto.ville_id) {
      ville = await this.villeRepo.findOne({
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
      ville_id: dto.ville_id || null,
      ville: ville,
    };

    const user = this.userRepo.create(userData);
    await this.userRepo.save(user);

    // Generate token for auto-login after registration
    const token = this.generateToken(user);

    return {
      message: 'Utilisateur créé avec succès',
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        ville_id: user.ville_id,
        ville: user.ville,
        date_creation: user.date_creation,
      },
      access_token: token,
    };
  }

  async login(dto: LoginDto) {
    // ✅ Utiliser QueryBuilder pour inclure mot_de_passe
    const user = await this.userRepo
      .createQueryBuilder('utilisateur')
      .addSelect('utilisateur.mot_de_passe')
      .leftJoinAndSelect('utilisateur.ville', 'ville')
      .where('utilisateur.email = :email', { email: dto.email })
      .getOne();

    if (!user) {
      throw new UnauthorizedException('Email invalide');
    }

    // ✅ Vérifier que le mot de passe existe
    if (!user.mot_de_passe) {
      throw new UnauthorizedException('Mot de passe non défini');
    }

    const isMatch = await bcrypt.compare(dto.password, user.mot_de_passe);

    if (!isMatch) {
      throw new UnauthorizedException('Mot de passe incorrect');
    }

    const token = this.generateToken(user);

    return {
      access_token: token,
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
        ville_id: user.ville_id,
        ville: user.ville,
        date_creation: user.date_creation,
      },
    };
  }

  async getCurrentUser(userId: number) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      relations: ['ville'],
    });

    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    return {
      id: user.id,
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      role: user.role,
      ville_id: user.ville_id,
      ville: user.ville,
      date_creation: user.date_creation,
    };
  }

  private generateToken(user: Utilisateur): string {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    return this.jwtService.sign(payload);
  }
}
