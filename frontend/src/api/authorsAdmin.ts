import api from "./axios"

export const createAuthor = async (data: any) => {
  const response = await api.post("/api/authors", data)
  return response.data
}

export const updateAuthor = async (id: number, data: any) => {
  const response = await api.put(`/api/authors/${id}`, data)
  return response.data
}

export const deleteAuthor = async (id: number) => {
  await api.delete(`/api/authors/${id}`)
}