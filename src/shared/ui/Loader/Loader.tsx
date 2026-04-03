import styles from './Loader.module.scss'

interface LoaderProps {
  message?: string
}

export const Loader = ({ message }: LoaderProps) => {
  return <div className={styles.loader}>{message}</div>
}
