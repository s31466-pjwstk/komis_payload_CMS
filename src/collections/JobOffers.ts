import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'

export const JobOffers: CollectionConfig = {
  slug: 'job-offers',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
    create: isAdminOrStaff,
    update: isAdminOrStaff,
    delete: isAdminOrStaff,
  },
  hooks: {
    beforeChange: [
      ({ req, operation, data }) => {
        if (operation === 'create' && req.user && !data.createdBy) {
          data.createdBy = req.user.id
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Nazwa stanowiska',
    },
    {
      name: 'department',
      type: 'relationship',
      relationTo: 'departments',
      required: true,
      label: 'Dział',
    },
    {
      name: 'workMode',
      type: 'select',
      required: true,
      label: 'Tryb pracy',
      options: [
        { label: 'Stacjonarnie', value: 'onsite' },
        { label: 'Hybrydowo', value: 'hybrid' },
        { label: 'Zdalnie', value: 'remote' },
      ],
    },
    {
      name: 'workload',
      type: 'select',
      required: true,
      defaultValue: 'full-time',
      label: 'Wymiar pracy',
      options: [
        { label: 'Pełny etat', value: 'full-time' },
        { label: 'Część etatu', value: 'part-time' },
      ],
    },
    {
      name: 'contractType',
      type: 'select',
      required: true,
      label: 'Rodzaj umowy',
      options: [
        { label: 'Umowa o pracę', value: 'employment' },
        { label: 'B2B', value: 'b2b' },
        { label: 'Umowa zlecenie', value: 'mandate' },
      ],
    },
    {
      name: 'responsibilities',
      type: 'richText',
      required: true,
      label: 'Twoje zadania',
    },
    {
      name: 'requirements',
      type: 'richText',
      required: true,
      label: 'Czego oczekujemy',
    },
    {
      name: 'niceToHave',
      type: 'richText',
      label: 'Mile widziane',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Oferta aktywna',
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        readOnly: true,
      },
      label: 'Dodane przez',
    },
  ],
}