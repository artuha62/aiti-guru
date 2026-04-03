import { describe, expect, it } from 'vitest'
import { getVisiblePages } from '@/widgets/products-catalog/ui/Pagination/lib/getVisiblePages'

describe('getVisiblePages', () => {
  it('возвращает все страницы если totalPages <= 7', () => {
    expect(getVisiblePages(1, 5)).toEqual([1, 2, 3, 4, 5])
  })

  it('возвращает все страницы если totalPages === 7', () => {
    expect(getVisiblePages(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('возвращает все страницы если totalPages === 1', () => {
    expect(getVisiblePages(1, 1)).toEqual([1])
  })

  it('показывает ... в конце когда page <= 4', () => {
    expect(getVisiblePages(1, 10)).toEqual([1, 2, 3, 4, 5, '...', 10])
  })

  it('показывает ... в начале когда page близко к концу', () => {
    expect(getVisiblePages(10, 10)).toEqual([1, '...', 6, 7, 8, 9, 10])
  })

  it('показывает ... с обеих сторон когда page в середине', () => {
    expect(getVisiblePages(5, 10)).toEqual([1, '...', 4, 5, 6, '...', 10])
  })
})
