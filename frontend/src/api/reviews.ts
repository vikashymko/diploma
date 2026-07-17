import api from "./axios"
import type { Review } from "../types/review"

export const getBookReviews = async (bookId: string): Promise<Review[]> => {
  const response = await api.get(`/api/books/${bookId}/reviews`)
  return response.data
}

export const createReview = async (
  bookId: number,
  rating: number,
  comment: string
): Promise<Review> => {
  const response = await api.post(`/api/books/${bookId}/reviews`, {
    rating,
    comment,
  })

  return response.data
}