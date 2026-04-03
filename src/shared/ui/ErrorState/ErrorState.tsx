import type { ReactNode } from 'react'
import styles from './ErrorState.module.scss'

interface LoaderProps {
  message?: string
  action?: ReactNode
}

export const ErrorState = ({ message, action }: LoaderProps) => {
  return (
    <div className={styles.errorState}>
      <p className={styles.errorMessage}>{message}</p>
      {action && <div className={styles.actions}>{action}</div>}
    </div>
  )
}
