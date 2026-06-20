// src/incidents/entities/incident.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { IncidentType } from '../../common/enums/incident-type.enum';
import { IncidentStatus } from '../../common/enums/incident-status.enum';
import { Utilisateur } from '../../utilisateur/entities/utilisateur.entity';

@Entity('incidents')
export class Incident {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'enum', enum: IncidentType })
  type: IncidentType;

  @Column('text', { nullable: true })
  description: string;

  @Column('float')
  latitude: number;

  @Column('float')
  longitude: number;

  @Column({ length: 500, nullable: true })
  photo: string;

  @Column({ type: 'enum', enum: IncidentStatus, default: IncidentStatus.ACTIF })
  statut: IncidentStatus;

  @Column({ name: 'utilisateur_id' })
  utilisateur_id: number;

  @CreateDateColumn({ name: 'date_creation' })
  date_creation: Date;

  @ManyToOne(() => Utilisateur, (utilisateur) => utilisateur.incidents, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'utilisateur_id' })
  utilisateur: Utilisateur;
}
