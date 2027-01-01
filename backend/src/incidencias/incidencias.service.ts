import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { getEcuadorDateTime } from '../common/utils/date.utils';

@Injectable()
export class IncidenciasService {
  constructor(private firebaseService: FirebaseService) {}

  async create(createIncidenciaDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref('incidencias');
    const newRef = await ref.push({
      ...createIncidenciaDto,
      estado: createIncidenciaDto.estado || 'OPEN',
      fechaCreacion: getEcuadorDateTime(),
      createdAt: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });
    const snapshot = await newRef.once('value');
    return { id: newRef.key, ...snapshot.val() };
  }

  async findAll() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('incidencias').once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findByProyecto(proyectoId: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('incidencias').orderByChild('proyectoId').equalTo(proyectoId).once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findOne(id: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref(`incidencias/${id}`).once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Incidencia no encontrada');
    }
    return { id, ...snapshot.val() };
  }

  async update(id: string, updateIncidenciaDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`incidencias/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Incidencia no encontrada');
    }
    await ref.update({
      ...updateIncidenciaDto,
      updatedAt: getEcuadorDateTime(),
    });
    const updatedSnapshot = await ref.once('value');
    return { id, ...updatedSnapshot.val() };
  }

  async updateStatus(id: string, estado: string) {
    return this.update(id, { estado });
  }

  async remove(id: string) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`incidencias/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Incidencia no encontrada');
    }
    await ref.remove();
    return { id, message: 'Incidencia eliminada' };
  }
}
