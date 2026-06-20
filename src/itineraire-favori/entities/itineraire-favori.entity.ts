// src/itineraire-favori/entities/itineraire-favori.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Utilisateur } from '../../utilisateur/entities/utilisateur.entity';

@Entity('itineraire_favori')
export class ItineraireFavori {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'utilisateur_id' })
  utilisateur_id: number;

  @Column({ name: 'point_depart', length: 255 })
  point_depart: string;

  @Column({ name: 'point_arrivee', length: 255 })
  point_arrivee: string;

  @Column({ name: 'latitude_depart', type: 'float', nullable: true })
  latitude_depart: number;

  @Column({ name: 'longitude_depart', type: 'float', nullable: true })
  longitude_depart: number;

  @Column({ name: 'latitude_arrivee', type: 'float', nullable: true })
  latitude_arrivee: number;

  @Column({ name: 'longitude_arrivee', type: 'float', nullable: true })
  longitude_arrivee: number;

  @CreateDateColumn({ name: 'date_creation' })
  date_creation: Date;

  @ManyToOne(
    () => Utilisateur,
    (utilisateur) => utilisateur.itineraireFavoris,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'utilisateur_id' })
  utilisateur: Utilisateur;
}
