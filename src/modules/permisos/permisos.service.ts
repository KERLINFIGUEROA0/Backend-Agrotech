import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permiso } from './entities/permiso.entity';
import { CreatePermisoDto } from './dto/create-permiso.dto';
import { UpdatePermisoDto } from './dto/update-permiso.dto';

@Injectable()
export class PermisosService {
  constructor(
    @InjectRepository(Permiso)
    private readonly permisoRepository: Repository<Permiso>,
  ) {}

  async crear(data: CreatePermisoDto): Promise<Permiso> {
    const nuevo = this.permisoRepository.create(data);
    return await this.permisoRepository.save(nuevo);
  }

  async listar(): Promise<Permiso[]> {
    return await this.permisoRepository.find({
      relations: ['rolPermisos', 'usuarioPermisos'],
    });
  }

  async buscarPorId(id: number): Promise<Permiso> {
    const permiso = await this.permisoRepository.findOne({
      where: { id },
      relations: ['rolPermisos', 'usuarioPermisos'],
    });
    if (!permiso) throw new NotFoundException(`Permiso con id ${id} no encontrado`);
    return permiso;
  }

  async actualizar(id: number, data: UpdatePermisoDto): Promise<Permiso> {
    const permiso = await this.buscarPorId(id);
    Object.assign(permiso, data);
    return await this.permisoRepository.save(permiso);
  }

  async eliminar(id: number): Promise<void> {
    const permiso = await this.buscarPorId(id);
    await this.permisoRepository.remove(permiso);
  }
}
