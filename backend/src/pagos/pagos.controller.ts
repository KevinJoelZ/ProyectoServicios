import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { PagosService } from './pagos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/types';

@Controller('pagos')
export class PagosController {
  constructor(private readonly pagosService: PagosService) {}

  @Post()
  create(@Body() createPagoDto: any) {
    return this.pagosService.create(createPagoDto);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.SUPERVISOR)
  findAll() {
    return this.pagosService.findAll();
  }

  @Get('proyecto/:proyectoId')
  findByProyecto(@Param('proyectoId') proyectoId: string) {
    return this.pagosService.findByProyecto(proyectoId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pagosService.findOne(id);
  }

  @Put(':id')
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: string, @Body() updatePagoDto: any) {
    return this.pagosService.update(id, updatePagoDto);
  }

  @Put(':id/paid')
  @Roles(UserRole.ADMIN)
  markAsPaid(@Param('id') id: string) {
    return this.pagosService.markAsPaid(id);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.pagosService.remove(id);
  }
}
