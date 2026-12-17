export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const id = getRouterParam(event, 'id')
  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    throw createError({ statusCode: 503, statusMessage: 'Supabase is not configured.' })
  }

  const rows = await $fetch<Array<{ id: number, title: string, description: string, image_url: string }>>('/rest/v1/catalog_items', {
    baseURL: config.supabaseUrl,
    headers: {
      apikey: config.supabaseAnonKey,
      Authorization: `Bearer ${config.supabaseAnonKey}`,
    },
    query: { select: 'id,title,description,image_url', id: `eq.${id}`, limit: 1 },
  })
  if (!rows.length) throw createError({ statusCode: 404, statusMessage: 'Catalog item not found.' })
  return rows[0]
})
