import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';

import { Usuario } from './entities/usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { CorreoService } from 'src/correo/correo.service';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly correoService: CorreoService,
  ) {}

  // ================== CRUD ==================

  async crear(data: CreateUsuarioDto): Promise<Usuario> {
    const { tipoUsuario, password, ...resto } = data;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const nuevo = this.usuarioRepository.create({
      ...resto,
      passwordHash: hashedPassword,
      tipoUsuario: { id: tipoUsuario },
    });

    return await this.usuarioRepository.save(nuevo);
  }

  async buscarTodos() {
    const usuarios = await this.usuarioRepository.find({
      relations: ['tipoUsuario', 'usuarioPermisos', 'usuarioPermisos.permiso'],
    });

    return usuarios.map((usuario) => ({
      ...usuario,
      usuarioPermisos: usuario.usuarioPermisos.filter((up) => up.estado === true),
    }));
  }

  async buscarPorId(id: number) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
      relations: [
        'tipoUsuario',
        'usuarioPermisos',
        'usuarioPermisos.permiso',
      ],
    });

    if (!usuario) throw new NotFoundException(`Usuario con id ${id} no encontrado`);

    return {
      ...usuario,
      usuarioPermisos: usuario.usuarioPermisos.filter((up) => up.estado === true),
    };
  }

  async actualizar(id: number, data: UpdateUsuarioDto): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({ where: { id } });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');

    if (data.password) {
      const salt = await bcrypt.genSalt(10);
      usuario.passwordHash = await bcrypt.hash(data.password, salt);
      delete data.password;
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

  async findByIdentificacion(identificacion: string | number) {
    return this.usuarioRepository.findOne({
      where: { identificacion: Number(identificacion) as any },
      relations: [
        'tipoUsuario',
        'tipoUsuario.rolPermisos',
        'tipoUsuario.rolPermisos.permiso',
        'tipoUsuario.rolPermisos.permiso.modulo', // si usas módulo
        'usuarioPermisos',
        'usuarioPermisos.permiso',
        'usuarioPermisos.permiso.modulo', // si usas módulo
      ],
    });
  }

  // ================== RECUPERACION PASSWORD ==================

  async solicitarRecuperacion(identificacion: string | number) {
    const idNum = Number(identificacion);
    if (Number.isNaN(idNum)) throw new BadRequestException('Identificación inválida');

    const usuario = await this.usuarioRepository.findOne({
      where: { identificacion: idNum },
    });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');

    // Generar token seguro
    const token = crypto.randomBytes(32).toString('hex');
    usuario.resetToken = token;
    usuario.resetExpira = new Date(Date.now() + 60 * 60 * 1000); // expira en 1 hora

    await this.usuarioRepository.save(usuario);

    // URL que llegará al correo (frontend maneja esta ruta)
    const url = `${process.env.FRONTEND_URL}/restablecer?token=${token}`;
    await this.correoService.enviarLink(usuario.correo, url);

    return { success: true, message: 'Se ha enviado un link de recuperación al correo' };
  }

  async restablecerPassword(token: string, nueva: string) {
    const usuario = await this.usuarioRepository.findOne({
      where: { resetToken: token },
    });

    if (!usuario) throw new BadRequestException('Token inválido');
    if (!usuario.resetExpira || usuario.resetExpira < new Date()) {
      throw new BadRequestException('Token expirado');
    }

    // Encriptar nueva contraseña
    const salt = await bcrypt.genSalt(10);
    usuario.passwordHash = await bcrypt.hash(nueva, salt);

    // Limpiar token
    usuario.resetToken = null;
    usuario.resetExpira = null;

    await this.usuarioRepository.save(usuario);

    return { success: true, message: 'Contraseña actualizada correctamente' };
  }

  async verificarToken(token: string) {
    const usuario = await this.usuarioRepository.findOne({
      where: { resetToken: token },
    });

    if (!usuario) throw new BadRequestException('Token inválido');
    if (!usuario.resetExpira || usuario.resetExpira < new Date()) {
      throw new BadRequestException('Token expirado');
    }

    return {
      valid: true,
      identificacion: usuario.identificacion,
      correo: usuario.correo,
    };
  }

  // ================== CAMBIO DE PASSWORD LOGGEADO ==================

  async cambiarPassword(idUsuario: number, actual: string, nueva: string) {
    const usuario = await this.usuarioRepository.findOne({ where: { id: idUsuario } });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');

    // Verificar la contraseña actual
    const match = await bcrypt.compare(actual, usuario.passwordHash);
    if (!match) throw new BadRequestException('La contraseña actual no es correcta');

    // Encriptar la nueva
    const salt = await bcrypt.genSalt(10);
    usuario.passwordHash = await bcrypt.hash(nueva, salt);

    await this.usuarioRepository.save(usuario);

    return { success: true, message: 'Contraseña cambiada exitosamente' };
  }
}
