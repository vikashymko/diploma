import { Navigate } from "react-router-dom"

type Props = {
  children: React.ReactNode
  allowedRoles: string[]
}

export default function RoleProtectedRoute({ children, allowedRoles }: Props) {
  const token = localStorage.getItem("token")
  const userData = localStorage.getItem("user")
  const user = userData ? JSON.parse(userData) : null

  if (!token || !user) {
    return <Navigate to="/login" />
  }

  const hasRole = user.roles?.some((role: string) => allowedRoles.includes(role))

  if (!hasRole) {
    return <Navigate to="/books" />
  }

  return children
}