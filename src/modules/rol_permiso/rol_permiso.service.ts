import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RolPermiso } from './entities/rol_permiso.entity';
import { CreateRolPermisoDto } from './dto/create-rol_permiso.dto';
import { UpdateRolPermisoDto } from './dto/update-rol_permiso.dto';
import { TipoUsuario } from '../tipo_usuario/entities/tipo_usuario.entity';
import { Permiso } from '../permisos/entities/permiso.entity';

@Injectable()
export class RolPermisosService {
  constructor(
    @InjectRepository(RolPermiso)
    private readonly rolPermisoRepo: Repository<RolPermiso>,
    @InjectRepository(TipoUsuario)
    private readonly tipoUsuarioRepo: Repository<TipoUsuario>,
    @InjectRepository(Permiso)
    private readonly permisoRepo: Repository<Permiso>,
  ) {}

  async crear(data: CreateRolPermisoDto) {
    const tipoUsuario = await this.tipoUsuarioRepo.findOneBy({ id: data.tipoUsuarioId });
    if (!tipoUsuario) throw new NotFoundException('Tipo de usuario no encontrado');

    const permiso = await this.permisoRepo.findOneBy({ id: data.permisoId });
    if (!permiso) throw new NotFoundException('Permiso no encontrado');

    const nuevo = this.rolPermisoRepo.create({ tipoUsuario, permiso });
    return this.rolPermisoRepo.save(nuevo);
  }

  listar() {
    return this.rolPermisoRepo.find({ relations: ['tipoUsuario', 'permiso'] });
  }

  async buscarPorId(id: number) {
    const rp = await this.rolPermisoRepo.findOne({
      where: { id_rol_permiso: id },
      relations: ['tipoUsuario', 'permiso'],
    });
    if (!rp) throw new NotFoundException('RolPermiso no encontrado');
    return rp;
  }

  async actualizar(id: number, data: UpdateRolPermisoDto) {
    const rp = await this.buscarPorId(id);

    if (data.tipoUsuarioId) {
      const tipoUsuario = await this.tipoUsuarioRepo.findOneBy({ id: data.tipoUsuarioId });
      if (!tipoUsuario) throw new NotFoundException('Tipo de usuario no encontrado');
      rp.tipoUsuario = tipoUsuario;
    }

    if (data.permisoId) {
      const permiso = await this.permisoRepo.findOneBy({ id: data.permisoId });
      if (!permiso) throw new NotFoundException('Permiso no encontrado');
      rp.permiso = permiso;
    }

    return this.rolPermisoRepo.save(rp);
  }

  async eliminar(id: number) {
    const rp = await this.buscarPorId(id);
    return this.rolPermisoRepo.remove(rp);
  }
}
