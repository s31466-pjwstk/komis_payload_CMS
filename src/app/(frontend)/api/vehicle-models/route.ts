import { getModelsByBrand } from '../../queries/actions'

export async function GET(request: Request) {
  const brand = new URL(request.url).searchParams.get('brand') ?? ''
  const models = await getModelsByBrand(brand)
  return Response.json(models)
}
