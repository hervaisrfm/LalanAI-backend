import { ApiProperty } from '@nestjs/swagger';

export class CreateUtilisateurDto {
  @ApiProperty({ example: 'Jean Dupont' })
  nom: string;

  @ApiProperty({ example: 'jean@gmail.com' })
  email: string;

  @ApiProperty({ example: 'password123' })
  password: string;

  @ApiProperty({ example: '0321234567', required: false })
  telephone?: string;

  @ApiProperty({ example: 'Antananarivo', required: false })
  adresse?: string;

  @ApiProperty({
    type: 'string',
    format: 'binary',
    required: false,
  })
  photoProfil?: any;
}
