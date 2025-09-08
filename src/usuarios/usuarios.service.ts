import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import * as  bcrypt from 'bcryptjs';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository:Repository<Usuario>,
  ) {}

  async crear(data: CreateUsuarioDto): Promise<Usuario> {
    const { tipoUsuario, passwordHash, ...resto } = data;

    // Hashear la contraseña antes de guardar
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(passwordHash, salt);

    const nuevo = this.usuarioRepository.create({
      ...resto,
      passwordHash: hashedPassword,
      tipoUsuario: { id: tipoUsuario }, //relación con TipoUsuario
    });

    return await this.usuarioRepository.save(nuevo);
  }

  async buscarTodos() {
  const usuarios = await this.usuarioRepository.find({
    relations: ['tipoUsuario', 'usuarioPermisos', 'usuarioPermisos.permiso'],
  });

  return usuarios.map(usuario => ({
    ...usuario,
    usuarioPermisos: usuario.usuarioPermisos.filter(up => up.estado === true),
  }));
}

async buscarPorId(id: number) {
  const usuario = await this.usuarioRepository.findOne({
    where: { id },
    relations: ['tipoUsuario', 'usuarioPermisos', 'usuarioPermisos.permiso'],
  });

  if (!usuario) throw new NotFoundException(`Usuario con id ${id} no encontrado`);

  return {
    ...usuario,
    usuarioPermisos: usuario.usuarioPermisos.filter(up => up.estado === true),
  };
}

  async actualizar(id: number, data: UpdateUsuarioDto): Promise<Usuario> {
    const usuario = await this.buscarPorId(id);

    //  Si viene nueva contraseña, la encriptamos
    if (data.passwordHash) {
      const salt = await bcrypt.genSalt(10);
      usuario.passwordHash = await bcrypt.hash(data.passwordHash, salt);
      delete data.passwordHash; // evitar sobrescribir sin hashear
    }

    if (data.tipoUsuario) {
      usuario.tipoUsuario = { id: data.tipoUsuario } as any;
    }

    Object.assign(usuario, data);
    return await this.usuarioRepository.save(usuario);
  }

  async eliminar(id: number): Promise<void> {
    const usuario = await this.buscarPorId(id);
    await this.usuarioRepository.remove(usuario);
  }
  async findByIdentificacion(identificacion: number): Promise<Usuario | null> {
  return await this.usuarioRepository.findOne({
    where: { identificacion },
    relations: [
      'tipoUsuario',
      'tipoUsuario.rolPermisos',
      'tipoUsuario.rolPermisos.permiso',
      'usuarioPermisos',
      'usuarioPermisos.permiso',
    ],
  });
}

}
