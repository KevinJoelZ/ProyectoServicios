import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ProyectosService } from './proyectos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/types';

@Controller('proyectos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProyectosController {
  constructor(private readonly proyectosService: ProyectosService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  create(@Body() createProyectoDto: any) {
    return this.proyectosService.create(createProyectoDto);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.SUPERVISOR)
  findAll() {
    return this.proyectosService.findAll();
  }

  @Get('cliente/:clienteId')
  findByCliente(@Param('clienteId') clienteId: string) {
    return this.proyectosService.findByCliente(clienteId);
  }

  @Get('tecnico/:tecnicoId')
  findByTecnico(@Param('tecnicoId') tecnicoId: string) {
    return this.proyectosService.findByTecnico(tecnicoId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.proyectosService.findOne(id);
  }

  @Put(':id')
  @Roles(UserRole.ADMIN, UserRole.TECHNICIAN)
  update(@Param('id') id: string, @Body() updateProyectoDto: any) {
    return this.proyectosService.update(id, updateProyectoDto);
  }

  @Put(':id/progress')
  @Roles(UserRole.ADMIN, UserRole.TECHNICIAN)
  updateProgress(@Param('id') id: string, @Body('avance') avance: number) {
    return this.proyectosService.updateProgress(id, avance);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.proyectosService.remove(id);
  }
}
