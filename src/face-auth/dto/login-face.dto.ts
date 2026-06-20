import { ApiProperty } from '@nestjs/swagger';

export class LoginFaceDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Image du visage pour login',
  })
  image: any;
}
