import { Controller, Post, Get, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { RolPermisosService } from './rol_permiso.service';
import { CreateRolPermisoDto } from './dto/create-rol_permiso.dto';
import { UpdateRolPermisoDto } from './dto/update-rol_permiso.dto';

@Controller('rol-permisos')
export class RolPermisoController {
  constructor(private readonly service: RolPermisosService) {}

  @Post('crear')
  crear(@Body() data: CreateRolPermisoDto) {
    return this.service.crear(data);
  }

  @Get('listar')
  listar() {
    return this.service.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.service.buscarPorId(id);
  }

  @Put('actualizar/:id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateRolPermisoDto,
  ) {
    return this.service.actualizar(id, data);
  }

  @Delete('eliminar/:id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.service.eliminar(id);
  }
}
