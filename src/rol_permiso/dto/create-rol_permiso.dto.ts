import { IsInt, IsNotEmpty } from 'class-validator';

export class CreateRolPermisoDto {
  @IsInt()
  @IsNotEmpty()
  tipoUsuarioId: number;

  @IsInt()
  @IsNotEmpty()
  permisoId: number;
}
