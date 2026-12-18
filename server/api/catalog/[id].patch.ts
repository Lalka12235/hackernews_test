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

  const body = await readBody<{ title?: string }>(event)
  const title = body?.title?.trim()

  if (!title || title.length > 120) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Title must contain between 1 and 120 characters.',
    })
  }

  const items = await catalogSupabaseFetch<CatalogItem[]>(event, '/catalog_items', {
    method: 'PATCH',
    query: {
      id: `eq.${id}`,
      select: 'id,title,description,image_url',
    },
    body: { title },
    headers: { Prefer: 'return=representation' },
  })

  if (!items.length) {
    throw createError({ statusCode: 404, statusMessage: 'Catalog item not found.' })
  }

  return items[0]
})
