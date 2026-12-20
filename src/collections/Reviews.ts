import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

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
      hooks: { beforeValidate: [Validators.trimString] },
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
      hooks: { beforeValidate: [Validators.trimString] },
    },
  ],
}