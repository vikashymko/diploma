export interface Review {
  id: number
  rating: number
  comment: string

  userId?: number
  firstName?: string
  lastName?: string
  email?: string

  createdAt: string
}