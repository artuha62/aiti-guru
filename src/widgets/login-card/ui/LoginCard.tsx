import Logo from '@icons/login/logo.svg?react'
import { LoginForm } from '@/features/auth'
import styles from './LoginCard.module.scss'

export const LoginCard = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <Logo />
        </div>

        <div className={styles.textWrapper}>
          <h1 className={styles.title}>Добро пожаловать!</h1>
          <p className={styles.subtitle}>Пожалуйста, авторизируйтесь</p>
        </div>

        <LoginForm />

        <div className={styles.withoutAccount}>
          Нет аккаунта?{' '}
          <a href="#" className={styles.link}>
            Создать
          </a>
        </div>
      </div>
    </div>
  )
}
