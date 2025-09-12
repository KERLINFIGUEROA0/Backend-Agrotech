import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { RecuperacionController } from './recuperacion.controller';
import { Usuario } from './entities/usuario.entity';
import { CorreoModule } from '../../correo/correo.module';
@Module({
  imports: [TypeOrmModule.forFeature([Usuario]), CorreoModule],
  controllers: [UsuariosController, RecuperacionController],
  providers: [UsuariosService],
  exports: [UsuariosService],
})
export class UsuariosModule {}
