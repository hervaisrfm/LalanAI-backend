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

@Entity('prediction_trafic')
export class PredictionTrafic {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'route_id' })
  route_id: number;

  @Column({ type: 'enum', enum: CongestionLevel, name: 'niveau_prevu' })
  niveau_prevu: CongestionLevel;

  @Column({
    name: 'pourcentage_prevu',
    type: 'numeric',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  pourcentage_prevu: number;

  @Column({ name: 'heure_prediction', type: 'timestamp' })
  heure_prediction: Date;

  @CreateDateColumn({ name: 'date_generation' })
  date_generation: Date;

  @ManyToOne(() => Route, (route) => route.predictions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'route_id' })
  route: Route;
}
