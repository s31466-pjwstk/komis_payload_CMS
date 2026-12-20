import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminFieldLevel, isAdminOrStaff } from '../access/roles'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Użytkownik',
    plural: 'Użytkownicy',
  },
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    read: isAdminOrStaff,
    create: isAdmin,
    update: ({ req: { user }, id }) => {
      if (user?.role === 'admin') return true
      return user?.id === id
    },
    delete: isAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Imię i nazwisko',
      hooks: { beforeValidate: [Validators.trimString] },
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'staff',
      saveToJWT: true,
      label: 'Rola',
      access: {
        update: isAdminFieldLevel,
      },
      options: [
        { label: 'Administrator', value: 'admin' },
        { label: 'Pracownik komisu', value: 'staff' },
      ],
    },
  ],
}