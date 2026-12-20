import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { postgresAdapter } from '@payloadcms/db-postgres'
import path from 'path'
import { buildConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { pl } from '@payloadcms/translations/languages/pl'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Brands } from './collections/Brands'
import { Models } from './collections/Models'
import { BodyTypes } from './collections/BodyTypes'
import { Vehicles } from './collections/Vehicles'
import { BlogCategories } from './collections/BlogCategories'
import { Articles } from './collections/Articles'
import { Departments } from './collections/Departments'
import { JobOffers } from './collections/JobOffers'
import { Forms } from './collections/Forms'
import { Features } from './collections/Features'
import { Reviews } from './collections/Reviews'
import { SiteSettings } from './globals/SiteSettings'

import { revalidateAfterChange, revalidateAfterDelete } from './hooks/revalidateAll'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const serverURL =
  process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

const allowedOrigins = [
  serverURL,
  process.env.NEXT_PUBLIC_SERVER_URL,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : undefined,
  'http://localhost:3000',
].filter(Boolean) as string[]

const allCollections = [
  Users,
  Media,
  Brands,
  Models,
  BodyTypes,
  Vehicles,
  BlogCategories,
  Articles,
  Departments,
  JobOffers,
  Forms,
  Reviews,
  Features,
].map((collection) => ({
  ...collection,
  hooks: {
    ...collection.hooks,
    afterChange: [...(collection.hooks?.afterChange ?? []), revalidateAfterChange],
    afterDelete: [...(collection.hooks?.afterDelete ?? []), revalidateAfterDelete],
  },
}))

export default buildConfig({
  serverURL,
  cors: allowedOrigins,
  csrf: allowedOrigins,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    supportedLanguages: { pl },
    fallbackLanguage: 'pl',
  },
  
  collections: allCollections,
  globals: [
  SiteSettings,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  email: nodemailerAdapter({
    defaultFromAddress: process.env.SMTP_USER || '',
    defaultFromName: 'Auto Komis - Panel Administracyjny',
    transportOptions: {
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
    enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    collections: {
      media: true,
    },
    token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
