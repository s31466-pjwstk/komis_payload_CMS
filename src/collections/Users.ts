import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminFieldLevel, isAdminOrStaff } from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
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
      label: 'Full Name',
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'staff',
      saveToJWT: true,
      label: 'Role',
      access: {
        update: isAdminFieldLevel,
      },
      options: [
        { label: 'Administrator', value: 'admin' },
        { label: 'Staff', value: 'staff' },
      ],
    },
  ],
}