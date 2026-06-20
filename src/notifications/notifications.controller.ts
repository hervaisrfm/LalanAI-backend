/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
// src/notifications/notifications.controller.ts
import {
  Controller,
  Get,
  Put,
  Patch,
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
import { NotificationsService } from './notifications.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@ApiTags('Notifications')
@Controller('notifications')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}

  @Get()
  @ApiOperation({
    summary: "Obtenir toutes les notifications de l'utilisateur",
  })
  @ApiResponse({
    status: 200,
    description: 'Notifications récupérées avec succès',
  })
  findAll(@Request() req: any) {
    return this.service.findAll(req.user.id);
  }

  @Get('unread/count')
  @ApiOperation({ summary: 'Obtenir le nombre de notifications non lues' })
  @ApiResponse({ status: 200, description: 'Nombre récupéré avec succès' })
  getUnreadCount(@Request() req: any) {
    return this.service.getUnreadCount(req.user.id);
  }

  @Put(':id/read')
  @ApiOperation({ summary: 'Marquer une notification comme lue' })
  @ApiResponse({ status: 200, description: 'Notification marquée comme lue' })
  @ApiResponse({ status: 404, description: 'Notification non trouvée' })
  markAsRead(@Param('id') id: string, @Request() req: any) {
    return this.service.markAsRead(+id, req.user.id);
  }

  @Patch('read/all')
  @ApiOperation({ summary: 'Marquer toutes les notifications comme lues' })
  @ApiResponse({
    status: 200,
    description: 'Toutes les notifications marquées comme lues',
  })
  markAllAsRead(@Request() req: any) {
    return this.service.markAllAsRead(req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une notification' })
  @ApiResponse({
    status: 200,
    description: 'Notification supprimée avec succès',
  })
  @ApiResponse({ status: 404, description: 'Notification non trouvée' })
  remove(@Param('id') id: string, @Request() req: any) {
    return this.service.remove(+id, req.user.id);
  }

  @Delete()
  @Roles(Role.ADMIN)
  @ApiOperation({
    summary: 'Supprimer toutes les notifications (Admin uniquement)',
  })
  @ApiResponse({
    status: 200,
    description: 'Toutes les notifications supprimées',
  })
  async removeAll() {
    // Cette méthode peut être ajoutée si nécessaire
  }
}
