import api from "./axios"

export const getMyOrders = async () => {
  const response = await api.get("/api/customer/orders")
  return response.data
}