export interface OrderItem {
  id: number
  bookId: number
  bookTitle: string
  authorName?: string
  coverImageUrl?: string
  quantity: number
  priceAtPurchase: number
}

export interface Order {
  id: number
  userId?: number
  customerName?: string
  customerEmail?: string
  status: string
  totalPrice: number
  deliveryService?: string
  deliveryType?: string
  deliveryAddress?: string
  stockReserved?: boolean
  createdAt: string
  items: OrderItem[]
}