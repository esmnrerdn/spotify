// Express katalog API'sine tipli istek atar. Yanıttaki { success, data } zarfını açar,
// hata olursa Nuxt hatası (statusCode + mesaj) fırlatır.
import type { ApiResponse } from '~/types'

export type ApiQuery = Record<string, string | number | boolean | undefined | null>

function describeError(err: unknown): { statusCode: number; message: string; code: string } {
  const e = (typeof err === 'object' && err !== null ? err : {}) as {
    statusCode?: number
    data?: { error?: { message?: string; code?: string } }
  }
  return {
    statusCode: e.statusCode ?? 503,
    message: e.data?.error?.message ?? 'Katalog API’sine ulaşılamadı. `npm run api` komutunun çalıştığından emin ol.',
    code: e.data?.error?.code ?? 'NETWORK_ERROR',
  }
}

export function useApi() {
  const baseURL = useRuntimeConfig().public.apiBase

  return async function api<T>(path: string, params: ApiQuery = {}): Promise<T> {
    const query = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''))
    let res: ApiResponse<T>
    try {
      res = await $fetch<ApiResponse<T>>(path, { baseURL, query, retry: 0, timeout: 10_000 })
    } catch (err) {
      const d = describeError(err)
      throw createError({ statusCode: d.statusCode, statusMessage: d.message, data: { code: d.code } })
    }
    if (!res.success) throw createError({ statusCode: 500, statusMessage: res.error.message, data: { code: res.error.code } })
    return res.data
  }
}
