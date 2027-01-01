import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ProyectosService } from '../proyectos/proyectos.service';
import { ClientesService } from '../clientes/clientes.service';
import { ServiciosService } from '../servicios/servicios.service';
import { FirebaseService } from '../firebase/firebase.service';
import { getEcuadorDateTime } from '../common/utils/date.utils';

@Controller('public')
export class PublicController {
  constructor(
    private readonly proyectosService: ProyectosService,
    private readonly clientesService: ClientesService,
    private readonly serviciosService: ServiciosService,
    private readonly firebaseService: FirebaseService,
  ) {}

  // Proyectos públicos
  @Post('proyectos')
  createProyecto(@Body() createProyectoDto: any) {
    return this.proyectosService.create(createProyectoDto);
  }

  @Get('proyectos')
  findAllProyectos() {
    return this.proyectosService.findAll();
  }

  @Get('proyectos/:id')
  findProyecto(@Param('id') id: string) {
    return this.proyectosService.findOne(id);
  }

  @Put('proyectos/:id')
  updateProyecto(@Param('id') id: string, @Body() updateProyectoDto: any) {
    return this.proyectosService.update(id, updateProyectoDto);
  }

  @Delete('proyectos/:id')
  deleteProyecto(@Param('id') id: string) {
    return this.proyectosService.remove(id);
  }

  // Clientes públicos
  @Post('clientes')
  createCliente(@Body() createClienteDto: any) {
    return this.clientesService.create(createClienteDto);
  }

  @Get('clientes')
  findAllClientes() {
    return this.clientesService.findAll();
  }

  @Get('clientes/:id')
  findCliente(@Param('id') id: string) {
    return this.clientesService.findOne(id);
  }

  @Put('clientes/:id')
  updateCliente(@Param('id') id: string, @Body() updateClienteDto: any) {
    return this.clientesService.update(id, updateClienteDto);
  }

  @Delete('clientes/:id')
  deleteCliente(@Param('id') id: string) {
    return this.clientesService.remove(id);
  }

  // Servicios públicos
  @Post('servicios')
  createServicio(@Body() createServicioDto: any) {
    return this.serviciosService.create(createServicioDto);
  }

  @Get('servicios')
  findAllServicios() {
    return this.serviciosService.findAll();
  }

  @Get('servicios/:id')
  findServicio(@Param('id') id: string) {
    return this.serviciosService.findOne(id);
  }

  @Put('servicios/:id')
  updateServicio(@Param('id') id: string, @Body() updateServicioDto: any) {
    return this.serviciosService.update(id, updateServicioDto);
  }

  @Delete('servicios/:id')
  deleteServicio(@Param('id') id: string) {
    return this.serviciosService.remove(id);
  }

  // Contactos públicos
  @Post('contactos')
  async createContacto(@Body() contactoData: any) {
    const db = this.firebaseService.getDatabase();
    const newRef = await db.ref('contactos').push({
      ...contactoData,
      createdAt: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });
    const snapshot = await newRef.once('value');
    return { id: newRef.key, ...snapshot.val() };
  }

  @Get('contactos')
  async findAllContactos() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('contactos').once('value');
    if (!snapshot.exists()) return [];
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  // Solicitudes públicas
  @Post('solicitudes')
  async createSolicitud(@Body() solicitudData: any) {
    const db = this.firebaseService.getDatabase();
    const newRef = await db.ref('solicitudes').push({
      ...solicitudData,
      createdAt: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });
    const snapshot = await newRef.once('value');
    return { id: newRef.key, ...snapshot.val() };
  }

  @Get('solicitudes')
  async findAllSolicitudes() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('solicitudes').once('value');
    if (!snapshot.exists()) return [];
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }
}
