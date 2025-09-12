import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import * as bcrypt from 'bcryptjs'; // para la contraseña
dotenv.config();

import { TipoUsuario } from '../modules/tipo_usuario/entities/tipo_usuario.entity';
import { Modulo } from '../modules/modulos/entities/modulo.entity';
import { Permiso } from '../modules/permisos/entities/permiso.entity';
import { RolPermiso } from '../modules/rol_permiso/entities/rol_permiso.entity';
import { Usuario } from '../modules/usuarios/entities/usuario.entity'; // Asegúrate de importar bien
import { UsuarioPermiso } from 'src/modules/usuarios_permisos/entities/usuarios_permiso.entity';
import { Actividad } from 'src/modules/actividades/entities/actividade.entity';
import { Cultivo } from 'src/modules/cultivos/entities/cultivo.entity';
import { TipoCultivo } from 'src/modules/tipo_cultivo/entities/tipo_cultivo.entity';
import { Produccion } from 'src/modules/producciones/entities/produccione.entity';
import { Venta } from 'src/modules/ventas/entities/venta.entity';
import { Gasto } from 'src/modules/gastos_produccion/entities/gastos_produccion.entity';
import { Surco } from 'src/modules/surcos/entities/surco.entity';
import { TipoSensor } from 'src/modules/tipo_sensor/entities/tipo_sensor.entity';
import { Sensor } from 'src/modules/sensores/entities/sensore.entity';
import { InformacionSensor } from 'src/modules/informacion_sensor/entities/informacion_sensor.entity';
import { Lote } from 'src/modules/lotes/entities/lote.entity';
import { CultivoEpa } from 'src/modules/cultivos_epa/entities/cultivos_epa.entity';
import { Epa } from 'src/modules/epa/entities/epa.entity';
import { Tratamiento } from 'src/modules/tratamientos/entities/tratamiento.entity';
import { EpaTratamiento } from 'src/modules/epa_tratamiento/entities/epa_tratamiento.entity';
import { ActividadMaterial } from 'src/modules/actividades_materiales/entities/actividades_materiale.entity';
import { Material } from 'src/modules/materiales/entities/materiale.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [
    TipoUsuario,
    Modulo,
    Permiso,
    RolPermiso,
    Usuario,
    UsuarioPermiso,
    Actividad,
    Cultivo,
    TipoCultivo,
    Produccion,
    Venta,
    Gasto,
    Surco,
    TipoSensor,
    Sensor,
    InformacionSensor,
    Lote,
    CultivoEpa,
    Epa,
    Tratamiento,
    EpaTratamiento,
    ActividadMaterial,
    Material,
  ],
  synchronize: false,
});

async function run() {
  await AppDataSource.initialize();

  const tipoRepo = AppDataSource.getRepository(TipoUsuario);
  const moduloRepo = AppDataSource.getRepository(Modulo);
  const permisoRepo = AppDataSource.getRepository(Permiso);
  const rolPermisoRepo = AppDataSource.getRepository(RolPermiso);
  const usuarioRepo = AppDataSource.getRepository(Usuario);

  // 1) Roles
  const roles = ['Admin', 'Instructor', 'Aprendiz', 'Pasante', 'Invitado'];
  const rolesMap: Record<string, TipoUsuario> = {};
  for (const nombre of roles) {
    let r = await tipoRepo.findOne({ where: { nombre } });
    if (!r) {
      r = tipoRepo.create({ nombre, descripcion: `${nombre} del sistema` });
      r = await tipoRepo.save(r);
    }
    rolesMap[nombre] = r;
  }

  // 2) Módulos
  const modulosSeed = [
    { nombre: 'Actividades', descripcion: 'Gestión de actividades' },
    { nombre: 'Usuarios', descripcion: 'Gestión de usuarios' },
    { nombre: 'Cultivos', descripcion: 'Gestión de cultivos' },
    { nombre: 'Fitosanitario', descripcion: 'Gestión de Epa y Tratamientos' },
    { nombre: 'Iot', descripcion: 'Gestión de Sensores' },
    { nombre: 'Perfil', descripcion: 'Gestión de Perfil de Usuario' },
    { nombre: 'Finanzas', descripcion: 'Gestión de Finanzas' },
    { nombre: 'Inicio', descripcion: 'Inicio' },
    { nombre: 'Inventario', descripcion: 'Gestión de Inventario' },
  ];
  const modulosMap: Record<string, Modulo> = {};
  for (const m of modulosSeed) {
    let mod = await moduloRepo.findOne({ where: { nombre: m.nombre } });
    if (!mod) mod = await moduloRepo.save(moduloRepo.create(m));
    modulosMap[m.nombre] = mod;
  }

  // 3) Permisos
  const permisosSeed = [

    //Actividades
    { nombre: 'Registrar_Actividad',descripcion: 'Crear',modulo: 'Actividades',},
    { nombre: 'Listar_Actividades',descripcion: 'Listar',modulo: 'Actividades',},
    { nombre: 'Actualizar_Actividad',descripcion: 'Editar',modulo: 'Actividades',},
    { nombre: 'Eliminar_Actividad',descripcion: 'Eliminar',modulo: 'Actividades',},

    //Fitosanitario
    { nombre: 'Crear_Epa', descripcion: 'Crear', modulo: 'Fitosanitario' },
    { nombre: 'Listar_Epa', descripcion: 'Listar', modulo: 'Fitosanitario' },
    { nombre: 'Actualizar_Epa', descripcion: 'Editar', modulo: 'Fitosanitario' },
    { nombre: 'Eliminar_Epa', descripcion: 'Eliminar', modulo: 'Fitosanitario' },

    { nombre: 'Crear_Tratamiento', descripcion: 'Crear', modulo: 'Fitosanitario' },
    { nombre: 'Listar_Tratamiento', descripcion: 'Listar', modulo: 'Fitosanitario' },
    { nombre: 'Actualizar_Tratamiento', descripcion: 'Editar', modulo: 'Fitosanitario' },
    { nombre: 'Eliminar_Tratamiento', descripcion: 'Eliminar', modulo: 'Fitosanitario' },

    //Usuarios
    { nombre: 'Crear_Usuario', descripcion: 'Crear', modulo: 'Usuarios' },
    { nombre: 'Listar_Usuarios', descripcion: 'Listar', modulo: 'Usuarios' },
    { nombre: 'Actualizar_Usuario', descripcion: 'Editar', modulo: 'Usuarios' },
    { nombre: 'Eliminar_Usuario', descripcion: 'Eliminar', modulo: 'Usuarios' },
    { nombre: 'Buscar_Usuario', descripcion: 'Buscar', modulo: 'Usuarios' },

    //Perfil y Login
    { nombre: 'Ver_Perfil', descripcion: 'Ver Perfil', modulo: 'Perfil' },
    { nombre: 'Actualizar_Perfil', descripcion: 'Actualizar Perfil', modulo: 'Perfil' },
    { nombre: 'Actualizar_Contraseña', descripcion: 'Actualizar Contraseña', modulo: 'Perfil' },

    //Inicio
    { nombre: 'Ver_Dashboard', descripcion: 'Ver Dashboard', modulo: 'Inicio' },

    //Iot
    { nombre: 'Listar_Sensores', descripcion: 'Listar', modulo: 'Iot' },
    { nombre: 'Crear_Sensor', descripcion: 'Crear', modulo: 'Iot' },
    { nombre: 'Eliminar_Sensor', descripcion: 'Eliminar', modulo: 'Iot' },
    { nombre: 'Actualizar_Sensor', descripcion: 'Actualizar', modulo: 'Iot' },
    { nombre: 'Ver_Informacion_Sensor', descripcion: 'Ver Informacion', modulo: 'Iot' },
    { nombre: 'Listar_TipoSensores', descripcion: 'Listar', modulo: 'Iot' },
    { nombre: 'Crear_TipoSensor', descripcion: 'Crear', modulo: 'Iot' },
    { nombre: 'Eliminar_TipoSensor', descripcion: 'Eliminar', modulo: 'Iot' },
    { nombre: 'Actualizar_TipoSensor', descripcion: 'Actualizar', modulo: 'Iot' },

    //Finanzas
    { nombre: 'Listar_Producciones', descripcion: 'Listar', modulo: 'Finanzas' },
    { nombre: 'Crear_Produccion', descripcion: 'Crear', modulo: 'Finanzas' },
    { nombre: 'Eliminar_Produccion', descripcion: 'Eliminar', modulo: 'Finanzas' },
    { nombre: 'Actualizar_Produccion', descripcion: 'Actualizar', modulo: 'Finanzas' },
    { nombre: 'Listar_Ventas', descripcion: 'Listar', modulo: 'Finanzas' },
    { nombre: 'Crear_Venta', descripcion: 'Crear', modulo: 'Finanzas' },

    { nombre: 'Eliminar_Venta', descripcion: 'Eliminar', modulo: 'Finanzas' },
    { nombre: 'Actualizar_Venta', descripcion: 'Actualizar', modulo: 'Finanzas' },
    { nombre: 'Listar_Gastos', descripcion: 'Listar', modulo: 'Finanzas' },
    { nombre: 'Crear_Gasto', descripcion: 'Crear', modulo: 'Finanzas' },
    { nombre: 'Eliminar_Gasto', descripcion: 'Eliminar', modulo: 'Finanzas' },
    { nombre: 'Actualizar_Gasto', descripcion: 'Actualizar', modulo: 'Finanzas' },


    //Cultivos
    { nombre: 'Crear_Cultivo', descripcion: 'Crear', modulo: 'Cultivos' },
    { nombre: 'Listar_Cultivos', descripcion: 'Listar', modulo: 'Cultivos' },
    { nombre: 'Actualizar_Cultivo', descripcion: 'Editar', modulo: 'Cultivos' },
    { nombre: 'Eliminar_Cultivo', descripcion: 'Eliminar', modulo: 'Cultivos' },

    { nombre: 'Listar_Lotes', descripcion: 'Listar', modulo: 'Cultivos' },
    { nombre: 'Crear_Lote', descripcion: 'Crear', modulo: 'Cultivos' },
    { nombre: 'Eliminar_Lote', descripcion: 'Eliminar', modulo: 'Cultivos' },
    { nombre: 'Actualizar_Lote', descripcion: 'Actualizar', modulo: 'Cultivos' },

    { nombre: 'Listar_Surcos', descripcion: 'Listar', modulo: 'Cultivos' },
    { nombre: 'Crear_Surco', descripcion: 'Crear', modulo: 'Cultivos' },
    { nombre: 'Eliminar_Surco', descripcion: 'Eliminar', modulo: 'Cultivos' },
    { nombre: 'Actualizar_Surco', descripcion: 'Actualizar', modulo: 'Cultivos' },

    { nombre: 'Listar_TipoCultivos', descripcion: 'Listar', modulo: 'Cultivos' },
    { nombre: 'Crear_TipoCultivo', descripcion: 'Crear', modulo: 'Cultivos' },
    { nombre: 'Eliminar_TipoCultivo', descripcion: 'Eliminar', modulo: 'Cultivos' },
    { nombre: 'Actualizar_TipoCultivo', descripcion: 'Actualizar', modulo: 'Cultivos' },

    //Inventario

    { nombre: 'Listar_Materiales', descripcion: 'Listar', modulo: 'Inventario' },
    { nombre: 'Crear_Material', descripcion: 'Crear', modulo: 'Inventario' },
    { nombre: 'Eliminar_Material', descripcion: 'Eliminar', modulo: 'Inventario' },
    { nombre: 'Actualizar_Material', descripcion: 'Actualizar', modulo: 'Inventario' },

    { nombre: 'Listar_ActividadesMateriales', descripcion: 'Listar', modulo: 'Inventario' },
    { nombre: 'Crear_ActividadMaterial', descripcion: 'Crear', modulo: 'Inventario' },
    { nombre: 'Eliminar_ActividadMaterial', descripcion: 'Eliminar', modulo: 'Inventario' },
    { nombre: 'Actualizar_ActividadMaterial', descripcion: 'Actualizar', modulo: 'Inventario' },


  ];

  const permsMap: Record<string, Permiso> = {};
  for (const p of permisosSeed) {
    const modulo = modulosMap[p.modulo];
    let found = await permisoRepo.findOne({ where: { nombre: p.nombre } });
    if (!found) {
      found = permisoRepo.create({
        nombre: p.nombre,
        descripcion: p.descripcion,
        modulo,
      });
      found = await permisoRepo.save(found);
    }
    permsMap[p.nombre] = found;
  }

  // 4) Asignaciones por rol
  const asignaciones: Record<string, string[]> = {
    Admin: permisosSeed.map((p) => p.nombre),
    Instructor: ["Actualizar_Contraseña",],
    Aprendiz: ["Actualizar_Contraseña",],
    Pasante: ["Actualizar_Contraseña",],
    Invitado: ["Actualizar_Contraseña",],
  };

  for (const [rolNombre, permNames] of Object.entries(asignaciones)) {
    const rol = rolesMap[rolNombre];
    for (const permName of permNames) {
      const permiso = permsMap[permName];
      const exists = await rolPermisoRepo.findOne({
        where: { tipoUsuario: { id: rol.id }, permiso: { id: permiso.id } },
        relations: ['tipoUsuario', 'permiso'],
      });
      if (!exists) {
        await rolPermisoRepo.save(
          rolPermisoRepo.create({
            tipoUsuario: { id: rol.id },
            permiso: { id: permiso.id },
          }),
        );
      }
    }
  }

  // 5) Usuario admin por defecto
  const adminExists = await usuarioRepo.findOne({
    where: { identificacion: 1 },
  });

  if (!adminExists) {
    const rawPassword = process.env.ADMIN_PASSWORD || 'admin123'; // fallback si no está en el .env
    const passwordHash = await bcrypt.hash(rawPassword, 10);

    const adminUser = usuarioRepo.create({
      Tipo_Identificacion: 'CC',
      identificacion: Number(process.env.ADMIN_IDENTIFICACION),
      nombre: process.env.ADMIN_NOMBRE,
      apellidos: process.env.ADMIN_APELLIDOS,
      correo: process.env.ADMIN_EMAIL,
      telefono: process.env.ADMIN_TELEFONO,
      passwordHash,
      tipoUsuario: rolesMap['Admin'],
    });

    await usuarioRepo.save(adminUser);
    console.log(`✅ Usuario admin creado (user: admin, pass: ${rawPassword})`);
  }

  console.log('✅ Seed completado');
  await AppDataSource.destroy();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
