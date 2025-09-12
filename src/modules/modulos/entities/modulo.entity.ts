import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Permiso } from '../../permisos/entities/permiso.entity';

@Entity('modulos')
export class Modulo {
  @PrimaryGeneratedColumn({ name: 'id_modulo' })
  id: number;

  @Column({ name: 'nombre', length: 50 })
  nombre: string;

  @Column({ name: 'descripcion', length: 150, nullable: true })
  descripcion: string;

  @OneToMany(() => Permiso, (permiso) => permiso.modulo)
  permisos: Permiso[];
}
