export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const id = getRouterParam(event, 'id')
  const body = await readBody<{ title?: string }>(event)
  const title = body.title?.trim()
  if (!title) throw createError({ statusCode: 400, statusMessage: 'Title is required.' })
  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    throw createError({ statusCode: 503, statusMessage: 'Supabase is not configured.' })
  }

  const rows = await $fetch<Array<{ id: number, title: string, description: string, image_url: string }>>('/rest/v1/catalog_items', {
    baseURL: config.supabaseUrl,
    method: 'PATCH',
    headers: {
      apikey: config.supabaseAnonKey,
      Authorization: `Bearer ${config.supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    query: { id: `eq.${id}`, select: 'id,title,description,image_url' },
    body: { title },
  })
  if (!rows.length) throw createError({ statusCode: 404, statusMessage: 'Catalog item not found.' })
  return rows[0]
})
