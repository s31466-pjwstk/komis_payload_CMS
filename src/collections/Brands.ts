import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'

export const Brands: CollectionConfig = {
  slug: 'brands',
  labels: {
    singular: 'Marka',
    plural: 'Marki',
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
      label: 'Nazwa marki',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug (URL)',
    },
    {
      name: 'isPopular',
      type: 'checkbox',
      defaultValue: false,
      label: 'Popularna marka',
    },
  ],
}