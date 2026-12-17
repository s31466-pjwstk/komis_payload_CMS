import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "vehicles_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "vehicles_rels" CASCADE;
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DEFAULT 'draft'::text;
  DROP TYPE "public"."enum_vehicles_status";
  CREATE TYPE "public"."enum_vehicles_status" AS ENUM('active', 'draft', 'inactive');
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DEFAULT 'draft'::"public"."enum_vehicles_status";
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DATA TYPE "public"."enum_vehicles_status" USING "status"::"public"."enum_vehicles_status";
  ALTER TABLE "vehicles" ADD COLUMN "description" varchar;
  ALTER TABLE "vehicles" ADD COLUMN "images_id" integer NOT NULL;
  ALTER TABLE "job_offers" ADD COLUMN "description" jsonb NOT NULL;
  ALTER TABLE "vehicles" ADD CONSTRAINT "vehicles_images_id_media_id_fk" FOREIGN KEY ("images_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "vehicles_images_idx" ON "vehicles" USING btree ("images_id");
  ALTER TABLE "job_offers" DROP COLUMN "responsibilities";
  ALTER TABLE "job_offers" DROP COLUMN "requirements";
  ALTER TABLE "job_offers" DROP COLUMN "nice_to_have";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "vehicles_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "vehicles" DROP CONSTRAINT "vehicles_images_id_media_id_fk";
  
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DEFAULT 'available'::text;
  DROP TYPE "public"."enum_vehicles_status";
  CREATE TYPE "public"."enum_vehicles_status" AS ENUM('available', 'reserved', 'sold');
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DEFAULT 'available'::"public"."enum_vehicles_status";
  ALTER TABLE "vehicles" ALTER COLUMN "status" SET DATA TYPE "public"."enum_vehicles_status" USING "status"::"public"."enum_vehicles_status";
  DROP INDEX "vehicles_images_idx";
  ALTER TABLE "job_offers" ADD COLUMN "responsibilities" jsonb NOT NULL;
  ALTER TABLE "job_offers" ADD COLUMN "requirements" jsonb NOT NULL;
  ALTER TABLE "job_offers" ADD COLUMN "nice_to_have" jsonb;
  ALTER TABLE "vehicles_rels" ADD CONSTRAINT "vehicles_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vehicles_rels" ADD CONSTRAINT "vehicles_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "vehicles_rels_order_idx" ON "vehicles_rels" USING btree ("order");
  CREATE INDEX "vehicles_rels_parent_idx" ON "vehicles_rels" USING btree ("parent_id");
  CREATE INDEX "vehicles_rels_path_idx" ON "vehicles_rels" USING btree ("path");
  CREATE INDEX "vehicles_rels_media_id_idx" ON "vehicles_rels" USING btree ("media_id");
  ALTER TABLE "vehicles" DROP COLUMN "description";
  ALTER TABLE "vehicles" DROP COLUMN "images_id";
  ALTER TABLE "job_offers" DROP COLUMN "description";`)
}
