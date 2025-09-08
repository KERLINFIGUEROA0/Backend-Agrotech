import { IsString, IsNumber, IsEmail } from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  Tipo_Identificacion: string;

  @IsNumber()
  identificacion: number;

  @IsString()
  nombre: string;

  @IsString()
  apellidos: string;

  @IsString()
  telefono: string;

  @IsEmail()
  correo: string;

  @IsString()
  passwordHash: string;

  @IsNumber()
  tipoUsuario: number;  // 👈 se usa solo el id de la relación
}
