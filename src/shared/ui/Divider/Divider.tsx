import styles from './Divider.module.scss'

interface DividerProps {
  text: string
}

export const Divider = ({ text }: DividerProps) => {
  return (
    <div className={styles.divider}>
      <div className={styles.line} />
      <span className={styles.text}>{text}</span>
      <div className={styles.line} />
    </div>
  )
}
