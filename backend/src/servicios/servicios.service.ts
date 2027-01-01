import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Servicio, ServiceStatus } from '../common/types';
import { getEcuadorDateTime } from '../common/utils/date.utils';

@Injectable()
export class ServiciosService {
  constructor(private firebaseService: FirebaseService) {}

  async create(createServicioDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref('servicios');
    const newRef = await ref.push({
      ...createServicioDto,
      estado: createServicioDto.estado || ServiceStatus.ACTIVE,
      createdAt: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });
    const snapshot = await newRef.once('value');
    return { id: newRef.key, ...snapshot.val() };
  }

  async findAll() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('servicios').once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findOne(id: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref(`servicios/${id}`).once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Servicio no encontrado');
    }
    return { id, ...snapshot.val() };
  }

  async update(id: string, updateServicioDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`servicios/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Servicio no encontrado');
    }
    await ref.update({
      ...updateServicioDto,
      updatedAt: getEcuadorDateTime(),
    });
    const updatedSnapshot = await ref.once('value');
    return { id, ...updatedSnapshot.val() };
  }

  async remove(id: string) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`servicios/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Servicio no encontrado');
    }
    await ref.remove();
    return { id, message: 'Servicio eliminado' };
  }

  async initializeDefaultServices() {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref('servicios');
    const snapshot = await ref.once('value');
    
    if (snapshot.exists()) {
      return { message: 'Servicios ya existen en la base de datos' };
    }

    const defaultServices = [
      {
        nombre: 'SERVICIO DE PUBLICIDAD',
        descripcion: 'Servicios profesionales de publicidad digital y marketing para impulsar tu negocio con estrategias efectivas y creativas.',
        precio: 150,
        duracion: 'Variable según campaña',
        categoria: 'Marketing',
        estado: ServiceStatus.ACTIVE,
        proveedor: 'KEVIN ZAPATA',
        telefono: '0998591201',
      },
      {
        nombre: 'SERVICIO DE GESTIÓN DE BASE DE DATOS E INVENTARIOS',
        descripcion: 'Gestión completa de bases de datos y sistemas de inventario para optimizar la organización y control de tu información empresarial.',
        precio: 200,
        duracion: 'Variable según proyecto',
        categoria: 'Gestión de Datos',
        estado: ServiceStatus.ACTIVE,
        proveedor: 'KEVIN ZAPATA',
        telefono: '0998591201',
      },
      {
        nombre: 'SERVICIO DE GESTIÓN Y MANEJO DE PROYECTOS',
        descripcion: 'Planificación, ejecución y control de proyectos tecnológicos con metodologías ágiles para garantizar el éxito de tus iniciativas.',
        precio: 250,
        duracion: 'Variable según proyecto',
        categoria: 'Gestión de Proyectos',
        estado: ServiceStatus.ACTIVE,
        proveedor: 'KEVIN ZAPATA',
        telefono: '0998591201',
      },
    ];

    const createdServices = [];
    for (const service of defaultServices) {
      const newRef = await ref.push({
        ...service,
        createdAt: getEcuadorDateTime(),
        updatedAt: getEcuadorDateTime(),
      });
      const serviceSnapshot = await newRef.once('value');
      createdServices.push({ id: newRef.key, ...serviceSnapshot.val() });
    }

    return { 
      message: 'Servicios iniciales creados exitosamente', 
      services: createdServices 
    };
  }
}
