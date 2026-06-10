import { ApiProperty } from '@nestjs/swagger';

export class ChatDto {
  @ApiProperty({
    example: 'Bonjour, explique-moi NestJS',
  })
  message: string;
}
