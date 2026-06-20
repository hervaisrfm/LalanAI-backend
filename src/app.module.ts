import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { UtilisateurModule } from './utilisateur/utilisateur.module';
import { FaceAuthModule } from './face-auth/face-auth.module';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chats/chats.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    DatabaseModule,
    UtilisateurModule,
    FaceAuthModule,
    ChatModule,
  ],
})
export class AppModule {}
