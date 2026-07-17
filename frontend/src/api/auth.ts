import api from "./axios"

const API_URL = "http://localhost:8080/api/auth"

export interface AuthResponse {
  token: string
  userId: number
  firstName: string
  lastName: string
  email: string
  roles: string[]
  managerPermissions: string[]
}

export const login = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const response = await api.post(`${API_URL}/login`, { email, password })
  return response.data
}

export const register = async (
  firstName: string,
  lastName: string,
  email: string,
  password: string
): Promise<AuthResponse> => {
  const response = await api.post(`${API_URL}/register`, {
    firstName,
    lastName,
    email,
    password,
  })

  return response.data
}