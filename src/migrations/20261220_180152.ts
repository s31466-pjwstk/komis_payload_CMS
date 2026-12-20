import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "vehicles_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"features_id" integer
  );
  
  CREATE TABLE "features" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"section_name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "vehicles_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vehicles_features" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "vehicles_features_items" CASCADE;
  DROP TABLE "vehicles_features" CASCADE;
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DEFAULT 'Szkic'::text;
  DROP TYPE "public"."enum_vehicles_status";
  CREATE TYPE "public"."enum_vehicles_status" AS ENUM('Aktywne', 'Szkic', 'Nieaktywne (samochód sprzedany)');
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DEFAULT 'Szkic'::"public"."enum_vehicles_status";
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DATA TYPE "public"."enum_vehicles_status" USING "status"::"public"."enum_vehicles_status";
  ALTER TABLE "vehicles" ALTER COLUMN "fuel_type" SET DATA TYPE text;
  DROP TYPE "public"."enum_vehicles_fuel_type";
  CREATE TYPE "public"."enum_vehicles_fuel_type" AS ENUM('Benzyna', 'Diesel', 'Hybryda', 'Elektryczny', 'Benzyna + LPG');
  ALTER TABLE "vehicles" ALTER COLUMN "fuel_type" SET DATA TYPE "public"."enum_vehicles_fuel_type" USING "fuel_type"::"public"."enum_vehicles_fuel_type";
  ALTER TABLE "vehicles" ALTER COLUMN "transmission" SET DATA TYPE text;
  DROP TYPE "public"."enum_vehicles_transmission";
  CREATE TYPE "public"."enum_vehicles_transmission" AS ENUM('Manualna', 'Automatyczna');
  ALTER TABLE "vehicles" ALTER COLUMN "transmission" SET DATA TYPE "public"."enum_vehicles_transmission" USING "transmission"::"public"."enum_vehicles_transmission";
  ALTER TABLE "articles" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "articles" ALTER COLUMN "status" SET DEFAULT 'Szkic'::text;
  DROP TYPE "public"."enum_articles_status";
  CREATE TYPE "public"."enum_articles_status" AS ENUM('Szkic', 'Opublikowany');
  ALTER TABLE "articles" ALTER COLUMN "status" SET DEFAULT 'Szkic'::"public"."enum_articles_status";
  ALTER TABLE "articles" ALTER COLUMN "status" SET DATA TYPE "public"."enum_articles_status" USING "status"::"public"."enum_articles_status";
  ALTER TABLE "job_offers" ALTER COLUMN "work_mode" SET DATA TYPE text;
  DROP TYPE "public"."enum_job_offers_work_mode";
  CREATE TYPE "public"."enum_job_offers_work_mode" AS ENUM('Stacjonarnie', 'Hybrydowo', 'Zdalnie');
  ALTER TABLE "job_offers" ALTER COLUMN "work_mode" SET DATA TYPE "public"."enum_job_offers_work_mode" USING "work_mode"::"public"."enum_job_offers_work_mode";
  ALTER TABLE "job_offers" ALTER COLUMN "workload" SET DATA TYPE text;
  ALTER TABLE "job_offers" ALTER COLUMN "workload" SET DEFAULT 'Pełny etat'::text;
  DROP TYPE "public"."enum_job_offers_workload";
  CREATE TYPE "public"."enum_job_offers_workload" AS ENUM('Pełny etat', 'Część etatu');
  ALTER TABLE "job_offers" ALTER COLUMN "workload" SET DEFAULT 'Pełny etat'::"public"."enum_job_offers_workload";
  ALTER TABLE "job_offers" ALTER COLUMN "workload" SET DATA TYPE "public"."enum_job_offers_workload" USING "workload"::"public"."enum_job_offers_workload";
  ALTER TABLE "job_offers" ALTER COLUMN "contract_type" SET DATA TYPE text;
  DROP TYPE "public"."enum_job_offers_contract_type";
  CREATE TYPE "public"."enum_job_offers_contract_type" AS ENUM('Umowa o pracę', 'B2B', 'Umowa zlecenie');
  ALTER TABLE "job_offers" ALTER COLUMN "contract_type" SET DATA TYPE "public"."enum_job_offers_contract_type" USING "contract_type"::"public"."enum_job_offers_contract_type";
  ALTER TABLE "site_settings_social_media_link" ALTER COLUMN "svg_logo" SET NOT NULL;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "features_id" integer;
  ALTER TABLE "vehicles_rels" ADD CONSTRAINT "vehicles_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vehicles_rels" ADD CONSTRAINT "vehicles_rels_features_fk" FOREIGN KEY ("features_id") REFERENCES "public"."features"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "vehicles_rels_order_idx" ON "vehicles_rels" USING btree ("order");
  CREATE INDEX "vehicles_rels_parent_idx" ON "vehicles_rels" USING btree ("parent_id");
  CREATE INDEX "vehicles_rels_path_idx" ON "vehicles_rels" USING btree ("path");
  CREATE INDEX "vehicles_rels_features_id_idx" ON "vehicles_rels" USING btree ("features_id");
  CREATE UNIQUE INDEX "features_name_idx" ON "features" USING btree ("name");
  CREATE INDEX "features_updated_at_idx" ON "features" USING btree ("updated_at");
  CREATE INDEX "features_created_at_idx" ON "features" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_features_fk" FOREIGN KEY ("features_id") REFERENCES "public"."features"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_features_id_idx" ON "payload_locked_documents_rels" USING btree ("features_id");
  ALTER TABLE "vehicles" DROP COLUMN "description";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "vehicles_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "vehicles_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_name" varchar NOT NULL
  );
  
  ALTER TABLE "vehicles_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "features" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "vehicles_rels" CASCADE;
  DROP TABLE "features" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_features_fk";
  
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DEFAULT 'draft'::text;
  DROP TYPE "public"."enum_vehicles_status";
  CREATE TYPE "public"."enum_vehicles_status" AS ENUM('active', 'draft', 'inactive');
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DEFAULT 'draft'::"public"."enum_vehicles_status";
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DATA TYPE "public"."enum_vehicles_status" USING "status"::"public"."enum_vehicles_status";
  ALTER TABLE "vehicles" ALTER COLUMN "fuel_type" SET DATA TYPE text;
  DROP TYPE "public"."enum_vehicles_fuel_type";
  CREATE TYPE "public"."enum_vehicles_fuel_type" AS ENUM('petrol', 'diesel', 'hybrid', 'electric', 'lpg');
  ALTER TABLE "vehicles" ALTER COLUMN "fuel_type" SET DATA TYPE "public"."enum_vehicles_fuel_type" USING "fuel_type"::"public"."enum_vehicles_fuel_type";
  ALTER TABLE "vehicles" ALTER COLUMN "transmission" SET DATA TYPE text;
  DROP TYPE "public"."enum_vehicles_transmission";
  CREATE TYPE "public"."enum_vehicles_transmission" AS ENUM('manual', 'automatic');
  ALTER TABLE "vehicles" ALTER COLUMN "transmission" SET DATA TYPE "public"."enum_vehicles_transmission" USING "transmission"::"public"."enum_vehicles_transmission";
  ALTER TABLE "articles" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "articles" ALTER COLUMN "status" SET DEFAULT 'draft'::text;
  DROP TYPE "public"."enum_articles_status";
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  ALTER TABLE "articles" ALTER COLUMN "status" SET DEFAULT 'draft'::"public"."enum_articles_status";
  ALTER TABLE "articles" ALTER COLUMN "status" SET DATA TYPE "public"."enum_articles_status" USING "status"::"public"."enum_articles_status";
  ALTER TABLE "job_offers" ALTER COLUMN "work_mode" SET DATA TYPE text;
  DROP TYPE "public"."enum_job_offers_work_mode";
  CREATE TYPE "public"."enum_job_offers_work_mode" AS ENUM('onsite', 'hybrid', 'remote');
  ALTER TABLE "job_offers" ALTER COLUMN "work_mode" SET DATA TYPE "public"."enum_job_offers_work_mode" USING "work_mode"::"public"."enum_job_offers_work_mode";
  ALTER TABLE "job_offers" ALTER COLUMN "workload" SET DATA TYPE text;
  ALTER TABLE "job_offers" ALTER COLUMN "workload" SET DEFAULT 'full-time'::text;
  DROP TYPE "public"."enum_job_offers_workload";
  CREATE TYPE "public"."enum_job_offers_workload" AS ENUM('full-time', 'part-time');
  ALTER TABLE "job_offers" ALTER COLUMN "workload" SET DEFAULT 'full-time'::"public"."enum_job_offers_workload";
  ALTER TABLE "job_offers" ALTER COLUMN "workload" SET DATA TYPE "public"."enum_job_offers_workload" USING "workload"::"public"."enum_job_offers_workload";
  ALTER TABLE "job_offers" ALTER COLUMN "contract_type" SET DATA TYPE text;
  DROP TYPE "public"."enum_job_offers_contract_type";
  CREATE TYPE "public"."enum_job_offers_contract_type" AS ENUM('employment', 'b2b', 'mandate');
  ALTER TABLE "job_offers" ALTER COLUMN "contract_type" SET DATA TYPE "public"."enum_job_offers_contract_type" USING "contract_type"::"public"."enum_job_offers_contract_type";
  DROP INDEX "payload_locked_documents_rels_features_id_idx";
  ALTER TABLE "site_settings_social_media_link" ALTER COLUMN "svg_logo" DROP NOT NULL;
  ALTER TABLE "vehicles" ADD COLUMN "description" varchar;
  ALTER TABLE "vehicles_features_items" ADD CONSTRAINT "vehicles_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vehicles_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vehicles_features" ADD CONSTRAINT "vehicles_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "vehicles_features_items_order_idx" ON "vehicles_features_items" USING btree ("_order");
  CREATE INDEX "vehicles_features_items_parent_id_idx" ON "vehicles_features_items" USING btree ("_parent_id");
  CREATE INDEX "vehicles_features_order_idx" ON "vehicles_features" USING btree ("_order");
  CREATE INDEX "vehicles_features_parent_id_idx" ON "vehicles_features" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "features_id";`)
}
