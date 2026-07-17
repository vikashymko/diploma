import type { CustomerOrder } from "../types/orderCustomer"

export const statusLabels: Record<string, string> = {
  NEW: "Нове",
  PROCESSING: "В обробці",
  DELIVERING: "В дорозі",
  COMPLETED: "Виконано",
  CANCELLED: "Скасовано",
}

export const statusPriority: Record<string, number> = {
  NEW: 1,
  PROCESSING: 2,
  DELIVERING: 3,
  COMPLETED: 4,
  CANCELLED: 5,
}

export const formatOrderDate = (date?: string) => {
  if (!date) return "Дата не вказана"

  return new Date(date).toLocaleString("uk-UA", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export const getStatusLabel = (status: string) => {
  return statusLabels[status] || status
}

export const getStatusClass = (status: string) => {
  return `order-status-badge status-${status.toLowerCase()}`
}

export const getOrderTotal = (order: CustomerOrder) => {
  if (order.totalPrice !== undefined) return order.totalPrice
  if (order.totalAmount !== undefined) return order.totalAmount

  return (order.items || []).reduce((sum, item) => {
    const itemPrice = Number(item.price || item.priceAtPurchase || item.book?.price || 0)
    return sum + itemPrice * item.quantity
  }, 0)
}
