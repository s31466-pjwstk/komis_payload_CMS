import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

export const Departments: CollectionConfig = {
  slug: 'departments',
  labels: {
    singular: 'Dział',
    plural: 'Działy',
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
      label: 'Nazwa działu (np. Sprzedaż)',
      hooks: { beforeValidate: [Validators.trimString] },
    },
  ],
}