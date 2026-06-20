// src/recherche-trajet/dto/create-recherche-trajet.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRechercheTrajetDto {
  @ApiProperty({ example: 'Paris' })
  @IsNotEmpty()
  @IsString()
  depart: string;

  @ApiProperty({ example: 'Lyon' })
  @IsNotEmpty()
  @IsString()
  arrivee: string;
}
