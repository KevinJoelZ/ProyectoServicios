import { Injectable, NotFoundException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { getEcuadorDateTime } from '../common/utils/date.utils';

@Injectable()
export class DocumentosService {
  constructor(private firebaseService: FirebaseService) {}

  async upload(file: any, metadata: any) {
    try {
      console.log('Uploading document:', file.originalname);
      
      // Convert file buffer to base64
      const base64Data = file.buffer.toString('base64');
      const dataUrl = `data:${file.mimetype};base64,${base64Data}`;
      
      const db = this.firebaseService.getDatabase();
      const newRef = await db.ref('documentos').push({
        nombre: file.originalname,
        url: dataUrl,
        tipo: file.mimetype,
        tamaño: file.size,
        ...metadata,
        createdAt: getEcuadorDateTime(),
        updatedAt: getEcuadorDateTime(),
      });
      
      const snapshot = await newRef.once('value');
      console.log('Document uploaded successfully:', newRef.key);
      return { id: newRef.key, ...snapshot.val() };
    } catch (error) {
      console.error('Error uploading document:', error);
      throw error;
    }
  }

  async findAll() {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('documentos').once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findByProyecto(proyectoId: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref('documentos').orderByChild('proyectoId').equalTo(proyectoId).once('value');
    if (!snapshot.exists()) {
      return [];
    }
    const data = snapshot.val();
    return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
  }

  async findOne(id: string) {
    const db = this.firebaseService.getDatabase();
    const snapshot = await db.ref(`documentos/${id}`).once('value');
    if (!snapshot.exists()) {
      throw new NotFoundException('Documento no encontrado');
    }
    return { id, ...snapshot.val() };
  }

  async remove(id: string) {
    const db = this.firebaseService.getDatabase();
    const ref = db.ref(`documentos/${id}`);
    const snapshot = await ref.once('value');
    
    if (!snapshot.exists()) {
      throw new NotFoundException('Documento no encontrado');
    }
    
    await ref.remove();
    return { id, message: 'Documento eliminado' };
  }
}
