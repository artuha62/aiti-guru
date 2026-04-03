import { AddProductForm } from '@/features/add-product'
import { Modal } from '@/shared/ui/Modal'

interface AddProductModalProps {
  isOpen: boolean
  onClose: () => void
}

export const AddProductModal = ({ isOpen, onClose }: AddProductModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Добавить товар">
      <AddProductForm onClose={onClose} />
    </Modal>
  )
}
