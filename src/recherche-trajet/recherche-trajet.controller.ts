/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
// src/recherche-trajet/recherche-trajet.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { RechercheTrajetService } from './recherche-trajet.service';
import { CreateRechercheTrajetDto } from './dto/create-recherche-trajet.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Recherches Trajet')
@Controller('recherche-trajet')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class RechercheTrajetController {
  constructor(private readonly service: RechercheTrajetService) {}

  @Post()
  @ApiOperation({ summary: 'Enregistrer une recherche de trajet' })
  @ApiResponse({
    status: 201,
    description: 'Recherche enregistrée avec succès',
  })
  create(@Request() req: any, @Body() dto: CreateRechercheTrajetDto) {
    return this.service.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: "Obtenir toutes les recherches de l'utilisateur" })
  @ApiResponse({
    status: 200,
    description: 'Recherches récupérées avec succès',
  })
  findAll(@Request() req: any) {
    return this.service.findAll(req.user.id);
  }

  @Get('latest')
  @ApiOperation({ summary: 'Obtenir les dernières recherches' })
  @ApiResponse({
    status: 200,
    description: 'Dernières recherches récupérées avec succès',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Nombre de résultats (défaut: 5)',
  })
  getLatest(@Request() req: any, @Query('limit') limit?: string) {
    const limitNumber = limit ? parseInt(limit, 10) : 5;
    return this.service.getLatestSearches(req.user.id, limitNumber);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir une recherche par ID' })
  @ApiResponse({ status: 200, description: 'Recherche récupérée avec succès' })
  @ApiResponse({ status: 404, description: 'Recherche non trouvée' })
  findOne(@Param('id') id: string, @Request() req: any) {
    return this.service.findOne(+id, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une recherche' })
  @ApiResponse({ status: 200, description: 'Recherche supprimée avec succès' })
  @ApiResponse({ status: 404, description: 'Recherche non trouvée' })
  remove(@Param('id') id: string, @Request() req: any) {
    return this.service.remove(+id, req.user.id);
  }

  @Delete('clear/all')
  @ApiOperation({ summary: "Supprimer toutes les recherches de l'utilisateur" })
  @ApiResponse({
    status: 200,
    description: 'Toutes les recherches supprimées avec succès',
  })
  clearAll(@Request() req: any) {
    return this.service.clearAll(req.user.id);
  }
}
