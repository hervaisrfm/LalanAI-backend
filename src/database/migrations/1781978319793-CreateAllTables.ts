import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAllTables1781978319793 implements MigrationInterface {
    name = 'CreateAllTables1781978319793'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."incidents_type_enum" AS ENUM('ACCIDENT', 'PANNE', 'TRAVAUX', 'INONDATION', 'ROUTE_BLOQUEE', 'MANIFESTATION')`);
        await queryRunner.query(`CREATE TYPE "public"."incidents_statut_enum" AS ENUM('ACTIF', 'RESOLU')`);
        await queryRunner.query(`CREATE TABLE "incidents" ("id" SERIAL NOT NULL, "type" "public"."incidents_type_enum" NOT NULL, "description" text, "latitude" double precision NOT NULL, "longitude" double precision NOT NULL, "photo" character varying(500), "statut" "public"."incidents_statut_enum" NOT NULL DEFAULT 'ACTIF', "utilisateur_id" integer NOT NULL, "date_creation" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_ccb34c01719889017e2246469f9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "itineraire_favori" ("id" SERIAL NOT NULL, "utilisateur_id" integer NOT NULL, "point_depart" character varying(255) NOT NULL, "point_arrivee" character varying(255) NOT NULL, "latitude_depart" double precision, "longitude_depart" double precision, "latitude_arrivee" double precision, "longitude_arrivee" double precision, "date_creation" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_802125d915bdd995aca6cea8e75" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "notifications" ("id" SERIAL NOT NULL, "utilisateur_id" integer NOT NULL, "titre" character varying(255) NOT NULL, "message" text NOT NULL, "lu" boolean NOT NULL DEFAULT false, "date_envoi" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_6a72c3c0f683f6462415e653c3a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "recherche_trajet" ("id" SERIAL NOT NULL, "utilisateur_id" integer, "depart" character varying(255) NOT NULL, "arrivee" character varying(255) NOT NULL, "date_recherche" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_b4fda98adb8fc908bf3822e5c5f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."utilisateurs_role_enum" AS ENUM('USER', 'POLICIER', 'COMMUNE', 'ADMIN')`);
        await queryRunner.query(`CREATE TABLE "utilisateurs" ("id" SERIAL NOT NULL, "nom" character varying(100) NOT NULL, "prenom" character varying(100) NOT NULL, "email" character varying(255) NOT NULL, "mot_de_passe" character varying(255) NOT NULL, "role" "public"."utilisateurs_role_enum" NOT NULL DEFAULT 'USER', "ville_id" integer, "date_creation" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_6b14325a486fe68d16aa889e4dc" UNIQUE ("email"), CONSTRAINT "PK_d3c39b551c51a0bdc76e07b9197" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."cameras_statut_enum" AS ENUM('ACTIVE', 'PANNE', 'MAINTENANCE')`);
        await queryRunner.query(`CREATE TABLE "cameras" ("id" SERIAL NOT NULL, "nom" character varying(150) NOT NULL, "adresse" text, "latitude" double precision, "longitude" double precision, "statut" "public"."cameras_statut_enum" NOT NULL DEFAULT 'ACTIVE', "ville_id" integer NOT NULL, CONSTRAINT "PK_88b40b9817f9f422121f861e1e8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."congestion_niveau_enum" AS ENUM('FAIBLE', 'MOYEN', 'FORT', 'CRITIQUE')`);
        await queryRunner.query(`CREATE TABLE "congestion" ("id" SERIAL NOT NULL, "route_id" integer NOT NULL, "camera_id" integer NOT NULL, "niveau" "public"."congestion_niveau_enum" NOT NULL, "pourcentage" numeric(5,2) NOT NULL, "nb_vehicules" integer, "date_mesure" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_cdc7efed8884a5493be83bb4db2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."prediction_trafic_niveau_prevu_enum" AS ENUM('FAIBLE', 'MOYEN', 'FORT', 'CRITIQUE')`);
        await queryRunner.query(`CREATE TABLE "prediction_trafic" ("id" SERIAL NOT NULL, "route_id" integer NOT NULL, "niveau_prevu" "public"."prediction_trafic_niveau_prevu_enum" NOT NULL, "pourcentage_prevu" numeric(5,2), "heure_prediction" TIMESTAMP NOT NULL, "date_generation" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_ace1acecb1a81f64ea0c08ce1ff" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "routes" ("id" SERIAL NOT NULL, "nom" character varying(255) NOT NULL, "longueur_km" numeric(10,2), "ville_id" integer NOT NULL, CONSTRAINT "PK_76100511cdfa1d013c859f01d8b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "villes" ("id" SERIAL NOT NULL, "nom" character varying(100) NOT NULL, "pays" character varying(100) NOT NULL, "latitude" double precision, "longitude" double precision, "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_d9fdbe6ff00f89c3052021d9824" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "incidents" ADD CONSTRAINT "FK_756d19a3df4edb2ab7c95344e12" FOREIGN KEY ("utilisateur_id") REFERENCES "utilisateurs"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "itineraire_favori" ADD CONSTRAINT "FK_ff36d4a70c74e85a3980cc8950a" FOREIGN KEY ("utilisateur_id") REFERENCES "utilisateurs"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "notifications" ADD CONSTRAINT "FK_ac86d3ab7a1928851fb24416c6e" FOREIGN KEY ("utilisateur_id") REFERENCES "utilisateurs"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recherche_trajet" ADD CONSTRAINT "FK_69c93dc0dc240ac591f32ef3dfc" FOREIGN KEY ("utilisateur_id") REFERENCES "utilisateurs"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utilisateurs" ADD CONSTRAINT "FK_c63ba61ed856855f0e0d912ae4d" FOREIGN KEY ("ville_id") REFERENCES "villes"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "cameras" ADD CONSTRAINT "FK_aa5e3d6127d7f05c56897eabde2" FOREIGN KEY ("ville_id") REFERENCES "villes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "congestion" ADD CONSTRAINT "FK_59a8d764d141405503ef66a1e6c" FOREIGN KEY ("route_id") REFERENCES "routes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "congestion" ADD CONSTRAINT "FK_929be19f12617b4fbd5b19e0a58" FOREIGN KEY ("camera_id") REFERENCES "cameras"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "prediction_trafic" ADD CONSTRAINT "FK_f7d91e600e25b26a87af9ffbaeb" FOREIGN KEY ("route_id") REFERENCES "routes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "routes" ADD CONSTRAINT "FK_645e2d54d1bd2339c1695a91b8d" FOREIGN KEY ("ville_id") REFERENCES "villes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "routes" DROP CONSTRAINT "FK_645e2d54d1bd2339c1695a91b8d"`);
        await queryRunner.query(`ALTER TABLE "prediction_trafic" DROP CONSTRAINT "FK_f7d91e600e25b26a87af9ffbaeb"`);
        await queryRunner.query(`ALTER TABLE "congestion" DROP CONSTRAINT "FK_929be19f12617b4fbd5b19e0a58"`);
        await queryRunner.query(`ALTER TABLE "congestion" DROP CONSTRAINT "FK_59a8d764d141405503ef66a1e6c"`);
        await queryRunner.query(`ALTER TABLE "cameras" DROP CONSTRAINT "FK_aa5e3d6127d7f05c56897eabde2"`);
        await queryRunner.query(`ALTER TABLE "utilisateurs" DROP CONSTRAINT "FK_c63ba61ed856855f0e0d912ae4d"`);
        await queryRunner.query(`ALTER TABLE "recherche_trajet" DROP CONSTRAINT "FK_69c93dc0dc240ac591f32ef3dfc"`);
        await queryRunner.query(`ALTER TABLE "notifications" DROP CONSTRAINT "FK_ac86d3ab7a1928851fb24416c6e"`);
        await queryRunner.query(`ALTER TABLE "itineraire_favori" DROP CONSTRAINT "FK_ff36d4a70c74e85a3980cc8950a"`);
        await queryRunner.query(`ALTER TABLE "incidents" DROP CONSTRAINT "FK_756d19a3df4edb2ab7c95344e12"`);
        await queryRunner.query(`DROP TABLE "villes"`);
        await queryRunner.query(`DROP TABLE "routes"`);
        await queryRunner.query(`DROP TABLE "prediction_trafic"`);
        await queryRunner.query(`DROP TYPE "public"."prediction_trafic_niveau_prevu_enum"`);
        await queryRunner.query(`DROP TABLE "congestion"`);
        await queryRunner.query(`DROP TYPE "public"."congestion_niveau_enum"`);
        await queryRunner.query(`DROP TABLE "cameras"`);
        await queryRunner.query(`DROP TYPE "public"."cameras_statut_enum"`);
        await queryRunner.query(`DROP TABLE "utilisateurs"`);
        await queryRunner.query(`DROP TYPE "public"."utilisateurs_role_enum"`);
        await queryRunner.query(`DROP TABLE "recherche_trajet"`);
        await queryRunner.query(`DROP TABLE "notifications"`);
        await queryRunner.query(`DROP TABLE "itineraire_favori"`);
        await queryRunner.query(`DROP TABLE "incidents"`);
        await queryRunner.query(`DROP TYPE "public"."incidents_statut_enum"`);
        await queryRunner.query(`DROP TYPE "public"."incidents_type_enum"`);
    }

}
