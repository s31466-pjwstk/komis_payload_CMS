import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: {
    singular: 'Artykuł',
    plural: 'Artykuły',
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
        if (operation === 'create' && req.user && !data.author) {
          data.author = req.user.id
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
      label: 'Tytuł artykułu',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug (URL)',
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      label: 'Krótki opis',
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Treść artykułu',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      label: 'Status publikacji',
      options: [
        { label: 'Szkic', value: 'draft' },
        { label: 'Opublikowany', value: 'published' },
      ],
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'blog-categories',
      required: true,
      label: 'Kategoria',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Zdjęcie główne artykułu',
    },
    {
      name: 'relatedArticles',
      type: 'relationship',
      relationTo: 'articles',
      hasMany: true,
      maxRows: 3,
      label: 'Polecane artykuły',
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        readOnly: true,
      },
      label: 'Autor',
    },
  ],
}