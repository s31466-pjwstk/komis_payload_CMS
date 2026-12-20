import type { CollectionConfig } from 'payload'
import { isAdminOrStaff } from '../access/roles'
import { Validators } from '@/fields/Validators'
import { revalidatePath } from 'next/cache'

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
      hooks: { beforeValidate: [Validators.trimString] },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug (URL)',
      hooks: { beforeValidate: [Validators.trimString] },
      validate: Validators.slug,
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      label: 'Krótki opis',
      hooks: { beforeValidate: [Validators.trimString] },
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
      defaultValue: 'Szkic',
      label: 'Status publikacji',
      options: ['Szkic', 'Opublikowany'],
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
      validate: Validators.notSelfRelated,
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