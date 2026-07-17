import api from "./axios"
import type { Author, Book } from "../types/book"

const API_URL = "http://localhost:8080/api/authors"

export const getAuthors = async (): Promise<Author[]> => {
  const response = await api.get(API_URL)
  return response.data
}

export const getAuthorById = async (id: string): Promise<Author> => {
  const response = await api.get(`${API_URL}/${id}`)
  return response.data
}

export const getBooksByAuthor = async (id: string): Promise<Book[]> => {
  const response = await api.get(`${API_URL}/${id}/books`)
  return response.data
}