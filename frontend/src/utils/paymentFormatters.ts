export const formatCardNumber = (value: string) => {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim()
}

export const formatCardExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4)

  if (digits.length <= 2) return digits

  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

export const formatCvv = (value: string) => {
  return value.replace(/\D/g, "").slice(0, 3)
}

export const isValidCardExpiry = (expiry: string) => {
  const [month, year] = expiry.split("/")

  if (!month || !year || month.length !== 2 || year.length !== 2) {
    return false
  }

  const monthNumber = Number(month)

  return monthNumber >= 1 && monthNumber <= 12
}