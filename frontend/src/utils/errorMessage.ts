import axios from "axios"

export const getErrorMsg = (
  error: unknown,
  fallback = "Сталася помилка"
) => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const data = error.response?.data

    if (status === 403) {
      return "У вас немає прав на виконання цієї дії"
    }

    if (status === 401) {
      return "Потрібно увійти в акаунт повторно"
    }

    if (typeof data === "string") {
      return data
    }

    if (data?.message) {
      return data.message
    }

    if (data?.error) {
      return data.error
    }

    if (typeof data === "object" && data !== null) {
      return Object.values(data).join(", ")
    }
  }

  return fallback
}

/** Alias for backwards compatibility */
export const getErrorMessage = (error: unknown) => getErrorMsg(error, "Сталася невідома помилка")
