import api from "./axios"

export type UserProfile = {
  id: number
  firstName: string
  lastName: string
  email: string
}

export type UpdateProfileRequest = {
  firstName: string
  lastName: string
  email: string
}

export type ChangePasswordRequest = {
  currentPassword: string
  newPassword: string
  confirmNewPassword: string
}

export const getProfile = async (): Promise<UserProfile> => {
  const response = await api.get("/api/customer/profile")
  return response.data
}

export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<UserProfile> => {
  const response = await api.put("/api/customer/profile", data)
  return response.data
}

export const changePassword = async (data: ChangePasswordRequest) => {
  const response = await api.put("/api/customer/profile/password", data)
  return response.data
}