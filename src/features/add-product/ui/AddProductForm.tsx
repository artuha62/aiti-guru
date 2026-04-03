import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import { type ProductFormValues, productSchema } from '../model/schema'
import { useAddProduct } from '../model/useAddProduct'
import styles from './AddProductForm.module.scss'

export const AddProductForm = ({ onClose }: { onClose: () => void }) => {
  const { mutate, isPending } = useAddProduct()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: '',
      price: undefined,
      brand: '',
      sku: '',
    },
  })

  const onSubmit = (data: ProductFormValues) => {
    mutate(data, {
      onSuccess: () => {
        reset()
        onClose()
      },
    })
  }

  const handleClose = () => {
    onClose()
    reset()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.fields}>
        <Input
          id="title"
          label="Наименование"
          placeholder="Введите название товара"
          error={errors.title?.message}
          required
          {...register('title')}
        />
        <Input
          id="price"
          label="Цена"
          placeholder="Введите цену"
          type="number"
          error={errors.price?.message}
          required
          {...register('price')}
        />
        <Input
          id="brand"
          label="Вендор"
          placeholder="Введите вендора"
          error={errors.brand?.message}
          required
          {...register('brand')}
        />
        <Input
          id="sku"
          label="Артикул"
          placeholder="Введите артикул"
          error={errors.sku?.message}
          required
          {...register('sku')}
        />
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.cancelButton}
          disabled={isPending}
          onClick={handleClose}
          aria-label="Отмена"
        >
          Отмена
        </button>
        <Button type="submit" disabled={isPending} aria-label="Добавить товар">
          {isPending ? 'Добавление...' : 'Добавить'}
        </Button>
      </div>
    </form>
  )
}
