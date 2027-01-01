import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { getEcuadorDateTime } from '../common/utils/date.utils';

@Injectable()
export class ClientesService {
  constructor(private firebaseService: FirebaseService) {}

  async create(createClienteDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref('clientes');
    const newRef = await ref.push({
      ...createClienteDto,
      pais: createClienteDto.pais || 'Ecuador',
      createdAt: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });
    const snapshot = await newRef.once('value');
    return { id: newRef.key, ...snapshot.val() };
  }

  async findAll() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('clientes').once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findOne(id: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref(`clientes/${id}`).once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Cliente no encontrado');
    }
    return { id, ...snapshot.val() };
  }

  async update(id: string, updateClienteDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`clientes/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Cliente no encontrado');
    }
    await ref.update({
      ...updateClienteDto,
      updatedAt: getEcuadorDateTime(),
    });
    const updatedSnapshot = await ref.once('value');
    return { id, ...updatedSnapshot.val() };
  }

  async remove(id: string) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`clientes/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Cliente no encontrado');
    }
    await ref.remove();
    return { id, message: 'Cliente eliminado' };
  }
}
