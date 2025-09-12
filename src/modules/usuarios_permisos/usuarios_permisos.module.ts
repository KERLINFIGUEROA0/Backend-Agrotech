import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosPermisosService } from './usuarios_permisos.service';
import { UsuariosPermisosController } from './usuarios_permisos.controller';
import { UsuarioPermiso } from './entities/usuarios_permiso.entity';
import { Usuario } from '../usuarios/entities/usuario.entity';
import { Permiso } from '../permisos/entities/permiso.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UsuarioPermiso, Usuario, Permiso])],
  controllers: [UsuariosPermisosController],
  providers: [UsuariosPermisosService],
})
export class UsuariosPermisosModule {}
