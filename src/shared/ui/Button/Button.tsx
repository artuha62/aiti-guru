import clsx from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.scss'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md'
  fullWidth?: boolean
  iconLeft?: ReactNode
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  iconLeft,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={clsx(styles.button, styles[variant], styles[size], {
        [styles.fullWidth]: fullWidth,
      })}
      {...props}
    >
      {iconLeft}
      <span className={styles.text}>{children}</span>
    </button>
  )
}
