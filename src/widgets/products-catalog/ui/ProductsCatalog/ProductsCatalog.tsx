import PlusCircleIcon from '@icons/catalog/plus-circle.svg?react'
import RefreshIcon from '@icons/catalog/refresh.svg?react'
import { useProducts } from '@/entities/product'
import { ITEMS_PER_PAGE } from '@/shared/config/pagination'
import { useQueryParams } from '@/shared/hooks/useQueryParams'
import { getApiErrorMessage } from '@/shared/lib/errors'
import { Button } from '@/shared/ui/Button'
import { EmptyState } from '@/shared/ui/EmptyState'
import { ErrorState } from '@/shared/ui/ErrorState'
import { Loader } from '@/shared/ui/Loader'
import { ProgressBar } from '@/shared/ui/ProgressBar'
import { useToastStore } from '@/shared/ui/Toast'
import { Pagination } from '../Pagination'
import { ProductsTable } from '../ProductsTable'
import styles from './ProductsCatalog.module.scss'

interface ProductsCatalogProps {
  onOpenModal: () => void
}

export const ProductsCatalog = ({ onOpenModal }: ProductsCatalogProps) => {
  const { filters, setSorting, clearSorting } = useQueryParams()
  const { sortBy, order } = filters
  const { data, isPending, isFetching, error, refetch } = useProducts({
    filters,
  })

  const showToast = useToastStore((state) => state.show)

  const products = data?.products ?? []
  const totalItems = data?.total ?? 0

  const handleRefetch = async () => {
    const { error } = await refetch()
    if (error) {
      showToast(getApiErrorMessage(error), 'error')
    }
  }

  const renderContent = () => {
    if (isPending) return <Loader message="Загружаем товары..." />

    if (error)
      return (
        <ErrorState
          message={getApiErrorMessage(error)}
          action={
            <Button variant="secondary" onClick={handleRefetch}>
              Попробовать еще
            </Button>
          }
        />
      )

    if (products.length === 0)
      return <EmptyState message="Товаров нет в наличии" />

    return (
      <ProductsTable
        products={products}
        sortBy={sortBy}
        order={order}
        onSort={setSorting}
        onClearSort={clearSorting}
        isFetching={isFetching}
      />
    )
  }

  return (
    <div className={styles.catalog}>
      {(isPending || isFetching) && <ProgressBar />}

      <header className={styles.header}>
        <h2 className={styles.title}>Все позиции</h2>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.refreshButton}
            onClick={handleRefetch}
            disabled={isFetching}
            aria-label="Обновить список"
          >
            <RefreshIcon />
          </button>
          <Button
            variant="secondary"
            size="sm"
            iconLeft={<PlusCircleIcon />}
            onClick={onOpenModal}
            disabled={!!error || isFetching}
            aria-label="Добавить товар"
          >
            Добавить
          </Button>
        </div>
      </header>

      {renderContent()}

      <Pagination totalItems={totalItems} itemsPerPage={ITEMS_PER_PAGE} />
    </div>
  )
}
