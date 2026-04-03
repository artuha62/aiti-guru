import type { ProductFormValues } from '@/features/add-product/model/schema'
import { api } from '@/shared/api/axios'

export const addProductRequest = async (data: ProductFormValues) => {
  const response = await api.post('/products/add', data)
  return response.data
}
