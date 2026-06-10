import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

import { ApiTags, ApiConsumes, ApiBody } from '@nestjs/swagger';

import { FaceAuthService } from './face-auth.service';
import { RegisterFaceDto } from './dto/register-face.dto';
import { LoginFaceDto } from './dto/login-face.dto';

@ApiTags('Face Auth')
@Controller('face-auth')
export class FaceAuthController {
  constructor(private readonly service: FaceAuthService) {}

  // 📌 ENREGISTREMENT DU VISAGE
  @Post(':id/register-face')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: RegisterFaceDto,
  })
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/faces',
        filename: (req, file, cb) => {
          const uniqueName =
            Date.now() + '-' + file.originalname.replace(/\s/g, '');

          cb(null, uniqueName);
        },
      }),
    }),
  )
  registerFace(
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFile() image: Express.Multer.File,
  ) {
    return this.service.registerFace(id, image);
  }

  // 📌 LOGIN PAR RECONNAISSANCE FACIALE
  @Post('login')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: LoginFaceDto,
  })
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/temp',
        filename: (req, file, cb) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);

          cb(null, unique + extname(file.originalname));
        },
      }),
    }),
  )
  login(@UploadedFile() file: Express.Multer.File) {
    return this.service.loginFace(file);
  }
}
