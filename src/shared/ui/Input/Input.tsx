import { type InputHTMLAttributes, type ReactNode } from 'react'
import styles from './Input.module.scss'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  id: string
  iconLeft?: ReactNode
  iconRight?: ReactNode
  onIconRightClick?: () => void
  iconRightLabel?: string
  error?: string
}

export const Input = ({
  label,
  id,
  iconLeft,
  iconRight,
  onIconRightClick,
  iconRightLabel,
  error,
  ...props
}: InputProps) => {
  const errorId = `${id}-error`

  return (
    <div className={styles.inputWrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <label
        htmlFor={id}
        className={`${styles.inputContainer} ${error ? styles.inputContainerError : ''}`}
      >
        {iconLeft && (
          <span className={styles.iconLeft} aria-hidden="true">
            {iconLeft}
          </span>
        )}
        <input
          id={id}
          className={styles.input}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {iconRight &&
          (onIconRightClick ? (
            <button
              type="button"
              className={styles.iconRight}
              onClick={onIconRightClick}
              aria-label={iconRightLabel}
            >
              {iconRight}
            </button>
          ) : (
            <span className={styles.iconRight} aria-hidden="true">
              {iconRight}
            </span>
          ))}
      </label>
      {error && (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
