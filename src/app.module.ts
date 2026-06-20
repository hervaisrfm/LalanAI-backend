// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { UtilisateurModule } from './utilisateur/utilisateur.module';
import { VillesModule } from './villes/villes.module';
import { RoutesModule } from './routes/routes.module';
import { CamerasModule } from './cameras/cameras.module';
import { CongestionModule } from './congestion/congestion.module';
import { IncidentsModule } from './incidents/incidents.module';
import { ItineraireFavoriModule } from './itineraire-favori/itineraire-favori.module';
import { NotificationsModule } from './notifications/notifications.module';
import { RechercheTrajetModule } from './recherche-trajet/recherche-trajet.module';
import { PredictionTraficModule } from './prediction-trafic/prediction-trafic.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { TrafficModule } from './traffic/traffic.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    DatabaseModule,
    AuthModule,
    UtilisateurModule,
    VillesModule,
    RoutesModule,
    CamerasModule,
    CongestionModule,
    IncidentsModule,
    ItineraireFavoriModule,
    NotificationsModule,
    RechercheTrajetModule,
    PredictionTraficModule,
    TrafficModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
