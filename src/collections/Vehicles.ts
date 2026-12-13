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
      label: 'Slug (URL ogłoszenia)',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'available',
      label: 'Status ogłoszenia',
      options: [
        { label: 'Dostępny', value: 'available' },
        { label: 'Zarezerwowany', value: 'reserved' },
        { label: 'Sprzedany', value: 'sold' },
      ],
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
      label: 'Wersja wyposażenia (np. Style)',
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      label: 'Rok produkcji',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      label: 'Cena (PLN)',
    },
    {
      name: 'mileage',
      type: 'number',
      required: true,
      label: 'Przebieg (km)',
    },
    {
      name: 'fuelType',
      type: 'select',
      required: true,
      label: 'Rodzaj paliwa',
      options: [
        { label: 'Benzyna', value: 'petrol' },
        { label: 'Diesel', value: 'diesel' },
        { label: 'Hybryda', value: 'hybrid' },
        { label: 'Elektryczny', value: 'electric' },
        { label: 'Benzyna + LPG', value: 'lpg' },
      ],
    },
    {
      name: 'transmission',
      type: 'select',
      required: true,
      label: 'Skrzynia biegów',
      options: [
        { label: 'Manualna', value: 'manual' },
        { label: 'Automatyczna', value: 'automatic' },
      ],
    },
    {
      name: 'engineVersion',
      type: 'text',
      label: 'Wersja silnika (np. 2.0 TDI)',
    },
    {
      name: 'engineCapacity',
      type: 'number',
      label: 'Pojemność silnika (cm³)',
    },
    {
      name: 'enginePower',
      type: 'number',
      label: 'Moc silnika (KM)',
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
    },
    {
      name: 'vin',
      type: 'text',
      label: 'Numer VIN',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Opis pojazdu',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Wyposażenie',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          label: 'Element wyposażenia',
        },
      ],
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: true,
      label: 'Zdjęcia pojazdu (pierwsze zdjęcie jest zdjęciem głównym)',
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