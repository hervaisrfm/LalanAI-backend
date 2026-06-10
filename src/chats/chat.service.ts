import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class ChatService {
  private ai: GoogleGenAI;

  constructor(private configService: ConfigService) {
    this.ai = new GoogleGenAI({
      apiKey: this.configService.get<string>('GEMINI_API_KEY')!,
    });
  }

  async generateResponse(message: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: message,
    });

    const cleanText = response.text
      ?.replace(/\r/g, '')
      .replace(/\t/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    return cleanText;
  }
}
