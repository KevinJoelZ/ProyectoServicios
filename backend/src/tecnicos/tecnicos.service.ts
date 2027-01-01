import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { getEcuadorDateTime } from '../common/utils/date.utils';

@Injectable()
export class TecnicosService {
  constructor(private firebaseService: FirebaseService) {}

  async create(createTecnicoDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref('tecnicos');
    const newRef = await ref.push({
      ...createTecnicoDto,
      disponible: createTecnicoDto.disponible ?? true,
      createdAt: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });
    const snapshot = await newRef.once('value');
    return { id: newRef.key, ...snapshot.val() };
  }

  async findAll() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('tecnicos').once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findAvailable() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('tecnicos').orderByChild('disponible').equalTo(true).once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findOne(id: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref(`tecnicos/${id}`).once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Técnico no encontrado');
    }
    return { id, ...snapshot.val() };
  }

  async update(id: string, updateTecnicoDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`tecnicos/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Técnico no encontrado');
    }
    await ref.update({
      ...updateTecnicoDto,
      updatedAt: getEcuadorDateTime(),
    });
    const updatedSnapshot = await ref.once('value');
    return { id, ...updatedSnapshot.val() };
  }

  async remove(id: string) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`tecnicos/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Técnico no encontrado');
    }
    await ref.remove();
    return { id, message: 'Técnico eliminado' };
  }
}
