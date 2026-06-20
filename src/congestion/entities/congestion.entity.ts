import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { CongestionLevel } from '../../common/enums/congestion-level.enum';
import { Route } from '../../routes/entities/route.entity';
import { Camera } from '../../cameras/entities/camera.entity';

@Entity('congestion')
export class Congestion {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'route_id' })
  route_id: number;

  @Column({ name: 'camera_id' })
  camera_id: number;

  @Column({ type: 'enum', enum: CongestionLevel })
  niveau: CongestionLevel;

  @Column({ type: 'numeric', precision: 5, scale: 2 })
  pourcentage: number;

  @Column({ name: 'nb_vehicules', nullable: true })
  nb_vehicules: number;

  @CreateDateColumn({ name: 'date_mesure' })
  date_mesure: Date;

  @ManyToOne(() => Route, (route) => route.congestions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'route_id' })
  route: Route;

  @ManyToOne(() => Camera, (camera) => camera.congestions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'camera_id' })
  camera: Camera;
}
