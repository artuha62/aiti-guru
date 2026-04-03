import { api } from '@/shared/api/axios'
import type { ProductsParams, ProductsResponse } from '../model/types'

export const fetchProducts = async (
  params?: ProductsParams,
  signal?: AbortSignal
): Promise<ProductsResponse> => {
  const response = await api.get('/products', { params, signal })
  return response.data
}

export const searchProducts = async (
  query: string,
  params?: Omit<ProductsParams, 'q'>,
  signal?: AbortSignal
): Promise<ProductsResponse> => {
  const response = await api.get('/products/search', {
    params: { q: query, ...params },
    signal,
  })
  return response.data
}
