import type { GlobalConfig } from 'payload'
import { isAdmin } from '../access/roles'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Ustawienia strony',
  access: {
    read: () => true,
    update: isAdmin,
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo',
      access: {
        read: () => false
      }
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      label: 'Telefon',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'E-mail',
    },
    {
      name: 'address',
      type: 'text',
      required: true,
      label: 'Adres',
    },
    {
      name: 'openingHours',
      type: 'text',
      label: 'Godziny otwarcia',
    },
    {
      name: 'socialMediaLink',
      type: 'array',
      label: 'Social media',
      fields: [
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'Adres URL',
        },
        {
          name: 'svgLogo',
          type: 'text',
          label: 'Logo (jako svg)',
        },
      ],
    },
  ],
}