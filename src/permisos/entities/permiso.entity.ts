import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { RolPermiso } from "../../rol_permiso/entities/rol_permiso.entity";
import { UsuarioPermiso } from "../../usuarios_permisos/entities/usuarios_permiso.entity";

@Entity("permisos")
export class Permiso {
  @PrimaryGeneratedColumn({ name: "id_permiso" })
  id: number;

  @Column({ name: "nombre", type: "varchar", length: 50 })
  nombre: string;

  @Column({ name: "descripcion", type: "varchar", length: 150, nullable: true })
  descripcion: string;

  @OneToMany(() => RolPermiso, (rolPermiso) => rolPermiso.permiso)
  rolPermisos: RolPermiso[];

  @OneToMany(() => UsuarioPermiso, (usuarioPermiso) => usuarioPermiso.permiso)
  usuarioPermisos: UsuarioPermiso[];
}
