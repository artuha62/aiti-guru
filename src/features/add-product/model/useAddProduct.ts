import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getApiErrorMessage } from '@/shared/lib/errors'
import { useToastStore } from '@/shared/ui/Toast'
import { addProductRequest } from '../api/addProduct'

export const useAddProduct = () => {
  const queryClient = useQueryClient()

  const showToast = useToastStore((state) => state.show)

  return useMutation({
    mutationFn: addProductRequest,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['products'] })
      showToast('Товар успешно добавлен', 'success')
    },
    onError: (error) => {
      showToast(getApiErrorMessage(error), 'error')
    },
  })
}
