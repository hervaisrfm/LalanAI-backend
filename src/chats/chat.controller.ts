import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiBody } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { ChatDto } from './dto/create-chat.dto';

@ApiTags('Chat AI')
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiBody({ type: ChatDto })
  async chat(@Body() dto: ChatDto) {
    const result = await this.chatService.generateResponse(dto.message);

    return {
      response: result,
    };
  }
}
