// app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppDataSource } from '../typeorm.config';

//Modulos
import { ActividadesModule } from './actividades/actividades.module';
import { ActividadesMaterialesModule } from './actividades_materiales/actividades_materiales.module';
import { CultivosModule } from './cultivos/cultivos.module';
import { EpaModule } from './epa/epa.module';
import { GastosProduccionModule } from './gastos_produccion/gastos_produccion.module';
import { InformacionSensorModule } from './informacion_sensor/informacion_sensor.module';
import { LotesModule } from './lotes/lotes.module';
import { MaterialesModule } from './materiales/materiales.module';
import { ProduccionesModule } from './producciones/producciones.module';
import { SensoresModule } from './sensores/sensores.module';
import { SurcosModule } from './surcos/surcos.module';
import { TipoCultivoModule } from './tipo_cultivo/tipo_cultivo.module';
import { TipoSensorModule } from './tipo_sensor/tipo_sensor.module';
import { TipoUsuarioModule } from './tipo_usuario/tipo_usuario.module';
import { TratamientosModule } from './tratamientos/tratamientos.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { VentasModule } from './ventas/ventas.module';
import { EpaTratamientoModule } from './epa_tratamiento/epa_tratamiento.module';
import { CultivosEpaModule } from './cultivos_epa/cultivos_epa.module';
import { RolPermisoModule } from './rol_permiso/rol_permiso.module';
import { PermisosModule } from './permisos/permisos.module';
import { UsuariosPermisosModule } from './usuarios_permisos/usuarios_permisos.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      ...AppDataSource.options,
    }),

    ActividadesModule,
    ActividadesMaterialesModule,
    CultivosModule,
    EpaModule,
    GastosProduccionModule,
    InformacionSensorModule,
    LotesModule,
    MaterialesModule,
    ProduccionesModule,
    SensoresModule,
    SurcosModule,
    TipoCultivoModule,
    TipoSensorModule,
    TipoUsuarioModule,
    TratamientosModule,
    UsuariosModule,
    VentasModule,
    EpaTratamientoModule,
    CultivosEpaModule,
    RolPermisoModule,
    PermisosModule,
    UsuariosPermisosModule,
  ],
  providers:[],
  controllers:[]
})
export class AppModule {}
