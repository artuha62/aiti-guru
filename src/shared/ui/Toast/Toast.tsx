import Cross from '@icons/login/cross.svg?react'
import { useEffect } from 'react'
import styles from './Toast.module.scss'

interface ToastProps {
  message: string
  type?: 'success' | 'error'
  onClose: () => void
  duration?: number
}

export const Toast = ({
  message,
  type = 'success',
  onClose,
  duration = 3000,
}: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [onClose, duration])

  return (
    <div className={`${styles.toast} ${styles[type]}`} role="alert">
      <span className={styles.message}>{message}</span>
      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Закрыть"
      >
        <Cross width={15} height={15} />
      </button>
    </div>
  )
}
