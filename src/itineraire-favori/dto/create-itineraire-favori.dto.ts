// src/itineraire-favori/dto/create-itineraire-favori.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateItineraireFavoriDto {
  @ApiProperty({ example: 'Maison' })
  @IsNotEmpty()
  @IsString()
  point_depart: string;

  @ApiProperty({ example: 'Bureau' })
  @IsNotEmpty()
  @IsString()
  point_arrivee: string;

  @ApiProperty({ example: 48.8566, required: false })
  @IsOptional()
  @IsNumber()
  latitude_depart?: number;

  @ApiProperty({ example: 2.3522, required: false })
  @IsOptional()
  @IsNumber()
  longitude_depart?: number;

  @ApiProperty({ example: 48.8606, required: false })
  @IsOptional()
  @IsNumber()
  latitude_arrivee?: number;

  @ApiProperty({ example: 2.3376, required: false })
  @IsOptional()
  @IsNumber()
  longitude_arrivee?: number;
}
