import { z } from 'zod'

export const loginSchema = z.object({
  username: z.string().min(1, 'Введите логин').min(3, 'Минимум 3 символа'),
  password: z.string().min(1, 'Введите пароль').min(6, 'Минимум 6 символов'),
  rememberMe: z.boolean(),
})

export type LoginFormValues = z.infer<typeof loginSchema>
