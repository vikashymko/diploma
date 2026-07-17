import api from "./axios"
import type { SimilarBook } from "../types/book"

export const getFavorites = async (): Promise<SimilarBook[]> => {
  const response = await api.get("/api/customer/favorites")
  return response.data
}

export const addFavorite = async (bookId: number): Promise<SimilarBook[]> => {
  const response = await api.post(`/api/customer/favorites/${bookId}`)
  return response.data
}

export const removeFavorite = async (bookId: number): Promise<SimilarBook[]> => {
  const response = await api.delete(`/api/customer/favorites/${bookId}`)
  return response.data
}