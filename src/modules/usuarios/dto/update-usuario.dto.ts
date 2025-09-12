import { IsString, IsOptional, IsNumber } from 'class-validator';

export class UpdateUsuarioDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  apellidos?: string;

  @IsOptional()
  @IsString()
  telefono?: string;

  @IsOptional()
  @IsString()
  password?: string;   // 👈 opcional, si viene la encriptas

  @IsOptional()
  @IsNumber()
  tipoUsuario?: number;
}
