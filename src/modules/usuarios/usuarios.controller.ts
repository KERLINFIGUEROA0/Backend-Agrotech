import {
  Controller,
  UseGuards,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  HttpException,
  HttpStatus,
  Req,
} from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { PermisosGuard } from 'src/auth/permisos.guard';
import { Permisos } from '../../auth/permisos.decorator';

@Controller('usuarios')
@UseGuards(JwtAuthGuard, PermisosGuard)
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  // Crear usuario
  @Post('crear')
  @Permisos('Crear_Usuario')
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
        {
          success: false,
          message: 'Error al registrar el usuario',
          error: error.message,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  // Buscar todos
  @Get()
  async buscarTodos() {
    try {
      const usuarios = await this.usuariosService.buscarTodos();
      return {
        success: true,
        message:
          usuarios.length > 0
            ? 'Lista de usuarios obtenida'
            : 'No hay usuarios registrados',
        data: usuarios,
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: 'Error al listar usuarios',
          error: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Buscar por ID
  @Permisos('Buscar_Usuario')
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
        {
          success: false,
          message: `Usuario con id ${id} no encontrado`,
          error: error.message,
        },
        HttpStatus.NOT_FOUND,
      );
    }
  }

  // Actualizar
  @Permisos('Actualizar_Usuario')
  @Put('actualizar/:id')
  async actualizar(@Param('id') id: number, @Body() data: UpdateUsuarioDto) {
    try {
      const usuario = await this.usuariosService.actualizar(id, data);
      return {
        success: true,
        message: `Usuario con id ${id} actualizado exitosamente`,
        data: usuario,
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: `Error al actualizar el usuario con id ${id}`,
          error: error.message,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  // Eliminar
  @Permisos('Eliminar_Usuario')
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
        {
          success: false,
          message: `Error al eliminar el usuario con id ${id}`,
          error: error.message,
        },
        HttpStatus.NOT_FOUND,
      );
    }
  }

  // Buscar por identificación
  @Permisos('Buscar_Usuario_Id')
  @Get('identificacion/:identificacion')
  async findByIdentificacion(@Param('identificacion') identificacion: string) {
    try {
      const usuario =
        await this.usuariosService.findByIdentificacion(identificacion);

      if (!usuario) {
        throw new HttpException(
          {
            success: false,
            message: 'Usuario no encontrado',
          },
          HttpStatus.NOT_FOUND,
        );
      }

      return {
        success: true,
        message: 'Usuario encontrado',
        data: usuario,
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: 'Error al buscar usuario',
          error: error.message,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  // Cambiar contraseña (usuario logueado)
  @Permisos('Actualizar_Contraseña')
  @Put('cambiar')
  async cambiarPassword(
    @Req() req,
    @Body('actual') actual: string,
    @Body('nueva') nueva: string,
  ) {
    return this.usuariosService.cambiarPassword(req.user.id, actual, nueva);
  }
}
