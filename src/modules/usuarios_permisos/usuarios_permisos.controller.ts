import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { UsuariosPermisosService } from './usuarios_permisos.service';
import { CreateUsuarioPermisoDto } from './dto/create-usuarios_permiso.dto';
import { UpdateUsuarioPermisoDto } from './dto/update-usuarios_permiso.dto';

@Controller('usuarios-permisos')
export class UsuariosPermisosController {
  constructor(private readonly usuariosPermisosService: UsuariosPermisosService) {}

  @Post('crear')
  async crear(@Body() data: CreateUsuarioPermisoDto) {
    return this.usuariosPermisosService.crear(data);
  }

  @Get('listar')
  async listar() {
    return this.usuariosPermisosService.listar();
  }

  @Get(':id')
  async buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.usuariosPermisosService.buscarPorId(id);
  }

  @Put('actualizar/:id')
  async actualizar(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateUsuarioPermisoDto) {
    return this.usuariosPermisosService.actualizar(id, data);
  }

  @Delete('eliminar/:id')
  async eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.usuariosPermisosService.eliminar(id);
  }
}
