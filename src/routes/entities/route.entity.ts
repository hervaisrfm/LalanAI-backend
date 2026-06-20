// src/routes/entities/route.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Ville } from '../../villes/entities/ville.entity';
import { Congestion } from '../../congestion/entities/congestion.entity';
import { PredictionTrafic } from '../../prediction-trafic/entities/prediction-trafic.entity';

@Entity('routes')
export class Route {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ length: 255 })
  nom: string;

  @Column({
    name: 'longueur_km',
    type: 'numeric',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  longueur_km: number | null;

  @Column({ name: 'ville_id' })
  ville_id: number;

  @ManyToOne(() => Ville, (ville: Ville) => ville.routes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'ville_id' })
  ville: Ville;

  @OneToMany(() => Congestion, (congestion: Congestion) => congestion.route)
  congestions: Congestion[];

  @OneToMany(
    () => PredictionTrafic,
    (prediction: PredictionTrafic) => prediction.route,
  )
  predictions: PredictionTrafic[];
}
/* eslint-enable @typescript-eslint/no-unsafe-return */
/* eslint-enable @typescript-eslint/no-unsafe-member-access */
