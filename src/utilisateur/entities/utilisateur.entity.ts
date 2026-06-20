import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Utilisateur {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nom: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ unique: true, nullable: true })
  telephone: string;

  @Column({ nullable: true })
  adresse: string;

  @Column({ nullable: true })
  photoProfil: string;

  @Column({ nullable: true })
  photoFace: string;

  @Column({ type: 'simple-json', nullable: true })
  faceEncoding: number[];
}
