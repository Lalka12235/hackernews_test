import { catalogSupabaseFetch } from '../../utils/catalog-supabase'

type CatalogItem = {
  id: number
  title: string
  description: string
  image_url: string
}

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id || !/^\\d+$/.test(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid catalog item ID.' })
  }

  const items = await catalogSupabaseFetch<CatalogItem[]>(event, '/catalog_items', {
    query: {
      select: 'id,title,description,image_url',
      id: `eq.${id}`,
      limit: '1',
    },
  })

  if (!items.length) {
    throw createError({ statusCode: 404, statusMessage: 'Catalog item not found.' })
  }

  return items[0]
})
