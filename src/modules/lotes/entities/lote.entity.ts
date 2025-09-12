import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Surco } from '../../surcos/entities/surco.entity';


@Entity('lotes')
export class Lote {
@PrimaryGeneratedColumn({ name: 'Id_Lote' })
id: number;


@Column({ name: 'Longitud', type: 'decimal', precision: 10, scale: 0, nullable: true })
longitud: string;


@Column({ name: 'Localizacion', type: 'int', nullable: true })
localizacion: number;


@Column({ name: 'Nombre', length: 100, nullable: true })
nombre: string;


@Column({ name: 'Latitud', type: 'decimal', precision: 10, scale: 0, nullable: true })
latitud: string;


@Column({ name: 'Area', type: 'decimal', precision: 10, scale: 0, nullable: true })
area: string;


 @OneToMany(() => Surco, (surco) => surco.lote)
  surcos: Surco[];
}