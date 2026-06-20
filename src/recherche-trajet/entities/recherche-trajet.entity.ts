import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Utilisateur } from '../../utilisateur/entities/utilisateur.entity';

@Entity('recherche_trajet')
export class RechercheTrajet {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'utilisateur_id', nullable: true })
  utilisateur_id: number;

  @Column({ length: 255 })
  depart: string;

  @Column({ length: 255 })
  arrivee: string;

  @CreateDateColumn({ name: 'date_recherche' })
  date_recherche: Date;

  @ManyToOne(() => Utilisateur, (utilisateur) => utilisateur.recherches, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'utilisateur_id' })
  utilisateur: Utilisateur;
}
