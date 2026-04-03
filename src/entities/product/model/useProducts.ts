import { useQuery } from '@tanstack/react-query'
import { ITEMS_PER_PAGE } from '@/shared/config/pagination'
import type { ProductFilters } from '@/shared/hooks/useQueryParams'
import { fetchProducts, searchProducts } from '../api/product'
import type { ProductsParams } from './types'

type UseProductsParams = {
  filters: ProductFilters
}

export const useProducts = ({ filters }: UseProductsParams) => {
  const { search = '', page = 1, sortBy, order } = filters
  const skip = (page - 1) * ITEMS_PER_PAGE

  return useQuery({
    queryKey: ['products', filters],
    queryFn: ({ signal }) => {
      const params: ProductsParams = {
        limit: ITEMS_PER_PAGE,
        skip,
        ...(sortBy && order && { sortBy, order }),
      }

      if (search.trim()) {
        return searchProducts(search.trim(), params, signal)
      }

      return fetchProducts(params, signal)
    },
    placeholderData: (previousData) => previousData,
  })
}
