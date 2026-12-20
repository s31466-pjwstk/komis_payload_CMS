import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

export const JobOffers: CollectionConfig = {
  slug: 'job-offers',
  labels: {
    singular: 'Oferta pracy',
    plural: 'Oferty pracy',
  },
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
      hooks: { beforeValidate: [Validators.trimString] },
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
      options: ['Stacjonarnie', 'Hybrydowo', 'Zdalnie'],
    },
    {
      name: 'workload',
      type: 'select',
      required: true,
      defaultValue: 'Pełny etat',
      label: 'Wymiar pracy',
      options: ['Pełny etat', 'Część etatu'],
    },
    {
      name: 'contractType',
      type: 'select',
      required: true,
      label: 'Rodzaj umowy',
      options: ['Umowa o pracę', 'B2B', 'Umowa zlecenie'],
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
      label: 'Opis',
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