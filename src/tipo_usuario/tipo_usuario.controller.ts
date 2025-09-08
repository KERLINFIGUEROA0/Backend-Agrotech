import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { TipoUsuarioService } from './tipo_usuario.service';
import { CreateTipoUsuarioDto } from './dto/create-tipo_usuario.dto';
import { UpdateTipoUsuarioDto } from './dto/update-tipo_usuario.dto';

@Controller('tipo-usuario')
export class TipoUsuarioController {
  constructor(private readonly tipoUsuarioService: TipoUsuarioService) {}

  @Post('crear')
  async crear(@Body() data: CreateTipoUsuarioDto) {
    return this.tipoUsuarioService.crear(data);
  }

  @Get('listar')
  async listar() {
    return this.tipoUsuarioService.listar();
  }

  @Get(':id')
  async buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.tipoUsuarioService.buscarPorId(id);
  }

  @Put('actualizar/:id')
  async actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateTipoUsuarioDto,
  ) {
    return this.tipoUsuarioService.actualizar(id, data);
  }

  @Delete('eliminar/:id')
  async eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.tipoUsuarioService.eliminar(id);
  }
}
