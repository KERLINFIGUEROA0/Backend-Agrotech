import { PartialType } from '@nestjs/mapped-types';
import { CreateUsuarioPermisoDto } from '../dto/create-usuarios_permiso.dto';

export class UpdateUsuarioPermisoDto extends PartialType(CreateUsuarioPermisoDto) {}
