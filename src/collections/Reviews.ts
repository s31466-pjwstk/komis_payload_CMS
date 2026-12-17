import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  labels: {
    singular: 'Opinia',
    plural: 'Opinie',
  },
  admin: {
    useAsTitle: 'authorName',
  },
  access: {
    read: () => true,
    create: isAdminOrStaff,
    update: isAdminOrStaff,
    delete: isAdminOrStaff,
  },
  fields: [
    {
      name: 'authorName',
      type: 'text',
      required: true,
      label: 'Autor opinii',
    },
    {
      name: 'rating',
      type: 'number',
      required: true,
      min: 1,
      max: 5,
      defaultValue: 5,
      label: 'Ocena (1-5)',
    },
    {
      name: 'content',
      type: 'textarea',
      required: true,
      label: 'Treść opinii',
    },
  ],
}