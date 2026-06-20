import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateVilleDto {
  @ApiProperty({ example: 'Paris' })
  @IsNotEmpty()
  @IsString()
  nom: string;

  @ApiProperty({ example: 'France' })
  @IsNotEmpty()
  @IsString()
  pays: string;

  @ApiProperty({ example: 48.8566 })
  @IsNotEmpty()
  @IsNumber()
  latitude: number;

  @ApiProperty({ example: 2.3522 })
  @IsNotEmpty()
  @IsNumber()
  longitude: number;
}
