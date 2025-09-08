import { IsInt, IsNotEmpty, IsBoolean } from 'class-validator';

export class CreateUsuarioPermisoDto {
  @IsInt()
  @IsNotEmpty()
  usuarioId: number;

  @IsInt()
  @IsNotEmpty()
  permisoId: number;

  @IsBoolean()
  @IsNotEmpty()
  estado: boolean;
}
