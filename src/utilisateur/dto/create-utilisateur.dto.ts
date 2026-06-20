// src/utilisateur/dto/create-utilisateur.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsOptional,
  IsEnum,
  IsNumber,
} from 'class-validator';
import { Role } from '../../common/enums/role.enum';

export class CreateUtilisateurDto {
  @ApiProperty({ example: 'Jean' })
  @IsNotEmpty()
  @IsString()
  nom: string;

  @ApiProperty({ example: 'Dupont' })
  @IsNotEmpty()
  @IsString()
  prenom: string;

  @ApiProperty({ example: 'jean@gmail.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ enum: Role, default: Role.USER, required: false })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  ville_id?: number;
}
