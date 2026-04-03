import DotsCircle from '@icons/catalog/dots-circle.svg?react'
import PlusIcon from '@icons/catalog/plus.svg?react'
import { type ChangeEvent, useEffect, useState } from 'react'
import { Checkbox } from '@/shared/ui/Checkbox'
import { formatPrice } from '../../lib/formatPrice'
import type { Product } from '../../model/types'
import styles from './ProductRow.module.scss'

interface ProductRowProps {
  product: Product
  selectedAll: boolean
}

export const ProductRow = ({ product, selectedAll }: ProductRowProps) => {
  const [selected, setSelected] = useState(false)

  useEffect(() => {
    setSelected(selectedAll)
  }, [selectedAll])

  const handleSelect = (event: ChangeEvent<HTMLInputElement>) => {
    setSelected(event.target.checked)
  }

  const price = formatPrice(product.price)
  const isLowRating = product.rating < 3.5

  return (
    <tr className={styles.row}>
      <td className={styles.productCell}>
        <div className={styles.productInfo}>
          <Checkbox
            variant="secondary"
            aria-label="Выбрать все"
            checked={selected}
            onChange={handleSelect}
          />
          <div className={styles.productImage}>
            {product.thumbnail ? (
              <img
                src={product.thumbnail}
                width={46}
                height={46}
                alt={product.title}
                loading="lazy"
              />
            ) : (
              <div className={styles.placeholder} />
            )}
          </div>
          <div className={styles.productDetails}>
            <span className={styles.productTitle}>{product.title}</span>
            <span className={styles.productCategory}>{product.category}</span>
          </div>
        </div>
      </td>

      <td className={styles.dataCell}>{product.brand || '—'}</td>
      <td className={styles.dataCell}>{product.sku || '—'}</td>

      <td className={styles.dataCell}>
        <span className={styles.rating}>
          <span className={isLowRating ? styles.lowRating : ''}>
            {product.rating.toFixed(1)}
          </span>
          /5
        </span>
      </td>

      <td className={styles.priceCell}>
        <span className={styles.priceWhole}>{price.whole}</span>
        <span className={styles.priceDecimal}>,{price.decimal}</span>
      </td>

      <td className={styles.actionsCell}>
        <div className={styles.actions}>
          <button type="button" className={styles.addButton}>
            <PlusIcon />
          </button>
          <button type="button" className={styles.dotsButton} aria-label="Меню">
            <DotsCircle />
          </button>
        </div>
      </td>
    </tr>
  )
}
