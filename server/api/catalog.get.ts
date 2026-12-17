export default defineEventHandler(async () => {
  const config = useRuntimeConfig()
  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    throw createError({ statusCode: 503, statusMessage: 'Supabase is not configured.' })
  }

  return await $fetch('/rest/v1/catalog_items', {
    baseURL: config.supabaseUrl,
    headers: {
      apikey: config.supabaseAnonKey,
      Authorization: `Bearer ${config.supabaseAnonKey}`,
    },
    query: { select: 'id,title,description,image_url', order: 'id.asc' },
  })
})
