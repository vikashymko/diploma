export type CustomerOrderItem = {
  id: number
  quantity: number
  price: number
  priceAtPurchase?: number
  bookTitle?: string
  authorName?: string
  coverImageUrl?: string
  book?: {
    id: number
    title: string
    price: number
    coverImageUrl?: string
    authorName?: string
    author?: {
      name: string
    }
  }
}

export type CustomerOrder = {
  id: number
  createdAt?: string
  orderDate?: string
  status: string
  totalPrice?: number
  totalAmount?: number
  deliveryService?: string
  deliveryType?: string
  deliveryAddress?: string
  items?: CustomerOrderItem[]
}