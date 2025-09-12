import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateTipoUsuarioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  nombre: string;

  @IsString()
  @IsOptional()
  @MaxLength(150)
  descripcion?: string;
}
