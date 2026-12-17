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
      label: 'Job Title',
    },
    {
      name: 'department',
      type: 'relationship',
      relationTo: 'departments',
      required: true,
      label: 'Department',
    },
    {
      name: 'workMode',
      type: 'select',
      required: true,
      label: 'Work Mode',
      options: [
        { label: 'On-site', value: 'onsite' },
        { label: 'Hybrid', value: 'hybrid' },
        { label: 'Remote', value: 'remote' },
      ],
    },
    {
      name: 'workload',
      type: 'select',
      required: true,
      defaultValue: 'full-time',
      label: 'Workload',
      options: [
        { label: 'Full-time', value: 'full-time' },
        { label: 'Part-time', value: 'part-time' },
      ],
    },
    {
      name: 'contractType',
      type: 'select',
      required: true,
      label: 'Contract Type',
      options: [
        { label: 'Employment Contract', value: 'employment' },
        { label: 'B2B', value: 'b2b' },
        { label: 'Mandate Contract', value: 'mandate' },
      ],
    },
    {
      name: 'responsibilities',
      type: 'richText',
      required: true,
      label: 'Responsibilities',
    },
    {
      name: 'requirements',
      type: 'richText',
      required: true,
      label: 'Requirements',
    },
    {
      name: 'niceToHave',
      type: 'richText',
      label: 'Nice to Have',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Active Offer',
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        readOnly: true,
      },
      label: 'Created By',
    },
  ],
}