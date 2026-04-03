import { type ChangeEvent, useState } from 'react'
import { SortMenu } from '@/features/sort-products'
import type { Product } from '@/entities/product'
import { ProductRow } from '@/entities/product'
import type { SortOrder } from '@/shared/hooks/useQueryParams'
import { Checkbox } from '@/shared/ui/Checkbox'
import styles from './ProductsTable.module.scss'

interface ProductsTableProps {
  products: Product[]
  sortBy: string | null
  order: SortOrder | null
  onSort: (field: string, order: SortOrder) => void
  onClearSort: () => void
  isFetching?: boolean
  isPending?: boolean
}

const SORTABLE_COLUMNS = [
  { key: 'brand', label: 'Вендор' },
  { key: 'sku', label: 'Артикул' },
  { key: 'rating', label: 'Оценка' },
  { key: 'price', label: 'Цена, ₽' },
] as const

export const ProductsTable = ({
  products,
  sortBy,
  order,
  onSort,
  onClearSort,
  isFetching,
}: ProductsTableProps) => {
  const [selectedAll, setSelectedAll] = useState(false)

  const handleSelectAll = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedAll(event.target.checked)
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.headerRow}>
            <th className={styles.nameCell}>
              <div className={styles.nameWrapper}>
                <Checkbox
                  variant="secondary"
                  aria-label="Выбрать все"
                  checked={selectedAll}
                  onChange={handleSelectAll}
                />
                <p>Наименование</p>
              </div>
            </th>
            {SORTABLE_COLUMNS.map((column) => (
              <th key={column.key} className={styles.sortableCell}>
                <SortMenu
                  columnKey={column.key}
                  label={column.label}
                  sortBy={sortBy}
                  order={order}
                  onSort={onSort}
                  onClear={onClearSort}
                />
              </th>
            ))}
            <th className={styles.actionsCell} />
          </tr>
        </thead>
        <tbody className={isFetching ? styles.fetching : ''}>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              selectedAll={selectedAll}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
