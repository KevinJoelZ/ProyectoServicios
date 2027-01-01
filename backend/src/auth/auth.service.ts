import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { FirebaseService } from '../firebase/firebase.service';
import { Usuario, UserRole } from '../common/types';
import { getEcuadorDateTime } from '../common/utils/date.utils';

export interface RegisterDto {
  nombres: string;
  apellidos: string;
  email: string;
  contrasena: string;
  telefono?: string;
  rol?: UserRole;
}

export interface LoginDto {
  email: string;
  contrasena: string;
}

export interface GoogleAuthDto {
  idToken: string;
  email: string;
  displayName?: string;
  photoURL?: string;
}

@Injectable()
export class AuthService {
  constructor(
    private firebaseService: FirebaseService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const db = this.firebaseService.getDatabase();
    
    // Verificar si el usuario ya existe
    const userSnapshot = await db
      .ref('usuarios')
      .orderByChild('email')
      .equalTo(registerDto.email)
      .once('value');

    if (userSnapshot.exists()) {
      throw new UnauthorizedException('El email ya está registrado');
    }

    // Hash de la contraseña
    const hashedPassword = await bcrypt.hash(registerDto.contrasena, 10);

    // Crear usuario en Realtime Database
    const newUserRef = await db.ref('usuarios').push({
      nombres: registerDto.nombres,
      apellidos: registerDto.apellidos,
      email: registerDto.email,
      contrasena: hashedPassword,
      telefono: registerDto.telefono || null,
      rol: registerDto.rol || UserRole.CLIENT,
      estado: 'ACTIVE',
      fechaCreacion: getEcuadorDateTime(),
      updatedAt: getEcuadorDateTime(),
    });

    const newUser = await newUserRef.once('value');
    const userData = newUser.val() as Usuario;
    const userId = newUserRef.key!;

    // Crear documento adicional según el rol
    if (userData.rol === UserRole.CLIENT) {
      await db.ref('clientes').push({
        usuarioId: userId,
        direccion: null,
        ciudad: null,
        pais: 'Ecuador',
        createdAt: getEcuadorDateTime(),
        updatedAt: getEcuadorDateTime(),
      });
    } else if (userData.rol === UserRole.TECHNICIAN) {
      await db.ref('tecnicos').push({
        usuarioId: userId,
        especialidad: null,
        experiencia: null,
        disponible: true,
        createdAt: getEcuadorDateTime(),
        updatedAt: getEcuadorDateTime(),
      });
    }

    // Generar tokens
    const tokens = await this.generateTokens(userId, userData.email, userData.rol);

    return {
      id: userId,
      email: userData.email,
      nombres: userData.nombres,
      apellidos: userData.apellidos,
      rol: userData.rol,
      ...tokens,
    };
  }

  async login(loginDto: LoginDto) {
    const db = this.firebaseService.getDatabase();
    
    // Buscar usuario por email
    const userSnapshot = await db
      .ref('usuarios')
      .orderByChild('email')
      .equalTo(loginDto.email)
      .once('value');

    if (!userSnapshot.exists()) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const users = userSnapshot.val();
    const userId = Object.keys(users)[0];
    const userData = users[userId] as Usuario;

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(
      loginDto.contrasena,
      userData.contrasena,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    if (userData.estado !== 'ACTIVE') {
      throw new UnauthorizedException('Usuario inactivo o suspendido');
    }

    // Generar tokens
    const tokens = await this.generateTokens(userId, userData.email, userData.rol);

    return {
      id: userId,
      email: userData.email,
      nombres: userData.nombres,
      apellidos: userData.apellidos,
      rol: userData.rol,
      ...tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });

      const tokens = await this.generateTokens(payload.sub, payload.email, payload.rol);

      return tokens;
    } catch (error) {
      throw new UnauthorizedException('Token de refresh inválido');
    }
  }

  private async generateTokens(userId: string, email: string, rol: UserRole) {
    const payload = { sub: userId, email, rol };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '15m',
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  async validateUser(userId: string): Promise<Usuario> {
    const db = this.firebaseService.getDatabase();
    const userSnapshot = await db.ref(`usuarios/${userId}`).once('value');

    if (!userSnapshot.exists()) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    return userSnapshot.val() as Usuario;
  }

  async googleAuth(googleAuthDto: GoogleAuthDto) {
    const db = this.firebaseService.getDatabase();
    const auth = this.firebaseService.getAuth();

    try {
      console.log('Recibida solicitud de autenticación Google');
      console.log('Email:', googleAuthDto.email);
      console.log('ID Token presente:', !!googleAuthDto.idToken);
      
      // Verificar que Firebase Admin esté inicializado
      if (!this.firebaseService.isInitialized()) {
        console.error('Firebase Admin no está inicializado');
        throw new UnauthorizedException('Firebase Admin no está inicializado');
      }

      // Verificar el token de Google con Firebase Admin
      const decodedToken = await auth.verifyIdToken(googleAuthDto.idToken);
      
      console.log('Token de Google verificado:', decodedToken.email);

      // Buscar si el usuario ya existe en la base de datos
      const userSnapshot = await db
        .ref('usuarios')
        .orderByChild('email')
        .equalTo(googleAuthDto.email)
        .once('value');

      let userId: string;
      let userData: Usuario;

      if (userSnapshot.exists()) {
        // Usuario ya existe, actualizar información
        const users = userSnapshot.val();
        userId = Object.keys(users)[0];
        userData = users[userId] as Usuario;

        // Si el usuario tiene rol ADMIN pero no es el email del administrador, cambiar a CLIENT
        if (userData.rol === UserRole.ADMIN && googleAuthDto.email !== 'joelmoreno270599@gmail.com') {
          await db.ref(`usuarios/${userId}`).update({
            rol: UserRole.CLIENT,
            updatedAt: getEcuadorDateTime(),
          });
          userData.rol = UserRole.CLIENT;
          console.log('Rol de usuario cambiado de ADMIN a CLIENT:', userId);
        } else {
          // Actualizar datos si es necesario
          await db.ref(`usuarios/${userId}`).update({
            updatedAt: getEcuadorDateTime(),
          });
        }

        console.log('Usuario existente actualizado:', userId);
      } else {
        // Crear nuevo usuario
        const names = googleAuthDto.displayName?.split(' ') || ['', ''];
        
        // Asignar rol: ADMIN solo para joelmoreno270599@gmail.com, CLIENT para los demás
        const userRole = googleAuthDto.email === 'joelmoreno270599@gmail.com' 
          ? UserRole.ADMIN 
          : UserRole.CLIENT;
        
        const newUserRef = await db.ref('usuarios').push({
          nombres: names[0] || 'Usuario',
          apellidos: names.slice(1).join(' ') || 'Google',
          email: googleAuthDto.email,
          contrasena: null, // No hay contraseña para usuarios de Google
          telefono: null,
          rol: userRole,
          estado: 'ACTIVE',
          fechaCreacion: getEcuadorDateTime(),
          updatedAt: getEcuadorDateTime(),
          proveedor: 'google',
          fotoURL: googleAuthDto.photoURL || null,
        });

        userId = newUserRef.key!;
        const newUser = await newUserRef.once('value');
        userData = newUser.val() as Usuario;

        // Crear documento de cliente
        await db.ref('clientes').push({
          usuarioId: userId,
          direccion: null,
          ciudad: null,
          pais: 'Ecuador',
          createdAt: getEcuadorDateTime(),
          updatedAt: getEcuadorDateTime(),
        });

        console.log('Nuevo usuario creado:', userId);
      }

      // Generar tokens JWT
      const tokens = await this.generateTokens(userId, userData.email, userData.rol);

      return {
        id: userId,
        email: userData.email,
        nombres: userData.nombres,
        apellidos: userData.apellidos,
        rol: userData.rol,
        ...tokens,
      };
    } catch (error) {
      console.error('Error en googleAuth:', error);
      throw new UnauthorizedException('Error al autenticar con Google');
    }
  }
}
