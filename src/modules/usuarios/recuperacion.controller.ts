import { Controller, Post, Body, Get, Param, BadRequestException, Query } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('auth/')
export class RecuperacionController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post('recuperar')
  async recuperar(@Body('identificacion') identificacion: string) {
    if (!identificacion) throw new BadRequestException('Identificación requerida');
    return await this.usuariosService.solicitarRecuperacion(identificacion);
  }

  @Get('verificar/:token')
  async verificar(@Param('token') token: string) {
    return await this.usuariosService.verificarToken(token);
  }

@Post('restablecer')
async restablecer(
  @Query('token') token: string, 
  @Body('nueva') nueva: string,
) {
  return await this.usuariosService.restablecerPassword(token, nueva);
}
}
