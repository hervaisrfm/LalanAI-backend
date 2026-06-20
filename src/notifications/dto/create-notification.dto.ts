// src/notifications/dto/create-notification.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateNotificationDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsNumber()
  utilisateur_id: number;

  @ApiProperty({ example: 'Trafic fluide' })
  @IsNotEmpty()
  @IsString()
  titre: string;

  @ApiProperty({
    example: 'La circulation est maintenant fluide sur votre itinéraire',
  })
  @IsNotEmpty()
  @IsString()
  message: string;
}
