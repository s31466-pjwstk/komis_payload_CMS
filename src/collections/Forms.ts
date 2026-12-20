import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrStaff } from '../access/roles'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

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
      hooks: { beforeValidate: [Validators.trimString] },
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'Adres e-mail',
      hooks: { beforeValidate: [Validators.trimString] },
      validate: Validators.email,
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Numer telefonu',
      hooks: { beforeValidate: [Validators.trimString] },
      validate: Validators.phone9,
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
      label: 'Treść wiadomości',
      hooks: { beforeValidate: [Validators.trimString] },
    },
    {
      name: 'isRead',
      type: 'checkbox',
      defaultValue: false,
      label: 'Przeczytana',
    },
  ],
}