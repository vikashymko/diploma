import api from "./axios"
import type { Book } from "../types/book"
import type { SimilarBook } from "../types/book"

const API_URL = "http://localhost:8080/api/books"

export const getBooks = async (params?: {
  search?: string
  categoryId?: number
  authorId?: number
  minPrice?: number
  maxPrice?: number
}): Promise<Book[]> => {
  const response = await api.get(API_URL, { params })
  return response.data
}

export const getBookById = async (id: string): Promise<Book> => {
  const response = await api.get(`${API_URL}/${id}`)
  return response.data
}

export const getSimilarBooks = async (id: string): Promise<SimilarBook[]> => {
  const response = await api.get(`/api/books/${id}/similar`)
  return response.data
}

export const getBookRating = async (id: string): Promise<number> => {
  const response = await api.get(`/api/books/${id}/rating`)
  return response.data
}

export const getPopularBooks = async (): Promise<SimilarBook[]> => {
  const response = await api.get("/api/books/popular")
  return response.data
}

export const getMlRecommendedBooks = async (): Promise<SimilarBook[]> => {
  const response = await api.get("/api/books/ml-recommended")
  return response.data
}