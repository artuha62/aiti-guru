import ArrowDown from '@icons/catalog/arrow-down.svg?react'
import ArrowUpDown from '@icons/catalog/arrow-up-down.svg?react'
import ArrowUp from '@icons/catalog/arrow-up.svg?react'
import Cross from '@icons/login/cross.svg?react'
import clsx from 'clsx'
import { useRef, useState } from 'react'
import { useClickOutside } from '@/shared/hooks/useClickOutside'
import type { SortOrder } from '@/shared/hooks/useQueryParams'
import styles from './SortMenu.module.scss'

interface SortMenuProps {
  columnKey: string
  label: string
  sortBy: string | null
  order: SortOrder | null
  onSort: (field: string, order: SortOrder) => void
  onClear: () => void
}

export const SortMenu = ({
  columnKey,
  label,
  sortBy,
  order,
  onSort,
  onClear,
}: SortMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useClickOutside(ref, () => setIsOpen(false))

  const isActive = sortBy === columnKey
  const isAsc = isActive && order === 'asc'
  const isDesc = isActive && order === 'desc'

  const handleSelect = (selectedOrder: SortOrder) => {
    onSort(columnKey, selectedOrder)
    setIsOpen(false)
  }

  const handleClear = () => {
    onClear()
    setIsOpen(false)
  }

  return (
    <div ref={ref} className={styles.wrapper}>
      <button
        type="button"
        className={clsx(styles.trigger, { [styles.active]: isActive })}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={`Сортировка по ${label}`}
      >
        {label}
        <span className={styles.icons}>
          {isAsc && <ArrowUp className={styles.arrow} />}
          {isDesc && <ArrowDown className={styles.arrow} />}
          {!isActive && <ArrowUpDown className={styles.arrow} />}
        </span>
      </button>

      {isOpen && (
        <div className={styles.menu}>
          <button
            type="button"
            className={clsx(styles.option, { [styles.selected]: isAsc })}
            onClick={() => handleSelect('asc')}
            aria-label="По возрастанию"
          >
            <ArrowUp className={styles.arrow} />
            По возрастанию
          </button>
          <button
            type="button"
            className={clsx(styles.option, { [styles.selected]: isDesc })}
            onClick={() => handleSelect('desc')}
            aria-label="По убыванию"
          >
            <ArrowDown className={styles.arrow} />
            По убыванию
          </button>
          {isActive && (
            <button
              type="button"
              className={clsx(styles.option, styles.clearOption)}
              onClick={handleClear}
              aria-label="Очистить сортировку"
            >
              <Cross className={styles.crossIcon} />
              Очистить
            </button>
          )}
        </div>
      )}
    </div>
  )
}
