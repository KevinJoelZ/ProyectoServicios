import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { ProjectStatus } from '../common/types';
import { getEcuadorDateTime } from '../common/utils/date.utils';

@Injectable()
export class ProyectosService {
  constructor(private firebaseService: FirebaseService) {}

  async create(createProyectoDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref('proyectos');
    const newRef = await ref.push({
      ...createProyectoDto,
      estado: createProyectoDto.estado || ProjectStatus.PENDING,
      avance: createProyectoDto.avance || 0,
      createdAt: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });
    const snapshot = await newRef.once('value');
    return { id: newRef.key, ...snapshot.val() };
  }

  async findAll() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('proyectos').once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findByCliente(clienteId: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('proyectos').orderByChild('clienteId').equalTo(clienteId).once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findByTecnico(tecnicoId: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('proyectos').orderByChild('tecnicoId').equalTo(tecnicoId).once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findOne(id: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref(`proyectos/${id}`).once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Proyecto no encontrado');
    }
    return { id, ...snapshot.val() };
  }

  async update(id: string, updateProyectoDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`proyectos/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Proyecto no encontrado');
    }
    await ref.update({
      ...updateProyectoDto,
      updatedAt: getEcuadorDateTime(),
    });
    const updatedSnapshot = await ref.once('value');
    return { id, ...updatedSnapshot.val() };
  }

  async updateProgress(id: string, avance: number) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`proyectos/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Proyecto no encontrado');
    }
    await ref.update({
      avance,
      updatedAt: getEcuadorDateTime(),
    });
    const updatedSnapshot = await ref.once('value');
    return { id, ...updatedSnapshot.val() };
  }

  async remove(id: string) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`proyectos/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Proyecto no encontrado');
    }
    await ref.remove();
    return { id, message: 'Proyecto eliminado' };
  }
}
