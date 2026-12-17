import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "vehicles_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  ALTER TABLE "vehicles_features" RENAME COLUMN "name" TO "section_name";
  ALTER TABLE "site_settings_social_media_link" ADD COLUMN "svg_logo" varchar;
  ALTER TABLE "vehicles_features_items" ADD CONSTRAINT "vehicles_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vehicles_features"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "vehicles_features_items_order_idx" ON "vehicles_features_items" USING btree ("_order");
  CREATE INDEX "vehicles_features_items_parent_id_idx" ON "vehicles_features_items" USING btree ("_parent_id");
  ALTER TABLE "vehicles" DROP COLUMN "description";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "vehicles_features_items" CASCADE;
  ALTER TABLE "vehicles_features" ADD COLUMN "name" varchar NOT NULL;
  ALTER TABLE "vehicles" ADD COLUMN "description" varchar;
  ALTER TABLE "vehicles_features" DROP COLUMN "section_name";
  ALTER TABLE "site_settings_social_media_link" DROP COLUMN "svg_logo";`)
}
