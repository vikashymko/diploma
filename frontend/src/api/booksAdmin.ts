import api from "./axios"

export const createBook = async (data: any) => {
  const response = await api.post("/api/books", data)
  return response.data
}

export const updateBook = async (id: number, data: any) => {
  const response = await api.put(`/api/books/${id}`, data)
  return response.data
}

export const deleteBook = async (id: number) => {
  await api.delete(`/api/books/${id}`)
}