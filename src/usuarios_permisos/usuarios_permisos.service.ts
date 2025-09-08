import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsuarioPermiso } from './entities/usuarios_permiso.entity';
import { CreateUsuarioPermisoDto } from './dto/create-usuarios_permiso.dto';
import { UpdateUsuarioPermisoDto } from './dto/update-usuarios_permiso.dto';
import { Usuario } from '../usuarios/entities/usuario.entity';
import { Permiso } from '../permisos/entities/permiso.entity';

@Injectable()
export class UsuariosPermisosService {
  constructor(
    @InjectRepository(UsuarioPermiso)
    private readonly usuarioPermisoRepo: Repository<UsuarioPermiso>,
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
    @InjectRepository(Permiso)
    private readonly permisoRepo: Repository<Permiso>,
  ) {}

async crear(dto: CreateUsuarioPermisoDto) {
  const usuario = await this.usuarioRepo.findOne({ where: { id: dto.usuarioId } });
  if (!usuario) throw new NotFoundException(`Usuario con id ${dto.usuarioId} no encontrado`);

  const permiso = await this.permisoRepo.findOne({ where: { id: dto.permisoId } });
  if (!permiso) throw new NotFoundException(`Permiso con id ${dto.permisoId} no encontrado`);

  const usuarioPermiso = this.usuarioPermisoRepo.create({
    usuario,
    permiso,
    estado: dto.estado ?? true, 
  });

  return this.usuarioPermisoRepo.save(usuarioPermiso);
}


  async listar() {
    return this.usuarioPermisoRepo.find({ relations: ['usuario', 'permiso'] });
  }

  async buscarPorId(id: number) {
    const usuarioPermiso = await this.usuarioPermisoRepo.findOne({
      where: { id_usuario_permiso: id },
      relations: ['usuario', 'permiso'],
    });
    if (!usuarioPermiso) throw new NotFoundException(`UsuarioPermiso con id ${id} no encontrado`);
    return usuarioPermiso;
  }

async actualizar(id: number, dto: UpdateUsuarioPermisoDto) {
  const usuarioPermiso = await this.buscarPorId(id);

  if (dto.usuarioId) {
    const usuario = await this.usuarioRepo.findOne({ where: { id: dto.usuarioId } });
    if (!usuario) throw new NotFoundException(`Usuario con id ${dto.usuarioId} no encontrado`);
    usuarioPermiso.usuario = usuario;
  }

  if (dto.permisoId) {
    const permiso = await this.permisoRepo.findOne({ where: { id: dto.permisoId } });
    if (!permiso) throw new NotFoundException(`Permiso con id ${dto.permisoId} no encontrado`);
    usuarioPermiso.permiso = permiso;
  }

  if (dto.estado !== undefined) {
    usuarioPermiso.estado = dto.estado; 
  }

  return this.usuarioPermisoRepo.save(usuarioPermiso);
}

  async eliminar(id: number) {
    const usuarioPermiso = await this.buscarPorId(id);
    return this.usuarioPermisoRepo.remove(usuarioPermiso);
  }
}
