import api from "./axios"

export const getAllOrders = async () => {
  const response = await api.get("/api/manager/orders")
  return response.data
}

export const updateOrderStatus = async (orderId: number, status: string) => {
  const response = await api.put(`/api/manager/orders/${orderId}/status`, {
    status,
  })

  return response.data
}