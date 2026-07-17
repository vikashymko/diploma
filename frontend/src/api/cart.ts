import api from "./axios"
import type { Cart } from "../types/cart"

export const getCart = async (): Promise<Cart> => {
  const response = await api.get("/api/customer/cart")
  return response.data
}

export const addToCart = async (bookId: number, quantity: number): Promise<Cart> => {
  const response = await api.post("/api/customer/cart/add", {
    bookId,
    quantity,
  })
  return response.data
}

export const updateCartItemQuantity = async (
  cartItemId: number,
  quantity: number
) => {
  const response = await api.put(`/api/customer/cart/items/${cartItemId}`, {
    quantity,
  })

  return response.data
}

export const removeCartItem = async (itemId: number): Promise<Cart> => {
  const response = await api.delete(`/api/customer/cart/items/${itemId}`)
  return response.data
}

export type CheckoutData = {
  deliveryService: string
  deliveryType: string
  deliveryAddress: string
}

export const checkout = async (data: CheckoutData) => {
  const response = await api.post("/api/customer/orders/checkout", data)
  return response.data
}