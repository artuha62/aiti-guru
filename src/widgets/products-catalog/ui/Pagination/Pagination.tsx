import ArrowLeft from '@icons/catalog/arrow-left.svg?react'
import ArrowRight from '@icons/catalog/arrow-right.svg?react'
import { useQueryParams } from '@/shared/hooks/useQueryParams'
import styles from './Pagination.module.scss'
import { getVisiblePages } from './lib/getVisiblePages'

interface PaginationProps {
  totalItems: number
  itemsPerPage: number
}

export const Pagination = ({ totalItems, itemsPerPage }: PaginationProps) => {
  const { filters, setPage } = useQueryParams()
  const { page } = filters

  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startItem = (page - 1) * itemsPerPage + 1
  const endItem = Math.min(page * itemsPerPage, totalItems)

  const pages = getVisiblePages(page, totalPages)

  return (
    <div className={styles.pagination}>
      <p className={styles.info}>
        <span className={styles.label}>Показано </span>
        <span className={styles.value}>
          {totalItems === 0 ? 0 : `${startItem}-${endItem}`}
        </span>
        <span className={styles.label}> из </span>
        <span className={styles.value}>{totalItems}</span>
      </p>

      {totalPages > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrowButton}
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            aria-label="Предыдущая страница"
          >
            <ArrowLeft />
          </button>

          <div className={styles.pages}>
            {pages.map((pageNum, index) =>
              pageNum === '...' ? (
                <span
                  key={`dots-${index === 1 ? 'left' : 'right'}`}
                  className={styles.dots}
                >
                  …
                </span>
              ) : (
                <button
                  key={pageNum}
                  type="button"
                  className={`${styles.pageButton} ${
                    pageNum === page ? styles.active : ''
                  }`}
                  onClick={() => setPage(pageNum)}
                  aria-label={`${pageNum} страница`}
                >
                  {pageNum}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            className={styles.arrowButton}
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
            aria-label="Следующая страница"
          >
            <ArrowRight />
          </button>
        </div>
      )}
    </div>
  )
}
