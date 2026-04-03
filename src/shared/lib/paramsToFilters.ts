import type { ProductFilters, SortOrder } from '../hooks/useQueryParams'

const VALID_ORDERS: SortOrder[] = ['asc', 'desc']

export const paramsToFilters = (params: URLSearchParams): ProductFilters => {
  const order = params.get('order')

  return {
    search: params.get('search') || '',
    page: Number(params.get('page')) || 1,
    sortBy: params.get('sortBy'),
    order: VALID_ORDERS.includes(order as SortOrder)
      ? (order as SortOrder)
      : null,
  }
}
