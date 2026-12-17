import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'

export const Models: CollectionConfig = {
  slug: 'models',
  labels: {
    singular: 'Model',
    plural: 'Modele',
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
      label: 'Nazwa modelu',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug (URL)',
    },
    {
      name: 'brand',
      type: 'relationship',
      relationTo: 'brands',
      required: true,
      label: 'Marka',
    },
  ],
}