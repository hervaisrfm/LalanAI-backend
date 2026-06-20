/* eslint-disable @typescript-eslint/no-unsafe-return */
// src/cameras/entities/camera.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { CameraStatus } from '../../common/enums/camera-status.enum';
import { Ville } from '../../villes/entities/ville.entity';
import { Congestion } from '../../congestion/entities/congestion.entity';

@Entity('cameras')
export class Camera {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ length: 150 })
  nom: string;

  @Column('text', { nullable: true })
  adresse: string | null;

  @Column('float', { nullable: true })
  latitude: number | null;

  @Column('float', { nullable: true })
  longitude: number | null;

  @Column({ type: 'enum', enum: CameraStatus, default: CameraStatus.ACTIVE })
  statut: CameraStatus;

  @Column({ name: 'ville_id' })
  ville_id: number;

  @ManyToOne(() => Ville, (ville: Ville) => ville.cameras, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'ville_id' })
  ville: Ville;

  @OneToMany(() => Congestion, (congestion: Congestion) => congestion.camera)
  congestions: Congestion[];
}
