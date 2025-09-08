import { Controller, Get, Post, Body, Param, Put, Delete, HttpException, HttpStatus } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  async crear(@Body() data: CreateUsuarioDto) {
    try {
      const usuario = await this.usuariosService.crear(data);
      return {
        success: true,
        message: 'Usuario registrado exitosamente',
        data: usuario,
      };
    } catch (error) {
      throw new HttpException(
        { success: false, message: 'Error al registrar el usuario', error: error.message },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get()
  async buscarTodos() {
    try {
      const usuarios = await this.usuariosService.buscarTodos();
      return {
        success: true,
        message: usuarios.length > 0 ? 'Lista de usuarios obtenida' : 'No hay usuarios registrados',
        data: usuarios,
      };
    } catch (error) {
      throw new HttpException(
        { success: false, message: 'Error al listar usuarios', error: error.message },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('buscar/:id')
  async buscarPorId(@Param('id') id: number) {
    try {
      const usuario = await this.usuariosService.buscarPorId(id);
      return {
        success: true,
        message: `Usuario con id ${id} encontrado`,
        data: usuario,
      };
    } catch (error) {
      throw new HttpException(
        { success: false, message: ` Usuario con id ${id} no encontrado`, error: error.message },
        HttpStatus.NOT_FOUND,
      );
    }
  }

  @Put('actualizar/:id')
  async actualizar(@Param('id') id: number, @Body() data: UpdateUsuarioDto) {
    try {
      const usuario = await this.usuariosService.actualizar(id, data);
      return {
        success: true,
        message: ` Usuario con id ${id} actualizado exitosamente`,
        data: usuario,
      };
    } catch (error) {
      throw new HttpException(
        { success: false, message: `Error al actualizar el usuario con id ${id}`, error: error.message },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Delete('eliminar/:id')
  async eliminar(@Param('id') id: number) {
    try {
      await this.usuariosService.eliminar(id);
      return {
        success: true,
        message: `Usuario con id ${id} eliminado exitosamente`,
      };
    } catch (error) {
      throw new HttpException(
        { success: false, message: `Error al eliminar el usuario con id ${id}`, error: error.message },
        HttpStatus.NOT_FOUND,
      );
    }
  }
}
