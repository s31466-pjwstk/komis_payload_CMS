import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_features_section_name" AS ENUM('Bezpieczeństwo', 'Komfort', 'Multimedia', 'Oświetlenie', 'Systemy wspomagania', 'Wygląd zewnętrzny', 'Inne');
  ALTER TABLE "features" ALTER COLUMN "section_name" SET DATA TYPE "public"."enum_features_section_name" USING "section_name"::"public"."enum_features_section_name";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "features" ALTER COLUMN "section_name" SET DATA TYPE varchar;
  DROP TYPE "public"."enum_features_section_name";`)
}
