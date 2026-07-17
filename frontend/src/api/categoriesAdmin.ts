import api from "./axios"

type CategoryRequest = {
  name: string
  icon?: string | null
}

export const createCategory = async (data: CategoryRequest) => {
  const response = await api.post("/api/categories", data)
  return response.data
}

export const updateCategory = async (id: number, data: CategoryRequest) => {
  const response = await api.put(`/api/categories/${id}`, data)
  return response.data
}

export const deleteCategory = async (id: number) => {
  await api.delete(`/api/categories/${id}`)
}