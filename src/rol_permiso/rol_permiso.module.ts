import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolPermiso } from './entities/rol_permiso.entity';
import { TipoUsuario } from '../tipo_usuario/entities/tipo_usuario.entity';
import { Permiso } from '../permisos/entities/permiso.entity';
import { RolPermisosService } from './rol_permiso.service';
import { RolPermisoController } from './rol_permiso.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RolPermiso, TipoUsuario, Permiso])],
  controllers: [RolPermisoController],
  providers: [RolPermisosService],
  exports: [RolPermisosService],
})
export class RolPermisoModule {}
