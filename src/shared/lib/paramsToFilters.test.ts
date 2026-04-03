import { describe, expect, it } from 'vitest'
import { paramsToFilters } from '@/shared/lib/paramsToFilters'

describe('paramsToFilters', () => {
  it('возвращает дефолтные значения при пустых параметрах', () => {
    const params = new URLSearchParams('')
    expect(paramsToFilters(params)).toEqual({
      search: '',
      page: 1,
      sortBy: null,
      order: null,
    })
  })

  it('корректно парсит все параметры', () => {
    const params = new URLSearchParams(
      'search=iphone&page=3&sortBy=price&order=asc'
    )
    expect(paramsToFilters(params)).toEqual({
      search: 'iphone',
      page: 3,
      sortBy: 'price',
      order: 'asc',
    })
  })

  it('возвращает page 1 при невалидном значении', () => {
    const params = new URLSearchParams('page=abc')
    expect(paramsToFilters(params).page).toBe(1)
  })

  it('возвращает page 1 при page=0', () => {
    const params = new URLSearchParams('page=0')
    expect(paramsToFilters(params).page).toBe(1)
  })

  it('возвращает null для отсутствующего sortBy', () => {
    const params = new URLSearchParams('search=iphone')
    expect(paramsToFilters(params).sortBy).toBeNull()
  })

  it('возвращает пустую строку для отсутствующего search', () => {
    const params = new URLSearchParams('page=1')
    expect(paramsToFilters(params).search).toBe('')
  })

  it('возвращает null для невалидного order', () => {
    const params = new URLSearchParams('order=invalid')
    expect(paramsToFilters(params).order).toBeNull()
  })
})
