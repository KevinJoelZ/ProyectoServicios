import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { PaymentStatus } from '../common/types';
import { getEcuadorDateTime } from '../common/utils/date.utils';

@Injectable()
export class PagosService {
  constructor(private firebaseService: FirebaseService) {}

  async create(createPagoDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref('pagos');
    const newRef = await ref.push({
      ...createPagoDto,
      estado: createPagoDto.estado || PaymentStatus.PENDING,
      fechaPago: getEcuadorDateTime(),
      createdAt: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });
    const snapshot = await newRef.once('value');
    return { id: newRef.key, ...snapshot.val() };
  }

  async findAll() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('pagos').once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findByProyecto(proyectoId: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('pagos').orderByChild('proyectoId').equalTo(proyectoId).once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findOne(id: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref(`pagos/${id}`).once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Pago no encontrado');
    }
    return { id, ...snapshot.val() };
  }

  async update(id: string, updatePagoDto: any) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`pagos/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Pago no encontrado');
    }
    await ref.update({
      ...updatePagoDto,
      updatedAt: getEcuadorDateTime(),
    });
    const updatedSnapshot = await ref.once('value');
    return { id, ...updatedSnapshot.val() };
  }

  async markAsPaid(id: string) {
    return this.update(id, { estado: PaymentStatus.COMPLETED, fechaPago: getEcuadorDateTime() });
  }

  async remove(id: string) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`pagos/${id}`);
    const snapshot = await ref.once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Pago no encontrado');
    }
    await ref.remove();
    return { id, message: 'Pago eliminado' };
  }
}
