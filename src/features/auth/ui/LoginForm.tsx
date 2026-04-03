import { zodResolver } from '@hookform/resolvers/zod'
import Cross from '@icons/login/cross.svg?react'
import EyeOff from '@icons/login/eye-off.svg?react'
import Eye from '@icons/login/eye.svg?react'
import Lock from '@icons/login/lock.svg?react'
import User from '@icons/login/user.svg?react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLogin } from '@/features/auth/model/useLogin'
import { getApiErrorMessage } from '@/shared/lib/errors'
import { Button } from '@/shared/ui/Button'
import { Checkbox } from '@/shared/ui/Checkbox'
import { Divider } from '@/shared/ui/Divider'
import { Input } from '@/shared/ui/Input'
import { type LoginFormValues, loginSchema } from '../model/schema'
import styles from './LoginForm.module.scss'

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: import.meta.env.DEV ? 'emilys' : '',
      password: import.meta.env.DEV ? 'emilyspass' : '',
      rememberMe: false,
    },
  })

  // eslint-disable-next-line react-hooks/incompatible-library
  const usernameValue = watch('username')
  const rememberMe = watch('rememberMe')

  const {
    mutate,
    isPending,
    error,
    reset: resetMutation,
  } = useLogin(rememberMe)

  const onSubmit = (data: LoginFormValues) => {
    mutate(data)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {error && (
        <span className={styles.serverError} role="alert">
          {getApiErrorMessage(error)}
        </span>
      )}
      <div className={styles.inputsGroup}>
        <Input
          id="login"
          label="Логин"
          placeholder="Введите имя пользователя"
          iconLeft={<User />}
          iconRight={usernameValue ? <Cross /> : null}
          onIconRightClick={
            usernameValue
              ? () => {
                  setValue('username', '', { shouldValidate: true })
                  resetMutation()
                }
              : undefined
          }
          iconRightLabel="Очистить логин"
          error={errors.username?.message}
          required
          {...register('username', {
            onChange: () => error && resetMutation(),
          })}
        />
        <Input
          id="password"
          label="Пароль"
          placeholder="Введите пароль"
          type={showPassword ? 'text' : 'password'}
          iconLeft={<Lock />}
          iconRight={showPassword ? <Eye /> : <EyeOff />}
          onIconRightClick={() => setShowPassword((prev) => !prev)}
          iconRightLabel={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
          error={errors.password?.message}
          required
          {...register('password', {
            onChange: () => error && resetMutation(),
          })}
        />
      </div>

      <Checkbox
        label="Запомнить данные"
        checked={rememberMe}
        {...register('rememberMe')}
      />

      <div className={styles.actionsGroup}>
        <Button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          size="md"
          fullWidth
          aria-label="Войти"
        >
          {isPending ? 'Входим...' : 'Войти'}
        </Button>
        <Divider text="или" />
      </div>
    </form>
  )
}
