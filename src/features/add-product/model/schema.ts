import { z } from 'zod'

export const productSchema = z.object({
  title: z.string().min(1, 'Введите наименование'),
  price: z.coerce.number().min(0, 'Цена не может быть отрицательной'),
  brand: z.string().min(1, 'Введите вендора'),
  sku: z.string().min(1, 'Введите артикул'),
})

export type ProductFormValues = z.infer<typeof productSchema>
