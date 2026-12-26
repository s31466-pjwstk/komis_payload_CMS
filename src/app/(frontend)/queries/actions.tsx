import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import type { Vehicle } from '@/payload-types'

function paginationOptions(page: number, limit: number = 9) {
  return {
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    limit: limit,
    sort: ['-createdAt', '-id'],
  }
}

export async function getReviews() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'reviews',
    limit: 3,
    sort: '-createdAt',
    pagination: false,
    depth: 0,
    select: {
      authorName: true,
      content: true,
      createdAt: true,
      rating: true,
    },
  })

  return docs
}

export async function getBodyTypes() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'body-types',
    pagination: false,
    select: {
      coverImage: true,
      slug: true,
      name: true,
    },
  })

  return docs
}

export async function getBrands() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'brands',
    pagination: false,
    sort: 'name',
    select: {
      isPopular: true,
      name: true,
      slug: true,
    },
  })

  return docs
}

export async function getModelsByBrand(brand: string) {
  const brandName = brand.trim()
  if (!brandName) return []

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'models',
    where: { 'brand.name': { equals: brandName } },
    pagination: false,
    sort: 'name',
    select: {
      name: true,
      slug: true,
    },
  })

  return docs
}

export async function getGeneralData() {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({
    slug: 'site-settings',
  })

  return settings
}

export async function getBlogCategory() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'blog-categories',
    pagination: false,
    select: {
      name: true,
      slug: true,
    },
  })

  return docs
}

const articleListFields = {
  coverImage: true,
  slug: true,
  title: true,
  excerpt: true,
} as const

export async function getArticles(page = 1, { categorySlug }: { categorySlug?: string } = {}) {
  const payload = await getPayload({ config })
  return payload.find({
    collection: 'articles',
    ...paginationOptions(page),
    where: {
      status: { equals: 'Opublikowany' },
      ...(categorySlug ? { 'category.slug': { equals: categorySlug } } : {}),
    },
    depth: 1,
    select: articleListFields,
  })
}

export async function getArticle(slug: string) {
  if (!slug) return null

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'articles',
    where: { slug: { equals: slug }, status: { equals: 'Opublikowany' } },
    limit: 1,
    pagination: false,
    depth: 2,
    select: {
      ...articleListFields,
      category: true,
      content: true,
      relatedArticles: true,
    },
    populate: { articles: { ...articleListFields, status: true } },
  })

  return docs[0] ?? null
}

const jobOfferListFields = {
  title: true,
  contractType: true,
  workload: true,
  workMode: true,
} as const

export async function getJobOffers() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'job-offers',
    pagination: false,
    select: jobOfferListFields,
    where: {
      isActive: { equals: true },
    },
  })

  return docs
}

export async function getJobOffer(id: number | string) {
  const offerId = Number(id)
  if (!Number.isSafeInteger(offerId) || offerId < 1) return null

  const payload = await getPayload({ config })
  const job = await payload.findByID({
    collection: 'job-offers',
    id: offerId,
    depth: 3,
    disableErrors: true,
    select: {
      ...jobOfferListFields,
      description: true,
      department: true,
    },
  })
  if (!job) return null

  return job
}

export type VehicleFilters = {
  brand?: string
  model?: string
  bodyType?: string
  priceFrom?: number
  priceTo?: number
  yearFrom?: number
  yearTo?: number
  fuelType?: Vehicle['fuelType']
  transmission?: Vehicle['transmission']
}

function vehicleWhere(filters: VehicleFilters): Where | undefined {
  const { brand, model, bodyType, priceFrom, priceTo, yearFrom, yearTo, fuelType, transmission } =
    filters
  const and: Where[] = []

  if (brand) and.push({ 'model.brand.name': { equals: brand } })
  if (model) and.push({ 'model.name': { equals: model } })
  if (bodyType) and.push({ 'bodyType.name': { equals: bodyType } })
  if (priceFrom !== undefined) and.push({ price: { greater_than_equal: priceFrom } })
  if (priceTo !== undefined) and.push({ price: { less_than_equal: priceTo } })
  if (yearFrom !== undefined) and.push({ year: { greater_than_equal: yearFrom } })
  if (yearTo !== undefined) and.push({ year: { less_than_equal: yearTo } })
  if (fuelType) and.push({ fuelType: { equals: fuelType } })
  if (transmission) and.push({ transmission: { equals: transmission } })

  return and.length ? { and } : undefined
}

function populated<T extends object>(relation: T | number | undefined) {
  return typeof relation === 'object' ? relation : null
}

const vehicleListFields = {
  slug: true,
  model: true,
  year: true,
  mileage: true,
  fuelType: true,
  price: true,
  images: true,
} as const

const vehiclePopulate = {
  models: { name: true, brand: true },
  brands: { name: true },
  media: { url: true, filename: true, alt: true },
} as const

function mapVehicle<T extends Pick<Vehicle, 'model' | 'images'>>({ model, images, ...vehicle }: T) {
  const carModel = populated(model)
  const image = populated(images)
  return {
    ...vehicle,
    brand: populated(carModel?.brand)?.name ?? null,
    model: carModel?.name ?? null,
    image: image?.url ?? null,
    imageAlt: image?.alt ?? null,
  }
}

export async function getVehicles(page = 1, limit = 9, filters: VehicleFilters = {}) {
  const payload = await getPayload({ config })
  const { docs, ...pagination } = await payload.find({
    collection: 'vehicles',
    ...paginationOptions(page, limit),
    where: vehicleWhere(filters),
    depth: 2,
    select: vehicleListFields,
    populate: vehiclePopulate,
  })

  return { ...pagination, docs: docs.map(mapVehicle) }
}

export async function getVehicle(slug: string) {
  if (!slug) return null

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehicles',
    where: { slug: { equals: slug } },
    limit: 1,
    pagination: false,
    depth: 2,
    select: {
      ...vehicleListFields,
      bodyType: true,
      version: true,
      color: true,
      seats: true,
      vin: true,
      engineVersion: true,
      engineCapacity: true,
      enginePower: true,
      transmission: true,
      description: true,
      features: true,
    },
    populate: {
      ...vehiclePopulate,
      'body-types': { name: true },
    },
  })

  const vehicle = docs[0]
  if (!vehicle) return null

  return {
    ...mapVehicle(vehicle),
    bodyType: populated(vehicle.bodyType)?.name ?? null,
  }
}
