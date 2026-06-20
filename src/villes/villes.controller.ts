// src/villes/villes.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { VillesService } from './villes.service';
import { CreateVilleDto } from './dto/create-ville.dto';
import { UpdateVilleDto } from './dto/update-ville.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Villes')
@Controller('villes')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class VillesController {
  constructor(private readonly villesService: VillesService) {}

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Créer une nouvelle ville' })
  @ApiResponse({ status: 201, description: 'Ville créée avec succès' })
  create(@Body() createVilleDto: CreateVilleDto) {
    return this.villesService.create(createVilleDto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Obtenir toutes les villes' })
  @ApiResponse({ status: 200, description: 'Villes récupérées avec succès' })
  findAll() {
    return this.villesService.findAll();
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Obtenir une ville par ID' })
  @ApiResponse({ status: 200, description: 'Ville récupérée avec succès' })
  @ApiResponse({ status: 404, description: 'Ville non trouvée' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    // Utiliser ParseIntPipe
    return this.villesService.findOne(id);
  }

  @Put(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Mettre à jour une ville' })
  @ApiResponse({ status: 200, description: 'Ville mise à jour avec succès' })
  @ApiResponse({ status: 404, description: 'Ville non trouvée' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateVilleDto: UpdateVilleDto,
  ) {
    return this.villesService.update(id, updateVilleDto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Supprimer une ville' })
  @ApiResponse({ status: 200, description: 'Ville supprimée avec succès' })
  @ApiResponse({ status: 404, description: 'Ville non trouvée' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.villesService.remove(id);
  }
}
