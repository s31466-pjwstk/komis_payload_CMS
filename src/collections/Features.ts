import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

export const Features: CollectionConfig = {
  slug: 'features',
  labels: {
    singular: 'Element wyposażenia',
    plural: 'Wyposażenie',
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
      label: 'Element wyposażenia',
      hooks: { beforeValidate: [Validators.trimString] },
    },
    {
      name: 'sectionName',
      type: 'select',
      required: true,
      label: 'Nazwa sekcji',
      options: [
        'Bezpieczeństwo',
        'Komfort',
        'Multimedia',
        'Oświetlenie',
        'Systemy wspomagania',
        'Wygląd zewnętrzny',
        'Inne',
      ],
    },
  ],
}