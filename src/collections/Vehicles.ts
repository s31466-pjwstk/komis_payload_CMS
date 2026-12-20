import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '@/access/roles'
import { fuelType, transmission } from '@/lib/options'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

export const Vehicles: CollectionConfig = {
  slug: 'vehicles',
  labels: {
    singular: 'Pojazd',
    plural: 'Pojazdy',
},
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
      label: 'Slug (URL ogłoszenia)',
      hooks: { beforeValidate: [Validators.trimString] },
      validate: Validators.slug,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'Szkic',
      label: 'Status ogłoszenia',
      options: ['Aktywne', 'Szkic', 'Nieaktywne (samochód sprzedany)'],
    },
    {
      name: 'model',
      type: 'relationship',
      relationTo: 'models',
      required: true,
      label: 'Model pojazdu',
    },
    {
      name: 'bodyType',
      type: 'relationship',
      relationTo: 'body-types',
      required: true,
      label: 'Typ nadwozia',
    },
    {
      name: 'version',
      type: 'text',
      label: 'Wersja',
      hooks: { beforeValidate: [Validators.trimString] },
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      label: 'Rok produkcji',
      validate: Validators.year,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      label: 'Cena (PLN)',
      validate: Validators.positiveNumber('Cena'),
    },
    {
      name: 'mileage',
      type: 'number',
      required: true,
      label: 'Przebieg (km)',
      validate: Validators.nonNegativeNumber('Przebieg'),
    },
    {
      name: 'fuelType',
      type: 'select',
      required: true,
      label: 'Rodzaj paliwa',
      options: fuelType
    },
    {
      name: 'transmission',
      type: 'select',
      required: true,
      label: 'Skrzynia biegów',
      options: transmission
    },
    {
      name: 'engineVersion',
      type: 'text',
      label: 'Wersja silnika (np. 2.0 TDI)',
      hooks: { beforeValidate: [Validators.trimString] },
    },
    {
      name: 'engineCapacity',
      type: 'number',
      label: 'Pojemność silnika (cm³)',
      validate: Validators.nonNegativeNumber('Pojemność silnika'),
    },
    {
      name: 'enginePower',
      type: 'number',
      label: 'Moc silnika (KM)',
      validate: Validators.nonNegativeNumber('Moc silnika'),
    },
    {
      name: 'color',
      type: 'text',
      label: 'Kolor',
    },
    {
      name: 'seats',
      type: 'number',
      defaultValue: 5,
      label: 'Liczba miejsc',
      validate: Validators.seats,
    },
    {
      name: 'vin',
      type: 'text',
      label: 'Numer VIN',
      hooks: { beforeValidate: [Validators.normalizeVin] },
      validate: Validators.vin,
    },
    {
    name: 'features',
    type: 'relationship',
    relationTo: 'features',
    hasMany: true,
    label: 'Wyposażenie',
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Zdjęcia pojazdu',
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