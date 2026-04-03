import { useEffect, useState } from 'react'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { useQueryParams } from '@/shared/hooks/useQueryParams'
import { SearchInput } from '@/shared/ui/SearchInput'

export const SearchProducts = () => {
  const { filters, setSearch } = useQueryParams()
  const [inputValue, setInputValue] = useState(filters.search)
  const debouncedValue = useDebounce(inputValue, 400)

  useEffect(() => {
    if (debouncedValue !== filters.search) {
      setSearch(debouncedValue)
    }
  }, [debouncedValue, filters.search, setSearch])

  return (
    <SearchInput
      value={inputValue}
      onChange={setInputValue}
      placeholder="Найти"
    />
  )
}
