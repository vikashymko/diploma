import api from "./axios"
import type { Category } from "../types/book"

const API_URL = "http://localhost:8080/api/categories"

export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get(API_URL)
  return response.data
}