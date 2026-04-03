import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AddProductModal } from '@/widgets/add-product-modal'
import { ProductsCatalog } from '@/widgets/products-catalog'
import { useAuthStore } from '@/features/auth'
import { SearchProducts } from '@/features/search-products'
import { Button } from '@/shared/ui/Button'
import styles from './CatalogPage.module.scss'

const CatalogPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const clearAuth = useAuthStore((state) => state.clearAuth)
  const navigate = useNavigate()

  const handleLogout = () => {
    clearAuth()
    navigate('/login', { replace: true })
  }

  const handleOpenModal = () => setIsModalOpen(true)
  const handleCloseModal = () => setIsModalOpen(false)

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.navbar}>
          <h1 className={styles.title}>Товары</h1>
          <div className={styles.searchWrapper}>
            <SearchProducts />
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleLogout}
            aria-label="Выйти"
          >
            Выйти
          </Button>
        </header>

        <section className={styles.content}>
          <ProductsCatalog onOpenModal={handleOpenModal} />
        </section>
      </div>

      <AddProductModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </main>
  )
}

export default CatalogPage
