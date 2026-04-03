import type { FallbackProps } from 'react-error-boundary'
import { Button } from '@/shared/ui/Button'
import styles from './ErrorFallback.module.scss'

export const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  const message = error instanceof Error ? error.message : 'Неизвестная ошибка'

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Что-то пошло не так</h1>
        <p className={styles.message}>{message}</p>
        <Button size="md" onClick={resetErrorBoundary} variant="primary">
          Попробовать снова
        </Button>
      </div>
    </main>
  )
}
