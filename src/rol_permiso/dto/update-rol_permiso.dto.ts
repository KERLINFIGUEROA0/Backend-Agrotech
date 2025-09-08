import { PartialType } from '@nestjs/mapped-types';
import { CreateRolPermisoDto } from '../dto/create-rol_permiso.dto';

export class UpdateRolPermisoDto extends PartialType(CreateRolPermisoDto) {}
