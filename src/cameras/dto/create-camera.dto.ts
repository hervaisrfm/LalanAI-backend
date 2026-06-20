import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsEnum,
  IsNotEmpty,
} from 'class-validator';
import { CameraStatus } from 'src/common/enums/camera-status.enum';

export class CreateCameraDto {
  @ApiProperty({ example: 'Camera Analakely' })
  @IsString()
  @IsNotEmpty()
  nom: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  adresse?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  ville_id: number;

  @ApiProperty({ enum: CameraStatus, required: false })
  @IsOptional()
  @IsEnum(CameraStatus)
  statut?: CameraStatus;
}
