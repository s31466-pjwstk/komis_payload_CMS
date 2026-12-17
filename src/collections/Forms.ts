import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrStaff } from '../access/roles'

export const Forms: CollectionConfig = {
  slug: 'forms',
  labels: {
    singular: 'Formularz kontaktowy',
    plural: 'Formularze',
  },
  admin: {
    useAsTitle: 'senderName',
  },
  access: {
    read: isAdminOrStaff,
    create: () => true,
    update: isAdminOrStaff,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'senderName',
      type: 'text',
      required: true,
      label: 'Imię nadawcy',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'Adres e-mail',
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Numer telefonu',
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
      label: 'Treść wiadomości',
    },
    {
      name: 'isRead',
      type: 'checkbox',
      defaultValue: false,
      label: 'Przeczytana',
    },
  ],
}