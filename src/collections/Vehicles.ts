import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'

export const Vehicles: CollectionConfig = {
  slug: 'vehicles',
  admin: {
    useAsTitle: 'slug',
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
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug (URL)',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'available',
      label: 'Listing Status',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
      ],
    },
    {
      name: 'model',
      type: 'relationship',
      relationTo: 'models',
      required: true,
      label: 'Vehicle Model',
    },
    {
      name: 'bodyType',
      type: 'relationship',
      relationTo: 'body-types',
      required: true,
      label: 'Body Type',
    },
    {
      name: 'version',
      type: 'text',
      label: 'Version',
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      label: 'Production Year',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      label: 'Price (PLN)',
    },
    {
      name: 'mileage',
      type: 'number',
      required: true,
      label: 'Mileage (km)',
    },
    {
      name: 'fuelType',
      type: 'select',
      required: true,
      label: 'Fuel Type',
      options: [
        { label: 'Petrol', value: 'petrol' },
        { label: 'Diesel', value: 'diesel' },
        { label: 'Hybrid', value: 'hybrid' },
        { label: 'Electric', value: 'electric' },
        { label: 'Petrol + LPG', value: 'lpg' },
      ],
    },
    {
      name: 'transmission',
      type: 'select',
      required: true,
      label: 'Transmission',
      options: [
        { label: 'Manual', value: 'manual' },
        { label: 'Automatic', value: 'automatic' },
      ],
    },
    {
      name: 'engineVersion',
      type: 'text',
      label: 'Engine Version (e.g. 2.0 TDI)',
    },
    {
      name: 'engineCapacity',
      type: 'number',
      label: 'Engine Capacity (cm³)',
    },
    {
      name: 'enginePower',
      type: 'number',
      label: 'Engine Power (HP)',
    },
    {
      name: 'color',
      type: 'text',
      label: 'Color',
    },
    {
      name: 'seats',
      type: 'number',
      defaultValue: 5,
      label: 'Number of Seats',
    },
    {
      name: 'vin',
      type: 'text',
      label: 'VIN Number',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Features',
      fields: [
        {
          name: 'sectionName',
          type: 'text',
          required: true,
          label: 'Section Name',
        },
        {
          name: 'items',
          type: 'array',
          label: 'Feature Items',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
              label: 'Feature Item',
            },
          ],
        },
      ],
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: true,
      label: 'Vehicle Images (first image is the main image)',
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