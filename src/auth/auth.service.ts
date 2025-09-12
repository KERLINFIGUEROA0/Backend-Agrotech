import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../modules/usuarios/usuarios.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly jwtService: JwtService,
  ) {}

  async login(identificacion: string | number, password: string) {
    const usuario =
      await this.usuariosService.findByIdentificacion(identificacion);
    if (!usuario) throw new UnauthorizedException('Usuario no encontrado');

    const ok = await bcrypt.compare(password, usuario.passwordHash);
    if (!ok) throw new UnauthorizedException('Credenciales inválidas');

    // 🚀 Permisos por rol (sin filtrar estado, siempre aplican)
    const permisosRol = (usuario.tipoUsuario?.rolPermisos ?? [])
      .map((rp) => rp.permiso?.nombre)
      .filter(Boolean) as string[];

    // 🚀 Permisos directos (sí se filtra por estado)
    const permisosUsuario = (usuario.usuarioPermisos ?? [])
      .filter((up) => up.estado !== false)
      .map((up) => up.permiso?.nombre)
      .filter(Boolean) as string[];

    const permisos = Array.from(new Set([...permisosRol, ...permisosUsuario]));

    // 🚀 Agrupación por módulos (opcional para UI)
    const modulos = (usuario.tipoUsuario?.rolPermisos ?? [])
      .map((rp) => rp.permiso) // los del rol siempre se incluyen
      .concat(
        (usuario.usuarioPermisos ?? [])
          .filter((up) => up.estado !== false) // ⬅️ aquí está el fix
          .map((up) => up.permiso),
      )
      .filter(Boolean)
      .reduce((acc: Record<string, string[]>, p: any) => {
        const moduloNombre = p?.modulo?.nombre || 'General';
        acc[moduloNombre] = acc[moduloNombre] || [];
        if (!acc[moduloNombre].includes(p.nombre)) {
          acc[moduloNombre].push(p.nombre);
        }
        return acc;
      }, {});

    const payload = {
      sub: usuario.id,
      identificacion: usuario.identificacion,
      rol: usuario.tipoUsuario?.nombre,
      permisos,
      modulos,
    };

    return {
      access_token: this.jwtService.sign(payload, { expiresIn: '8h' }),
      user: {
        id: usuario.id,
        identificacion: usuario.identificacion,
        nombre: usuario.nombre,
        rol: usuario.tipoUsuario?.nombre,
      },
      permisos,
      modulos,
    };
  }
}
