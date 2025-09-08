import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TipoUsuario } from './entities/tipo_usuario.entity';
import { CreateTipoUsuarioDto } from './dto/create-tipo_usuario.dto';
import { UpdateTipoUsuarioDto } from './dto/update-tipo_usuario.dto';

@Injectable()
export class TipoUsuarioService {
  constructor(
    @InjectRepository(TipoUsuario)
    private readonly tipoUsuarioRepo: Repository<TipoUsuario>,
  ) {}

  async crear(data: CreateTipoUsuarioDto): Promise<TipoUsuario> {
    const nuevo = this.tipoUsuarioRepo.create(data);
    return this.tipoUsuarioRepo.save(nuevo);
  }

  async listar(): Promise<TipoUsuario[]> {
    return this.tipoUsuarioRepo.find({
      relations: ['usuarios', 'rolPermisos'],
    });
  }

  async buscarPorId(id: number): Promise<TipoUsuario> {
    const tipo = await this.tipoUsuarioRepo.findOne({
      where: { id },
      relations: ['usuarios', 'rolPermisos'],
    });
    if (!tipo) throw new NotFoundException(`TipoUsuario ${id} no encontrado`);
    return tipo;
  }

  async actualizar(
    id: number,
    data: UpdateTipoUsuarioDto,
  ): Promise<TipoUsuario> {
    const tipo = await this.buscarPorId(id);
    Object.assign(tipo, data);
    return this.tipoUsuarioRepo.save(tipo);
  }

  async eliminar(id: number): Promise<TipoUsuario> {
    const tipo = await this.buscarPorId(id);
    return this.tipoUsuarioRepo.remove(tipo);
  }
}
