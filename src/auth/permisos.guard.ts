import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISOS_KEY } from './permisos.decorator';

@Injectable()
export class PermisosGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required: string[] = this.reflector.get<string[]>('permisos', context.getHandler()) || [];
    if (!required.length) return true;
    const req = context.switchToHttp().getRequest();
    const user = req.user;

    // DEBUG: descomenta si necesitas ver qué llega en req.user
    // console.log('PermisosGuard - req.user:', user);

    if (!user || !Array.isArray(user.permisos)) {
      throw new ForbiddenException('No tienes permisos para esta acción');
    }
    const ok = required.every((r) => user.permisos.includes(r));
    if (!ok) throw new ForbiddenException('No tienes permisos para esta acción');
    return true;
    }
}
