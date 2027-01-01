import { Module } from '@nestjs/common';
import { PublicController } from './public.controller';
import { ProyectosModule } from '../proyectos/proyectos.module';
import { ClientesModule } from '../clientes/clientes.module';
import { ServiciosModule } from '../servicios/servicios.module';

@Module({
  imports: [ProyectosModule, ClientesModule, ServiciosModule],
  controllers: [PublicController],
})
export class PublicModule {}
