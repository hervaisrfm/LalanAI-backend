import { ApiProperty } from '@nestjs/swagger';

export class RegisterFaceDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Image du visage',
  })
  image: any;
}
