import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET || 'dev_secret',
      ignoreExpiration: false,
    });
  }

  async validate(payload: any) {
    // Devolver el payload con los campos que usa el guard
    return {
      id: payload.sub,
      identificacion: payload.identificacion,
      rol: payload.rol,
      permisos: payload.permisos ?? [],
      modulos: payload.modulos ?? {},
    };
  }
}
