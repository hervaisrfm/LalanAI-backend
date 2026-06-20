import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Utilisateur } from '../../utilisateur/entities/utilisateur.entity';

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'utilisateur_id' })
  utilisateur_id: number;

  @Column({ length: 255 })
  titre: string;

  @Column('text')
  message: string;

  @Column({ default: false })
  lu: boolean;

  @CreateDateColumn({ name: 'date_envoi' })
  date_envoi: Date;

  @ManyToOne(() => Utilisateur, (utilisateur) => utilisateur.notifications, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'utilisateur_id' })
  utilisateur: Utilisateur;
}
