// src/utilisateur/entities/utilisateur.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Role } from '../../common/enums/role.enum';
import { Ville } from '../../villes/entities/ville.entity';
import { Incident } from '../../incidents/entities/incident.entity';
import { ItineraireFavori } from '../../itineraire-favori/entities/itineraire-favori.entity';
import { Notification } from '../../notifications/entities/notification.entity';
import { RechercheTrajet } from '../../recherche-trajet/entities/recherche-trajet.entity';

@Entity('utilisateurs')
export class Utilisateur {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ length: 100 })
  nom: string;

  @Column({ length: 100 })
  prenom: string;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ name: 'mot_de_passe', length: 255, select: false })
  mot_de_passe: string;

  @Column({ type: 'enum', enum: Role, default: Role.USER })
  role: Role;

  @Column({ name: 'ville_id', nullable: true })
  ville_id: number | null;

  @ManyToOne(() => Ville, (ville) => ville.utilisateurs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'ville_id' })
  ville: Ville | null;

  @CreateDateColumn({ name: 'date_creation' })
  date_creation: Date;

  @OneToMany(() => Incident, (incident) => incident.utilisateur)
  incidents: Incident[];

  @OneToMany(() => ItineraireFavori, (itineraire) => itineraire.utilisateur)
  itineraireFavoris: ItineraireFavori[];

  @OneToMany(() => Notification, (notification) => notification.utilisateur)
  notifications: Notification[];

  @OneToMany(() => RechercheTrajet, (recherche) => recherche.utilisateur)
  recherches: RechercheTrajet[];
}
