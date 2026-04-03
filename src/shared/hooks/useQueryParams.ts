import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { paramsToFilters } from '@/shared/lib/paramsToFilters'

export type SortOrder = 'asc' | 'desc'

export interface ProductFilters {
  search: string
  page: number
  sortBy: string | null
  order: SortOrder | null
}

export const useQueryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo(() => paramsToFilters(searchParams), [searchParams])

  const setSearch = useCallback(
    (search: string) => {
      setSearchParams((prev) => {
        if (search) {
          prev.set('search', search)
        } else {
          prev.delete('search')
        }
        prev.set('page', '1')
        return prev
      })
    },
    [setSearchParams]
  )

  const setPage = useCallback(
    (page: number) => {
      setSearchParams((prev) => {
        prev.set('page', String(page))
        return prev
      })
    },
    [setSearchParams]
  )

  const setSorting = useCallback(
    (field: string, order: SortOrder) => {
      setSearchParams((prev) => {
        prev.set('sortBy', field)
        prev.set('order', order)
        prev.set('page', '1')
        return prev
      })
    },
    [setSearchParams]
  )

  const clearSorting = useCallback(() => {
    setSearchParams((prev) => {
      prev.delete('sortBy')
      prev.delete('order')
      prev.set('page', '1')
      return prev
    })
  }, [setSearchParams])

  const resetFilters = useCallback(() => {
    setSearchParams({})
  }, [setSearchParams])

  return {
    filters,
    setSearch,
    setPage,
    setSorting,
    clearSorting,
    resetFilters,
  }
}
