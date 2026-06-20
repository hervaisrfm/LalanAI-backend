import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Utilisateur } from '../../utilisateur/entities/utilisateur.entity';
import { Route } from '../../routes/entities/route.entity';
import { Camera } from '../../cameras/entities/camera.entity';

@Entity('villes')
export class Ville {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ length: 100 })
  nom: string;

  @Column({ length: 100 })
  pays: string;

  @Column('float', { nullable: true })
  latitude: number;

  @Column('float', { nullable: true })
  longitude: number;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @OneToMany(() => Utilisateur, (utilisateur) => utilisateur.ville)
  utilisateurs: Utilisateur[];

  @OneToMany(() => Route, (route) => route.ville)
  routes: Route[];

  @OneToMany(() => Camera, (camera) => camera.ville)
  cameras: Camera[];
}
