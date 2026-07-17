export const orderStatuses = [
  "NEW",
  "PROCESSING",
  "DELIVERING",
  "COMPLETED",
  "CANCELLED",
]

export const orderStatusLabels: Record<string, string> = {
  NEW: "Нове",
  PROCESSING: "Обробляється",
  DELIVERING: "В дорозі",
  COMPLETED: "Завершене",
  CANCELLED: "Скасоване",
}

export const orderStatusOrder: Record<string, number> = {
  NEW: 1,
  PROCESSING: 2,
  DELIVERING: 3,
  COMPLETED: 4,
  CANCELLED: 5,
}

export const formatOrderDateTime = (date?: string) => {
  if (!date) return "—"

  return new Date(date).toLocaleString("uk-UA", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export const getDeliveryServiceLabel = (value?: string) => {
  if (value === "NOVA_POSHTA") return "Нова пошта"
  if (value === "UKR_POSHTA") return "Укрпошта"
  return "—"
}

export const getDeliveryTypeLabel = (value?: string) => {
  if (value === "BRANCH") return "У відділення"
  if (value === "POSTOMAT") return "У поштомат"
  if (value === "COURIER") return "Кур’єром"
  return "—"
}