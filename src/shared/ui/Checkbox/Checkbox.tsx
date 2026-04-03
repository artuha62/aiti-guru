import Square from '@icons/login/square.svg?react'
import clsx from 'clsx'
import type { InputHTMLAttributes } from 'react'
import styles from './Checkbox.module.scss'

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  variant?: 'primary' | 'secondary'
}

export const Checkbox = ({
  label,
  variant = 'primary',
  ...props
}: CheckboxProps) => {
  return (
    <label className={styles.checkboxWrapper}>
      <input
        type="checkbox"
        className={styles.checkbox}
        data-checkbox
        {...props}
      />
      <span className={clsx(styles.checkboxIcon, styles[variant])}>
        {variant === 'primary' && <Square className={styles.square} />}
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  )
}
