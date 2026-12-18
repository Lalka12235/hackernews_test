type SupabaseRequestOptions = {
  method?: 'GET' | 'PATCH'
  query?: Record<string, string>
  body?: Record<string, unknown>
  headers?: Record<string, string>
}

export async function catalogSupabaseFetch<T>(
  event: Parameters<typeof useRuntimeConfig>[0],
  path: string,
  options: SupabaseRequestOptions = {},
): Promise<T> {
  const config = useRuntimeConfig(event)
  const supabaseUrl = String(config.supabaseUrl || '').replace(/\/$/, '')
  const supabaseAnonKey = String(config.supabaseAnonKey || '')

  if (!supabaseUrl || !supabaseAnonKey) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Supabase is not configured. Set NUXT_SUPABASE_URL and NUXT_SUPABASE_ANON_KEY.',
    })
  }

  return await $fetch<T>(path, {
    baseURL: `${supabaseUrl}/rest/v1`,
    method: options.method || 'GET',
    query: options.query,
    body: options.body,
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      ...options.headers,
    },
  })
}
