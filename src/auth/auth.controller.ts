import {
  Controller,
  Post,
  Body,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

import { ApiTags, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { CreateUtilisateurDto } from '../utilisateur/dto/create-utilisateur.dto';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  // 🔐 LOGIN
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
  // 🔐 REGISTER
  @Post('register')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateUtilisateurDto })
  @UseInterceptors(
    FileInterceptor('photoProfil', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, unique + extname(file.originalname));
        },
      }),
    }),
  )
  register(
    @Body() dto: CreateUtilisateurDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const photoPath = file ? file.filename : null;

    return this.authService.register({
      ...dto,
      photoProfil: photoPath,
    });
  }
}
