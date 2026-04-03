import axios from 'axios'

export const getApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status

    if (status === 400 || status === 401) {
      return 'Неверный логин или пароль'
    }

    if (status === 403) {
      return 'Доступ запрещён'
    }

    if (status === 404) {
      return 'Ресурс не найден'
    }

    if (status && status >= 500) {
      return 'Ошибка сервера, попробуйте позже'
    }
  }

  return 'Сервер не отвечает, попробуйте позже'
}
