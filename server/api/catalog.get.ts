import { catalogSupabaseFetch } from '../utils/catalog-supabase'

type CatalogItem = {
  id: number
  title: string
  description: string
  image_url: string
}

export default defineEventHandler(async (event) => {
  return await catalogSupabaseFetch<CatalogItem[]>(event, '/catalog_items', {
    query: {
      select: 'id,title,description,image_url',
      order: 'id.asc',
    },
  })
})
