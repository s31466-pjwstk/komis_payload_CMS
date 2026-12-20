import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

export const BodyTypes: CollectionConfig = {
  slug: 'body-types',
  labels: {
    singular: 'Typ nadwozia',
    plural: 'Typy nadwozia',
  },
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: () => true,
    create: isAdminOrStaff,
    update: isAdminOrStaff,
    delete: isAdminOrStaff,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true,
      label: 'Typ nadwozia',
      hooks: { beforeValidate: [Validators.trimString] },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug (URL)',
      hooks: { beforeValidate: [Validators.trimString] },
      validate: Validators.slug,
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Zdjęcie typu nadwozia',
    },
  ],
}