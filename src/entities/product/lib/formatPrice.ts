export const formatPrice = (price: number) => {
  const formatted = price.toLocaleString('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const [whole, decimal] = formatted.split(',')
  return { whole, decimal }
}
