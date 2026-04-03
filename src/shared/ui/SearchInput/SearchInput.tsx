import SearchIcon from '@icons/catalog/search.svg?react'
import Cross from '@icons/login/cross.svg?react'
import { type InputHTMLAttributes } from 'react'
import styles from './SearchInput.module.scss'

interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange'
> {
  value: string
  onChange: (value: string) => void
}

export const SearchInput = ({
  value,
  onChange,
  ...props
}: SearchInputProps) => {
  return (
    <div className={styles.container}>
      <SearchIcon className={styles.icon} aria-hidden="true" />
      <input
        id="search"
        type="search"
        className={styles.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
      {value && (
        <button
          type="button"
          className={styles.clearButton}
          onClick={() => onChange('')}
          aria-label="Очистить"
        >
          <Cross width={15} height={15} />
        </button>
      )}
    </div>
  )
}
