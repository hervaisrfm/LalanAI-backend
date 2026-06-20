import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ville } from './entities/ville.entity';
import { VillesService } from './villes.service';
import { VillesController } from './villes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Ville])],
  providers: [VillesService],
  controllers: [VillesController],
  exports: [VillesService],
})
export class VillesModule {}
