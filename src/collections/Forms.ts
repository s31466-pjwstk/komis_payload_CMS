import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrStaff } from '../access/roles'

export const Forms: CollectionConfig = {
  slug: 'forms',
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
      label: 'Sender Name',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'Email Address',
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone Number',
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
      label: 'Message',
    },
    {
      name: 'isRead',
      type: 'checkbox',
      defaultValue: false,
      label: 'Read',
    },
  ],
}