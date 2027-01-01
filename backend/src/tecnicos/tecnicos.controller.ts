import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { TecnicosService } from './tecnicos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/types';

@Controller('tecnicos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TecnicosController {
  constructor(private readonly tecnicosService: TecnicosService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  create(@Body() createTecnicoDto: any) {
    return this.tecnicosService.create(createTecnicoDto);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.SUPERVISOR)
  findAll() {
    return this.tecnicosService.findAll();
  }

  @Get('available')
  findAvailable() {
    return this.tecnicosService.findAvailable();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tecnicosService.findOne(id);
  }

  @Put(':id')
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: string, @Body() updateTecnicoDto: any) {
    return this.tecnicosService.update(id, updateTecnicoDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.tecnicosService.remove(id);
  }
}
