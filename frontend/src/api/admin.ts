import api from "./axios"
import type { ManagerPermission } from "../types/user"

export const getManagers = async () => {
  const response = await api.get("/api/admin/users/managers")
  return response.data
}

export type CreateManagerRequest = {
  firstName: string
  lastName: string
  email: string
  password: string
}

export const createManager = async (data: CreateManagerRequest) => {
  const response = await api.post("/api/admin/managers", data)
  return response.data
}

export const updateManager = async (
  id: number,
  data: {
    firstName: string
    lastName: string
    email: string
    password?: string
  }
) => {
  const response = await api.put(`/api/admin/managers/${id}`, data)
  return response.data
}

export const updateManagerPermissions = async (
  userId: number,
  permissions: ManagerPermission[]
) => {
  const response = await api.put(
    `/api/admin/managers/${userId}/permissions`,
    permissions
  )

  return response.data
}

export const deleteManager = async (id: number) => {
  await api.delete(`/api/admin/managers/${id}`)
}