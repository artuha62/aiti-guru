import styles from './EmptyState.module.scss'

interface LoaderProps {
  message?: string
}

export const EmptyState = ({ message }: LoaderProps) => {
  return <div className={styles.emptyState}>{message}</div>
}
