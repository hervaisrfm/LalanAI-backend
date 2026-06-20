// src/itineraire-favori/itineraire-favori.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ItineraireFavoriService } from './itineraire-favori.service';
import { CreateItineraireFavoriDto } from './dto/create-itineraire-favori.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

// Définir un type pour l'utilisateur dans la requête
interface RequestWithUser extends Request {
  user: {
    id: number;
    email: string;
    nom: string;
    prenom: string;
    role: string;
  };
}

@ApiTags('Itinéraires Favoris')
@Controller('itineraire-favori')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ItineraireFavoriController {
  constructor(private readonly service: ItineraireFavoriService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un itinéraire favori' })
  @ApiResponse({
    status: 201,
    description: 'Itinéraire favori créé avec succès',
  })
  create(
    @Request() req: RequestWithUser,
    @Body() dto: CreateItineraireFavoriDto,
  ) {
    return this.service.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({
    summary: "Obtenir tous les itinéraires favoris de l'utilisateur",
  })
  @ApiResponse({
    status: 200,
    description: 'Itinéraires favoris récupérés avec succès',
  })
  findAll(@Request() req: RequestWithUser) {
    return this.service.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir un itinéraire favori par ID' })
  @ApiResponse({
    status: 200,
    description: 'Itinéraire favori récupéré avec succès',
  })
  @ApiResponse({ status: 404, description: 'Itinéraire favori non trouvé' })
  findOne(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.service.findOne(+id, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un itinéraire favori' })
  @ApiResponse({
    status: 200,
    description: 'Itinéraire favori supprimé avec succès',
  })
  @ApiResponse({ status: 404, description: 'Itinéraire favori non trouvé' })
  remove(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.service.remove(+id, req.user.id);
  }
}
