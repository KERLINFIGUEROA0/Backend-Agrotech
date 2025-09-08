import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { join } from 'path';

dotenv.config();

import { Actividad } from './src/actividades/entities/actividade.entity';
import { ActividadMaterial } from './src/actividades_materiales/entities/actividades_materiale.entity';
import { Cultivo } from './src/cultivos/entities/cultivo.entity';
import { Epa } from './src/epa/entities/epa.entity';
import { Gasto } from './src/gastos_produccion/entities/gastos_produccion.entity';
import { InformacionSensor } from './src/informacion_sensor/entities/informacion_sensor.entity';
import { Lote } from './src/lotes/entities/lote.entity';
import { Material } from './src/materiales/entities/materiale.entity';
import { Produccion } from './src/producciones/entities/produccione.entity';
import { Sensor } from './src/sensores/entities/sensore.entity';
import { Surco } from './src/surcos/entities/surco.entity';
import { TipoCultivo } from './src/tipo_cultivo/entities/tipo_cultivo.entity';
import { TipoSensor } from './src/tipo_sensor/entities/tipo_sensor.entity';
import { TipoUsuario } from './src/tipo_usuario/entities/tipo_usuario.entity';
import { Tratamiento } from './src/tratamientos/entities/tratamiento.entity';
import { Usuario } from './src/usuarios/entities/usuario.entity';
import { Venta } from './src/ventas/entities/venta.entity';
import { CultivoEpa } from './src/cultivos_epa/entities/cultivos_epa.entity';
import { EpaTratamiento } from './src/epa_tratamiento/entities/epa_tratamiento.entity';
import { RolPermiso } from './src/rol_permiso/entities/rol_permiso.entity';
import { Permiso } from './src/permisos/entities/permiso.entity';
import { UsuarioPermiso } from './src/usuarios_permisos/entities/usuarios_permiso.entity';

// Detecta si estamos en dist (compilado JS) o src (TS)
const isCompiled = __dirname.includes('dist');

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [
    Actividad,
    ActividadMaterial,
    Cultivo,
    Epa,
    Gasto,
    InformacionSensor,
    Lote,
    Material,
    Produccion,
    Sensor,
    Surco,
    TipoCultivo,
    TipoSensor,
    TipoUsuario,
    Tratamiento,
    Usuario,
    Venta,
    EpaTratamiento,
    CultivoEpa,
    RolPermiso,
    Permiso,
    UsuarioPermiso,
  ],
  migrations: [
    isCompiled
      ? join(__dirname, 'migrations', '*.js') // producción
      : join(__dirname, 'migrations', '*.ts'), // desarrollo
  ],
  synchronize: false,
});
