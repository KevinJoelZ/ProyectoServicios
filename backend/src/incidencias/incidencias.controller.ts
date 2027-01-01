import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { IncidenciasService } from './incidencias.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/types';

@Controller('incidencias')
export class IncidenciasController {
  constructor(private readonly incidenciasService: IncidenciasService) {}

  @Post()
  create(@Body() createIncidenciaDto: any) {
    return this.incidenciasService.create(createIncidenciaDto);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.TECHNICIAN)
  findAll() {
    return this.incidenciasService.findAll();
  }

  @Get('proyecto/:proyectoId')
  findByProyecto(@Param('proyectoId') proyectoId: string) {
    return this.incidenciasService.findByProyecto(proyectoId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.incidenciasService.findOne(id);
  }

  @Put(':id')
  @Roles(UserRole.ADMIN, UserRole.TECHNICIAN)
  update(@Param('id') id: string, @Body() updateIncidenciaDto: any) {
    return this.incidenciasService.update(id, updateIncidenciaDto);
  }

  @Put(':id/status')
  @Roles(UserRole.ADMIN, UserRole.TECHNICIAN)
  updateStatus(@Param('id') id: string, @Body() body: { estado: string }) {
    return this.incidenciasService.updateStatus(id, body.estado);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.incidenciasService.remove(id);
  }
}
